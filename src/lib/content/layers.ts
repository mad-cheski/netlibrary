import type { Layer } from './types';

/** Ordered from the wire upward. */
export const LAYERS: readonly Layer[] = [
	{
		id: 'link',
		name: 'Link',
		position: 'Layer 2',
		description: 'Delivery between devices on the same local network.'
	},
	{
		id: 'internet',
		name: 'Network',
		position: 'Layer 3',
		description: 'Delivery across networks, from the first host to the last.'
	},
	{
		id: 'transport',
		name: 'Transport',
		position: 'Layer 4',
		description: 'Delivery between programs, once a packet has reached the right host.'
	},
	{
		id: 'application',
		name: 'Application',
		position: 'Layer 7',
		description: 'Services that programs use, such as finding an address by its name.'
	}
];
