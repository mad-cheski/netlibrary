const LABEL = 'Copy';
const CONFIRMATION_MS = 2000;

function createButton(block: Element): HTMLButtonElement {
	const button = document.createElement('button');
	button.type = 'button';
	button.className = 'copy';
	button.textContent = LABEL;
	button.setAttribute('aria-live', 'polite');
	button.addEventListener('click', async () => {
		const code = block.querySelector('pre')?.textContent ?? '';
		try {
			await navigator.clipboard.writeText(`${code}\n`);
			button.textContent = 'Copied';
		} catch {
			button.textContent = 'Select the code to copy it';
		}
		setTimeout(() => (button.textContent = LABEL), CONFIRMATION_MS);
	});
	return button;
}

/** Adds a copy button to the title bar of every named code block. */
export function addCopyButtons(root: Element): () => void {
	const buttons = [...root.querySelectorAll('.twinkleplop-block')].map((block) => {
		const button = createButton(block);
		block.querySelector('figcaption')?.append(button);
		return button;
	});
	return () => buttons.forEach((button) => button.remove());
}
