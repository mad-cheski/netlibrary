/** Reads exact amounts from a connection, which delivers the bytes in chunks of any size. */
export class StreamReader {
	#chunks;
	#buffered = Buffer.alloc(0);

	constructor(socket) {
		// By default, reaching the end would also stop us from sending.
		this.#chunks = socket.iterator({ destroyOnReturn: false });
	}

	/** Returns exactly length bytes, or null if the connection ended before. */
	async read(length) {
		while (this.#buffered.length < length) {
			const { value, done } = await this.#chunks.next();
			if (done) return null; // the other side sent its FIN
			this.#buffered = Buffer.concat([this.#buffered, value]);
		}
		const bytes = this.#buffered.subarray(0, length);
		this.#buffered = this.#buffered.subarray(length);
		return bytes;
	}
}
