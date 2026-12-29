/** One protocol of a packet, from the outside in. Sizes are in bytes. */
export interface Envelope {
	header: number;
	/** Bytes after the payload. Few protocols have them. */
	trailer?: number;
}

/** Payload size of each envelope: everything inside it, down to the innermost data. */
export function payloadSizes(envelopes: readonly Envelope[], dataBytes: number): number[] {
	return envelopes.map((_, i) =>
		envelopes
			.slice(i + 1)
			.reduce((sum, { header, trailer = 0 }) => sum + header + trailer, dataBytes)
	);
}
