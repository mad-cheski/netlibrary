#include "dhcp_lease.c"

#include <assert.h>
#include <stdio.h>

int main(void)
{
	struct dhcp_times day = dhcp_lease_times(86400, 0, 0);
	printf("renew after %u s, rebind after %u s, expire after %u s\n", (unsigned)day.renew,
	       (unsigned)day.rebind, (unsigned)day.expire);

	/* The server can choose other times, but only in the right order. */
	assert(dhcp_lease_times(86400, 600, 1200).renew == 600);
	assert(dhcp_lease_times(86400, 1200, 600).renew == 43200);
	assert(dhcp_lease_times(86400, 600, 90000).rebind == 75600);

	/* Each time has its own default. */
	assert(dhcp_lease_times(86400, 600, 0).renew == 600);
	assert(dhcp_lease_times(86400, 600, 0).rebind == 75600);
	assert(dhcp_lease_times(86400, 0, 50000).renew == 43200);
	assert(dhcp_lease_times(86400, 0, 50000).rebind == 50000);

	/* The largest lease that ends, and one that never does. */
	assert(dhcp_lease_times(0xfffffffe, 0, 0).rebind == 0xdffffffe);
	assert(dhcp_lease_times(DHCP_INFINITE, 0, 0).expire == DHCP_INFINITE);
	return 0;
}
