// Downloads a page over TLS and prints everything the server sends.
// Usage: node https_get.mjs <host> [path] [port]
import { once } from 'node:events';
import { isIP } from 'node:net';
import { pipeline } from 'node:stream/promises';
import { connect } from 'node:tls';

/** Opens the connection and waits for the handshake. Fails if the certificate is not right. */
async function openChannel(host, port) {
	const socket = connect({
		host,
		port,
		servername: isIP(host) ? undefined : host, // tells the server which site we want
		ALPNProtocols: ['http/1.1'], // and which protocol comes next
		minVersion: 'TLSv1.2'
	});
	await once(socket, 'secureConnect');
	return socket;
}

/** The certificate of the site and the ones above it, as far as Node.js can follow them. */
function certificateChain(socket) {
	const chain = [];
	let certificate = socket.getPeerCertificate(true);
	while (certificate && !chain.includes(certificate)) {
		chain.push(certificate);
		certificate = certificate.issuerCertificate; // a root is its own issuer
	}
	return chain;
}

/** Shows what the two sides agreed on. */
function describeChannel(socket) {
	console.error(`${socket.getProtocol()}, ${socket.getCipher().standardName}`);
	for (const { subject, valid_to: end } of certificateChain(socket)) {
		console.error(`certificate: ${subject.CN ?? subject.O}, valid until ${end}`);
	}
	console.error('');
}

/** The same text as in HTTP without TLS. */
function writeRequest(host, path) {
	if (!path.startsWith('/') || /\s/.test(host + path)) throw new Error('The host or the path is not valid');
	return `GET ${path} HTTP/1.1\r\nHost: ${host}\r\nConnection: close\r\n\r\n`;
}

const [host, path = '/', port = '443'] = process.argv.slice(2);
if (!host) {
	console.error('usage: node https_get.mjs <host> [path] [port]');
	process.exit(2);
}

try {
	const request = writeRequest(host, path);
	const socket = await openChannel(host, Number(port));
	describeChannel(socket);
	socket.write(request);
	await pipeline(socket, process.stdout, { end: false });
} catch (error) {
	console.error([error.code, error.message].filter(Boolean).join(': '));
	process.exitCode = 1;
}
