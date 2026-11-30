import type { LucideIcon } from 'lucide-react';

/** Anchor ids of the page sections the navbar links to. */
export type SectionId = 'haqqimizda' | 'kabinetler' | 'mekan' | 'menyu' | 'elaqe';

export interface NavItem {
  readonly id: SectionId;
  readonly label: string;
  readonly href: `#${SectionId}`;
}

export interface BrandInfo {
  readonly name: string;
  readonly homeLabel: string;
}

export interface ProfileMenuItem {
  readonly id: string;
  readonly label: string;
  readonly description?: string;
  readonly icon: LucideIcon;
}

export interface ReservationSpaceOption {
  readonly value: string;
  readonly label: string;
}

export type ButtonVariant = 'primary' | 'ghost' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ResponsiveImage {
  readonly src: string;
  /** Optional `srcset` for higher-density / wider viewports. */
  readonly srcSet?: string;
  readonly alt: string;
}

/** Small icon + label badge, e.g. "100% Yerli məhsul". */
export interface AboutFeature {
  readonly id: string;
  readonly label: string;
  readonly icon: LucideIcon;
}

/** Card in the about-section highlight stack. */
export interface AboutHighlight {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

export interface AboutContent {
  readonly id: SectionId;
  /** Section number shown before the eyebrow, e.g. "01". */
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly philosophy: { readonly label: string; readonly text: string };
  readonly features: readonly AboutFeature[];
  readonly image: ResponsiveImage;
  readonly imageCaption: string;
  readonly highlights: readonly AboutHighlight[];
}

/** Bookable private room card in Section 02. */
export interface CabinetCard {
  readonly id: string;
  /** Chip on the photo, e.g. "Kabin #1". */
  readonly badge: string;
  /** Capacity pill on the photo, e.g. "4-6 nəfər". */
  readonly capacity: string;
  readonly title: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly image: ResponsiveImage;
}

export interface CabinetsContent {
  readonly id: SectionId;
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly ctaLabel: string;
  readonly cabinets: readonly CabinetCard[];
}

export interface HeroSlide {
  readonly id: string;
  /** Short, human-readable name announced to assistive tech, e.g. "Əsas zal". */
  readonly label: string;
  readonly image: ResponsiveImage;
}

/** Photo tile in the Section 03 venue gallery. */
export interface VenueGalleryItem {
  readonly id: string;
  readonly caption: string;
  readonly image: ResponsiveImage;
  /** `wide` spans two columns on desktop (SVG: 741×384 tile). */
  readonly size: 'wide' | 'tall' | 'standard';
}

export interface VenueContent {
  readonly id: SectionId;
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly gallery: readonly VenueGalleryItem[];
}

/** Filter keys for the Section 04 category chip bar. `all` shows every dish. */
export type MenuCategoryId = 'all' | 'hot-dishes' | 'kebab-grill' | 'breakfast' | 'tea-drinks';

export interface MenuCategory {
  readonly id: MenuCategoryId;
  readonly label: string;
}

/** Concrete dish category (every filter key except `all`). */
export type MenuDishCategoryId = Exclude<MenuCategoryId, 'all'>;

/** Dish card in the Section 04 grid (SVG: 355px wide, 208px photo, 8px radius). */
export interface MenuDish {
  readonly id: string;
  readonly category: MenuDishCategoryId;
  /** Copper label above the title, e.g. "İsti təam". */
  readonly categoryLabel: string;
  /** Muted meta on the right of the label row, e.g. "45 dəq". */
  readonly meta: string;
  readonly title: string;
  readonly description: string;
  readonly image: ResponsiveImage;
}

/** Section 04 — single editorial card describing the menu philosophy. */
export interface MenuContent {
  readonly id: SectionId;
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly body: string;
  /** Accessible name for the category chip group. */
  readonly categoriesLabel: string;
  /** First entry is the default selection. */
  readonly categories: readonly [MenuCategory, ...MenuCategory[]];
  readonly dishes: readonly MenuDish[];
  /** Label of the per-dish WhatsApp enquiry button. */
  readonly askLabel: string;
  /** Digits-only international number used for `wa.me` links. */
  readonly whatsappNumber: string;
  /** Message shown when a category has no dishes. */
  readonly emptyLabel: string;
}

/** Row in the Section 05 contact list (icon + bold label + value). */
export interface ContactDetail {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly icon: LucideIcon;
  /** Makes the value a link (`tel:`, Instagram profile, …). */
  readonly href?: string;
  /** `accent` renders the value in copper, as the phone / Instagram rows in the SVG. */
  readonly tone?: 'default' | 'accent';
}

export interface GeoCoordinates {
  readonly lat: number;
  readonly lng: number;
}

/** Right-hand card of Section 05: map preview, directions note and route CTA. */
export interface ContactLocation {
  readonly eyebrow: string;
  readonly coordinates: GeoCoordinates;
  /** Google Maps place name — used as the route destination so Maps resolves the exact listing. */
  readonly placeName: string;
  /** Google Maps "Embed a map" iframe URL (the `src` from Share → Embed a map). */
  readonly mapEmbedUrl: string;
  /** Accessible title of the embedded map iframe. */
  readonly mapTitle: string;
  readonly directions: { readonly title: string; readonly text: string };
  readonly routeCtaLabel: string;
}

/** Section 05 — "Bizimlə əlaqə". */
export interface ContactContent {
  readonly id: SectionId;
  readonly index: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
  readonly details: readonly ContactDetail[];
  readonly whatsapp: {
    readonly label: string;
    /** Digits-only international number used for `wa.me` links. */
    readonly number: string;
    /** Prefilled message for the chat. */
    readonly message: string;
  };
  readonly location: ContactLocation;
}

/** Plain text link in the footer (legal pages, etc.). */
export interface FooterLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

/** Footer "Bölmələr" entry — scrolls to an in-page section. */
export interface FooterNavLink {
  readonly id: SectionId;
  readonly label: string;
}

/** Site footer (SVG mockup: 3-column grid + legal bar). */
export interface FooterContent {
  readonly wordmark: string;
  readonly description: string;
  /** Text of the location badge under the description. */
  readonly location: string;
  readonly navTitle: string;
  readonly navLinks: readonly FooterNavLink[];
  readonly hoursTitle: string;
  readonly hours: readonly string[];
  readonly social: {
    readonly label: string;
    readonly handle: string;
    readonly href: string;
  };
  /** Copyright holder, rendered after "© {year}". */
  readonly copyrightHolder: string;
  readonly rightsNotice: string;
  readonly legalLinks: readonly FooterLink[];
}
