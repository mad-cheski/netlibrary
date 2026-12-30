<!-- source: fcabaf930023 -->

<script>
	import Example from '#lib/components/Example.svelte';
</script>

É lendo o nome que um proxy manda cada conexão ao servidor certo sem descriptografar nada. O nome está na primeira mensagem, e não está criptografado, a não ser que os dois lados usem [Encrypted ClientHello](#code-encrypted-clienthello).

<Example title="Encontrar o nome do site">
{#snippet c()}

Cada parte tem o seu próprio tamanho, e um atacante controla todos eles. Aqui toda leitura passa por `take()`, que é a única função que move o ponteiro e nunca sai do bloco.

```c [tls_server_name.c] src=./c/tls_server_name.c
```

```c [tls_server_name_test.c] src=./c/tls_server_name_test.c
```

Compile e rode o teste:

```bash
cc -std=c17 -Wall -Wextra tls_server_name_test.c -o tls_server_name_test && ./tls_server_name_test
```

Ele mostra:

```text src=./c/tls_server_name_test.out
```

Um ClientHello pode ser dividido em mais de um registro. Um proxy de verdade junta os pedaços antes de chamar esta função.

{/snippet}
</Example>
