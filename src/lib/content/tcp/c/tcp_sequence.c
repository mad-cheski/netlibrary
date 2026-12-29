#include <stdbool.h>
#include <stdint.h>

/* True if a comes before b. Works across the wrap from 0xffffffff to 0, as long as the
 * two are less than 2^31 apart. */
static bool sequence_before(uint32_t a, uint32_t b)
{
	return a != b && b - a < 0x80000000u;
}

/* True if a byte is inside a window that starts at next. */
static bool in_window(uint32_t sequence, uint32_t next, uint32_t window)
{
	return sequence - next < window;
}
