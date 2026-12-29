<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

HTTP was born with the web itself, in 1990. The first version could do one thing: ask for a document by its path. <Cite rfc={9110} section="1.2" /> Headers, other formats and more methods came as the web grew. In May 1996, HTTP/1.0 wrote down what most programs were already doing. <Cite rfc={1945} section="1.1" />

**HTTP/1.1** came in January 1997. <Cite rfc={2068} /> It was so successful that the next version took 18 years. **HTTP/2**, from May 2015, <Cite rfc={7540} /> was a response to pages that need a lot of small files: it can send many at the same time. **HTTP/3**, from June 2022, left TCP behind. <Cite rfc={9114} section="1.1" />

In the same month, the documents were reorganized. One describes what HTTP means, and it is the same for all versions. The others describe how each version travels. <Cite rfc={9110} section="1.2" />
