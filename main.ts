import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find((n) => n.endsWith('.in'));
let text = readFileSync(inDir + '/' + name, 'utf8');
if (text.includes('_')) {
  text = text.replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
}
if (text.includes('@')) {
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
}
if (/[0-9]/.test(text)) {
  text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
}
writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', text);
