#include "http_response.c"

#include <assert.h>
#include <stdio.h>

static bool has_length(const char *head)
{
	uint64_t size;
	return http_content_length(head, strlen(head), &size);
}

int main(void)
{
	const char *data = "HTTP/1.1 200 OK\r\n"
			   "content-type: text/plain\r\n"
			   "Content-Length:  14 \r\n"
			   "\r\n"
			   "Hello, world!\n";
	size_t head = http_head_length(data, strlen(data));
	struct http_text type;
	uint64_t size;

	assert(http_header(data, head, "Content-Type", &type) == 1);
	assert(http_content_length(data, head, &size));
	printf("status %d, %.*s, %llu bytes of content\n", http_status(data, head), (int)type.length,
	       type.start, (unsigned long long)size);

	/* The empty line has not arrived yet. */
	assert(http_head_length(data, head - 1) == 0);

	/* Two lengths, a length next to chunks, a sign, and a number that does not fit. */
	assert(!has_length("HTTP/1.1 200 OK\r\nContent-Length: 1\r\nContent-Length: 2\r\n\r\n"));
	assert(!has_length("HTTP/1.1 200 OK\r\nContent-Length: 1\r\nTransfer-Encoding: chunked\r\n\r\n"));
	assert(!has_length("HTTP/1.1 200 OK\r\nContent-Length: -1\r\n\r\n"));
	assert(!has_length("HTTP/1.1 200 OK\r\nContent-Length: 18446744073709551616\r\n\r\n"));
	assert(has_length("HTTP/1.1 200 OK\r\nContent-Length: 18446744073709551615\r\n\r\n"));

	/* Tricks that hide a header from one of two programs in a row. */
	assert(!has_length("HTTP/1.1 200 OK\r\nTransfer-Encoding : chunked\r\nContent-Length: 5\r\n\r\n"));
	assert(!has_length("HTTP/1.1 200 OK\r\nX: a\nTransfer-Encoding: chunked\r\nContent-Length: 5\r\n\r\n"));
	assert(!has_length("HTTP/1.1 200 OK\r\n Transfer-Encoding: chunked\r\nContent-Length: 5\r\n\r\n"));
	assert(!has_length("HTTP/1.1 200 OK\r\nContent-Length: 1\r\n 0\r\n\r\n"));

	assert(http_status("HTTP/1.1 999 No\r\n\r\n", 19) == -1);
	return 0;
}
