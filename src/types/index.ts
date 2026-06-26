// Content structures for the NV Gallery clone.

export interface NavLink {
  label: string;
  href: string;
}

export interface CategoryCard {
  label: string;
  image: string;
  href: string;
}

export interface DiptychCard {
  title: string;
  image: string;
  href: string;
  cta?: string;
}

export interface IconicProduct {
  name: string;
  description: string;
  image: string;
  /** color swatch hex values shown as small dots */
  swatches?: string[];
}

export interface ThreeUpItem {
  title: string;
  body: string;
  image: string;
  href?: string;
}

export interface CommunityPost {
  image: string;
  handle: string;
  href: string;
}

export interface ValueItem {
  title: string;
  subtitle: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}
