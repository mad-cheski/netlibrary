<script lang="ts">
	/** A short length of cable: solid for a layer's main protocol, striped for its companion. */
	let { striped = false }: { striped?: boolean } = $props();
</script>

<span class={['wire', striped && 'striped']} aria-hidden="true"></span>

<style>
	.wire {
		display: block;
		width: var(--wire-width, 100%);
		height: var(--wire-height, 0.6rem);
		border-radius: 99px;
		background: var(--wire);
	}

	.striped {
		background: repeating-linear-gradient(-55deg, var(--wire) 0 9px, var(--wire-tint) 9px 20px);
		box-shadow: inset 0 0 0 1px var(--wire);
	}
</style>
