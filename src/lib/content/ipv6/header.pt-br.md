<!-- source: 580222590d79 -->

<script>
	import Example from '#lib/components/Example.svelte';
</script>

### Ler os campos

Três campos dividem os primeiros 32 bits: versão, classe de tráfego e rótulo de fluxo.

<Example title="Os nomes nos cabeçalhos do sistema" beej={['byte-order', 'structs']}>
{#snippet c()}

`<netinet/ip6.h>` declara `struct ip6_hdr`. Os três primeiros campos dividem um número de 32 bits, então converta uma vez e depois separe os bits.

| Campo | Membro | Como ler |
| --------------------- | -------------------- | --------------------------------------------------- |
| Versão | `ip6_flow` | `ntohl(ip6_flow) >> 28` |
| Classe de tráfego | `ip6_flow` | `ntohl(ip6_flow) >> 20 & 0xff` |
| Rótulo de fluxo | `ip6_flow` | `ntohl(ip6_flow) & 0xfffff` |
| Tamanho do conteúdo | `ip6_plen` | `ntohs(ip6_plen)`. Some 40 para o pacote inteiro |
| Próximo cabeçalho | `ip6_nxt` | Compare com `IPPROTO_ICMPV6`, `IPPROTO_FRAGMENT` |
| Limite de saltos | `ip6_hlim` | Um byte, sem conversão |
| Endereços | `ip6_src`, `ip6_dst` | `struct in6_addr`, 16 bytes na ordem em que são enviados |

{/snippet}
</Example>
