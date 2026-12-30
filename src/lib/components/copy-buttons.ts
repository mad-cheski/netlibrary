import type { Translate } from '#lib/i18n/context.ts';

const CONFIRMATION_MS = 2000;

function createButton(block: Element, t: Translate): HTMLButtonElement {
	const label = t('Copy');
	const button = document.createElement('button');
	button.type = 'button';
	button.className = 'copy';
	button.textContent = label;
	button.setAttribute('aria-live', 'polite');
	button.addEventListener('click', async () => {
		const code = block.querySelector('pre')?.textContent ?? '';
		try {
			await navigator.clipboard.writeText(`${code}\n`);
			button.textContent = t('Copied');
		} catch {
			button.textContent = t('Select the code to copy it');
		}
		setTimeout(() => (button.textContent = label), CONFIRMATION_MS);
	});
	return button;
}

/** Attachment that adds a copy button to the title bar of every named code block. */
export const copyButtons = (t: Translate) => (root: Element) => {
	const buttons = [...root.querySelectorAll('.twinkleplop-block')].map((block) => {
		const button = createButton(block, t);
		block.querySelector('figcaption')?.append(button);
		return button;
	});
	return () => buttons.forEach((button) => button.remove());
};
