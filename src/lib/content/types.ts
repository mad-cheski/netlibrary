import type { BeejSection } from './beej';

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
	/** Other names that search finds, such as the English one on a translated page. */
	aliases?: string[];
}

/** One row of a flags, opcodes or message types table. */
export interface Code {
	value: string;
	name: string;
	meaning: string;
	cites: Citation[];
	deprecated?: boolean;
	/** Other names that search finds, such as the English one on a translated page. */
	aliases?: string[];
	/** Id of its row, if it does not come from the name. */
	anchor?: string;
}

export interface CodeTable {
	title: string;
	valueLabel: string;
	intro: string;
	codes: Code[];
	/** Id of its title, if it does not come from the title. */
	anchor?: string;
}

export interface Reference {
	rfc: number;
	/** What this RFC contributes to the page. */
	role: string;
}

/** A section about one subject, written in `<id>.md`. */
export interface Topic {
	id: string;
	title: string;
}

/** The header and code tables come from the data. Text in `header.md` or `codes.md` goes below them. */
export type OutlineItem = 'header' | 'codes' | Topic;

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
	/** The middle of the page, between "Concept" and "References", in the order that explains it best. */
	outline: OutlineItem[];
	headerTitle: string;
	/** Introduces the header diagram. */
	headerIntro: string;
	header: HeaderField[];
	codeSection: { title: string; tables: CodeTable[] };
	references: Reference[];
	/** Specifications published outside the RFC series. */
	otherStandards?: { name: string; note: string }[];
	/** Sections of Beej's Guide to Network Programming that help with this protocol. */
	beej?: BeejSection[];
}

export interface Protocol extends ProtocolData {
	/** Name of the content folder, used in the address of the page. */
	slug: string;
}

export type SocketId = 'stream' | 'datagram';

export interface Socket {
	id: SocketId;
	name: string;
	/** What the program passes to socket(). */
	constant: string;
	description: string;
}

/** Everything about a program except its prose. */
export interface ProgramData {
	name: string;
	summary: string;
	/** Position in the list, from the first program to read. */
	order: number;
	socket: SocketId;
	/** The layer of the first protocol, which gives the page its color. */
	layer: LayerId;
	language: 'C' | 'JavaScript';
	/** Folders of the protocols it uses, with the most important one first. */
	protocols: string[];
	/** What happens, one section for each step, and how to run it. */
	outline: Topic[];
	/** Sections of Beej's Guide to Network Programming that explain the same calls. */
	beej: BeejSection[];
}

export interface Program extends ProgramData {
	/** Name of its folder, used in the address of the page. */
	slug: string;
}
