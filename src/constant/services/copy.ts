import type { HomeLocale } from "@/constant/home/copy";

export interface ServiceLink {
  label: string;
  href: string;
  external?: boolean;
  primary?: boolean;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  badge: string;
  summary: string;
  highlights: string[];
  links: ServiceLink[];
}

export interface FolioFeature {
  title: string;
  description: string;
}

export interface ServicesCopy {
  nav: {
    home: string;
    services: string;
    github: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
  };
  featuredLabel: string;
  viewDetails: string;
  downloadMac: string;
  downloadMacIntel: string;
  downloadWin: string;
  sourceCode: string;
  installLabel: string;
  copyLabel: string;
  copiedLabel: string;
  macTab: string;
  winTab: string;
  latestRelease: string;
  betaFallback: string;
  allProjectsHeading: string;
  folioNote: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    backToServices: string;
    whatsNewLabel: string;
    downloadsHeading: string;
    unsignedNote: string;
    featuresHeading: string;
    features: FolioFeature[];
  };
  otherServices: ServiceItem[];
}

export const SERVICES_COPY_EN: ServicesCopy = {
  nav: {
    home: "Home",
    services: "Services",
    github: "GitHub",
  },
  hero: {
    eyebrow: "AbabilX · Services & Projects",
    title: "Everything",
    titleAccent: "we build.",
    subtitle:
      "Private, fast, local-first software built without ads, trackers, or unnecessary accounts.",
  },
  featuredLabel: "Featured Desktop App",
  viewDetails: "Explore Folio Note",
  downloadMac: "macOS (Apple Silicon)",
  downloadMacIntel: "macOS (Intel)",
  downloadWin: "Windows (64-bit)",
  sourceCode: "GitHub",
  installLabel: "Or install in one command",
  copyLabel: "Copy",
  copiedLabel: "Copied",
  macTab: "macOS",
  winTab: "Windows",
  latestRelease: "Latest",
  betaFallback: "Desktop Beta",
  allProjectsHeading: "All AbabilX projects",
  folioNote: {
    eyebrow: "AbabilX · Offline Desktop App",
    title: "Folio",
    titleAccent: "Note.",
    subtitle:
      "Offline-first notes and boards for people and their own AI agents. Stored locally in a single SQLite file on your computer with Arc-style spaces, built-in document viewers, and a local MCP server.",
    backToServices: "All Services",
    whatsNewLabel: "What's new in",
    downloadsHeading: "Download Folio Note",
    unsignedNote:
      "Folio Note is open source and currently unsigned. On macOS, the curl installer removes the quarantine flag automatically (no sudo). On Windows, click More info → Run anyway if SmartScreen prompts.",
    featuresHeading: "Built for speed, privacy, and agents",
    features: [
      {
        title: "100% Offline SQLite Storage",
        description:
          "All spaces, pages, and files live locally on your machine in one SQLite file plus a files folder — no cloud lock-in, no account required.",
      },
      {
        title: "Built-in File Viewers",
        description:
          "Preview PDFs, Excel/CSV spreadsheets, Word (.docx) documents, and images directly inside split panes, full-window mode, or lightbox.",
      },
      {
        title: "Local MCP & Agent Panel",
        description:
          "Ships a local folio-mcp server and side panel for Claude Code, Gemini CLI, or any MCP client to read and edit your notes with diff history.",
      },
      {
        title: "Arc-Style Spaces & File Map",
        description:
          "Organize work into separate spaces with instant swipe switching, nested folders, and an interactive Obsidian-style file map.",
      },
      {
        title: "Rich Block Editor",
        description:
          "Notion-like writing with slash commands, Markdown shortcuts, tables, code blocks, LaTeX math, Mermaid diagrams, and callouts.",
      },
      {
        title: "First-Class Bangla Support",
        description:
          "Bundled Noto Sans Bengali typography, full-text search, and exports to Markdown, Word (.docx), and PDF.",
      },
    ],
  },
  otherServices: [
    {
      id: "chat",
      name: "AbabilX Chat",
      category: "Encrypted Messenger",
      badge: "Android & Web",
      summary:
        "End-to-end encrypted messaging with no email, phone number, or personal details needed. Messages are deleted from our servers once delivered — zero ads, zero trackers.",
      highlights: [
        "No email or phone number required",
        "Open-source Android app (GNU AGPL-3.0)",
        "Privacy mode, disappearing photos & Ghost Chat",
      ],
      links: [
        { label: "Open Chat Web", href: "https://chat.ababilx.com", external: true, primary: true },
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ababilx.app", external: true },
        { label: "Android Source", href: "https://github.com/AbabilX/ababilx-mobile", external: true },
      ],
    },
    {
      id: "workspace",
      name: "AbabilX Workspace",
      category: "Team Productivity",
      badge: "Web App",
      summary:
        "Boards, projects, and a shared wall that teams run their day on — designed for fast daily coordination without bloated menus.",
      highlights: [
        "Focused boards & daily team wall",
        "Built for small and growing teams",
        "Fast web workspace with clean permissions",
      ],
      links: [
        { label: "Open Workspace", href: "https://workspace.ababilx.com", external: true, primary: true },
      ],
    },
    {
      id: "paper",
      name: "AbabilX Paper",
      category: "Writing & Docs",
      badge: "Web App",
      summary:
        "Clean, distraction-free writing and documentation space for drafting specs, notes, and team knowledge.",
      highlights: [
        "Minimal writing canvas",
        "Shareable project docs",
        "Part of the AbabilX ecosystem",
      ],
      links: [
        { label: "Open Paper", href: "https://paper.ababilx.com", external: true, primary: true },
      ],
    },
  ],
};

export const SERVICES_COPY_BN: ServicesCopy = {
  nav: {
    home: "হোম",
    services: "সার্ভিসেস",
    github: "GitHub",
  },
  hero: {
    eyebrow: "AbabilX · সার্ভিসেস ও প্রজেক্টসমূহ",
    title: "আমরা যা",
    titleAccent: "তৈরি করি।",
    subtitle:
      "বিজ্ঞাপন, ট্র্যাকার বা অপ্রয়োজনীয় অ্যাকাউন্ট ছাড়াই প্রাইভেট, দ্রুত ও লোকাল-ফার্স্ট সফটওয়্যার।",
  },
  featuredLabel: "ফিচার্ড ডেস্কটপ অ্যাপ",
  viewDetails: "Folio Note দেখুন",
  downloadMac: "macOS (Apple Silicon)",
  downloadMacIntel: "macOS (Intel)",
  downloadWin: "Windows (64-bit)",
  sourceCode: "GitHub",
  installLabel: "অথবা এক কমান্ডে ইনস্টল করুন",
  copyLabel: "কপি",
  copiedLabel: "কপি হয়েছে",
  macTab: "macOS",
  winTab: "Windows",
  latestRelease: "সর্বশেষ",
  betaFallback: "ডেস্কটপ বিটা",
  allProjectsHeading: "AbabilX-এর সব প্রজেক্ট",
  folioNote: {
    eyebrow: "AbabilX · অফলাইন ডেস্কটপ অ্যাপ",
    title: "Folio",
    titleAccent: "Note.",
    subtitle:
      "মানুষ ও তাদের নিজস্ব AI এজেন্টের জন্য অফলাইন-ফার্স্ট নোট অ্যাপ। সব নোট ও ফাইল আপনার কম্পিউটারেই একটি SQLite ফাইলে থাকে — Arc-স্টাইল স্পেস, বিল্ট-ইন ডকুমেন্ট ভিউয়ার আর লোকাল MCP সার্ভারসহ।",
    backToServices: "সব সার্ভিস",
    whatsNewLabel: "নতুন যা আছে",
    downloadsHeading: "Folio Note ডাউনলোড করুন",
    unsignedNote:
      "Folio Note ওপেন সোর্স এবং বর্তমানে unsigned। macOS-এ curl স্ক্রিপ্ট নিজেই quarantine সরিয়ে ইনস্টল করে (sudo লাগে না)। Windows-এ SmartScreen দেখালে More info → Run anyway ক্লিক করুন।",
    featuresHeading: "গতি, প্রাইভেসি আর এজেন্টের জন্য তৈরি",
    features: [
      {
        title: "১০০% অফলাইন SQLite স্টোরেজ",
        description:
          "সব স্পেস, পেজ ও ফাইল আপনার কম্পিউটারেই একটি SQLite ফাইলে সংরক্ষিত থাকে — কোনো ক্লাউড বা অ্যাকাউন্ট লাগে না।",
      },
      {
        title: "বিল্ট-ইন ফাইল ভিউয়ার",
        description:
          "PDF, Excel/CSV স্প্রেডশিট, Word (.docx) ডকুমেন্ট ও ছবি সরাসরি স্প্লিট পেন, ফুল-উইন্ডো বা লাইটবক্সে দেখুন।",
      },
      {
        title: "লোকাল MCP ও এজেন্ট প্যানেল",
        description:
          "বিল্ট-ইন folio-mcp সার্ভার ও সাইড প্যানেল দিয়ে Claude Code, Gemini CLI বা যেকোনো MCP ক্লায়েন্ট নিরাপদে আপনার নোটে কাজ করতে পারে।",
      },
      {
        title: "Arc-স্টাইল স্পেস ও ফাইল ম্যাপ",
        description:
          "আলাদা স্পেসে তাৎক্ষণিক সুইচিং, নেস্টেড ফোল্ডার এবং ইন্টারঅ্যাক্টিভ ফাইল ম্যাপ দিয়ে সব নোট সাজিয়ে রাখুন।",
      },
      {
        title: "রিচ ব্লক এডিটর",
        description:
          "স্ল্যাশ মেনু, Markdown শর্টকাট, টেবিল, কোড ব্লক, LaTeX ম্যাথ, Mermaid ডায়াগ্রাম ও কলআউটসহ লেখার অভিজ্ঞতা।",
      },
      {
        title: "বাংলা-ফার্স্ট সাপোর্ট",
        description:
          "বিল্ট-ইন Noto Sans Bengali ফন্ট, বাংলা ফুল-টেক্সট সার্চ এবং Markdown, Word (.docx) ও PDF এক্সপোর্ট।",
      },
    ],
  },
  otherServices: [
    {
      id: "chat",
      name: "AbabilX Chat",
      category: "এনক্রিপ্টেড মেসেঞ্জার",
      badge: "Android ও Web",
      summary:
        "এন্ড-টু-এন্ড এনক্রিপ্টেড মেসেজিং — ইমেইল, ফোন নম্বর বা ব্যক্তিগত তথ্য লাগে না। মেসেজ ডেলিভারির পর সার্ভার থেকে মুছে যায়, কোনো বিজ্ঞাপন বা ট্র্যাকার নেই।",
      highlights: [
        "ইমেইল বা ফোন নম্বর ছাড়াই ব্যবহার করুন",
        "ওপেন সোর্স Android অ্যাপ (GNU AGPL-3.0)",
        "প্রাইভেসি মোড, ডিসঅ্যাপিয়ারিং ফটো ও Ghost Chat",
      ],
      links: [
        { label: "Chat Web খুলুন", href: "https://chat.ababilx.com", external: true, primary: true },
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ababilx.app", external: true },
        { label: "Android সোর্স", href: "https://github.com/AbabilX/ababilx-mobile", external: true },
      ],
    },
    {
      id: "workspace",
      name: "AbabilX Workspace",
      category: "টিম প্রোডাক্টিভিটি",
      badge: "ওয়েব অ্যাপ",
      summary:
        "টিমের প্রতিদিনের কাজের জন্য বোর্ড, প্রজেক্ট এবং শেয়ার্ড ওয়াল — দ্রুত ও পরিষ্কার কোলাবোরেশনের জন্য তৈরি।",
      highlights: [
        "ফোকাসড বোর্ড ও টিম ওয়াল",
        "ছোট ও বড় টিমের প্রতিদিনের কাজের জন্য",
        "দ্রুত ও সহজ ওয়েব ওয়ার্কস্পেস",
      ],
      links: [
        { label: "Workspace খুলুন", href: "https://workspace.ababilx.com", external: true, primary: true },
      ],
    },
    {
      id: "paper",
      name: "AbabilX Paper",
      category: "লেখালেখি ও ডকস",
      badge: "ওয়েব অ্যাপ",
      summary:
        "স্পেক, নোট ও টিম ডকুমেন্টেশন লেখার জন্য পরিষ্কার ও মনোযোগ-বান্ধব রাইটিং স্পেস।",
      highlights: [
        "মিনিমাল রাইটিং ক্যানভাস",
        "শেয়ারযোগ্য প্রজেক্ট ডকস",
        "AbabilX ইকোসিস্টেমের অংশ",
      ],
      links: [
        { label: "Paper খুলুন", href: "https://paper.ababilx.com", external: true, primary: true },
      ],
    },
  ],
};

export function getServicesCopy(locale: HomeLocale): ServicesCopy {
  return locale === "bn" ? SERVICES_COPY_BN : SERVICES_COPY_EN;
}
