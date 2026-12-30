import { getContext, setContext } from 'svelte';
import { DEFAULT_LOCALE, localized, type Locale } from './locales';
import { translateUi, type UiText, type UiValues } from './ui';

const KEY = Symbol('locale');

/** Takes a function, because the layout stays in place when the reader changes the language. */
export const provideLocale = (current: () => Locale) => setContext(KEY, current);

/** Call it while the component starts. The function it returns gives the current language. */
export const useLocale = (): (() => Locale) => getContext<(() => Locale) | undefined>(KEY) ?? (() => DEFAULT_LOCALE);

/** Call it while the component starts. The function it returns gives the address of a page in the current language. */
export function useLink(): (path: string) => string {
	const locale = useLocale();
	return (path) => localized(locale(), path);
}

export type Translate = (text: UiText, values?: UiValues) => string;

/** Call it while the component starts. The function it returns gives text in the current language. */
export function useText(): Translate {
	const locale = useLocale();
	return (text, values) => translateUi(locale(), text, values);
}
