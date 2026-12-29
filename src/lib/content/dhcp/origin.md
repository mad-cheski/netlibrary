<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

DHCP grew out of **BOOTP**, a protocol from September 1985. Bill Croft and John Gilmore designed it for computers without a disk, which had to find out their own address and the name of the file to start from. <Cite rfc={951} section="2" />

BOOTP had no way to lend an address for a limited time. DHCP, published in October 1993, added exactly that, together with a way to deliver all the settings a device needs. It kept the format of BOOTP, so that the existing relay agents would continue to work. <Cite rfc={1531} /> <Cite rfc={2131} section="1" />

A corrected edition came out in the same month <Cite rfc={1541} />, and the current one in March 1997. <Cite rfc={2131} section="1.1" /> The old format is still visible: almost 200 bytes of every message are reserved for the names of a server and a boot file, and they are usually empty.
