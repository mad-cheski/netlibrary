<script>
	import Cite from '#lib/components/Cite.svelte';
	import EncapsulationDiagram from '#lib/components/EncapsulationDiagram.svelte';
</script>

A page needs dozens of files. In HTTP/1.1, the answers on a connection come one after the other, and a slow one holds up the rest. Browsers open several connections to get around that.

<EncapsulationDiagram
	timeline
	caption="HTTP/1.1, one connection. The small file waits for the large one."
	cites={[{ rfc: 9112, section: '9.3.2' }]}
	parts={[
		{ label: 'Large image', size: 'answer 1', layer: 'application', grow: 4 },
		{ label: 'Style sheet', size: 'answer 2' }
	]}
/>

HTTP/2 cuts the answers into [frames](#header) and mixes them. The [stream identifier](#field-stream) says which request each piece belongs to.

<EncapsulationDiagram
	timeline
	caption="HTTP/2, one connection. The small file arrives first, even though it was requested second."
	cites={[{ rfc: 9113, section: '1' }, { rfc: 9113, section: '5' }]}
	parts={[
		{ label: 'Image', size: 'stream 1', layer: 'application' },
		{ label: 'Style', size: 'stream 3' },
		{ label: 'Image', size: 'stream 1', layer: 'application' },
		{ label: 'Style', size: 'stream 3' },
		{ label: 'Image', size: 'stream 1', layer: 'application', grow: 1.6 }
	]}
/>

One problem remains. TCP delivers everything in order, so a single lost packet stops **all** streams until it is sent again. HTTP/3 solves that with QUIC, which knows about streams: only the ones that lost something have to wait. <Cite rfc={9114} section="1.1" />

### What changes between versions

|                          | HTTP/1.1                | HTTP/2                 | HTTP/3                    |
| ------------------------ | ----------------------- | ---------------------- | ------------------------- |
| Carried by               | TCP, with or without TLS | TCP, in browsers always with TLS | QUIC over UDP  |
| Format                   | Text                    | Binary frames          | Binary frames             |
| Answers on one connection | One at a time, in order | Many at the same time | Many at the same time     |
| Headers                  | Repeated every time     | Compressed with HPACK  | Compressed with QPACK     |

In HTTP/2 and HTTP/3, the first line is gone. The method, the path and the site become headers with a colon in front, such as `:method` and `:authority`.
