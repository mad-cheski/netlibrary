#include "lookup.c"

#include <assert.h>

int main(void)
{
	assert(print_addresses("192.0.2.80", "443") == 1);
	assert(print_addresses("2001:db8::80", "443") == 1);
	return 0;
}
