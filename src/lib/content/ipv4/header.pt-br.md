<!-- source: 33a57c22523a -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Conferir o cabeçalho

Ponha zero no campo checksum, some o cabeçalho como números de 16 bits em aritmética de complemento de um e inverta todos os bits do resultado. Para verificar, quem recebe soma tudo, inclusive o checksum, e espera que todos os bits sejam 1.

Os tamanhos vêm da rede, então confira-os antes de usá-los. Um host também precisa verificar o checksum e descartar o pacote se estiver errado. <Cite rfc={1122} section="3.2.1.2" page={29} />

<Example title="Interpretar um cabeçalho" beej={['byte-order']}>
{#snippet c()}

```c [ipv4.c] src=./c/ipv4.c
```

```c [ipv4_test.c] src=./c/ipv4_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra ipv4_test.c -o ipv4_test && ./ipv4_test
```

Ele mostra:

```text src=./c/ipv4_test.out
```

O sistema tem a sua própria versão desta estrutura. No Linux, `<netinet/ip.h>` declara `struct iphdr`. Campos com mais de um byte chegam na ordem de bytes da rede, então converta-os antes de usar.

| Campo | Membro | Como ler |
| ------------------------- | ----------------- | ------------------------------------------------ |
| Versão, tamanho do cabeçalho | `version`, `ihl` | O tamanho do cabeçalho em bytes é `ihl * 4` |
| DSCP e ECN | `tos` | DSCP é `tos >> 2`, ECN é `tos & 3` |
| Tamanho total | `tot_len` | `ntohs(tot_len)` |
| Flags e offset do fragmento | `frag_off` | Primeiro `ntohs()`, depois `IP_DF`, `IP_MF`, `IP_OFFMASK` |
| Tempo de vida | `ttl` | Um byte, sem conversão |
| Protocolo | `protocol` | Compare com `IPPROTO_ICMP`, `IPPROTO_TCP` |
| Checksum do cabeçalho | `check` | Some o cabeçalho cru, sem converter |
| Endereços | `saddr`, `daddr` | Passe para `inet_ntop()` sem converter |

{/snippet}
</Example>
