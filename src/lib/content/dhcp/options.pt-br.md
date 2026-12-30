<!-- source: 2274d985c7e9 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
	import Example from '#lib/components/Example.svelte';
</script>

| Parte | Tamanho | Significado |
| -------- | -------------- | ----------------------------------------------- |
| Código | 1 byte | Qual é a opção |
| Tamanho | 1 byte | Bytes do valor, sem contar estes dois |
| Valor | 0 a 255 bytes | A configuração em si |

As opções 0 (preenchimento) e 255 (fim) são um único byte, sem tamanho. <Cite rfc={2132} section="2" /> Um valor com mais de 255 bytes é dividido em várias opções com o mesmo código, e quem recebe as junta.

<Example title="Encontrar uma opção">
{#snippet c()}

O tamanho vem da rede, então cada passo confere quantos bytes restam. O preenchimento e a marca de fim não têm byte de tamanho.

```c [dhcp_option.c] src=./c/dhcp_option.c
```

```c [dhcp_option_test.c] src=./c/dhcp_option_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra dhcp_option_test.c -o dhcp_option_test && ./dhcp_option_test
```

Ele mostra:

```text src=./c/dhcp_option_test.out
```

Um cliente completo também junta opções divididas e olha a opção 52, que diz que as opções continuam nos campos `sname` e `file`.

{/snippet}
</Example>
