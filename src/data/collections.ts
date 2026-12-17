import type { Collection } from "@/lib/types";

export const COLLECTIONS: Collection[] = [
  {
    slug: "peak-picks",
    name: "Peak Picks",
    description: "Hand-selected uniforms, officer footwear and safety gear.",
    imageSlot: "col-peak-picks",
    productSlugs: [
      "safety-boots",
      "private-security-uniform-for-security-guard",
      "immigration-sleeveless-v-neck-design",
      "officer-shoes-wet-look",
    ],
  },
  {
    slug: "top-sellers",
    name: "Worksite Essentials",
    description: "Core PPE coveralls, reflective vests and disposable masks.",
    imageSlot: "col-top-sellers",
    productSlugs: [
      "fluorescent-hi-visibility-zip-front-coverall-yellow-green",
      "safety-vest-reflective-vest-orange",
      "fire-retardant-workwear-coverall",
      "sterilized-disposable-mask",
    ],
  },
];
