import {
  Hand,
  ShieldCheck,
  Thermometer,
  Volume2,
  Palette,
  Recycle,
  type LucideIcon,
} from "lucide-react";

export interface Benefit {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly copy: string;
  readonly icon: LucideIcon;
}

export const benefits: readonly Benefit[] = [
  {
    id: "operation",
    index: "01",
    title: "Effortless operation",
    copy: "Enhanced profile stability keeps opening and closing smooth, even after years of daily use.",
    icon: Hand,
  },
  {
    id: "security",
    index: "02",
    title: "Security",
    copy: "Multi-point locking compatibility and reinforced profile construction improve protection against forced entry.",
    icon: ShieldCheck,
  },
  {
    id: "thermal",
    index: "03",
    title: "Thermal insulation",
    copy: "Advanced chamber designs reduce heat transfer, helping maintain more comfortable indoor temperatures.",
    icon: Thermometer,
  },
  {
    id: "acoustic",
    index: "04",
    title: "Noise reduction",
    copy: "Optimised frame and glazing combinations help minimise disruptive external noise.",
    icon: Volume2,
  },
  {
    id: "design",
    index: "05",
    title: "Design freedom",
    copy: "Choose from multiple styles, finishes, colours and configurations to suit modern or traditional architecture.",
    icon: Palette,
  },
  {
    id: "sustainable",
    index: "06",
    title: "Sustainable construction",
    copy: "Energy-efficient, durable and fully recyclable profile systems designed for long service life.",
    icon: Recycle,
  },
];

export const choicePoints: readonly string[] = [
  "Suitable for renovations, refurbishments and new buildings",
  "Strong thermal-insulation potential",
  "Fully recyclable profile material",
  "Enhanced burglary-resistance options",
  "Weather-resistant and easy to maintain",
  "Improved acoustic comfort",
  "Available in varied shapes, finishes and colours",
  "Elegant designs for contemporary and classic architecture",
];

export interface Hotspot {
  readonly id: string;
  readonly title: string;
  readonly copy: string;
  /** Utility class positioning the marker over the profile illustration. */
  readonly spotClass: string;
}

export const hotspots: readonly Hotspot[] = [
  {
    id: "chambers",
    spotClass: "spot-chambers",
    title: "Multi-chamber construction",
    copy: "Separate air chambers inside the profile slow heat transfer between the outside and your interior.",
  },
  {
    id: "reinforcement",
    spotClass: "spot-reinforcement",
    title: "Reinforcement chamber",
    copy: "A dedicated central chamber houses steel reinforcement, keeping large sashes straight and stable.",
  },
  {
    id: "gaskets",
    spotClass: "spot-gaskets",
    title: "Gasket system",
    copy: "Continuous elastic seals close the joint between frame and sash against wind-driven rain and dust.",
  },
  {
    id: "glazing",
    spotClass: "spot-glazing",
    title: "Glazing depth",
    copy: "Generous rebate depth accommodates double or laminated glazing packages for thermal and acoustic comfort.",
  },
  {
    id: "drainage",
    spotClass: "spot-drainage",
    title: "Drainage path",
    copy: "Sloped internal channels guide condensation and rainwater out of the profile instead of into the wall.",
  },
  {
    id: "hardware",
    spotClass: "spot-hardware",
    title: "Locking hardware zone",
    copy: "A defined hardware groove supports multi-point locking with consistent compression around the sash.",
  },
];

export interface Finish {
  readonly id: string;
  readonly label: string;
  /** Utility class used only for the swatch preview. */
  readonly swatchClass: string;
  /** Utility class applied to the preview frame. */
  readonly frameClass: string;
  readonly note: string;
}

export const finishes: readonly Finish[] = [
  {
    id: "white",
    label: "White",
    swatchClass: "finish-white",
    frameClass: "finish-white",
    note: "Classic, bright, universally usable",
  },
  {
    id: "anthracite",
    label: "Anthracite Grey",
    swatchClass: "finish-anthracite",
    frameClass: "finish-anthracite",
    note: "Contemporary architectural contrast",
  },
  {
    id: "walnut",
    label: "Walnut",
    swatchClass: "finish-walnut",
    frameClass: "finish-walnut",
    note: "Deep warm woodgrain character",
  },
  {
    id: "golden-oak",
    label: "Golden Oak",
    swatchClass: "finish-golden-oak",
    frameClass: "finish-golden-oak",
    note: "Traditional woodgrain warmth",
  },
  {
    id: "black",
    label: "Black",
    swatchClass: "finish-black",
    frameClass: "finish-black",
    note: "Graphic, minimal sightlines",
  },
  {
    id: "custom",
    label: "Custom finish",
    swatchClass: "finish-custom",
    frameClass: "finish-custom",
    note: "Project-specific colour matching",
  },
];
