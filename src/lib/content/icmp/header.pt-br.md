<!-- source: 2ab1bafce3da -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Campos que dependem do tipo

Os primeiros 4 bytes são sempre tipo, código e checksum. Os 4 seguintes mudam com a mensagem.

| Mensagem | Bytes 5 a 8 | Fonte |
| ---------------------------------- | ------------------------------------ | -------------------------------- |
| Echo request e reply | Identificador e número de sequência | <Cite rfc={792} page={14} /> |
| Destination unreachable, código 4 | 2 bytes sem uso, depois a MTU do próximo salto | <Cite rfc={1191} section="4" /> |
| Redirect | Endereço IPv4 do roteador melhor | <Cite rfc={792} page={12} /> |
| Parameter problem | Ponteiro para o byte inválido, depois 3 bytes sem uso | <Cite rfc={792} page={8} /> |
| Time exceeded | Sem uso | <Cite rfc={792} page={6} /> |

<Example title="Os nomes nos cabeçalhos do sistema" beej={['byte-order']}>
{#snippet c()}

No Linux, `<netinet/ip_icmp.h>` declara `struct icmphdr`. A segunda metade é uma union, porque o significado depende do tipo.

| Campo | Membro | Observação |
| ---------------------- | ------------------------------- | ------------------------------------------ |
| Tipo | `type` | `ICMP_ECHO`, `ICMP_ECHOREPLY`, `ICMP_TIME_EXCEEDED` |
| Código | `code` | Para o tipo 3: `ICMP_PORT_UNREACH`, `ICMP_FRAG_NEEDED` |
| Checksum | `checksum` | Cobre o cabeçalho e os dados |
| Identificador, sequência | `un.echo.id`, `un.echo.sequence` | Use `htons()` e `ntohs()` |
| MTU do próximo salto | `un.frag.mtu` | Só para o tipo 3, código 4. Use `ntohs()` |

{/snippet}
</Example>
