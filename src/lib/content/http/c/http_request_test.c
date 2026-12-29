#include "http_request.c"

#include <assert.h>

int main(void)
{
	char request[256], tiny[50];
	int length = http_get(request, sizeof(request), "www.example.com", "/hello.txt");

	for (int i = 0; i < length; i++)
		if (request[i] != '\r') /* the terminal does not need it */
			putchar(request[i]);
	printf("%d bytes\n", length);

	/* Exactly 50 bytes, so there is no room for the final zero. */
	assert(http_get(tiny, sizeof(tiny), "www.example.com", "/hello.txt") == -1);

	/* An attempt to add a header. */
	assert(http_get(request, sizeof(request), "www.example.com", "/\r\nCookie:stolen") == -1);
	assert(http_get(request, sizeof(request), "www.example.com", "/two words") == -1);
	assert(http_get(request, sizeof(request), "", "/") == -1);
	return 0;
}
