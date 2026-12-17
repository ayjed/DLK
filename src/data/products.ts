import type { Product } from "@/lib/types";

// TODO(owner): verify category assignments and Peak Picks / Top Sellers curation.
export const SEED_PRODUCTS: Product[] = [
  {
    slug: "fluorescent-hi-visibility-zip-front-coverall-yellow-green",
    name: "Fluorescent Zip-Front Coverall",
    categorySlugs: ["coverall-vests"],
    details: [
      "Roomy fit worn over clothes",
      "360° visibility",
      "Seven pockets (two front, two hip, two chest, one rule-leg)",
      "Four-needle band joins top and bottom, safety-stitch outseams, felled inseams",
      "Side vent openings",
    ],
    images: [
      "/images/products/fluorescent-hi-visibility-zip-front-coverall-yellow-green-1.jpg",
    ],
    isNew: true,
    collections: ["top-sellers"],
  },
  {
    slug: "safety-vest-reflective-vest-orange",
    name: "Safety Vest, Reflective (Orange)",
    categorySlugs: ["coverall-vests"],
    details: ["Reflective for day and night", "Made to customer choices"],
    images: ["/images/products/safety-vest-reflective-vest-orange-1.jpg"],
    collections: ["top-sellers"],
  },
  {
    slug: "fire-retardant-workwear-coverall",
    name: "Fire Retardant Workwear Coverall",
    categorySlugs: ["coverall-vests"],
    details: [
      "100% cotton twill",
      "190 to 310 gsm",
      "Colour per requirement",
      "Logo embroidered or printed",
      "Sizes S to XXXL",
    ],
    images: ["/images/products/fire-retardant-workwear-coverall-1.jpg"],
    collections: ["top-sellers"],
  },
  {
    slug: "work-protectives-wear",
    name: "Work Protective Wear",
    categorySlugs: ["personal-protective-equipment-ppe"],
    images: ["/images/products/work-protectives-wear-1.jpg"],
  },
  {
    slug: "3-layer-beekeeping-jacket-bee-outfit-hat-ventilated-protectives-round-veil",
    name: "3-Layer Beekeeping Jacket with Round Veil",
    categorySlugs: ["personal-protective-equipment-ppe"],
    details: ["Ventilated", "Three layers"],
    images: [
      "/images/products/3-layer-beekeeping-jacket-bee-outfit-hat-ventilated-protectives-round-veil-1.jpg",
    ],
  },
  {
    slug: "disposable-hand-gloves-protect-your-hands-always",
    name: "Disposable Hand Gloves",
    categorySlugs: ["personal-protective-equipment-ppe"],
    images: [
      "/images/products/disposable-hand-gloves-protect-your-hands-always-1.jpg",
    ],
  },
  {
    slug: "sterilized-disposable-mask",
    name: "Sterilized Disposable Mask (Blue)",
    categorySlugs: ["face-mask"],
    regulatory: "NAFDAC REG. NO: A3-100274",
    images: ["/images/products/sterilized-disposable-mask-1.jpg"],
    collections: ["top-sellers"],
  },
  {
    slug: "lab-coats",
    name: "Lab Coats",
    categorySlugs: ["medical-wears"],
    images: ["/images/products/lab-coats-1.jpg"],
  },
  {
    slug: "hotel-security-guard-uniform-for-man",
    name: "Hotel Security Guard Uniform (Men)",
    categorySlugs: ["security-uniform"],
    images: ["/images/products/hotel-security-guard-uniform-for-man-1.jpg"],
  },
  {
    slug: "private-security-uniform-for-security-guard",
    name: "Private Security Guard Uniform",
    categorySlugs: ["security-uniform"],
    images: [
      "/images/products/private-security-uniform-for-security-guard-1.jpg",
    ],
    collections: ["peak-picks"],
  },
  {
    slug: "immigration-sleeveless-v-neck-design",
    name: "Immigration Sleeveless V-Neck Sweater",
    categorySlugs: ["paramilitary-uniforms"],
    details: [
      "Customised for the NIS of Nigeria",
      "V-neck, sleeveless",
      '"IMMIGRATION" on the back, NIS logo embroidered on the front',
      "50% wool, 50% acrylic",
    ],
    images: ["/images/products/immigration-sleeveless-v-neck-design-1.jpg"],
    collections: ["peak-picks"],
  },
  {
    slug: "dlk-sneakers",
    name: "DLK Sneakers",
    categorySlugs: ["sneakers"],
    images: ["/images/products/dlk-sneakers-1.jpg"],
  },
  {
    slug: "ladies-slippers",
    name: "Ladies Slippers",
    categorySlugs: ["palms-sandals"],
    images: ["/images/products/ladies-slippers-1.jpg"],
  },
  {
    slug: "adult-sandals",
    name: "Adult Sandals",
    categorySlugs: ["palms-sandals"],
    images: ["/images/products/adult-sandals-1.jpg"],
  },
  {
    slug: "men-palm",
    name: "Men's Palm Slippers",
    categorySlugs: ["palms-sandals"],
    images: ["/images/products/men-palm-1.jpg"],
  },
  {
    slug: "school-shoes-cortina-2",
    name: "School Shoes (Cortina)",
    categorySlugs: ["school-shoes"],
    images: ["/images/products/school-shoes-cortina-2-1.jpg"],
  },
  {
    slug: "dlk-crocs-shoes-for-student-2023-edition",
    name: "DLK Crocs Easy Wear Rubber Shoes",
    categorySlugs: ["school-shoes"],
    details: ["Rubber", "Back strap", "Suction grip", "Anti-slip"],
    images: [
      "/images/products/dlk-crocs-shoes-for-student-2023-edition-1.jpg",
    ],
    isNew: true,
  },
  {
    slug: "officer-shoes-wet-look",
    name: "Officer Shoes (Wet Look)",
    categorySlugs: ["cover-shoes"],
    images: ["/images/products/officer-shoes-wet-look-1.jpg"],
    collections: ["peak-picks"],
  },
  {
    slug: "mens-leather-moccasin",
    name: "Men's Leather Moccasin",
    categorySlugs: ["cover-shoes"],
    images: ["/images/products/mens-leather-moccasin-1.jpg"],
  },
  {
    slug: "shoe-outsole-2",
    name: "Shoe Outsole",
    categorySlugs: ["shoe-outsole"],
    images: ["/images/products/shoe-outsole-2-1.jpg"],
  },
  {
    slug: "affordable-ladies-bags",
    name: "Affordable Ladies Bags",
    categorySlugs: ["ladies-bags"],
    images: ["/images/products/affordable-ladies-bags-1.jpg"],
  },
  {
    slug: "affordable-ladies-bags-2",
    name: "Affordable Ladies Bags (2)",
    categorySlugs: ["ladies-bags"],
    images: ["/images/products/affordable-ladies-bags-2-1.jpg"],
  },
  {
    slug: "african-ladies-bags",
    name: "African Ladies Bags",
    categorySlugs: ["ladies-bags"],
    images: ["/images/products/african-ladies-bags-1.jpg"],
  },
  // TODO(owner): confirm Steel-Toe Safety Boot exists and its real name
  {
    slug: "dlk-steel-toe-safety-boot",
    name: "DLK Steel-Toe Safety Boot",
    categorySlugs: ["safety-boots"],
    images: ["/images/products/dlk-steel-toe-safety-boot-1.jpg"],
    collections: ["peak-picks"],
    unverified: true,
  },
  // TODO(owner): confirm Tactical Backpack exists and its real name
  {
    slug: "dlk-tactical-backpack",
    name: "DLK Tactical Backpack",
    categorySlugs: ["other-bags"],
    images: ["/images/products/dlk-tactical-backpack-1.jpg"],
    unverified: true,
  },
];
