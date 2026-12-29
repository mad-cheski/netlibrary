import { concatBytes, crc32, internetChecksum, packBits } from './encode';

/**
 * A real ping, encoded byte by byte so the values and checksums on the home page are correct.
 * Addresses come from the ranges reserved for documentation (RFC 5737, RFC 9542 §2.1.4).
 */
const HOST_MAC = '00-00-5E-00-53-10';
const ROUTER_MAC = '00-00-5E-00-53-01';
const SOURCE_IP = '192.0.2.10';
const DESTINATION_IP = '198.51.100.7';

const ETHERTYPE_IPV4 = 0x0800;
const PROTOCOL_ICMP = 1;
const TYPE_ECHO = 8;
const TTL = 64;
const IDENTIFIER = 0x1c46;
const SEQUENCE = 1;
const DATA_BYTES = 56;
const IPV4_HEADER_BYTES = 20;
const ICMP_HEADER_BYTES = 8;
const TOTAL_LENGTH = IPV4_HEADER_BYTES + ICMP_HEADER_BYTES + DATA_BYTES;

const macBytes = (mac: string) => Uint8Array.from(mac.split('-'), (part) => parseInt(part, 16));
const ipBytes = (ip: string) => Uint8Array.from(ip.split('.'), Number);
const hex = (value: number, digits: number) =>
	`0x${value.toString(16).toUpperCase().padStart(digits, '0')}`;

function encodeIcmp(checksum: number): Uint8Array {
	const header = packBits([
		[TYPE_ECHO, 8],
		[0, 8],
		[checksum, 16],
		[IDENTIFIER, 16],
		[SEQUENCE, 16]
	]);
	return concatBytes(header, Uint8Array.from({ length: DATA_BYTES }, (_, i) => i));
}

function encodeIpv4Header(checksum: number): Uint8Array {
	const fixed = packBits([
		[4, 4],
		[IPV4_HEADER_BYTES / 4, 4],
		[0, 8],
		[TOTAL_LENGTH, 16],
		[0, 16],
		[0b010, 3],
		[0, 13],
		[TTL, 8],
		[PROTOCOL_ICMP, 8],
		[checksum, 16]
	]);
	return concatBytes(fixed, ipBytes(SOURCE_IP), ipBytes(DESTINATION_IP));
}

const icmpChecksum = internetChecksum(encodeIcmp(0));
const ipv4Checksum = internetChecksum(encodeIpv4Header(0));

export const pingIcmp = encodeIcmp(icmpChecksum);
export const pingIpv4Header = encodeIpv4Header(ipv4Checksum);
export const pingFrame = concatBytes(
	macBytes(ROUTER_MAC),
	macBytes(HOST_MAC),
	packBits([[ETHERTYPE_IPV4, 16]]),
	pingIpv4Header,
	pingIcmp
);

/** Display values, keyed by header field id. */
export const pingValues = {
	ethernet: {
		destination: ROUTER_MAC,
		source: HOST_MAC,
		ethertype: hex(ETHERTYPE_IPV4, 4),
		fcs: hex(crc32(pingFrame), 8)
	},
	ipv4: {
		version: '4',
		ihl: '5',
		dscp: '0',
		ecn: '0',
		'total-length': String(TOTAL_LENGTH),
		identification: '0',
		reserved: '0',
		df: '1',
		mf: '0',
		'fragment-offset': '0',
		ttl: String(TTL),
		protocol: String(PROTOCOL_ICMP),
		checksum: hex(ipv4Checksum, 4),
		source: SOURCE_IP,
		destination: DESTINATION_IP
	},
	icmp: {
		type: String(TYPE_ECHO),
		code: '0',
		checksum: hex(icmpChecksum, 4),
		identifier: hex(IDENTIFIER, 4),
		sequence: String(SEQUENCE),
		data: `${DATA_BYTES} bytes`
	}
} satisfies Record<string, Record<string, string>>;
