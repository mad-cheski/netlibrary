<!-- source: 55c448fff025 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

David C. Plummer publicou o ARP em novembro de 1982, na RFC 826. A Ethernet de 10 Mbit/s estava se espalhando e deixava muitos protocolos dividirem o mesmo cabo. Cada protocolo tinha os seus próprios endereços, e nenhum deles combinava com os 48 bits da Ethernet: o IP usava 32, o CHAOS usava 16 e o Xerox PUP usava 8. <Cite rfc={826} />

Plummer rejeitou a ideia de fazer cada máquina anunciar o seu endereço de tempos em tempos. Em uma rede com 100 estações, isso seria tráfego constante, que serviria mais para encher tabelas com entradas que ninguém precisa. O ARP só pergunta quando precisa da resposta. <Cite rfc={826} />

Em abril de 1984, o padrão para IPv4 sobre Ethernet recomendou fortemente o ARP para achar endereços. <Cite rfc={894} page={2} /> Documentos posteriores acrescentaram regras em volta dele, como a forma de detectar dois hosts com o mesmo endereço, sem mudar o formato do pacote. <Cite rfc={5227} section="1.2" />
