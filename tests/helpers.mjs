import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const readText = (p) => readFileSync(join(ROOT, p), 'utf8');
export const readJson = (p) => JSON.parse(readText(p));
export const VI = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

/** Loads the exercise generator (src/js/exercises/*) in isolation and returns EXG. */
export function loadEngine() {
  globalThis.VM_DATA = { bank: readJson('src/data/exercise-bank.json') };
  const code = ['engine.js', 'banks.js'].map((f) => readText('src/js/exercises/' + f)).join('\n');
  return new Function(code + '\nreturn EXG;')();
}
