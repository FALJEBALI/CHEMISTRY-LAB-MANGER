// ينسخ مكتبات Excel و PDF داخل التطبيق ليعمل التصدير بدون إنترنت
import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
const out = 'www/libs';
mkdirSync(out, { recursive: true });
const libs = [
  ['node_modules/xlsx/dist/xlsx.full.min.js', 'xlsx.full.min.js'],
  ['node_modules/html2pdf.js/dist/html2pdf.bundle.min.js', 'html2pdf.bundle.min.js'],
  ['node_modules/pdfjs-dist/build/pdf.min.js', 'pdf.min.js'],
  ['node_modules/pdfjs-dist/build/pdf.worker.min.js', 'pdf.worker.min.js'],
];
let missing = 0;
for (const [src, dst] of libs) {
  if (!existsSync(src)) { console.warn('⚠ missing (run npm install):', src); missing++; continue; }
  copyFileSync(src, `${out}/${dst}`); console.log('✓ copied', dst);
}
if (missing) process.exitCode = 1;
