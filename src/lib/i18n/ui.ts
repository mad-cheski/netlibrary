import type { Locale } from './locales';
import { UI_PT_BR } from './ui.pt-br';

/** The English text of the interface, which is also its key. */
export type UiText = keyof typeof UI_PT_BR;
export type UiValues = Record<string, string | number>;

/** Text of the interface in one language. Values replace names in braces, such as {count}. */
export function translateUi(locale: Locale, text: UiText, values: UiValues = {}): string {
	const translated = locale === 'pt-br' ? UI_PT_BR[text] : text;
	return translated.replace(/\{(\w+)\}/g, (name, key) => String(values[key] ?? name));
}
