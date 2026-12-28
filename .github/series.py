"""Read-only release checks for the six individually approved Notes."""
import hashlib
import html
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
from urllib.parse import urldefrag
import xml.etree.ElementTree as ET

BASE = '19f8e0eff8637d065516523e1adab058e947b9a0'
FIRST = '13fe79c82312b3bfd899cfbdb6fb91bef93c62db'
DATA = json.loads(Path('.github/series.json').read_text())
NOTES = DATA['notes']


def require(condition, reason):
    if not condition:
        raise RuntimeError(reason)


def git(*args):
    return subprocess.check_output(['git', *args])


def note_path(day):
    return f'earlylayers/src/content/notes/{day}.md'


def stage(day):
    # Allow prior approved editions even when another date was held.
    previous = {'2026-12-27': FIRST}
    previous.update({d: n['head'] for d, n in NOTES.items() if d < day})
    allowed = {note_path(d): git('rev-parse', sha+':'+note_path(d)).strip()
               for d, sha in previous.items()}
    # Retain the original approved head; pin only a separately approved published correction.
    if '2026-12-28' in previous:
        corrected = NOTES['2026-12-28']['published_blob']
        require(re.fullmatch(r'[0-9a-f]{40}', corrected), 'Invalid published correction pin')
        allowed[note_path('2026-12-28')] = corrected.encode()
        log_blob = NOTES['2026-12-28']['correction_log_blob']
        require(re.fullmatch(r'[0-9a-f]{40}', log_blob), 'Invalid correction log pin')
        allowed['earlylayers/src/pages/disclosure.astro'] = log_blob.encode()
    for path in git('diff', '--name-only', BASE, 'HEAD', '--', 'earlylayers').decode().splitlines():
        require(path in allowed, 'Unreviewed website change: ' + path)
        require(git('rev-parse', 'HEAD:'+path).strip() == allowed[path],
                'Changed earlier Note: ' + path)
    note = NOTES[day]
    path = note_path(day)
    require(git('diff', '--name-only', BASE, note['head']).decode().splitlines() == [path],
            'Expected one approved file')
    require(not Path(path).exists(), 'Already present')
    git('checkout', note['head'], '--', path)


def check_source(url):
    direct, fragment = urldefrag(url)
    spec = DATA['sources'][direct]
    with tempfile.TemporaryDirectory() as folder:
        target = Path(folder) / 'source'
        request = [
            'curl', '-q', '-fsSL', '--proto', '=https', '--proto-redir', '=https',
            '--connect-timeout', '12', '--max-time', '45', '--retry', '2', '--max-redirs', '4',
            '-o', str(target), '-w', '%{http_code} %{url_effective}', direct]
        # Resolve the Korean legislative portal over HTTPS on hosted runners.
        # Retain the original host, TLS checks, document URL and fingerprint.
        primary = request.copy()
        if spec['document'] == 'K5':
            primary += ['--doh-url', 'https://dns.google/dns-query']
        try:
            status = subprocess.check_output(primary, text=True)
        except subprocess.CalledProcessError as error:
            if error.returncode not in (6, 7, 28) or spec['document'] != 'K5':
                raise
            status = subprocess.check_output(request, text=True)
        require(status == '200 ' + spec['destination'], 'Unexpected destination: ' + status)
        data = target.read_bytes()
    if 'start' in spec:
        raw = re.sub(r'<(script|style).*?</\1>', '', data.decode('utf8','ignore'), flags=re.S|re.I)
        text = ' '.join(html.unescape(re.sub('<[^>]*>', ' ', raw)).split())
        begin = text.index(spec['start'])
        finish = text.index(spec['end'], begin) + len(spec['end'])
        data = text[begin:finish].encode()
    else:
        require(data.startswith(b'%PDF'), 'Expected reviewed PDF')
    require(hashlib.sha256(data).hexdigest() == spec['sha256'], 'Changed evidence: ' + url)
    print('Matched reviewed source', spec['document'], fragment, flush=True)


def verify(day, built):
    links = NOTES[day]['links']
    raw = Path(note_path(day)).read_text()
    require(re.findall(r'\]\(([^)]+)\)', raw) == links, 'Link list changed')
    if built:
        dist = Path('earlylayers/dist')
        route = '/notes/' + day + '/'
        page = (dist / route.strip('/') / 'index.html').read_text()
        for name in ('home/index.html', 'notes/index.html', 'sitemap-0.xml'):
            require(route in (dist/name).read_text(), 'Missing route in ' + name)
        items = ET.parse(dist/'rss.xml').findall('.//item')
        urls = [item.findtext('link') for item in items]
        require(len(urls) == len(set(urls)) and urls[0] == 'https://earlylayers.xyz'+route,
                'Unexpected feed order or duplicate')
        feed = items[0].findtext('{http://purl.org/rss/1.0/modules/content/}encoded')
        for url in links:
            for rendered in (page, feed):
                require('href="'+url+'"' in html.unescape(rendered), 'Missing citation: '+url)
        with open(os.environ['GITHUB_OUTPUT'], 'a') as out:
            for key in ('head','pr'):
                print(key+'='+str(NOTES[day][key]), file=out)
            print('day='+day, file=out)
            print('page='+hashlib.sha256(page.encode()).hexdigest(),file=out)
            print('rss='+hashlib.sha256((dist/'rss.xml').read_bytes()).hexdigest(),file=out)
    for url in links:
        check_source(url)


if __name__ == '__main__':
    mode, day = sys.argv[1:]
    if mode == 'stage':
        stage(day)
    else:
        require(mode in ('before','after'), 'Unknown mode')
        verify(day, mode == 'after')
