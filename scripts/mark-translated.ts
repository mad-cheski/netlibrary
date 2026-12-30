/** Marks Portuguese files as up to date with their English originals. Run it after you translate a change. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { markTranslated, TRANSLATED } from './translations.ts';

const files = process.argv.slice(2);
const wrong = files.filter((file) => !TRANSLATED.test(file) || !existsSync(file));
if (files.length === 0 || wrong.length > 0) {
	wrong.forEach((file) => console.error(`${file} is not a .pt-br.md file`));
	console.error('Usage: npm run translated -- src/lib/content/tcp/opening.pt-br.md');
	process.exit(1);
}

for (const file of files) {
	const english = readFileSync(file.replace(TRANSLATED, '.md'), 'utf8');
	writeFileSync(file, markTranslated(readFileSync(file, 'utf8'), english));
	console.log(`${file} is up to date`);
}
