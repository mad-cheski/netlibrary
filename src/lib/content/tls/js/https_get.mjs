import { get } from 'node:https';

/** An answer without a length ends when the connection does, and Node.js does not say if that was too early. */
function hasLength({ headers }) {
	return 'content-length' in headers || 'transfer-encoding' in headers;
}

/** Downloads a page. Fails if the certificate is not right, or if the answer was cut or could have been. */
export function httpsGet(url, options = {}) {
	return new Promise((resolve, reject) => {
		const request = get(url, { minVersion: 'TLSv1.2', ...options }, async (response) => {
			if (!hasLength(response)) {
				request.destroy(new Error('The answer has no length, so nobody would notice if it was cut'));
				return;
			}
			try {
				const chunks = await response.toArray();
				resolve({ status: response.statusCode, body: Buffer.concat(chunks).toString() });
			} catch (error) {
				reject(error); // the connection ended in the middle of the answer
			}
		});
		request.on('error', reject);
	});
}
