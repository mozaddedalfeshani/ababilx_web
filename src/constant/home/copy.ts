export type HomeLocale = "en" | "bn";

export type NavItem = { label: string; href: string };

export type HomeCopy = {
  nav: NavItem[];
  auth: {
    services: string;
    github: string;
  };
  hero: {
    badge: string;
    headline: string;
    headlineAccent: string;
    tagline: string;
    chatCta: string;
    workspaceCta: string;
  };
  stats: [string, string, string];
  languageEn: string;
  languageBn: string;
};

export const HOME_COPY_EN: HomeCopy = {
  nav: [],
  auth: {
    services: "Services",
    github: "GitHub",
  },
  hero: {
    badge: "AbabilX · We build software",
    headline: "Software that",
    headlineAccent: "respects people.",
    tagline:
      "AbabilX builds private, local-first software: AbabilX Chat (end-to-end encrypted messenger), AbabilX Workspace (boards for teams), and Folio Note (offline notes for people and their AI agents).",
    chatCta: "AbabilX Chat",
    workspaceCta: "AbabilX Workspace",
  },
  stats: [
    "AbabilX Chat — no email or phone number needed",
    "Folio Note — offline notes & local MCP",
    "AbabilX Workspace — for teams",
  ],
  languageEn: "English",
  languageBn: "বাংলা",
};

export const HOME_COPY_BN: HomeCopy = {
  nav: [],
  auth: {
    services: "সার্ভিসেস",
    github: "GitHub",
  },
  hero: {
    badge: "AbabilX · আমরা সফটওয়্যার বানাই",
    headline: "এমন সফটওয়্যার,",
    headlineAccent: "যা মানুষকে সম্মান করে।",
    tagline:
      "AbabilX বানায় প্রাইভেট ও লোকাল-ফার্স্ট সফটওয়্যার: AbabilX Chat (এন্ড-টু-এন্ড এনক্রিপ্টেড মেসেঞ্জার), AbabilX Workspace (টিমের কাজের টুল), আর Folio Note (মানুষ ও তাদের AI এজেন্টের জন্য অফলাইন নোট অ্যাপ)।",
    chatCta: "AbabilX Chat",
    workspaceCta: "AbabilX Workspace",
  },
  stats: [
    "AbabilX Chat — ইমেইল বা ফোন নম্বর লাগে না",
    "Folio Note — অফলাইন নোট ও লোকাল MCP",
    "AbabilX Workspace — টিমের জন্য",
  ],
  languageEn: "English",
  languageBn: "বাংলা",
};

export function getHomeCopy(locale: HomeLocale): HomeCopy {
  return locale === "bn" ? HOME_COPY_BN : HOME_COPY_EN;
}

export {
  GITHUB_ORG_URL,
  PAPER_URL,
  PLAY_STORE_URL,
  SITE_URL,
  WORKSPACE_URL,
} from "@/lib/seo";
