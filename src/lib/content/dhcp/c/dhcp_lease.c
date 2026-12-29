#include <stdint.h>

#define DHCP_INFINITE 0xffffffffu

/* Seconds after the request was sent. */
struct dhcp_times {
	uint32_t renew;	 /* T1: ask the same server */
	uint32_t rebind; /* T2: ask any server */
	uint32_t expire; /* stop using the address */
};

/* The values come from options 51, 58 and 59. Use zero for an option that is not present. */
static struct dhcp_times dhcp_lease_times(uint32_t lease, uint32_t t1, uint32_t t2)
{
	if (lease == DHCP_INFINITE)
		return (struct dhcp_times){ DHCP_INFINITE, DHCP_INFINITE, DHCP_INFINITE };

	uint32_t half = lease / 2;
	uint32_t most = (uint32_t)((uint64_t)lease * 7 / 8); /* 87.5%, without overflow */

	if (t2 == 0 || t2 >= lease)
		t2 = most;
	if (t1 == 0)
		t1 = half;
	if (t1 >= t2) { /* the order makes no sense, so ignore both */
		t1 = half;
		t2 = most;
	}
	return (struct dhcp_times){ t1, t2, lease };
}
