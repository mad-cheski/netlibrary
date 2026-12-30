import { describe, expect, test } from 'vitest';
import { localeOf, localized, unlocalized } from '../src/lib/i18n/locales';
import { translateUi } from '../src/lib/i18n/ui';

describe('addresses', () => {
	test('keep their form in English and get a prefix in Portuguese', () => {
		expect(localized('en', '/protocols/tcp')).toBe('/protocols/tcp');
		expect(localized('pt-br', '/protocols/tcp')).toBe('/pt-br/protocols/tcp');
		expect(localized('pt-br', '/')).toBe('/pt-br');
	});

	test('tell the language', () => {
		expect(localeOf('/')).toBe('en');
		expect(localeOf('/protocols/tcp')).toBe('en');
		expect(localeOf('/pt-br')).toBe('pt-br');
		expect(localeOf('/pt-br/protocols/tcp')).toBe('pt-br');
	});

	test('are not mistaken for another language when they only start alike', () => {
		expect(localeOf('/pt-bridge')).toBe('en');
	});

	test('lead back to the same page in the other language', () => {
		expect(unlocalized('/pt-br')).toBe('/');
		expect(unlocalized('/pt-br/programs/ping')).toBe('/programs/ping');
		expect(unlocalized('/programs/ping')).toBe('/programs/ping');
	});
});

describe('interface text', () => {
	test('stays as written in English, with its values in place', () => {
		expect(translateUi('en', '{current} of {count}', { current: 1, count: 3 })).toBe('1 of 3');
	});

	test('is translated to Portuguese, with its values in place', () => {
		expect(translateUi('pt-br', '{current} of {count}', { current: 1, count: 3 })).toBe('1 de 3');
	});
});
