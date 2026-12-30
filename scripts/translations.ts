/** Marks which English text a Portuguese file was translated from, so that a change in the original is noticed. */
import { createHash } from 'node:crypto';

export const TRANSLATED = /\.pt-br\.md$/;

const SOURCE_COMMENT = /^<!-- source: (\w+) -->/;
const HASH_LENGTH = 12;

export const hashOf = (english: string): string =>
	createHash('sha256').update(english).digest('hex').slice(0, HASH_LENGTH);

/** The hash of the English text when this file was translated. */
export const sourceHashOf = (translation: string): string | undefined => SOURCE_COMMENT.exec(translation)?.[1];

/** The same translation, marked as up to date with the English text. */
export const markTranslated = (translation: string, english: string): string =>
	`<!-- source: ${hashOf(english)} -->\n\n${translation.replace(SOURCE_COMMENT, '').trimStart()}`;
