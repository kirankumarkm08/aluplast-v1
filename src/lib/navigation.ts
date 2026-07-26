export interface NavChild {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly children?: readonly NavChild[];
}

export const mainNavigation: readonly NavItem[] = [
  {
    label: "Products",
    href: "#product-range",
    children: [
      {
        label: "Casement windows",
        href: "#product-range",
        description: "IDEAL 2000 and IDEAL 4000 systems",
      },
      {
        label: "French windows",
        href: "#window-experience",
        description: "Wide, uninterrupted openings",
      },
      {
        label: "Casement doors",
        href: "#window-experience",
        description: "Indoor to outdoor transitions",
      },
      {
        label: "Colour configurator",
        href: "#customisation",
        description: "Finishes, colours and hardware",
      },
    ],
  },
  {
    label: "Added Values",
    href: "#benefits",
    children: [
      { label: "Performance and insulation", href: "#performance" },
      { label: "Light is life", href: "#light" },
      { label: "Sustainability", href: "#choice" },
    ],
  },
  { label: "Business Clients", href: "#business" },
  { label: "Company", href: "#contact" },
  { label: "Careers", href: "#footer-company" },
  { label: "Contact", href: "#consultation" },
  { label: "Virtual Showroom", href: "#projects" },
];

export const footerColumns = [
  {
    id: "footer-products",
    title: "Products",
    links: [
      { label: "Casement windows", href: "#product-range" },
      { label: "Sliding systems", href: "#window-experience" },
      { label: "smart-slide", href: "#window-experience" },
      { label: "woodec", href: "#customisation" },
      { label: "Colour configurator", href: "#customisation" },
    ],
  },
  {
    id: "footer-professionals",
    title: "For Professionals",
    links: [
      { label: "Architects", href: "#business" },
      { label: "Fabricators", href: "#business" },
      { label: "Dealers", href: "#business" },
      { label: "Builders", href: "#business" },
      { label: "Technical documents", href: "#performance" },
    ],
  },
  {
    id: "footer-company",
    title: "Company",
    links: [
      { label: "About aluplast", href: "#introduction" },
      { label: "Careers", href: "#consultation" },
      { label: "Contact", href: "#contact" },
      { label: "Sustainability", href: "#choice" },
      { label: "News", href: "#projects" },
    ],
  },
  {
    id: "footer-support",
    title: "Support",
    links: [
      { label: "Customer login", href: "#consultation" },
      { label: "Downloads", href: "#product-range" },
      { label: "FAQ", href: "#benefits" },
      { label: "Warranty", href: "#choice" },
      { label: "Privacy", href: "#contact" },
    ],
  },
] as const;
