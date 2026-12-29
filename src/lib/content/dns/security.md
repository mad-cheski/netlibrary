<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

| Threat                                   | Protection                                              | Source                                 |
| ---------------------------------------- | ------------------------------------------------------- | -------------------------------------- |
| An attacker guesses the ID and sends a false reply first | Random ID and random source port        | <Cite rfc={5452} section="9.2" />      |
| A server or resolver changes a record    | DNSSEC: the owner of the zone signs its records         | <Cite rfc={4033} section="3.1" />      |
| Someone on the network reads the questions | DNS over TLS or over HTTPS                            | <Cite rfc={7858} section="1" /> <Cite rfc={8484} section="8.1" /> |

These do different jobs. DNSSEC proves that a record is genuine but does not hide it. <Cite rfc={4033} section="4" /> TLS and HTTPS hide the conversation with the resolver, but do not prove that the resolver tells the truth.
