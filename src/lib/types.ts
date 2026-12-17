export type Category = {
  slug: string;
  name: string;
  parentSlug?: string;
  children?: Category[];
};

export type CollectionSlug = "peak-picks" | "top-sellers";

export type Product = {
  slug: string;
  name: string;
  categorySlugs: string[];
  summary?: string;
  details?: string[];
  regulatory?: string;
  images: string[];
  priceNgn?: number;
  isNew?: boolean;
  collections?: CollectionSlug[];
  unverified?: boolean;
};

export type Collection = {
  slug: CollectionSlug;
  name: string;
  description: string;
  imageSlot: string;
  productSlugs: string[];
  unconfirmed?: boolean;
};

export type Facility = {
  id: string;
  title: string;
  description: string;
  href: string;
  imageSlot: string;
  unconfirmed?: boolean;
};

export type PressPost = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string;
};

export type SiteInfo = {
  legalName: string;
  divisionOf: string;
  description: string;
  address: string;
  phone: string;
  email?: string;
  googlePlayUrl: string;
  appStoreUrl: string;
};
