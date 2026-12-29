#include "tcp_sequence.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	const uint32_t near_end = 0xfffffff0;
	const uint32_t after_wrap = near_end + 100; /* 84 */

	printf("%u + 100 = %u\n", (unsigned)near_end, (unsigned)after_wrap);

	assert(!(near_end < after_wrap)); /* the simple comparison gets it wrong */
	assert(sequence_before(near_end, after_wrap));
	assert(!sequence_before(after_wrap, near_end));
	assert(!sequence_before(near_end, near_end));

	assert(in_window(after_wrap, near_end, 101));
	assert(!in_window(after_wrap, near_end, 100));
	assert(!in_window(near_end - 1, near_end, 100)); /* old data */
	return 0;
}
