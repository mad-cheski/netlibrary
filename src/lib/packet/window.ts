/** What the sender knows at one moment, as the last byte of each kind. */
export interface SendWindow {
	confirmed: number;
	sent: number;
	/** The last byte that the receiver allows. */
	limit: number;
}

export type SegmentState = 'confirmed' | 'sent' | 'allowed' | 'waiting';

/** The state of the segment that ends with this byte. */
export function segmentState(lastByte: number, { confirmed, sent, limit }: SendWindow): SegmentState {
	if (lastByte <= confirmed) return 'confirmed';
	if (lastByte <= sent) return 'sent';
	return lastByte <= limit ? 'allowed' : 'waiting';
}
