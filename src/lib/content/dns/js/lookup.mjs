import { lookup } from 'node:dns/promises';

/** Every address of a host, of both versions of IP. Throws an error if the name does not exist. */
export async function findAddresses(host) {
	const entries = await lookup(host, { all: true });
	return entries.map(({ family, address }) => `IPv${family} ${address}`);
}
