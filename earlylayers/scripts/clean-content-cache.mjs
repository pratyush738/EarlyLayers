import { rmSync } from 'node:fs';
// Astro 5 stores build content in cacheDir, separately from generated type files.
// Clear both so changing a document cannot reuse its previous content-store entry.
rmSync('.astro', { recursive: true, force: true });
rmSync('node_modules/.astro/data-store.json', { force: true });
