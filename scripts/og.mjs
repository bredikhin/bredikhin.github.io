// Regenerates public/og.png (1200x630) from src/data/site.ts.
// Run `npm run og` after changing the name, title or headline, and commit the PNG.
// Playwright is fetched by npx on demand; it is not a dependency of the site. If its browser is
// missing, run `npx playwright install chromium` first.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { site } from '../src/data/site.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const font = readFileSync(
  join(root, 'node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'),
).toString('base64');
const { name, title, headline } = site.profile;

const html = `<!doctype html>
<meta charset="utf-8">
<style>
  @font-face { font-family: Geist; font-weight: 100 900; src: url(data:font/woff2;base64,${font}) }
  * { margin: 0; box-sizing: border-box }
  body { width: 1200px; height: 630px; padding: 80px; display: flex; flex-direction: column;
    background: #fafaf8; color: #1a1a1a; font-family: Geist }
  h1 { font-size: 88px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em }
  .title { margin-top: 12px; color: #5f5e5a; font-size: 40px }
  .headline { margin-top: auto; padding-top: 40px; border-top: 2px solid #e2e0d9;
    font-size: 38px; line-height: 1.4; text-wrap: balance }
</style>
<h1>${name}</h1>
<p class="title">${title}</p>
<p class="headline">${headline}</p>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
try {
  const page = join(dir, 'og.html');
  writeFileSync(page, html);
  execFileSync(
    'npx',
    [
      '--yes',
      'playwright',
      'screenshot',
      '--viewport-size=1200,630',
      pathToFileURL(page).href,
      join(root, 'public/og.png'),
    ],
    { stdio: 'inherit' },
  );
} finally {
  rmSync(dir, { recursive: true });
}
