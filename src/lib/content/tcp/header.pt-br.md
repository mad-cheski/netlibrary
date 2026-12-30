<!-- source: 0823fe091fad -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Ler um cabeçalho

O offset dos dados e o tamanho de cada opção vêm da rede. Uma opção com tamanho zero prenderia um laço descuidado. Uma escala de janela acima de 14 precisa ser tratada como 14. <Cite rfc={7323} section="2.3" />

<Example title="Interpretar um cabeçalho com opções" beej={['byte-order']}>
{#snippet c()}

```c [tcp.c] src=./c/tcp.c
```

```c [tcp_test.c] src=./c/tcp_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra tcp_test.c -o tcp_test && ./tcp_test
```

Ele mostra:

```text src=./c/tcp_test.out
```

O sistema tem a sua própria versão desta estrutura. `<netinet/tcp.h>` declara `struct tcphdr`. Os nomes do BSD abaixo também funcionam no Linux, desde que `_DEFAULT_SOURCE` esteja definido.

| Campo | Membro | Como ler |
| ----------------------- | ---------------------- | --------------------------------------------------- |
| Portas | `th_sport`, `th_dport` | `ntohs()` |
| Número de sequência | `th_seq` | `ntohl(th_seq)` |
| Número de confirmação | `th_ack` | `ntohl(th_ack)`, só se `TH_ACK` estiver ligada |
| Offset dos dados | `th_off` | O tamanho do cabeçalho em bytes é `th_off * 4` |
| Flags | `th_flags` | Um byte: `th_flags & TH_SYN` |
| Janela | `th_win` | `ntohs(th_win)`, depois aplique a escala de janela, exceto em um SYN |
| Checksum | `th_sum` | Cobre o pseudocabeçalho, o cabeçalho e os dados |

{/snippet}
</Example>
