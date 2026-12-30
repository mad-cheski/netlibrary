import { DEFAULT_LOCALE, type Locale } from '#lib/i18n/locales.ts';
import { translateUi } from '#lib/i18n/ui.ts';
import type { HeaderField } from '../content/types';

export const ROW_BITS = 32;

/** Longest field drawn at full size, in rows. An IPv6 address has 4. */
const MAX_ROWS = 4;
/** Rows used for a longer field: one for its name and one that stands for all the others. */
const SHORTENED_ROWS = 2;

/** The part of a field that sits on one 32-bit row. */
export interface Segment {
	field: HeaderField;
	row: number;
	/** First bit within the row, 0 to 31. */
	start: number;
	bits: number;
	/** False when the field began on an earlier row. */
	isFirst: boolean;
	/** How many rows this one stands for, when the field is too long to draw in full. */
	stands?: number;
}

/** Places fields on 32-bit rows. Splits those that cross a row boundary and shortens very long ones. */
export function layoutFields(fields: readonly HeaderField[]): Segment[] {
	const segments: Segment[] = [];
	let position = 0;

	for (const field of fields) {
		if (field.bits === null) {
			// Variable-length fields get a full row of their own.
			position = Math.ceil(position / ROW_BITS) * ROW_BITS;
		}
		const rows = Math.ceil((field.bits ?? ROW_BITS) / ROW_BITS);
		const isShortened = rows > MAX_ROWS;
		let remaining = isShortened ? SHORTENED_ROWS * ROW_BITS : (field.bits ?? ROW_BITS);
		let isFirst = true;
		while (remaining > 0) {
			const start = position % ROW_BITS;
			const bits = Math.min(remaining, ROW_BITS - start);
			segments.push({
				field,
				row: Math.floor(position / ROW_BITS),
				start,
				bits,
				isFirst,
				...(isShortened && !isFirst && { stands: rows - 1 })
			});
			position += bits;
			remaining -= bits;
			isFirst = false;
		}
	}
	return segments;
}

/** Bit offset of each field, or null once a variable-length field makes it unpredictable. */
export function fieldOffsets(fields: readonly HeaderField[]): (number | null)[] {
	let next: number | null = 0;
	return fields.map((field) => {
		const offset = next;
		next = offset === null || field.bits === null ? null : offset + field.bits;
		return offset;
	});
}

export function formatSize(field: HeaderField, locale: Locale = DEFAULT_LOCALE): string {
	if (field.bits === null) return field.size ?? translateUi(locale, 'Variable');
	return field.bits === 1 ? '1 bit' : `${field.bits} bits`;
}
