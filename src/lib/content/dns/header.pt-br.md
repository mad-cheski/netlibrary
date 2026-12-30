<!-- source: 9c0d7d2e0c82 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### Limites

| Limite | Valor | Fonte |
| -------------------------------------- | --------------------------------- | ------------------------------------------------------------------------ |
| Uma parte de um nome, entre dois pontos | 63 bytes | <Cite rfc={1035} section="2.3.4" /> |
| Um nome inteiro dentro de uma mensagem | 255 bytes, contando os bytes de tamanho | <Cite rfc={1035} section="2.3.4" /> |
| Uma mensagem por UDP, sem EDNS | 512 bytes | <Cite rfc={1035} section="4.2.1" /> |
| Uma mensagem por TCP | 65.535 bytes | <Cite rfc={1035} section="4.2.2" /> |
| Tempo de vida | 2.147.483.647 segundos | <Cite rfc={2181} section="8" /> |

Maiúsculas e minúsculas são iguais: WWW.Example.COM e www.example.com são o mesmo nome.
