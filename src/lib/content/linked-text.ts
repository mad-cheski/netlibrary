/** Diagram text can link to a table with the Markdown form [Type 8](#code-echo-request). */
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

export interface TextPart {
	text: string;
	href?: string;
}

export function splitLinks(source: string): TextPart[] {
	const parts: TextPart[] = [];
	let end = 0;
	for (const { 0: whole, 1: text, 2: href, index } of source.matchAll(LINK)) {
		if (index > end) parts.push({ text: source.slice(end, index) });
		parts.push({ text, href });
		end = index + whole.length;
	}
	if (end < source.length) parts.push({ text: source.slice(end) });
	return parts;
}

export const plainText = (source: string) => source.replace(LINK, '$1');
