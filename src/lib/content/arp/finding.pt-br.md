<!-- source: 535081270e34 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

O host 192.0.2.10 quer enviar um pacote ao seu roteador, 192.0.2.1, e o cache dele está vazio.

<SequenceDiagram
	caption="Um pedido e uma resposta. Os dois lados terminam com uma entrada no cache."
	cites={[{ rfc: 826 }]}
	left="Host 192.0.2.10"
	right="Roteador 192.0.2.1"
	steps={[
		{ from: 'left', message: 'Pedido: quem tem 192.0.2.1?', note: '[Operação 1](#code-request), enviada em broadcast. Todos os dispositivos recebem, e só o dono responde.' },
		{ from: 'right', message: 'Resposta: 192.0.2.1 está em 00-00-5E-00-53-01', note: '[Operação 2](#code-reply), enviada só ao host. O roteador já guardou o endereço do host, que veio no pedido.' },
		{ from: 'left', message: 'Pacote IPv4', note: 'Agora o host pode preencher o endereço MAC de destino.' }
	]}
/>

### O que faz quem recebe

1. Confere se suporta o tipo de hardware e o tipo de protocolo.
2. Se o endereço IPv4 do remetente já está na tabela, atualiza o endereço MAC dele.
3. Confere se o endereço procurado é o seu. Se não for, para.
4. Põe o remetente na tabela, se o passo 2 não o encontrou lá.
5. Se a operação é um pedido, troca os campos do remetente e do alvo, preenche o seu próprio endereço MAC e envia a resposta.

Este é o procedimento da <Cite rfc={826} />. Nada nele verifica se o remetente diz a verdade. Qualquer dispositivo da rede pode dizer que tem qualquer endereço, e essa é a base do ataque conhecido como ARP spoofing. <Cite rfc={5227} section="5" />

<Example title="Montar um pedido e uma resposta" beej={['byte-order']}>
{#snippet c()}

Antes de responder, confira se o pacote é um pedido e se pergunta pelo seu próprio endereço. A resposta reaproveita o mesmo buffer: troque os dois lados, ponha o seu endereço MAC e mude a operação.

```c [arp.c] src=./c/arp.c
```

```c [arp_test.c] src=./c/arp_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra arp_test.c -o arp_test && ./arp_test
```

Ele mostra:

```text src=./c/arp_test.out
```

O sistema também tem uma struct para este pacote. `<netinet/if_ether.h>` declara `struct ether_arp`, que cobre todos os 28 bytes para IPv4 sobre Ethernet.

| Campo | Membro | Observação |
| ------------------- | ------------------------ | ------------------------------------------ |
| Tipo de hardware | `ea_hdr.ar_hrd` | `htons(ARPHRD_ETHER)` |
| Tipo de protocolo | `ea_hdr.ar_pro` | `htons(ETHERTYPE_IP)` |
| Tamanhos dos endereços | `ea_hdr.ar_hln`, `ar_pln` | 6 e 4 |
| Operação | `ea_hdr.ar_op` | `htons(ARPOP_REQUEST)` ou `htons(ARPOP_REPLY)` |
| MAC e IPv4 do remetente | `arp_sha`, `arp_spa` | Vetores de bytes, então não há conversão |
| MAC e IPv4 do alvo | `arp_tha`, `arp_tpa` | Vetores de bytes, então não há conversão |

Os três campos de 16 bits são enviados com o byte mais significativo primeiro, e não há espaço de sobra entre os endereços.

{/snippet}
</Example>
