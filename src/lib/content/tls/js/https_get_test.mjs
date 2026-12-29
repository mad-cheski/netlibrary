import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:https';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { httpsGet } from './https_get.mjs';

/** Creates a certificate that is valid for one name and signed only by itself. */
function createCertificate(name) {
	const folder = mkdtempSync(join(tmpdir(), 'certificate-'));
	const [key, cert] = [join(folder, 'key.pem'), join(folder, 'cert.pem')];
	try {
		execFileSync('openssl', [
			'req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1', '-subj', '/O=Test',
			'-addext', `subjectAltName=DNS:${name}`, '-keyout', key, '-out', cert
		], { stdio: 'ignore' });
		return { key: readFileSync(key), cert: readFileSync(cert) };
	} finally {
		rmSync(folder, { recursive: true });
	}
}

function answerRequest(request, response) {
	if (request.url === '/') return response.end('hello');
	if (request.url === '/cut') response.setHeader('Content-Length', 100);
	else response.removeHeader('Transfer-Encoding'); // the answer ends when the connection does
	response.write('only half', () => response.destroy());
}

async function serve(identity) {
	const server = createServer(identity, answerRequest);
	server.listen(0, '127.0.0.1');
	await once(server, 'listening');
	return { server, url: `https://localhost:${server.address().port}/` };
}

const right = createCertificate('localhost');
const wrong = createCertificate('www.example.com');
const site = await serve(right);
const impostor = await serve(wrong);
const network = { family: 4, agent: false };

// "ca" says which authorities to trust, in place of the ones that come with Node.js.
const trusted = { ...network, ca: right.cert };
const answer = await httpsGet(site.url, trusted);
console.log(`trusted: ${answer.status} ${answer.body}`);

const failure = (promise) => promise.then(() => assert.fail('it should be refused'), ({ code, message }) => code ?? message);
console.log(`unknown authority: ${await failure(httpsGet(site.url, network))}`);
console.log(`another name: ${await failure(httpsGet(impostor.url, { ...network, ca: wrong.cert }))}`);

console.log(`cut: ${await failure(httpsGet(`${site.url}cut`, trusted))}`);
console.log(`no length: ${await failure(httpsGet(`${site.url}no-length`, trusted))}`);

site.server.close();
impostor.server.close();
