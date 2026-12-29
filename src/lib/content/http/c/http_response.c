#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include <string.h>

struct http_text {
	const char *start; /* does not end with a zero */
	size_t length;
};

/* Length of the status line and headers, up to and including the empty line.
 * Zero means that they have not arrived in full yet. */
static size_t http_head_length(const char *data, size_t length)
{
	for (size_t end = 4; end <= length; end++)
		if (memcmp(data + end - 4, "\r\n\r\n", 4) == 0)
			return end;
	return 0;
}

static bool is_digit(char c)
{
	return c >= '0' && c <= '9';
}

/* Reads the code from a line such as "HTTP/1.1 200 OK". Returns -1 if it is not valid. */
static int http_status(const char *head, size_t length)
{
	if (length < 13 || memcmp(head, "HTTP/1.", 7) != 0 || !is_digit(head[7]) || head[8] != ' ' ||
	    head[9] < '1' || head[9] > '5' || !is_digit(head[10]) || !is_digit(head[11]) || head[12] != ' ')
		return -1;
	return (head[9] - '0') * 100 + (head[10] - '0') * 10 + (head[11] - '0');
}

/* False if two programs could read these headers in different ways. */
static bool http_head_is_clear(const char *head, size_t length)
{
	bool in_name = false; /* in a header, before the colon */
	size_t line = 0;

	for (size_t i = 0; i < length; i++) {
		if (head[i] == '\n' || head[i] == '\0')
			return false; /* a line feed without CR */
		if (head[i] == '\r') {
			if (i + 1 == length || head[i + 1] != '\n' || (in_name && i > line))
				return false; /* CR alone, or a line without a colon */
			line = ++i + 1;
			in_name = true;
		} else if (in_name) {
			if (head[i] == ' ' || head[i] == '\t')
				return false; /* a space before the colon, or an old way to continue a line */
			in_name = head[i] != ':';
		}
	}
	return true;
}

/* Names of headers are ASCII, and Content-Length is the same as content-length. */
static bool same_name(const char *a, const char *b, size_t length)
{
	for (size_t i = 0; i < length; i++) {
		char x = a[i] >= 'A' && a[i] <= 'Z' ? (char)(a[i] + 32) : a[i];
		char y = b[i] >= 'A' && b[i] <= 'Z' ? (char)(b[i] + 32) : b[i];
		if (x != y)
			return false;
	}
	return true;
}

/* Finds a header. Returns how many times it appears, and the value of the first one. */
static int http_header(const char *head, size_t length, const char *name, struct http_text *value)
{
	size_t name_length = strlen(name), line = 0;
	int found = 0;

	for (size_t end = 0; end + 1 < length; end++) {
		if (head[end] != '\r' || head[end + 1] != '\n')
			continue;
		if (end - line > name_length && head[line + name_length] == ':' &&
		    same_name(head + line, name, name_length) && found++ == 0) {
			const char *start = head + line + name_length + 1, *stop = head + end;
			while (start < stop && (*start == ' ' || *start == '\t'))
				start++;
			while (stop > start && (stop[-1] == ' ' || stop[-1] == '\t'))
				stop--;
			*value = (struct http_text){ start, (size_t)(stop - start) };
		}
		line = end + 2;
	}
	return found;
}

/* The size of the body, if the headers give it in a way that leaves no doubt. */
static bool http_content_length(const char *head, size_t length, uint64_t *size)
{
	struct http_text text;

	if (!http_head_is_clear(head, length) ||
	    http_header(head, length, "Transfer-Encoding", &text) != 0 ||
	    http_header(head, length, "Content-Length", &text) != 1 || text.length == 0)
		return false;
	*size = 0;
	for (size_t i = 0; i < text.length; i++) {
		if (!is_digit(text.start[i]))
			return false;
		uint64_t digit = (uint64_t)(text.start[i] - '0');
		if (*size > (UINT64_MAX - digit) / 10)
			return false;
		*size = *size * 10 + digit;
	}
	return true;
}
