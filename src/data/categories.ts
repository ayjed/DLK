import type { Category } from "@/lib/types";

export const CATEGORY_TREE: Category[] = [
  { slug: "all-products", name: "All Products" },
  {
    slug: "bags-2",
    name: "Bags",
    children: [
      { slug: "ladies-bags", name: "Ladies Fashion Bags", parentSlug: "bags-2" },
      {
        slug: "drawstring-bags",
        name: "Laptop and Conference Bags",
        parentSlug: "bags-2",
      },
      {
        slug: "luggage-bags",
        name: "Luggage Bags & Travel Bags",
        parentSlug: "bags-2",
      },
      { slug: "lunch-bags", name: "Lunch Bags", parentSlug: "bags-2" },
      { slug: "school-bags", name: "School Bags", parentSlug: "bags-2" },
      { slug: "wallets", name: "Tools Bag", parentSlug: "bags-2" },
      { slug: "other-bags", name: "Other Bags", parentSlug: "bags-2" },
    ],
  },
  {
    slug: "footwear",
    name: "Footwear",
    children: [
      {
        slug: "boots",
        name: "Boots",
        parentSlug: "footwear",
        children: [
          { slug: "desert-boots", name: "Military Boots", parentSlug: "boots" },
          { slug: "safety-boots", name: "Safety Boots", parentSlug: "boots" },
          { slug: "other-boots", name: "Other Boots", parentSlug: "boots" },
        ],
      },
      { slug: "shoe-outsole", name: "Shoe Outsole", parentSlug: "footwear" },
      {
        slug: "shoes-2",
        name: "Shoes",
        parentSlug: "footwear",
        children: [
          {
            slug: "casual-households-footwear",
            name: "Casuals & Household Footwear",
            parentSlug: "shoes-2",
          },
          { slug: "converse", name: "Converse", parentSlug: "shoes-2" },
          { slug: "cover-shoes", name: "Cover Shoes", parentSlug: "shoes-2" },
          { slug: "palms-sandals", name: "Palms & Sandals", parentSlug: "shoes-2" },
          {
            slug: "school-shoes",
            name: "School Shoes",
            parentSlug: "shoes-2",
            children: [
              {
                slug: "children-shoes",
                name: "Children Shoes",
                parentSlug: "school-shoes",
              },
            ],
          },
          { slug: "sneakers", name: "Sneakers", parentSlug: "shoes-2" },
        ],
      },
    ],
  },
  {
    slug: "garments",
    name: "Garments",
    children: [
      { slug: "school-uniforms", name: "School Uniforms", parentSlug: "garments" },
      { slug: "sportswear", name: "Sportswear", parentSlug: "garments" },
      {
        slug: "service-uniforms",
        name: "Service Uniforms",
        parentSlug: "garments",
        children: [
          {
            slug: "paramilitary-uniforms",
            name: "Paramilitary Uniforms",
            parentSlug: "service-uniforms",
          },
          {
            slug: "security-uniform",
            name: "Security Uniform",
            parentSlug: "service-uniforms",
          },
        ],
      },
      {
        slug: "occupational-wears",
        name: "Safety & Occupational Wears",
        parentSlug: "garments",
      },
      { slug: "other-garment", name: "Other Garment", parentSlug: "garments" },
    ],
  },
  { slug: "gents-ladies-fashion", name: "Gents & Ladies Fashion" },
  { slug: "hotel-industry-wears", name: "Hotel Industry Wears" },
  { slug: "others", name: "Other DLK Specials" },
  {
    slug: "personal-protective-equipment-ppe",
    name: "Personal Protective Equipment (PPE)",
    children: [
      {
        slug: "coverall-vests",
        name: "Coveralls & Vests",
        parentSlug: "personal-protective-equipment-ppe",
      },
      {
        slug: "medical-wears",
        name: "Medical Wears",
        parentSlug: "personal-protective-equipment-ppe",
      },
    ],
  },
  { slug: "face-mask", name: "Face Mask" },
];
