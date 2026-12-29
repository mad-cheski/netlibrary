import type { SectionLink } from '#lib/content/sections.ts';
import type { LayerId } from '#lib/content/types.ts';

export interface NavItem {
	title: string;
	href: string;
	/** Gives the item its color. */
	layer: LayerId;
	/** Listed below the item while its page is open. */
	sections: SectionLink[];
}

export interface NavGroup {
	title: string;
	items: NavItem[];
}
