import { execFile } from 'node:child_process';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { describe, expect, test } from 'vitest';

const run = promisify(execFile);
const CONTENT = fileURLToPath(new URL('../src/lib/content', import.meta.url));

const sources = globSync('*/js/*.mjs', { cwd: CONTENT });
const tests = sources.filter((file) => file.endsWith('_test.mjs'));
const libraries = sources.filter((file) => !tests.includes(file));

describe.concurrent('JavaScript examples', () => {
	test.each(tests)('%s passes and prints what the page shows', async (file) => {
		const { stdout } = await run(process.execPath, [join(CONTENT, file)], { timeout: 10_000 });

		expect(stdout).toBe(readFileSync(join(CONTENT, file.replace(/\.mjs$/, '.out')), 'utf8'));
	});

	test.each(libraries)('%s has a test', (file) => {
		expect(tests).toContain(file.replace(/\.mjs$/, '_test.mjs'));
	});
});
