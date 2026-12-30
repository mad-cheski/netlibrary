<!-- source: e3b899febafa -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Quatro mensagens: descoberta, oferta, pedido e confirmação. A etiqueta mostra o [estado](#table-client-states) do dispositivo depois de cada uma.

<SequenceDiagram
	caption="Um dispositivo entra na rede. O pedido também é um broadcast, para que os outros servidores saibam que suas ofertas não foram escolhidas."
	cites={[{ rfc: 2131, section: '3.1' }, { rfc: 2131, section: '4.4' }]}
	left="Dispositivo novo"
	right="Servidor DHCP"
	steps={[
		{ from: 'left', message: '[DISCOVER](#code-discover): há um servidor aí?', note: 'Um broadcast de 0.0.0.0, com o endereço MAC do dispositivo dentro.', states: ['[SELECTING](#code-selecting)'] },
		{ from: 'right', message: '[OFFER](#code-offer): você pode ficar com 192.0.2.10', note: 'Com o tempo da concessão e outras configurações. Vários servidores podem responder.', states: ['[SELECTING](#code-selecting)'] },
		{ from: 'left', message: '[REQUEST](#code-request): eu quero 192.0.2.10', note: 'O dispositivo escolheu esta oferta. Ele indica o servidor com a [opção 54](#code-server-identifier).', states: ['[REQUESTING](#code-requesting)'] },
		{ from: 'right', message: '[ACK](#code-ack): é seu por 24 horas', note: 'O dispositivo confere com o ARP se ninguém mais tem o endereço e só então o usa.', states: ['[BOUND](#code-bound)'] }
	]}
/>

<Example title="Montar uma mensagem DISCOVER" beej={['broadcast-packetshello-world']}>
{#snippet c()}

Mensagens BOOTP têm pelo menos 300 bytes. Alguns servidores e agentes de retransmissão ignoram qualquer coisa mais curta, então o resto é preenchido com zeros. <Cite rfc={1542} section="2.1" />

```c [dhcp_discover.c] src=./c/dhcp_discover.c
```

```c [dhcp_discover_test.c] src=./c/dhcp_discover_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra dhcp_discover_test.c -o dhcp_discover_test && ./dhcp_discover_test
```

Ele mostra:

```text src=./c/dhcp_discover_test.out
```

Pegue o ID da transação de `getrandom()` ou `arc4random()`. Enviar a mensagem exige alguma preparação: o socket precisa de `SO_BROADCAST`, a porta 68 normalmente exige direitos de administrador, e uma interface sem endereço pode precisar de `SO_BINDTODEVICE` no Linux ou de um raw socket. Experimente só em uma rede que você administra.

{/snippet}
</Example>

### Quando ninguém responde

O UDP não repete mensagens perdidas, então o cliente repete. Ele espera cerca de 4 segundos, depois cerca de 8, e vai dobrando o tempo até 64 segundos. Uma parte aleatória de até um segundo evita que todos os dispositivos perguntem no mesmo instante, por exemplo depois de uma queda de energia. <Cite rfc={2131} section="4.1" />

Isso vale para conseguir um endereço. Para renovar não há pressa: o dispositivo espera metade do tempo que falta até a próxima etapa, mas pelo menos 60 segundos. <Cite rfc={2131} section="4.4.5" />

Se nenhum servidor responder, muitos sistemas escolhem sozinhos um endereço que começa com **169.254**. Ele só funciona entre dispositivos no mesmo enlace. Ver um desses é sinal de que o DHCP falhou. <Cite rfc={3927} section="2.1" />

### Dois dispositivos, um endereço

Os dois lados conferem se um endereço está livre. O servidor pode tentar um ping antes da oferta, e o dispositivo pergunta com o ARP antes de começar a usar. Se alguém responder, o dispositivo envia um DECLINE e começa de novo.
