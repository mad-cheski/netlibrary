<!-- source: cc9fd6626134 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

O tamanho de uma opção conta unidades de 8 bytes. Um tamanho zero manteria um laço descuidado no mesmo lugar para sempre, então a RFC manda quem recebe descartar a mensagem inteira. <Cite rfc={4861} section="4.6" />

<Example title="Ler as opções">
{#snippet c()}

```c [nd_options.c] src=./c/nd_options.c
```

```c [nd_options_test.c] src=./c/nd_options_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra nd_options_test.c -o nd_options_test && ./nd_options_test
```

Ele mostra:

```text src=./c/nd_options_test.out
```

{/snippet}
</Example>

<Example title="Os nomes nos cabeçalhos do sistema" beej={['byte-order']}>
{#snippet c()}

`<netinet/icmp6.h>` declara as structs e constantes do ICMPv6. Os nomes são os mesmos no Linux, no macOS e nos BSDs.

| Campo | Membro | Observação |
| ------------------------ | ---------------------------------- | -------------------------------------------------------- |
| Tipo | `icmp6_type` | `ICMP6_ECHO_REQUEST`, `ND_NEIGHBOR_SOLICIT` |
| Código | `icmp6_code` | Para o tipo 1: `ICMP6_DST_UNREACH_NOPORT` |
| Checksum | `icmp6_cksum` | Deixe em zero ao enviar por um raw socket ICMPv6 |
| Identificador, sequência | `icmp6_id`, `icmp6_seq` | Use `htons()` e `ntohs()` |
| MTU em “packet too big” | `icmp6_mtu` | Use `ntohl()` |
| Alvo de uma solicitation | `nd_ns_target` | Em `struct nd_neighbor_solicit` |
| Flags de um advertisement | `nd_na_flags_reserved` | Teste com `ND_NA_FLAG_SOLICITED`. Não precisa de conversão |

Diferente do ICMP para IPv4, é o kernel que preenche o checksum das mensagens enviadas por um raw socket ICMPv6, porque ele depende do endereço de origem que o kernel escolhe.

{/snippet}
</Example>
