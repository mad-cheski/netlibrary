#include <stddef.h>
#include <string.h>

enum chunked_result { CHUNKED_INVALID = -1, CHUNKED_INCOMPLETE, CHUNKED_COMPLETE };

static int hex_value(char c)
{
	if (c >= '0' && c <= '9')
		return c - '0';
	if (c >= 'a' && c <= 'f')
		return c - 'a' + 10;
	if (c >= 'A' && c <= 'F')
		return c - 'A' + 10;
	return -1;
}

/* Finds the end of the line that starts at a position. The result is the length without CR LF. */
static enum chunked_result line_length(const char *data, size_t length, size_t start, size_t *line)
{
	for (size_t i = start; i < length; i++) {
		if (data[i] == '\n')
			return CHUNKED_INVALID; /* not preceded by CR */
		if (data[i] != '\r')
			continue;
		if (i + 1 == length)
			return CHUNKED_INCOMPLETE;
		*line = i - start;
		return data[i + 1] == '\n' ? CHUNKED_COMPLETE : CHUNKED_INVALID;
	}
	return CHUNKED_INCOMPLETE;
}

/* Joins the chunks of a body. Data that does not fit in the output counts as invalid.
 * When the result is CHUNKED_COMPLETE, "used" says where the next message starts. */
static enum chunked_result http_unchunk(const char *data, size_t length, char *content, size_t capacity,
					size_t *written, size_t *used)
{
	size_t at = 0, line;
	*written = 0;

	for (;;) {
		enum chunked_result result = line_length(data, length, at, &line);
		if (result != CHUNKED_COMPLETE)
			return result;

		size_t size = 0, digits = 0;
		while (digits < line && hex_value(data[at + digits]) >= 0)
			size = size << 4 | (size_t)hex_value(data[at + digits++]);
		if (digits == 0 || digits > 7) /* seven digits fit in any size_t of 32 bits */
			return CHUNKED_INVALID;
		size_t next = at + digits;
		while (data[next] == ' ' || data[next] == '\t') /* stops at the CR at the latest */
			next++;
		if (next != at + line && data[next] != ';') /* extensions, such as ";name=1", are ignored */
			return CHUNKED_INVALID;
		at += line + 2;
		if (size == 0)
			break;

		if (size > capacity - *written)
			return CHUNKED_INVALID;
		if (length - at < size + 2)
			return CHUNKED_INCOMPLETE;
		if (memcmp(data + at + size, "\r\n", 2) != 0)
			return CHUNKED_INVALID;
		memcpy(content + *written, data + at, size);
		*written += size;
		at += size + 2;
	}

	do { /* trailers, which are headers sent at the end, up to an empty line */
		enum chunked_result result = line_length(data, length, at, &line);
		if (result != CHUNKED_COMPLETE)
			return result;
		at += line + 2;
	} while (line > 0);
	*used = at;
	return CHUNKED_COMPLETE;
}
