import { execFile, execFileSync, spawn, type ChildProcess } from 'node:child_process';
import { createSocket } from 'node:dgram';
import { once } from 'node:events';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer as createTlsServer } from 'node:https';
import { createServer, type AddressInfo, type Server } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';

const run = promisify(execFile);
const PROGRAMS = fileURLToPath(new URL('../src/lib/programs', import.meta.url));
const HTTPS_GET = `${PROGRAMS}/https-get/https_get.mjs`;
const COMPILER = process.env.CC ?? 'cc';
const FLAGS = ['-std=c17', '-Wall', '-Wextra', '-Wpedantic', '-Wconversion', '-Werror'];
const SANITIZERS = ['-fsanitize=address,undefined', '-fno-sanitize-recover=all'];
const SOURCES = ['http-get/http_get', 'echo/echo_server', 'echo/echo_client', 'dns-lookup/dns_lookup', 'ping/ping'];

const output = mkdtempSync(join(tmpdir(), 'netlibrary-programs-'));
const binary = (name: string) => join(output, name);
const children: ChildProcess[] = [];

/** What the page shows below the command. */
const session = (path: string) => readFileSync(`${PROGRAMS}/${path}.txt`, 'utf8').replace(/^\$ .*\n/, '');
const failure = (program: Promise<unknown>): Promise<{ code: number; stderr: string }> =>
	program.then(() => expect.fail('it should fail'), (error) => error);

async function listen(server: Server): Promise<string> {
	server.listen(0, '127.0.0.1');
	await once(server, 'listening');
	return String((server.address() as AddressInfo).port);
}

beforeAll(async () => {
	await Promise.all(
		SOURCES.map((source) =>
			run(COMPILER, [...FLAGS, ...SANITIZERS, `${PROGRAMS}/${source}.c`, '-o', binary(source.split('/')[1])])
		)
	);
}, 60_000);

afterAll(() => {
	children.forEach((child) => child.kill());
	rmSync(output, { recursive: true });
});

describe.concurrent('HTTP GET', () => {
	const answer = session('http-get/session').replaceAll('\n', '\r\n').replace(/\r\n$/, '\n');

	test('sends the request of the page and prints the whole answer', async () => {
		let request = '';
		const server = createServer((socket) => {
			socket.on('data', (data) => {
				request += data;
				if (!request.endsWith('\r\n\r\n')) return;
				// Two pieces, as on a real network.
				socket.write(answer.slice(0, 30));
				setTimeout(() => socket.end(answer.slice(30)), 50);
			});
		});
		const port = await listen(server);

		const { stdout } = await run(binary('http_get'), ['localhost', '/hello.txt', port]);

		expect(stdout).toBe(answer);
		expect(request).toBe('GET /hello.txt HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n');
		server.close();
	});

	test('refuses a path that would add a line to the request', async () => {
		const { stderr } = await failure(run(binary('http_get'), ['localhost', '/a\r\nX: y', '1']));
		expect(stderr).toBe('the host or the path is not valid\n');
	});

	test('says when nobody answers', async () => {
		const { stderr } = await failure(run(binary('http_get'), ['127.0.0.1', '/', '1']));
		expect(stderr).toBe('nobody answered\n');
	});
});

test('the echo client gets back what it sends, and the server shows who came', async () => {
	const free = createServer();
	const port = await listen(free);
	free.close();
	await once(free, 'close');
	const server = spawn(binary('echo_server'), [port]);
	children.push(server);
	let log = '';
	server.stdout.on('data', (data) => (log += data));
	await expect.poll(() => log).toContain('waiting');

	const client = run(binary('echo_client'), [port]);
	client.child.stdin?.end('hello\nis anybody there?\n');

	expect((await client).stdout).toBe(session('echo/session_client'));
	const normalized = () => log.replace(port, '7777').replace(/client on port \d+/g, 'client on port 51514');
	await expect.poll(normalized).toBe(session('echo/session_server'));
});

describe.concurrent('DNS lookup', () => {
	const record = (type: number, data: number[]) => [0xc0, 12, 0, type, 0, 1, 0, 0, 1, 44, 0, data.length, ...data];
	/** The flags start with "reply", "full search asked for" and "full search done". */
	const reply = (question: Buffer, code: number, records: number[][]) => {
		const message = Buffer.concat([question, Buffer.from(records.flat())]);
		message.writeUInt16BE(0x8180 | code, 2);
		message.writeUInt16BE(records.length, 6);
		return message;
	};

	/** Runs the program against a server that answers with these datagrams, one list for each question received. */
	async function lookup(answers: ((question: Buffer) => Buffer[])[]) {
		const server = createSocket('udp4');
		let received = 0;
		server.on('message', (question, { port }) => {
			const datagrams = answers[Math.min(received++, answers.length - 1)](question);
			datagrams.forEach((datagram) => server.send(datagram, port, '127.0.0.1'));
		});
		server.bind(0, '127.0.0.1');
		await once(server, 'listening');
		const program = run(binary('dns_lookup'), ['127.0.0.1', 'www.example.com', String(server.address().port)]);
		return program.finally(() => server.close());
	}

	const alias = record(5, [3, 0x77, 0x65, 0x62, 0xc0, 16]);
	const addresses = [alias, record(1, [192, 0, 2, 80]), record(1, [192, 0, 2, 81])];

	test('prints every address, after an alias', async () => {
		const { stdout } = await lookup([(question) => [reply(question, 0, addresses)]]);
		expect(stdout).toBe(session('dns-lookup/session'));
	});

	test('asks again, and ignores a reply with another ID', async () => {
		const forged = (question: Buffer) => {
			const message = reply(question, 0, [record(1, [203, 0, 113, 66])]);
			message.writeUInt16BE(question.readUInt16BE(0) ^ 1, 0);
			return message;
		};
		const { stdout } = await lookup([() => [], (question) => [forged(question), reply(question, 0, addresses)]]);
		expect(stdout).toBe(session('dns-lookup/session'));
	}, 10_000);

	test('says when the name does not exist', async () => {
		const { stderr } = await failure(lookup([(question) => [reply(question, 3, [])]]));
		expect(stderr).toBe('www.example.com does not exist\n');
	});

	test('says when the name has no IPv4 address', async () => {
		const { stderr } = await failure(lookup([(question) => [reply(question, 0, [alias])]]));
		expect(stderr).toBe('www.example.com has no IPv4 address\n');
	});

	test('says when the answer does not fit in a datagram', async () => {
		const TRUNCATED = 0x0200;
		const { stderr } = await failure(lookup([(question) => [reply(question, TRUNCATED, [])]]));
		expect(stderr).toBe('the answer is too long for UDP\n');
	});

	test('refuses a port that does not exist', async () => {
		const { stderr } = await failure(run(binary('dns_lookup'), ['127.0.0.1', 'www.example.com', '70000']));
		expect(stderr).toContain('usage:');
	});

	test('refuses a reply that was cut', async () => {
		const { stderr } = await failure(lookup([(question) => [reply(question, 0, addresses).subarray(0, -3)]]));
		expect(stderr).toBe('the answer is not valid\n');
	});
});

test('ping gets four answers from this computer', async ({ skip }) => {
	const [first, last] = readFileSync('/proc/sys/net/ipv4/ping_group_range', 'utf8').split(/\s+/).map(Number);
	const group = process.getgid?.() ?? -1;
	skip(group < first || group > last, 'this group may not open ICMP sockets');

	const { stdout } = await run(binary('ping'), ['127.0.0.1']);

	const withoutTimes = (text: string) => text.replace(/\d+\.\d+ ms/g, '# ms');
	expect(withoutTimes(stdout)).toBe(withoutTimes(session('ping/session')));
}, 10_000);

describe('HTTPS GET', () => {
	const pem = (name: string) => join(output, name);
	const openssl = (...args: string[]) => execFileSync('openssl', args, { cwd: output, stdio: 'pipe' });
	const servers: Server[] = [];
	let site: string;
	let impostor: string;

	/** Starts a site with a certificate for one name, signed by the test authority. Returns its port. */
	async function serve(name: string): Promise<string> {
		const file = (extension: string) => `${name}.${extension}`;
		openssl('req', '-newkey', 'rsa:2048', '-nodes', '-subj', `/CN=${name}`, '-addext', `subjectAltName=DNS:${name}`, '-keyout', file('key'), '-out', file('csr'));
		openssl('x509', '-req', '-in', file('csr'), '-CA', 'root.pem', '-CAkey', 'root.key', '-days', '1', '-copy_extensions', 'copy', '-out', file('pem'));
		const identity = { key: readFileSync(pem(file('key'))), cert: readFileSync(pem(file('pem'))) };
		const server = createTlsServer(identity, (request, response) => {
			response.end(`${request.method} ${request.url} for ${request.headers.host}\n`);
		});
		servers.push(server);
		return listen(server);
	}

	const get = (port: string, authority?: string, host = 'localhost') =>
		run(process.execPath, [HTTPS_GET, host, '/hello.txt', port], {
			env: { ...process.env, ...(authority && { NODE_EXTRA_CA_CERTS: authority }) }
		});

	beforeAll(async () => {
		openssl('req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '2', '-subj', '/CN=Test Root', '-keyout', 'root.key', '-out', 'root.pem');
		site = await serve('localhost');
		impostor = await serve('www.example.com');
	}, 30_000);

	afterAll(() => servers.forEach((server) => server.close()));

	test('shows the chain and prints the answer', async () => {
		const { stdout, stderr } = await get(site, pem('root.pem'));

		const [version, ...certificates] = stderr.trimEnd().split('\n');
		expect(version).toMatch(/^TLSv1\.3, TLS_\w+$/);
		expect(certificates.map((line) => line.replace(/until .*/, ''))).toEqual([
			'certificate: localhost, valid ',
			'certificate: Test Root, valid '
		]);
		expect(stdout).toMatch(/^HTTP\/1\.1 200 OK\r\n/);
		expect(stdout).toContain('GET /hello.txt for localhost\n');
	});

	test('checks the certificate for an IP address as well', async () => {
		const { stderr } = await failure(get(site, pem('root.pem'), '127.0.0.1'));
		expect(stderr).toContain('ERR_TLS_CERT_ALTNAME_INVALID');
	});

	test('refuses an authority that nobody trusts', async () => {
		expect((await failure(get(site))).stderr).toContain('UNABLE_TO_VERIFY_LEAF_SIGNATURE');
	});

	test('refuses a certificate for another name', async () => {
		expect((await failure(get(impostor, pem('root.pem')))).stderr).toContain('ERR_TLS_CERT_ALTNAME_INVALID');
	});
});
