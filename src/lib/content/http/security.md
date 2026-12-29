<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

- **Do not put secrets in the address.** It ends up in histories and logs, even with HTTPS. <Cite rfc={9110} section="17.9" />
- **Mark session cookies** as `Secure`, so that they only travel encrypted, and `HttpOnly`, so that scripts cannot read them.
- **Send [Strict-Transport-Security](#code-strict-transport-security).** From then on the browser goes straight to HTTPS, so nobody can intercept the redirect. The very first visit is still not protected. <Cite rfc={6797} section="14.6" />
- **Early data can be repeated** by an attacker. Accept it only for [safe methods](#table-methods), or answer 425. <Cite rfc={8470} section="5.2" />
