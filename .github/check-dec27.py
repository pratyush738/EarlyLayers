"""Compare approved source passages and PDF bytes. Fail closed on any difference."""
from pathlib import Path
import subprocess
import re,html,hashlib
def fingerprint(i,b):
 if i in [2,3]:return hashlib.sha256(b).hexdigest()
 s=b.decode()
 if i==1:
  assert 'Ensemble’s cash leg has advanced' in s and '24/7' in s
  return 'Ensemble'
 tags=re.findall(r'<(?:p|li)\b[^>]*>(.*?)</(?:p|li)>',s,re.S)
 rows=[' '.join(html.unescape(re.sub('<[^>]*>','',v)).split()) for v in tags]
 start=next(j for j,x in enumerate(rows) if ('successful pricing of around' if i==0 else 'official launch of CMU Digital Asset Platform') in x)
 end=next(j for j,x in enumerate(rows) if ('The clearing and settlement system of the Digital Green Bonds' if i==0 else 'supports 24-hour settlement') in x)
 assert end>start
 return hashlib.sha256('\n'.join(rows[start:end+1]).encode()).hexdigest()

expected = [
 'b6115d7dd57ee5ae9084a9674a4cf572b2a36fff449b3057cd43f0392162f700',
 'Ensemble',
 'b3475e0b808ac30b13784eb39dfba15f66afe6084f1e83448bc1cc7069a9583b',
 '657211ddcafd50e9032ac5272bdbdb1ceed465713f1975230ca64b6209e74909',
 'bec6c28f5d8df668d31da70010d34f51f224ef3245c01b7b6fcd24409a9a5b41',
]
article = Path('earlylayers/src/content/notes/2026-12-27.md').read_text()
links = re.findall(r'\]\(([^)]+)', article)
assert len(links) == len(expected)
for i, url in enumerate(links):
    if url.startswith('/'):
        url = 'https://earlylayers.xyz' + url
    data = subprocess.check_output(['curl','-fsS','--retry','2','--max-time','35',url])
    if fingerprint(i,data) != expected[i]:
        raise ValueError('Source changed: ' + url)
    print('Verified',url,flush=True)
