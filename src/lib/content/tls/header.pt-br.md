<!-- source: cada71539fa7 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

### Limites

| Limite | Valor | Fonte |
| -------------------------------- | -------------------------------- | ------------------------------------- |
| Conteúdo de um registro | 16.384 bytes | <Cite rfc={9846} section="5.1" /> |
| Parte criptografada de um registro | 16.640 bytes | <Cite rfc={9846} section="5.2" /> |
| Validade de um ticket | 7 dias | <Cite rfc={9846} section="4.7.1" /> |
| Registros com uma chave AES-GCM | Cerca de 24 milhões, cheios | <Cite rfc={9846} section="5.5" /> |

### Ler um registro

O TCP entrega bytes, não registros. Uma leitura pode devolver meio registro ou três de uma vez.

<Example title="Separar o stream em registros" beej={['sonofdataencap']}>
{#snippet c()}

```c [tls_record.c] src=./c/tls_record.c
```

```c [tls_record_test.c] src=./c/tls_record_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra tls_record_test.c -o tls_record_test && ./tls_record_test
```

Ele mostra:

```text src=./c/tls_record_test.out
```

A última verificação do teste é um clássico. Se você abre `https://` em uma porta que fala HTTP puro, o cliente tenta ler `HTTP/` como um registro. O OpenSSL então informa “wrong version number” (número de versão errado), o que tem pouco a ver com versões.

{/snippet}
</Example>
