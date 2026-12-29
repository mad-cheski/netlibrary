<script>
	import SequenceDiagram from '#lib/components/SequenceDiagram.svelte';
</script>

Before a device uses an address, it asks whether anyone else has it. This time, someone does.

<SequenceDiagram
	caption="Duplicate address detection. The question came from ::, so the answer cannot be sent back and goes to everyone."
	cites={[{ rfc: 4862, section: '5.4' }, { rfc: 4861, section: '7.2.4' }]}
	left="New device"
	right="Current owner"
	steps={[
		{ from: 'left', message: 'Is anyone using 2001:db8:0:1::10?', note: 'A [neighbor solicitation](#code-neighbor-solicitation), sent from :: because the address is not confirmed.' },
		{ from: 'right', message: 'Yes, I am', note: 'A [neighbor advertisement](#code-neighbor-advertisement) to ff02::1, the group of all devices. The new device must not use the address.' }
	]}
/>
