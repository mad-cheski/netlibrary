<!-- source: cab4091c0b5b -->

<script>
	import Example from '#lib/components/Example.svelte';
</script>

### Ler os campos

<Example title="Onde cada campo começa" beej={['byte-order']}>
{#snippet c()}

A biblioteca do C não inclui o formato do DHCP. Um programa que lê ou escreve estas mensagens usa as posições.

| Campo | Nome na RFC | Posição | Tamanho |
| ------------------------ | --------------- | ------ | --------- |
| Operação | `op` | 0 | 1 byte |
| ID da transação | `xid` | 4 | 4 bytes |
| Flags | `flags` | 10 | 2 bytes |
| “Seu” endereço | `yiaddr` | 16 | 4 bytes |
| Endereço do agente de retransmissão | `giaddr` | 24 | 4 bytes |
| Endereço de hardware do cliente | `chaddr` | 28 | 16 bytes |
| Cookie mágico |  | 236 | 4 bytes |
| Opções | `options` | 240 | varia |

A RFC conta o cookie como os primeiros quatro bytes das opções.

{/snippet}
</Example>
