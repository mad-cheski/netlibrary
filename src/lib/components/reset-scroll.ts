/** Attachment that shows a panel from its start. Pass the selection: Svelte attaches again when it changes. */
export function resetScroll(_selection: string): (panel: HTMLElement) => void {
	return (panel) => {
		panel.scrollTop = 0;
	};
}
