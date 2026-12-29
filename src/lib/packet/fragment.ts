const OFFSET_UNIT_BYTES = 8;
const HEADER_BYTES = 20;

export interface Fragment {
	offsetBytes: number;
	/** Value of the fragment offset field, in units of 8 bytes. */
	offsetUnits: number;
	dataBytes: number;
	moreFragments: boolean;
}

/** Splits an option-free datagram using the example procedure in RFC 791 §3.2. */
export function fragmentDatagram(totalLength: number, mtu: number): Fragment[] {
	const unitsPerFragment = Math.floor((mtu - HEADER_BYTES) / OFFSET_UNIT_BYTES);
	if (unitsPerFragment < 1) {
		throw new Error(`An MTU of ${mtu} bytes leaves no room for data`);
	}
	const dataBytes = totalLength - HEADER_BYTES;
	const maxData = totalLength <= mtu ? dataBytes : unitsPerFragment * OFFSET_UNIT_BYTES;

	return Array.from({ length: Math.ceil(dataBytes / maxData) }, (_, i) => {
		const offsetBytes = i * maxData;
		return {
			offsetBytes,
			offsetUnits: offsetBytes / OFFSET_UNIT_BYTES,
			dataBytes: Math.min(maxData, dataBytes - offsetBytes),
			moreFragments: offsetBytes + maxData < dataBytes
		};
	});
}
