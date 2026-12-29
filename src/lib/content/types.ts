import type { Component } from 'svelte';

/** Points at the exact place in an RFC that supports a statement. */
export interface Citation {
	rfc: number;
	/** Section number as printed in the RFC, e.g. "3.2.1.7". */
	section?: string;
	/** Page to link to, for older RFCs whose online copy has no anchor for the section. */
	page?: number;
}

export interface Rfc {
	number: number;
	title: string;
	published: string;
	/** Set when a newer RFC fully replaces this one. */
	replacedBy?: number;
}

export type LayerId = 'link' | 'internet' | 'transport' | 'application';

export interface Layer {
	id: LayerId;
	name: string;
	position: string;
	description: string;
}

export interface HeaderField {
	id: string;
	name: string;
	/** Label for fields too narrow to show the full name. */
	short?: string;
	/** Size in bits, or null when the size varies from packet to packet. */
	bits: number | null;
	/** Shown instead of a bit count when the size varies. */
	size?: string;
	summary: string;
	detail: string;
	cites: Citation[];
}

/** One row of a flags, opcodes or message types table. */
export interface Code {
	value: string;
	name: string;
	meaning: string;
	cites: Citation[];
	deprecated?: boolean;
}

export interface CodeTable {
	title: string;
	valueLabel: string;
	intro: string;
	codes: Code[];
}

export interface Reference {
	rfc: number;
	/** What this RFC contributes to the page. */
	role: string;
}

/** Everything about a protocol except its prose. */
export interface ProtocolData {
	/** Unfinished page: visible with `npm run dev`, left out of the published site. */
	draft?: boolean;
	name: string;
	fullName: string;
	layer: LayerId;
	/** Drawn with the striped wire of its layer: it supports the layer's main protocol. */
	companion: boolean;
	summary: string;
	facts: { label: string; value: string }[];
	headerTitle: string;
	/** Introduces the header diagram. */
	headerIntro: string;
	header: HeaderField[];
	codeSection: { title: string; tables: CodeTable[] };
	references: Reference[];
	/** Specifications published outside the RFC series. */
	otherStandards?: { name: string; note: string }[];
}

/** Markdown files every protocol must have. */
export const PROSE_SECTIONS = ['origin', 'concept', 'technical', 'diagrams'] as const;
export type ProseSection = (typeof PROSE_SECTIONS)[number];

export interface Protocol extends ProtocolData {
	/** Name of the content folder, used in the address of the page. */
	slug: string;
	prose: Record<ProseSection, Component>;
	/** From the optional `c.md`: how to work with the protocol in C. */
	c?: Component;
}
