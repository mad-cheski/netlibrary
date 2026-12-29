/** Gets a file, or confirms that the copy from an earlier call is still good. */
export async function refresh(url, copy) {
	const headers = copy?.etag ? { 'If-None-Match': copy.etag } : {};
	const response = await fetch(url, { headers });

	if (response.status === 304 && copy) return { ...copy, status: 304 };
	if (!response.ok) {
		await response.body?.cancel(); // frees the connection
		throw new Error(`${url} answered ${response.status}`);
	}
	const etag = response.headers.get('ETag');
	return { status: response.status, etag, body: await response.text() };
}
