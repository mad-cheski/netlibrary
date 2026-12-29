<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

The Internet Protocol was designed to join separate packet-switched networks into one larger system, which its authors called a “catenet”. <Cite rfc={791} section="1.1" />

The specification was prepared for DARPA, the research agency of the US Department of Defense. RFC 760 was published in January 1980. <Cite rfc={760} page={1} /> RFC 791, edited by Jon Postel, replaced it in September 1981, and it is still the base specification of IPv4. <Cite rfc={791} />

Three later changes matter to anyone reading that document today:

- **1998:** the Type of Service byte was redefined for packet prioritization. <Cite rfc={2474} section="3" />
- **2001:** two bits of that same byte were given to congestion notification. <Cite rfc={3168} section="5" />
- **Classes A, B and C** were abandoned in favor of prefixes of any length, as in 192.0.2.0/24. <Cite rfc={4632} section="3.1" />
