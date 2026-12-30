<!-- source: 5336bddfb25e -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

Um endereço tem 32 bits, escritos como quatro números decimais de 0 a 255. O tamanho do prefixo, depois da barra, diz quantos dos primeiros bits identificam a rede. Os bits restantes identificam o host.

| Prefixo | Endereços no bloco | Nome antigo |
| ------ | ---------------------- | -------------- |
| /8 | 16.777.216 | Classe A |
| /16 | 65.536 | Classe B |
| /24 | 256 | Classe C |
| /30    | 4                      |                |
| /32 | 1 | Um único host |

### Endereços de exemplo

192.0.2.0/24, 198.51.100.0/24 e 203.0.113.0/24 são reservados para documentação. Os exemplos deste site os usam. <Cite rfc={5737} section="3" />
