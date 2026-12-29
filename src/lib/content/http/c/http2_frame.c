#include <stdint.h>

#define HTTP2_HEADER_LEN 9

struct http2_frame {
	uint32_t length; /* of the payload, 24 bits */
	uint8_t type;
	uint8_t flags;
	uint32_t stream; /* 31 bits */
};

static struct http2_frame http2_read_frame(const uint8_t header[HTTP2_HEADER_LEN])
{
	return (struct http2_frame){
		.length = (uint32_t)header[0] << 16 | (uint32_t)header[1] << 8 | header[2],
		.type = header[3],
		.flags = header[4],
		/* The first bit is reserved, and must be ignored. */
		.stream = ((uint32_t)header[5] << 24 | (uint32_t)header[6] << 16 |
			   (uint32_t)header[7] << 8 | header[8]) & 0x7fffffff,
	};
}
