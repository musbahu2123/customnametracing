// src/config/sponsored-sites.ts
export interface SponsoredEntry {
  url: string;
  title: string;
  tagline: string;
  cta: string;
  badge: string;
}

export interface SponsoredSite {
  id: string;
  domain: string;
  entries: Record<string, SponsoredEntry>;
}

export const SPONSORED_SITES: SponsoredSite[] = [
  {
    id: "ai-resume-builder",
    domain: "resumetailorapp.com",
    entries: {
      en: {
        url: "https://www.resumetailorapp.com/ai-resume-builder",
        title: "AI Resume Builder",
        tagline: "Build an ATS-ready resume with AI in minutes",
        cta: "Build free",
        badge: "Sponsored",
      },
      pt: {
        url: "https://www.resumetailorapp.com/pt",
        title: "Gerador de Currículo com IA",
        tagline: "Crie um currículo ATS com IA em minutos",
        cta: "Criar grátis",
        badge: "Patrocinado",
      },
      es: {
        url: "https://www.resumetailorapp.com/es",
        title: "Generador de Currículum con IA",
        tagline: "Crea un currículum ATS con IA en minutos",
        cta: "Crear gratis",
        badge: "Patrocinado",
      },
      de: {
        url: "https://www.resumetailorapp.com/de",
        title: "KI-Lebenslauf-Generator",
        tagline: "Erstelle in Minuten einen ATS-fähigen Lebenslauf",
        cta: "Kostenlos erstellen",
        badge: "Gesponsert",
      },
    },
  },
  // Add more sites here. Each new site needs entries for all active locales.
];
