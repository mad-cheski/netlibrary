import { once } from 'node:events';
import { createServer } from 'node:http';
import { refresh } from './http_conditional.mjs';

let content = { etag: '"v1"', body: 'first version' };
let bytesSent = 0;

const server = createServer((request, response) => {
	const isCurrent = request.headers['if-none-match'] === content.etag;
	const body = isCurrent ? '' : content.body;
	bytesSent = body.length;
	response.writeHead(isCurrent ? 304 : 200, { ETag: content.etag }).end(body);
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const url = `http://127.0.0.1:${server.address().port}/logo.svg`;

const report = (copy) => console.log(`${copy.status}, ${bytesSent} bytes sent: ${copy.body}`);

let copy = await refresh(url);
report(copy);
copy = await refresh(url, copy);
report(copy);

content = { etag: '"v2"', body: 'second version' };
copy = await refresh(url, copy);
report(copy);

server.close();
server.closeAllConnections();
