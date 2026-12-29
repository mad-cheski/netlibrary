<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

The table of known addresses makes ARP fast, but an old entry sends packets to the wrong place. Hosts follow these rules.

| Topic           | Rule                                                                 |
| --------------- | -------------------------------------------------------------------- |
| Old entries     | There must be a way to remove out-of-date entries from the cache     |
| Repeat requests | Limited, with a recommended maximum of 1 per second per destination  |
| Waiting packets | At least the latest packet should be kept until the address is found |

These come from <Cite rfc={1122} section="2.3.2.1" page={22} /> and <Cite rfc={1122} section="2.3.2.2" page={24} />.
