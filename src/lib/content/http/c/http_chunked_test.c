#include "http_chunked.c"

#include <assert.h>
#include <stdio.h>

static enum chunked_result decode(const char *data, char *content, size_t capacity)
{
	size_t written, used;
	return http_unchunk(data, strlen(data), content, capacity, &written, &used);
}

int main(void)
{
	const char *data = "7\r\nHello, \r\n"
			   "6;note=1\r\nworld!\r\n"
			   "0\r\n\r\n";
	char content[64];
	size_t written, used;

	assert(http_unchunk(data, strlen(data), content, sizeof(content), &written, &used) == CHUNKED_COMPLETE);
	printf("%.*s (%zu bytes)\n", (int)written, content, written);

	assert(used == strlen(data));

	/* No shorter piece is complete, and none is an error. */
	for (size_t length = 0; length < strlen(data); length++)
		assert(http_unchunk(data, length, content, sizeof(content), &written, &used) == CHUNKED_INCOMPLETE);

	assert(decode("5\r\nHello\r\n0\r\n\r\n", content, 4) == CHUNKED_INVALID); /* no room */
	assert(decode("FFFFFFFFFFFFFFFFF\r\n", content, 64) == CHUNKED_INVALID); /* huge */
	assert(decode("5 6\r\nHello\r\n0\r\n\r\n", content, 64) == CHUNKED_INVALID); /* 5 or 56? */
	assert(decode("-1\r\n", content, 64) == CHUNKED_INVALID);
	assert(decode("5\nHello\n0\n\n", content, 64) == CHUNKED_INVALID); /* LF alone */
	assert(decode("3\r\nHello\r\n0\r\n\r\n", content, 64) == CHUNKED_INVALID); /* wrong size */
	return 0;
}
