<!-- source: 82de6bd24590 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

A tabela de endereços conhecidos deixa o ARP rápido, mas uma entrada velha manda pacotes para o lugar errado. Os hosts seguem estas regras.

| Assunto | Regra |
| --------------- | -------------------------------------------------------------------- |
| Entradas velhas | Precisa haver um jeito de tirar da tabela as entradas desatualizadas |
| Pedidos repetidos | Limitados, com um máximo recomendado de 1 por segundo por destino |
| Pacotes à espera | Pelo menos o pacote mais recente deve ser guardado até o endereço ser encontrado |

Elas vêm da <Cite rfc={1122} section="2.3.2.1" page={22} /> e da <Cite rfc={1122} section="2.3.2.2" page={24} />.
