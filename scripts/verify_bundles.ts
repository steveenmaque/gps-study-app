import fs from 'node:fs';
import path from 'node:path';
import { runFullValidation } from './validate_build';

const MAX_FULL_BYTES = 3 * 1024 * 1024;

function dirSize(dirPath: string): number {
  let total = 0;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) total += dirSize(full);
    else total += fs.statSync(full).size;
  }
  return total;
}

const distWeb = path.resolve('dist-web');
const distLocal = path.resolve('dist-local');
const localHtmlPath = path.join(distLocal, 'index.html');
const webHtmlPath = path.join(distWeb, 'index.html');

if (!fs.existsSync(webHtmlPath)) {
  console.error('Falta dist-web/index.html');
  process.exit(1);
}
if (!fs.existsSync(localHtmlPath)) {
  console.error('Falta dist-local/index.html');
  process.exit(1);
}

const localHtml = fs.readFileSync(localHtmlPath, 'utf8');
if (/<script[^>]*\btype=["']module["']/i.test(localHtml)) {
  console.error('ERROR: dist-local/index.html contiene <script type="module"> (rompe file://).');
  process.exit(1);
}
if (/https?:\/\/fonts\.(googleapis|gstatic)/i.test(localHtml)) {
  console.error('ERROR: Se detectaron dependencias externas de fuentes.');
  process.exit(1);
}

const webBytes = dirSize(distWeb);
const localBytes = dirSize(distLocal);

if (localBytes > MAX_FULL_BYTES) {
  console.error(`ERROR: dist-local supera 3 MB (${localBytes} bytes).`);
  process.exit(1);
}

const validation = runFullValidation();
const audit = {
  generatedAt: new Date().toISOString(),
  webBytes,
  localBytes,
  validationStats: validation.stats,
  warnings: validation.warnings,
};

fs.writeFileSync(path.join(distWeb, 'build-audit.json'), JSON.stringify(audit, null, 2));
fs.writeFileSync(path.join(distLocal, 'build-audit.json'), JSON.stringify(audit, null, 2));

console.log(
  `✔ Bundles verificados: dist-web=${Math.round(webBytes / 1024)} KB, dist-local=${Math.round(localBytes / 1024)} KB (singlefile offline-safe).`,
);
