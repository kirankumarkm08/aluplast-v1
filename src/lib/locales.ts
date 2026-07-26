export interface Locale {
  readonly id: string;
  readonly country: string;
  readonly language: string;
  readonly flag: string;
  readonly href: string;
}

export const locales: readonly Locale[] = [
  {
    id: "ar",
    country: "Argentina",
    language: "español",
    flag: "🇦🇷",
    href: "https://www.aluplast.com.ar",
  },
  {
    id: "au",
    country: "Australasia",
    language: "english",
    flag: "🇦🇺",
    href: "https://www.aluplast.com.au",
  },
  {
    id: "cbp",
    country: "Chelsea Building Products",
    language: "",
    flag: "🇺🇸",
    href: "https://www.chelseabuildingproducts.com",
  },
  {
    id: "de",
    country: "Deutschland",
    language: "deutsch",
    flag: "🇩🇪",
    href: "https://www.aluplast.net/de",
  },
  { id: "es", country: "España", language: "español", flag: "🇪🇸", href: "https://www.aluplast.es" },
  {
    id: "gr",
    country: "Ελλάδα",
    language: "Ελληνική",
    flag: "🇬🇷",
    href: "https://www.aluplast.gr",
  },
  {
    id: "fr",
    country: "France",
    language: "français",
    flag: "🇫🇷",
    href: "https://www.aluplast.fr",
  },
  {
    id: "in",
    country: "India",
    language: "english",
    flag: "🇮🇳",
    href: "https://www.aluplast.net/in",
  },
  {
    id: "int",
    country: "International",
    language: "english",
    flag: "🇬🇧",
    href: "https://www.aluplast.net/en",
  },
  {
    id: "it",
    country: "Italia",
    language: "italiano",
    flag: "🇮🇹",
    href: "https://www.aluplast.it",
  },
  {
    id: "at",
    country: "Österreich",
    language: "deutsch",
    flag: "🇦🇹",
    href: "https://www.aluplast.at",
  },
  { id: "pl", country: "Polska", language: "polski", flag: "🇵🇱", href: "https://www.aluplast.pl" },
  { id: "uk", country: "UK", language: "english", flag: "🇬🇧", href: "https://www.aluplast.co.uk" },
  {
    id: "ua",
    country: "Ukrayina",
    language: "українська",
    flag: "🇺🇦",
    href: "https://www.aluplast.ua",
  },
  {
    id: "us",
    country: "USA",
    language: "english",
    flag: "🇺🇸",
    href: "https://www.aluplastusa.com",
  },
];

export const activeLocaleId = "in";
