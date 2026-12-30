<!-- source: d9659106d2cf -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

| Tipo | Quem recebe | Como reconhecer |
| --------- | ------------------------ | ------------------------------------- |
| Unicast | Um dispositivo | O bit mais baixo do primeiro byte é 0 |
| Multicast | Dispositivos de um grupo | O bit mais baixo do primeiro byte é 1 |
| Broadcast | Todos os dispositivos | Todos os 48 bits são 1: FF-FF-FF-FF-FF-FF |

O bit de grupo é definido na <Cite rfc={9542} section="2.1.1" />, e o endereço de broadcast para IP na <Cite rfc={894} page={2} />.

### Endereços de exemplo

Os endereços de 00-00-5E-00-53-00 a 00-00-5E-00-53-FF são reservados para documentação. Os exemplos deste site os usam. <Cite rfc={9542} section="2.1.4" />
