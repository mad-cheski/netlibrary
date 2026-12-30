<!-- source: 75603ece6790 -->

<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

- **Não ponha segredos no endereço.** Ele vai parar em históricos e logs, mesmo com HTTPS. <Cite rfc={9110} section="17.9" />
- **Marque os cookies de sessão** como `Secure`, para que só viajem criptografados, e `HttpOnly`, para que scripts não consigam lê-los.
- **Envie [Strict-Transport-Security](#code-strict-transport-security).** Dali em diante o navegador vai direto para HTTPS, então ninguém consegue interceptar o redirecionamento. A primeira visita de todas ainda não fica protegida. <Cite rfc={6797} section="14.6" />
- **Dados antecipados (*early data*) podem ser repetidos** por um atacante. Aceite-os só para [métodos seguros](#table-methods), ou responda 425. <Cite rfc={8470} section="5.2" />
