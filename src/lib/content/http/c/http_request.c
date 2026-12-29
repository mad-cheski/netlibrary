#include <stdbool.h>
#include <stdio.h>

/* Printable ASCII without spaces. A line break in a path or a host name would let whoever chose
 * it add lines of their own to the request. */
static bool is_plain(const char *text)
{
	if (*text == '\0')
		return false;
	for (; *text; text++)
		if (*text <= ' ' || *text > '~')
			return false;
	return true;
}

/* Writes a GET request. Returns its length, or -1 if the input is not valid or does not fit. */
static int http_get(char *request, size_t size, const char *host, const char *path)
{
	if (!is_plain(host) || !is_plain(path) || path[0] != '/')
		return -1;
	int length = snprintf(request, size, "GET %s HTTP/1.1\r\nHost: %s\r\n\r\n", path, host);
	return length > 0 && (size_t)length < size ? length : -1;
}
