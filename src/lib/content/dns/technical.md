<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Limits

| Limit                                  | Value                             | Source                                                                   |
| -------------------------------------- | --------------------------------- | ------------------------------------------------------------------------ |
| One part of a name, between two dots   | 63 bytes                          | <Cite rfc={1035} section="2.3.4" />                                      |
| A whole name inside a message          | 255 bytes, length bytes included  | <Cite rfc={1035} section="2.3.4" />                                      |
| A message over UDP, without EDNS       | 512 bytes                         | <Cite rfc={1035} section="4.2.1" />                                      |
| A message over TCP                     | 65,535 bytes                      | <Cite rfc={1035} section="4.2.2" />                                      |
| Time to live                           | 2,147,483,647 seconds             | <Cite rfc={2181} section="8" />                                          |

Upper and lower case are the same: WWW.Example.COM and www.example.com are one name. <Cite rfc={1034} section="3.1" />

### Larger messages with EDNS

The limit of 512 bytes became too small. With **EDNS**, the client adds a special record that says how many bytes it can receive over UDP. The size should not be so large that the packet is split into fragments, because those often get lost. <Cite rfc={6891} section="6.2.3" />

### Aliases

A name with a CNAME record has no other data, apart from DNSSEC records. The resolver continues with the name the alias points to, and the reply contains both records. <Cite rfc={1034} section="3.6.2" /> <Cite rfc={2181} section="10.1" />

### Security

| Threat                                   | Protection                                              | Source                                 |
| ---------------------------------------- | ------------------------------------------------------- | -------------------------------------- |
| An attacker guesses the ID and sends a false reply first | Random ID and random source port        | <Cite rfc={5452} section="9.2" />      |
| A server or resolver changes a record    | DNSSEC: the owner of the zone signs its records         | <Cite rfc={4033} section="3.1" />      |
| Someone on the network reads the questions | DNS over TLS or over HTTPS                            | <Cite rfc={7858} section="1" /> <Cite rfc={8484} section="8.1" /> |

These do different jobs. DNSSEC proves that a record is genuine but does not hide it. <Cite rfc={4033} section="4" /> TLS and HTTPS hide the conversation with the resolver, but do not prove that the resolver tells the truth.
