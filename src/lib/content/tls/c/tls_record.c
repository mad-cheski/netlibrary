#include <stddef.h>
#include <stdint.h>

#define TLS_HEADER_LEN 5
#define TLS_MAX_PAYLOAD (16384 + 256)

enum tls_result { TLS_INVALID = -1, TLS_INCOMPLETE, TLS_COMPLETE };

struct tls_record {
	uint8_t type; /* 20 to 23 */
	const uint8_t *payload;
	size_t length;
};

/* Reads the record at the start of the data. TCP can deliver half a record, so ask for more
 * bytes and call again when the result is TLS_INCOMPLETE. */
static enum tls_result tls_read_record(const uint8_t *data, size_t available, struct tls_record *record)
{
	if (available < TLS_HEADER_LEN)
		return TLS_INCOMPLETE;

	size_t length = (size_t)(data[3] << 8 | data[4]);
	if (data[0] < 20 || data[0] > 23 || data[1] != 3 || length > TLS_MAX_PAYLOAD)
		return TLS_INVALID;
	if (length > available - TLS_HEADER_LEN)
		return TLS_INCOMPLETE;

	*record = (struct tls_record){ data[0], data + TLS_HEADER_LEN, length };
	return TLS_COMPLETE;
}
