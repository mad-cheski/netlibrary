<script lang="ts">
	import type { Citation } from '#lib/content/types.ts';
	import { citationLabel, citationUrl, getRfc } from '#lib/content/rfcs.ts';

	let { rfc, section, page }: Citation = $props();

	const citation = $derived({ rfc, section, page });
</script>

<a class="cite" href={citationUrl(citation)} title={getRfc(rfc).title}>{citationLabel(citation)}</a>

<style>
	.cite {
		color: var(--ink-soft);
		font-size: 0.85em;
		white-space: nowrap;
	}

	.cite:hover {
		color: var(--ink);
	}
</style>
