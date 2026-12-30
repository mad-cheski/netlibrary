<!-- source: 26de9bb5e013 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

O DHCP nasceu do **BOOTP**, um protocolo de setembro de 1985. Bill Croft e John Gilmore o criaram para computadores sem disco, que precisavam descobrir o próprio endereço e o nome do arquivo de onde iniciar. <Cite rfc={951} section="2" />

O BOOTP não tinha como emprestar um endereço por tempo limitado. O DHCP, publicado em outubro de 1993, acrescentou exatamente isso, junto com uma forma de entregar todas as configurações de que um dispositivo precisa. Ele manteve o formato do BOOTP, para que os agentes de retransmissão já existentes continuassem funcionando. <Cite rfc={1531} /> <Cite rfc={2131} section="1" />

Uma edição corrigida saiu no mesmo mês <Cite rfc={1541} />, e a atual em março de 1997. <Cite rfc={2131} section="1.1" /> O formato antigo ainda é visível: quase 200 bytes de cada mensagem são reservados para os nomes de um servidor e de um arquivo de boot, e eles normalmente ficam vazios.
