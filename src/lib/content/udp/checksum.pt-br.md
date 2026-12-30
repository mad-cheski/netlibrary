<!-- source: 7f5e3475059a -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

O checksum cobre o cabeçalho, os dados e um **pseudocabeçalho** tirado do IP: os dois endereços, o número do protocolo e o tamanho. Por isso, um datagrama entregue ao host errado não passa no teste. <Cite rfc={768} page={2} />

O valor zero é especial:

- **Sobre IPv4,** significa “sem checksum”. Um remetente cuja conta dá zero envia 0xFFFF no lugar, que é equivalente. <Cite rfc={768} page={2} />
- **Sobre IPv6,** não é permitido, exceto em alguns túneis, e quem recebe descarta o datagrama. <Cite rfc={8200} section="8.1" />

Um host descarta um datagrama com checksum errado sem avisar ninguém.

<Example title="Interpretar e verificar um datagrama" beej={['byte-order']}>
{#snippet c()}

O campo de tamanho vem da rede, e pode não combinar com o tamanho do pacote. O checksum precisa dos endereços do cabeçalho IPv4.

```c [udp.c] src=./c/udp.c
```

```c [udp_test.c] src=./c/udp_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra udp_test.c -o udp_test && ./udp_test
```

Ele mostra:

```text src=./c/udp_test.out
```

Para IPv6, use a [função da página do IPv6](/pt-br/protocols/ipv6#checksum) e rejeite um campo checksum igual a zero.

`<netinet/udp.h>` declara `struct udphdr`. Os nomes do BSD abaixo também funcionam no Linux.

| Campo | Membro | Como ler |
| ---------------- | ---------- | ---------------------------------------------------- |
| Porta de origem | `uh_sport` | `ntohs(uh_sport)` |
| Porta de destino | `uh_dport` | `ntohs(uh_dport)` |
| Tamanho | `uh_ulen` | `ntohs(uh_ulen)`, incluindo o cabeçalho |
| Checksum | `uh_sum` | Compare com zero antes de verificá-lo |

Você só precisa desta struct para ler pacotes crus. Um programa normal usa um socket, e o kernel cuida do cabeçalho.

{/snippet}
</Example>
