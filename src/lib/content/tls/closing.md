<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

TLS has its own goodbye, the [close_notify](#code-close-notify) alert. Without it, a program cannot tell whether the other side finished or someone cut the TCP connection in the middle of a file. <Cite rfc={9846} section="6.1" />
