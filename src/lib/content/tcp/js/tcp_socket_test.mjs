import assert from 'node:assert/strict';
import { once } from 'node:events';
import { connect, createServer } from 'node:net';
import { StreamReader } from './tcp_socket.mjs';

const listener = createServer({ allowHalfOpen: true }); // each side closes on its own
listener.listen(0, '127.0.0.1'); // port 0: the system picks a free one
await once(listener, 'listening');

const accepted = once(listener, 'connection');
const client = connect(listener.address().port, '127.0.0.1');
const [server] = await accepted;
const reader = new StreamReader(server);

// Two writes, but the reader sees one stream and may cut it anywhere.
client.write('hello');
client.write('world');
console.log(`first 3 bytes: ${await reader.read(3)}`);
console.log(`next 7 bytes: ${await reader.read(7)}`);

// After the client closes, there is nothing more to read. The server can still answer.
client.end();
assert.equal(await reader.read(1), null);
server.end('bye');
assert.equal(String(await new StreamReader(client).read(3)), 'bye');
listener.close();
