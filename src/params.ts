import { defineParams } from '@sveltejs/kit/params';
import { DEFAULT_LOCALE, LOCALES } from '#lib/i18n/locales.ts';

export const params = defineParams({
	/** The languages that have a prefix in the address. */
	lang: (param) => LOCALES.find(({ id }) => id === param && id !== DEFAULT_LOCALE)?.id
});
