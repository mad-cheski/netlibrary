<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

TCP comes from an idea that Vint Cerf and Bob Kahn published in May 1974: let programs talk across different networks without depending on any of them. <Cite rfc={793} page={2} /> <Cite rfc={793} page={85} /> At first, TCP also did the job of IP. The two were separated later, so that other protocols could share the lower half. <Cite rfc={9293} section="3.1" />

RFC 761 described it in January 1980. <Cite rfc={761} /> RFC 793 followed in September 1981 and remained the base specification for four decades. <Cite rfc={793} />

Over those years, fixes and additions were spread over many documents. One of the most important, **congestion control**, was designed by Van Jacobson and became mandatory in 1989. <Cite rfc={9293} section="3.8.2" /> In August 2022, RFC 9293 brought the changes to the basic specification together and replaced RFC 793. Congestion control still has documents of its own, such as RFC 5681. <Cite rfc={9293} section="1" /> <Cite rfc={5681} />
