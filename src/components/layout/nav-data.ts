export type NavCategory = {
  name: string;
  slug: string;
  children?: { name: string; slug: string }[];
};

export const NAV_CATEGORIES: NavCategory[] = [
  {
    name: "Footwear",
    slug: "footwear",
    children: [
      { name: "Military Boots", slug: "footwear/boots/desert-boots" },
      { name: "Safety Boots", slug: "footwear/boots/safety-boots" },
      { name: "Shoe Outsole", slug: "footwear/shoe-outsole" },
      { name: "Cover Shoes", slug: "footwear/shoes-2/cover-shoes" },
      { name: "School Shoes", slug: "footwear/shoes-2/school-shoes" },
      { name: "Sneakers", slug: "footwear/shoes-2/sneakers" },
    ],
  },
  {
    name: "PPE",
    slug: "personal-protective-equipment-ppe",
    children: [
      {
        name: "Coveralls & Vests",
        slug: "personal-protective-equipment-ppe/coverall-vests",
      },
      {
        name: "Medical Wears",
        slug: "personal-protective-equipment-ppe/medical-wears",
      },
      { name: "Face Masks", slug: "face-mask" },
    ],
  },
  {
    name: "Garments",
    slug: "garments",
    children: [
      { name: "Security Uniforms", slug: "garments/service-uniforms/security-uniform" },
      { name: "Paramilitary Uniforms", slug: "garments/service-uniforms/paramilitary-uniforms" },
      { name: "School Uniforms", slug: "garments/school-uniforms" },
      { name: "Occupational Wears", slug: "garments/occupational-wears" },
      { name: "Sportswear", slug: "garments/sportswear" },
      { name: "Hotel Industry Wears", slug: "hotel-industry-wears" },
    ],
  },
  {
    name: "Bags",
    slug: "bags-2",
    children: [
      { name: "Laptop & Conference Bags", slug: "bags-2/drawstring-bags" },
      { name: "Luggage & Travel Bags", slug: "bags-2/luggage-bags" },
      { name: "School Bags", slug: "bags-2/school-bags" },
      { name: "Ladies Fashion Bags", slug: "bags-2/ladies-bags" },
      { name: "Tools Bag", slug: "bags-2/wallets" },
    ],
  },
];

export const PRIMARY_NAV_LINKS = [
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Collections", href: "/collections/peak-picks" },
  { label: "Bulk & Custom", href: "/bulk-custom" },
  { label: "Factory", href: "/factory" },
  { label: "About", href: "/about-us" },
];
