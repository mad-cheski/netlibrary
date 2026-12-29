import { execFile } from 'node:child_process';
import { globSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { afterAll, describe, expect, test } from 'vitest';

const run = promisify(execFile);
const CONTENT = fileURLToPath(new URL('../src/lib/content', import.meta.url));
const COMPILER = process.env.CC ?? 'cc';
const FLAGS = ['-std=c17', '-Wall', '-Wextra', '-Wpedantic', '-Wconversion', '-Werror'];
const SANITIZERS = ['-fsanitize=address,undefined', '-fno-sanitize-recover=all'];

const sources = globSync('*/c/*.c', { cwd: CONTENT });
const tests = sources.filter((file) => file.endsWith('_test.c'));
/** Programs that need a network, so they are only compiled. */
const programs = sources.filter((file) => /^int main\(/m.test(readFileSync(join(CONTENT, file), 'utf8')) && !tests.includes(file));
/** What a program has to be linked with, judging by the headers it includes. */
const linkFlags = (file: string) =>
	/^#include <openssl\//m.test(readFileSync(join(CONTENT, file), 'utf8')) ? ['-lssl', '-lcrypto'] : [];
const libraries = sources.filter((file) => !tests.includes(file) && !programs.includes(file));

const output = mkdtempSync(join(tmpdir(), 'netlibrary-c-'));
afterAll(() => rmSync(output, { recursive: true }));

describe.concurrent('C examples', () => {
	test.each(tests)('%s passes and prints what the page shows', async (file) => {
		const binary = join(output, basename(file, '.c'));
		await run(COMPILER, [...FLAGS, ...SANITIZERS, join(CONTENT, file), '-o', binary]);

		const { stdout } = await run(binary);

		expect(stdout).toBe(readFileSync(join(CONTENT, file.replace(/\.c$/, '.out')), 'utf8'));
	});

	test.each(programs)('%s compiles without warnings', async (file) => {
		const binary = join(output, basename(file, '.c'));
		await expect(run(COMPILER, [...FLAGS, join(CONTENT, file), '-o', binary, ...linkFlags(file)])).resolves.toBeDefined();
	});

	test.each(libraries)('%s has a test', (file) => {
		expect(tests).toContain(file.replace(/\.c$/, '_test.c'));
	});
});
