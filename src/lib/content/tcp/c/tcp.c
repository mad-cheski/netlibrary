#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

#define TCP_MIN_HEADER_LEN 20
#define TCP_MAX_WINDOW_SCALE 14

enum { TCP_FIN = 0x01, TCP_SYN = 0x02, TCP_RST = 0x04, TCP_PSH = 0x08, TCP_ACK = 0x10 };
enum { OPTION_END = 0, OPTION_NOP = 1, OPTION_MSS = 2, OPTION_WINDOW_SCALE = 3 };

struct tcp_header {
	uint16_t source_port;
	uint16_t destination_port;
	uint32_t sequence;
	uint32_t acknowledgment;
	size_t header_length; /* the data starts here */
	uint8_t flags;
	uint16_t window;
	uint16_t mss;	      /* zero if not present */
	uint8_t window_scale; /* zero if not present */
};

static uint16_t read_u16(const uint8_t *p)
{
	return (uint16_t)(p[0] << 8 | p[1]);
}

static uint32_t read_u32(const uint8_t *p)
{
	return (uint32_t)read_u16(p) << 16 | read_u16(p + 2);
}

static bool parse_options(const uint8_t *options, size_t length, struct tcp_header *out)
{
	while (length > 0 && options[0] != OPTION_END) {
		size_t size = 1;

		if (options[0] != OPTION_NOP) {
			if (length < 2 || options[1] < 2 || options[1] > length)
				return false;
			size = options[1];
		}
		if (options[0] == OPTION_MSS && size == 4)
			out->mss = read_u16(options + 2);
		if (options[0] == OPTION_WINDOW_SCALE && size == 3)
			out->window_scale = options[2] > TCP_MAX_WINDOW_SCALE ? TCP_MAX_WINDOW_SCALE
									       : options[2];

		options += size;
		length -= size;
	}
	return true;
}

/* Reads the header of a segment. Verify the checksum separately. */
static bool tcp_parse(const uint8_t *segment, size_t length, struct tcp_header *out)
{
	if (length < TCP_MIN_HEADER_LEN)
		return false;

	*out = (struct tcp_header){
		.source_port = read_u16(segment),
		.destination_port = read_u16(segment + 2),
		.sequence = read_u32(segment + 4),
		.acknowledgment = read_u32(segment + 8),
		.header_length = (size_t)(segment[12] >> 4) * 4,
		.flags = segment[13],
		.window = read_u16(segment + 14),
	};
	if (out->header_length < TCP_MIN_HEADER_LEN || out->header_length > length)
		return false;

	return parse_options(segment + TCP_MIN_HEADER_LEN,
			     out->header_length - TCP_MIN_HEADER_LEN, out);
}
