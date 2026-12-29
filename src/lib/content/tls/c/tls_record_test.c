#include "tls_record.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	/* An alert before the encryption starts: fatal (2), handshake failure (40). */
	const uint8_t alert[] = { 21, 0x03, 0x03, 0, 2, 2, 40 };
	struct tls_record record;

	assert(tls_read_record(alert, sizeof(alert), &record) == TLS_COMPLETE);
	printf("type %d, %zu bytes, alert %d\n", record.type, record.length, record.payload[1]);

	/* Any shorter piece needs more bytes. */
	for (size_t length = 0; length < sizeof(alert); length++)
		assert(tls_read_record(alert, length, &record) == TLS_INCOMPLETE);

	/* 0x4101 is one byte more than the limit. */
	const uint8_t too_long[] = { 23, 0x03, 0x03, 0x41, 0x01 };
	assert(tls_read_record(too_long, sizeof(too_long), &record) == TLS_INVALID);

	/* A server that answers without TLS. */
	assert(tls_read_record((const uint8_t *)"HTTP/1.1 400", 12, &record) == TLS_INVALID);
	return 0;
}
