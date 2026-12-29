<script>
	import Cite from '#lib/components/Cite.svelte';
</script>

People remember names, but packets need addresses. DNS connects the two. No single computer has the whole list. The names form a tree, and each part of the tree is kept by the servers of whoever owns it. <Cite rfc={1034} section="2.4" />

A name is read **from right to left**. In www.example.com, the end is the root, which is normally not written. Then come com, example and www. At each level, the servers know who is responsible for the next one. <Cite rfc={1034} section="3.1" /> <Cite rfc={1034} section="4.2" />

Three parts take part in a lookup: <Cite rfc={9499} section="6" />

- **The stub resolver** is a small piece of your operating system. It sends the question to a resolver and waits.
- **The recursive resolver** does the work. It is usually run by your provider, your company or a public service, and it remembers the answers.
- **The authoritative servers** hold the original records of their part of the tree.

Every record comes with a **time to live** in seconds. Until it runs out, a resolver may answer from memory. That makes DNS fast, and it is also why a change can take hours to reach everyone. <Cite rfc={1034} section="3.6" /> <Cite rfc={2181} section="8" />
