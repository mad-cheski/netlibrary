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

Upper and lower case are the same: WWW.Example.COM and www.example.com are one name.
