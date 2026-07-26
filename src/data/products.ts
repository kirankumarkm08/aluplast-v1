import ideal2000 from "@/assets/product-ideal-2000.jpg";
import ideal4000 from "@/assets/product-ideal-4000.jpg";

export interface Product {
  readonly id: string;
  readonly name: string;
  readonly depth: string;
  readonly tagline: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly image: string;
  readonly alt: string;
}

export const products: readonly Product[] = [
  {
    id: "ideal-2000",
    name: "IDEAL 2000",
    depth: "60mm",
    tagline: "Clean, classic design",
    description:
      "A dependable 60mm profile system for residential windows where clean lines and consistent everyday performance matter most.",
    features: [
      "60mm profile system",
      "Clean, classic design language",
      "Suitable for residential applications",
      "Reliable insulation and weather performance",
    ],
    image: ideal2000.src,
    alt: "IDEAL 2000 white uPVC casement window unit with a 60mm profile, shown against a plain background",
  },
  {
    id: "ideal-4000",
    name: "IDEAL 4000",
    depth: "70mm",
    tagline: "Deeper frame, wider possibilities",
    description:
      "A 70mm frame depth gives more room for insulation chambers and glazing packages, supporting larger openings and modern facades.",
    features: [
      "70mm frame depth",
      "Improved thermal performance potential",
      "Flexible design options",
      "Suitable for modern residential projects",
    ],
    image: ideal4000.src,
    alt: "IDEAL 4000 white uPVC casement window with a 70mm frame depth and one sash opened",
  },
];
