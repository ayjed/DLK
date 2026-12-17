import type { Facility, SiteInfo } from "@/lib/types";

export const SITE_INFO: SiteInfo = {
  legalName: "DLK Clothing Signatures Limited",
  divisionOf: "DLK Resources LTD",
  description:
    "A Garment, PPE, Shoe and Outsole manufacturing company with factories located in Lugbe, Abuja.",
  address:
    "Plot A345, Emeka Nwafor Street, Near Setraco Quarters, Aco Amac Estate, Sabon Lugbe, Airport Road, Abuja.",
  phone: "+234 703 986 3757",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
  googlePlayUrl:
    "https://play.google.com/store/apps/details?id=com.shopdlk.app",
  appStoreUrl:
    "https://apps.apple.com/us/app/dlk-clothing-signatures/id1569447907",
};

export const FACILITIES: Facility[] = [
  {
    id: "lugbe-factory",
    title: "Lugbe Factory, Abuja",
    description:
      "Garment, PPE, footwear and outsole production under one roof.",
    href: "/factory",
    imageSlot: "facility-factory",
  },
  {
    id: "abuja-showroom",
    title: "Abuja Showroom",
    description:
      "TODO(owner): confirm Abuja showroom exists, address and opening hours.",
    href: "/factory#showroom",
    imageSlot: "facility-showroom",
    unconfirmed: true,
  },
  {
    id: "distribution",
    title: "Distribution",
    description:
      'TODO(owner): confirm delivery coverage before using "nationwide".',
    href: "/factory#distribution",
    imageSlot: "facility-distribution",
    unconfirmed: true,
  },
];
