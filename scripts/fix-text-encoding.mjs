import fs from 'node:fs';

const file = new URL('../app/siteHtml.tsx', import.meta.url);
let source = fs.readFileSync(file, 'utf8');

const replacements = new Map([
  ['Ä', 'ă'],
  ['Ä', 'Ă'],
  ['Ă®', 'î'],
  ['ĂŽ', 'Î'],
  ['Ă˘', 'â'],
  ['Ă‚', 'Â'],
  ['Č™', 'ș'],
  ['Č', 'Ș'],
  ['Č›', 'ț'],
  ['Čš', 'Ț'],
  ['â€ś', '“'],
  ['â€ť', '”'],
  ['â€œ', '“'],
  ['â€', '”'],
  ['â€™', '’'],
  ['â€˜', '‘'],
  ['â€“', '-'],
  ['â€”', '-'],
  ['Â·', '·'],
  ['Â©', '©'],
]);

for (const [bad, good] of replacements) {
  source = source.split(bad).join(good);
}

fs.writeFileSync(file, source, 'utf8');
