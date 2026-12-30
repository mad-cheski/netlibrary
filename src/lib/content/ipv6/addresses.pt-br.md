<!-- source: 7baa1392b40a -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

Um endereço são oito grupos de quatro dígitos hexadecimais. O mesmo endereço pode ser escrito de muitas formas, então a RFC 5952 define a forma que os programas devem mostrar. Veja 2001:0DB8:0000:0000:0000:0000:0002:0001:

| Regra | Resultado | Fonte |
| --------------------------------------------------- | --------------------- | --------------------------------------- |
| Use minúsculas | 2001:0db8:0000:0000:0000:0000:0002:0001 | <Cite rfc={5952} section="4.3" /> |
| Tire os zeros do começo de cada grupo | 2001:db8:0:0:0:0:2:1 | <Cite rfc={5952} section="4.1" /> |
| Troque a maior sequência de grupos zero por `::` | 2001:db8::2:1 | <Cite rfc={5952} section="4.2.3" /> |

`::` só pode aparecer uma vez. Nunca é usado para um único grupo. Se duas sequências têm o mesmo tamanho, ele substitui a primeira.

<Example title="Mostrar e comparar endereços" beej={['ip-addresses-part-deux', 'inet_ntopman']}>
{#snippet c()}

Dê a `inet_ntop()` um buffer de `INET6_ADDRSTRLEN` bytes. Para comparar dois endereços, compare os bytes deles: o mesmo endereço pode ser escrito de várias formas, então comparar o texto dá respostas erradas.

```c [ip6_hdr.c] src=./c/ip6_hdr.c
```

```c [ip6_hdr_test.c] src=./c/ip6_hdr_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra ip6_hdr_test.c -o ip6_hdr_test && ./ip6_hdr_test
```

Ele mostra:

```text src=./c/ip6_hdr_test.out
```

Um endereço link-local só vale em um enlace, então não basta para abrir uma conexão. Ponha o número da interface, dado por `if_nametoindex()`, em `sin6_scope_id`.

{/snippet}
</Example>

### Prefixo e identificador da interface

Uma barra dá o tamanho do prefixo, como no IPv4. Em 2001:db8:0:1::10/64, os primeiros 64 bits identificam a rede e os últimos 64 identificam a interface. Redes com dispositivos normalmente usam /64, porque o identificador é definido com 64 bits. <Cite rfc={4291} section="2.5.1" />

### Grupos na rede local

Um endereço multicast alcança todos os dispositivos de um grupo. <Cite rfc={4291} section="2.7.1" />

| Endereço | Quem escuta |
| -------------------- | --------------------------------------------- |
| ff02::1 | Todos os dispositivos do enlace |
| ff02::2 | Todos os roteadores do enlace |
| ff02::1:ffXX:XXXX | Dispositivos cujo endereço termina nesses 24 bits |

Na Ethernet, o endereço MAC de destino é 33-33 seguido dos últimos 32 bits do endereço IPv6. Um pacote para ff02::1 vai para 33-33-00-00-00-01. <Cite rfc={2464} section="7" />

### Endereços de exemplo

2001:db8::/32 é reservado para documentação, e os exemplos deste site o usam. <Cite rfc={3849} section="2" /> Desde 2024, 3fff::/20 também é reservado, para exemplos de redes maiores. <Cite rfc={9637} section="6" />
