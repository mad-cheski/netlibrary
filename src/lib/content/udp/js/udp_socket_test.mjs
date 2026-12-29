import assert from 'node:assert/strict';
import { openUdp } from './udp_socket.mjs';

const server = await openUdp();
const client = await openUdp();

const messages = ['hello', 'a longer message', 'UDP', ''];
const received = new Promise((resolve) => {
	const datagrams = [];
	server.on('message', (data, from) => {
		assert.equal(from.port, client.address().port);
		datagrams.push(data);
		if (datagrams.length === messages.length) resolve(datagrams);
	});
});

for (const message of messages) {
	client.send(message, server.address().port, '127.0.0.1');
}

// Four sends, so four events, and none of them joins or cuts a message.
for (const data of await received) {
	console.log(`${String(data.length).padStart(2)} bytes: "${data}"`);
}
client.close();
server.close();
