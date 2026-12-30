<!-- source: cd0f0715e75d -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

### O que um firewall precisa deixar passar

Bloquear todo o ICMP é um hábito comum no IPv4. No IPv6, isso quebra conexões. Estas mensagens devem sempre passar **através** de um firewall, de uma rede para outra: <Cite rfc={4890} section="4.3.1" />

| Mensagem | O que quebra sem ela |
| ----------------------------------------- | ----------------------------------------------- |
| Packet too big | Pacotes grandes desaparecem, e as conexões travam |
| Destination unreachable | Os programas esperam o tempo acabar em vez de falhar na hora |
| Time exceeded, código 0 | Laços de roteamento não são relatados, e o traceroute falha |
| Parameter problem, códigos 1 e 2 | O remetente não fica sabendo que um cabeçalho não é suportado |
| Echo request e reply | Não dá para testar a conexão |

Um firewall que protege o próprio dispositivo, como o do seu computador, também precisa aceitar as mensagens do Neighbor Discovery (tipos 133 a 136) e dos grupos multicast (130 a 132 e 143). Sem elas, o IPv6 simplesmente não funciona. <Cite rfc={4890} section="4.4.1" />

### Quando um erro não pode ser enviado

Nenhum erro ICMPv6 é enviado em resposta a: <Cite rfc={4443} section="2.4" />

- outro erro ICMPv6, ou um redirect
- um pacote enviado a um endereço multicast, com duas exceções, uma delas “packet too big”
- um pacote cujo endereço de origem não identifica um único dispositivo

Todo dispositivo também precisa limitar quantos erros envia. Um erro inclui tanto do pacote original quanto couber em 1280 bytes. <Cite rfc={4443} section="2.4" />
