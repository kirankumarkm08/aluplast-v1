import interiorWide from "@/assets/aluplast-interior-wide.jpg";
import heroWide from "@/assets/aluplast-hero-wide.jpg";
import villa from "@/assets/project-villa.jpg";
import apartment from "@/assets/project-apartment.jpg";
import commercial from "@/assets/project-commercial.jpg";
import glazing from "@/assets/project-glazing.jpg";
import casementDoor from "@/assets/exp-casement-door.jpg";
import casementWindow from "@/assets/exp-casement-window.jpg";
import frenchWindow from "@/assets/exp-french-window.jpg";

export interface Project {
  readonly id: string;
  readonly type: string;
  readonly location: string;
  readonly system: string;
  readonly image: string;
  readonly alt: string;
  /** Grid emphasis for the editorial gallery. */
  readonly span: "tall" | "wide" | "regular";
}

export const projects: readonly Project[] = [
  {
    id: "living-room",
    type: "Living room installation",
    location: "Vadodara, Gujarat",
    system: "IDEAL 4000 casement",
    image: interiorWide.src,
    alt: "Bright living room with floor-to-ceiling white uPVC glazing opening onto a balcony",
    span: "wide",
  },
  {
    id: "villa",
    type: "Contemporary villa",
    location: "Bengaluru, Karnataka",
    system: "IDEAL 4000 casement",
    image: villa.src,
    alt: "Exterior of a contemporary white villa with large white uPVC casement windows",
    span: "tall",
  },
  {
    id: "apartment",
    type: "Renovated apartment",
    location: "Pune, Maharashtra",
    system: "IDEAL 2000 casement",
    image: apartment.src,
    alt: "Renovated apartment interior with new white uPVC casement windows opened to a treeline",
    span: "regular",
  },
  {
    id: "commercial",
    type: "Commercial building",
    location: "Ahmedabad, Gujarat",
    system: "IDEAL 4000 fixed and casement",
    image: commercial.src,
    alt: "Modern commercial building facade with a grid of white uPVC window units",
    span: "tall",
  },
  {
    id: "door",
    type: "Casement door application",
    location: "Alibaug, Maharashtra",
    system: "IDEAL 4000 casement door",
    image: casementDoor.src,
    alt: "White uPVC casement door opening from a living room onto a stone terrace",
    span: "regular",
  },
  {
    id: "glazing",
    type: "Large glazed opening",
    location: "Hyderabad, Telangana",
    system: "IDEAL 4000 with fixed lights",
    image: glazing.src,
    alt: "Large glazed opening with slim white uPVC frames overlooking a landscaped courtyard",
    span: "wide",
  },
];

export interface WindowExperience {
  readonly id: string;
  readonly label: string;
  readonly copy: string;
  readonly image: string;
  readonly alt: string;
  readonly specs: readonly { readonly label: string; readonly value: string }[];
}

export const windowExperiences: readonly WindowExperience[] = [
  {
    id: "casement-window",
    label: "Casement Window",
    copy: "Clean sightlines, excellent ventilation and dependable everyday performance.",
    image: casementWindow.src,
    alt: "Living room with a white uPVC casement window letting daylight across a wooden floor",
    specs: [
      { label: "System", value: "IDEAL 2000 / 4000" },
      { label: "Opening", value: "Inward or outward sash" },
      { label: "Best for", value: "Bedrooms, living rooms" },
    ],
  },
  {
    id: "french-window",
    label: "French Window",
    copy: "A wider uninterrupted opening that brings more daylight and visual openness.",
    image: frenchWindow.src,
    alt: "Tall white uPVC French window with two glazed leaves opening onto a garden",
    specs: [
      { label: "System", value: "IDEAL 4000" },
      { label: "Opening", value: "Two-leaf, no centre post option" },
      { label: "Best for", value: "Balconies, garden walls" },
    ],
  },
  {
    id: "casement-door",
    label: "Casement Door",
    copy: "Seamless movement between indoor and outdoor living spaces.",
    image: casementDoor.src,
    alt: "White uPVC casement door open between a living room and a paved terrace",
    specs: [
      { label: "System", value: "IDEAL 4000" },
      { label: "Opening", value: "Hinged door leaf" },
      { label: "Best for", value: "Terraces, courtyards" },
    ],
  },
];

export const lightMetrics = [
  {
    label: "Slim visible profile width",
    detail: "Narrow face widths keep the frame visually quiet.",
  },
  { label: "Increased glazed area", detail: "More glass in the same structural opening." },
  { label: "Better natural illumination", detail: "Daylight reaches deeper into the room." },
] as const;

export const introStats = [
  {
    label: "More daylight through slim profiles",
    detail: "Narrow geometries maximise the glazed area of every opening.",
  },
  {
    label: "Long-term operational stability",
    detail: "Reinforced construction keeps sashes true through years of use.",
  },
  {
    label: "Engineered for Indian weather conditions",
    detail: "Heat, monsoon rain, dust and coastal humidity in mind.",
  },
] as const;

export { heroWide };
