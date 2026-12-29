const BYTE_BITS = 8;
const WORD_MASK = 0xffff;
const CRC32_POLYNOMIAL = 0xedb88320;

/** Packs [value, bit width] pairs into bytes, most significant bit first. */
export function packBits(parts: readonly (readonly [value: number, bits: number])[]): Uint8Array {
	const bitString = parts.map(([value, bits]) => value.toString(2).padStart(bits, '0')).join('');
	if (bitString.length % BYTE_BITS !== 0) {
		throw new Error(`Fields add up to ${bitString.length} bits, which is not a whole number of bytes`);
	}
	return Uint8Array.from({ length: bitString.length / BYTE_BITS }, (_, i) =>
		parseInt(bitString.slice(i * BYTE_BITS, (i + 1) * BYTE_BITS), 2)
	);
}

/** The checksum used by IPv4 and ICMP: one's complement of the one's complement sum (RFC 791, 792). */
export function internetChecksum(bytes: Uint8Array): number {
	let sum = 0;
	for (let i = 0; i < bytes.length; i += 2) {
		sum += (bytes[i] << BYTE_BITS) | (bytes[i + 1] ?? 0);
	}
	while (sum > WORD_MASK) {
		sum = (sum & WORD_MASK) + (sum >>> 16);
	}
	return ~sum & WORD_MASK;
}

/** CRC-32 as used by the Ethernet frame check sequence. */
export function crc32(bytes: Uint8Array): number {
	let crc = 0xffffffff;
	for (const byte of bytes) {
		crc ^= byte;
		for (let bit = 0; bit < BYTE_BITS; bit++) {
			crc = crc & 1 ? (crc >>> 1) ^ CRC32_POLYNOMIAL : crc >>> 1;
		}
	}
	return ~crc >>> 0;
}

export function concatBytes(...chunks: readonly Uint8Array[]): Uint8Array {
	return Uint8Array.from(chunks.flatMap((chunk) => [...chunk]));
}
