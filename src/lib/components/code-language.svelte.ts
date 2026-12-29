export const LANGUAGES = [
	{ id: 'c', name: 'C' },
	{ id: 'js', name: 'JavaScript' }
] as const;
export type CodeLanguage = (typeof LANGUAGES)[number]['id'];

const STORAGE_KEY = 'code-language';

let preferred = $state<CodeLanguage>('c');

/** The language the reader picked last, shared by every example on the site. */
export const codeLanguage = {
	get preferred() {
		return preferred;
	},
	choose(language: CodeLanguage) {
		preferred = language;
		try {
			localStorage.setItem(STORAGE_KEY, language);
		} catch {
			// The browser blocks storage. The choice then lasts until the page is closed.
		}
	},
	/** Reads the choice of an earlier visit. Call it only in the browser. */
	restore() {
		try {
			const saved = LANGUAGES.find(({ id }) => id === localStorage.getItem(STORAGE_KEY));
			if (saved) preferred = saved.id;
		} catch {
			// The browser blocks storage, so there is no earlier choice.
		}
	}
};
