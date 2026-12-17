import type { Collection } from "@/lib/types";

// TODO(owner): confirm Peak Picks and Top Sellers product lists.
export const COLLECTIONS: Collection[] = [
  {
    slug: "peak-picks",
    name: "Peak Picks",
    description: "Hand-selected uniforms, officer footwear and safety gear.",
    imageSlot: "col-peak-picks",
    productSlugs: [
      "dlk-steel-toe-safety-boot",
      "private-security-uniform-for-security-guard",
      "immigration-sleeveless-v-neck-design",
      "officer-shoes-wet-look",
    ],
    unconfirmed: true,
  },
  {
    slug: "top-sellers",
    name: "Top Sellers",
    description: "Core PPE coveralls, reflective vests and disposable masks.",
    imageSlot: "col-top-sellers",
    productSlugs: [
      "fluorescent-hi-visibility-zip-front-coverall-yellow-green",
      "safety-vest-reflective-vest-orange",
      "fire-retardant-workwear-coverall",
      "sterilized-disposable-mask",
    ],
    unconfirmed: true,
  },
];
