import type { Locale } from "./products";

/** Words of the shared parts: header, home page, section titles, footer. */
export interface SiteCopy {
  apps: string;
  blog: string;
  contact: string;
  about: string;
  getInTouch: string;
  menu: string;
  hero: [string, string];
  explore: string;
  catalogue: string;
  platform: string;
  filters: Record<"all" | "android" | "desktop" | "web", string>;
  sky: string;
  scenes: Record<"day" | "sunset" | "night", string>;
  spotlight: string;
  previous: string;
  next: string;
  otherLanguage: string;
  skip: string;
  homeTitle: string;
  homeText: string;
  blogTitle: string;
  blogText: string;
  allPosts: string;
  aboutTitle: string;
  aboutText: string;
  moreAbout: (name: string) => string;
  readMore: (name: string) => string;
  features: string;
  goodToKnow: string;
  questions: string;
  guides: (name: string) => string;
  otherApps: string;
  updated: string;
  install: string;
  installText: string;
  copy: string;
  copied: string;
  downloadTitle: string;
  latest: string;
  whatsNew: string;
  legal: { href: string; label: string }[];
}

const EN: SiteCopy = {
  apps: "Apps",
  blog: "Blog",
  contact: "Contact",
  about: "About",
  getInTouch: "Get in touch",
  menu: "Menu",
  hero: ["Private apps for", "everyday life."],
  explore: "Explore apps",
  catalogue: "Our apps",
  platform: "Filter by platform",
  filters: { all: "All", android: "Android", desktop: "Desktop", web: "Web" },
  sky: "Change the sky",
  scenes: { day: "Day", sunset: "Sunset", night: "Night" },
  spotlight: "A closer look",
  previous: "Previous app",
  next: "Next app",
  otherLanguage: "বাংলা",
  skip: "Skip to content",
  homeTitle: "Private apps for chat, notes, money and work",
  homeText:
    "Six simple apps for chat, notes, money, and work. You can use most of them without an account.",
  blogTitle: "Blog",
  blogText: "Plain answers about private chat, notes, spending, app privacy and team work.",
  allPosts: "All posts",
  aboutTitle: "Who makes these apps",
  aboutText:
    "AbabilX is a software company founded by Murad. We write in English and Bangla, and we say on every page what an app cannot do yet.",
  moreAbout: (name) => `More about ${name}`,
  readMore: (name) => `Read about ${name}`,
  features: "What you get",
  goodToKnow: "Good to know first",
  questions: "Questions people ask",
  guides: (name) => `${name} guides`,
  otherApps: "More apps from AbabilX",
  updated: "Updated",
  install: "Install on a computer",
  installText: "Paste one command. Run it again later to update.",
  copy: "Copy",
  copied: "Copied",
  downloadTitle: "Download",
  latest: "Latest version",
  whatsNew: "What's new",
  legal: [
    { href: "/privacy-policy", label: "Privacy and terms" },
    { href: "/account-deletion", label: "Delete your account" },
    { href: "/data-deletion", label: "Delete your data" },
    { href: "/child-safety", label: "Child safety" },
  ],
};

const BN: SiteCopy = {
  apps: "অ্যাপ",
  blog: "ব্লগ",
  contact: "যোগাযোগ",
  about: "আমাদের কথা",
  getInTouch: "যোগাযোগ করুন",
  menu: "মেনু",
  hero: ["প্রতিদিনের কাজে", "ব্যক্তিগত অ্যাপ।"],
  explore: "অ্যাপগুলো দেখুন",
  catalogue: "আমাদের অ্যাপ",
  platform: "প্ল্যাটফর্ম বেছে নিন",
  filters: { all: "সব", android: "অ্যান্ড্রয়েড", desktop: "ডেস্কটপ", web: "ওয়েব" },
  sky: "আকাশ বদলান",
  scenes: { day: "দিন", sunset: "সূর্যাস্ত", night: "রাত" },
  spotlight: "একটু কাছ থেকে",
  previous: "আগের অ্যাপ",
  next: "পরের অ্যাপ",
  otherLanguage: "English",
  skip: "মূল অংশে যান",
  homeTitle: "চ্যাট, নোট, টাকা আর কাজের জন্য প্রাইভেট অ্যাপ",
  homeText:
    "চ্যাট, নোট, টাকার হিসাব আর কাজের জন্য ছয়টি সহজ অ্যাপ। বেশিরভাগই অ্যাকাউন্ট ছাড়া ব্যবহার করতে পারবেন।",
  blogTitle: "ব্লগ",
  blogText: "প্রাইভেট চ্যাট, নোট, খরচ, অ্যাপের প্রাইভেসি আর টিমের কাজ নিয়ে সহজ উত্তর।",
  allPosts: "সব লেখা",
  aboutTitle: "অ্যাপগুলো কারা বানায়",
  aboutText:
    "AbabilX একটা সফটওয়্যার কোম্পানি, শুরু করেছেন মুরাদ। আমরা বাংলা ও ইংরেজি দুই ভাষাতেই লিখি, আর কোন অ্যাপ এখনো কী পারে না, সেটা প্রতিটা পেজে বলে দিই।",
  moreAbout: (name) => `${name} নিয়ে আরও`,
  readMore: (name) => `${name} সম্পর্কে জানুন`,
  features: "যা যা পাচ্ছেন",
  goodToKnow: "আগে জেনে নিন",
  questions: "সাধারণ প্রশ্ন",
  guides: (name) => `${name} গাইড`,
  otherApps: "AbabilX-এর আরও অ্যাপ",
  updated: "আপডেট",
  install: "কম্পিউটারে ইনস্টল করুন",
  installText: "একটা কমান্ড পেস্ট করুন। আপডেট করতে পরে আবার চালান।",
  copy: "কপি",
  copied: "কপি হয়েছে",
  downloadTitle: "ডাউনলোড",
  latest: "সর্বশেষ ভার্সন",
  whatsNew: "নতুন যা আছে",
  legal: [
    { href: "/privacy-policy", label: "প্রাইভেসি ও শর্ত" },
    { href: "/account-deletion", label: "অ্যাকাউন্ট মুছুন" },
    { href: "/data-deletion", label: "ডেটা মুছুন" },
    { href: "/child-safety", label: "শিশু নিরাপত্তা" },
  ],
};

export const SITE_COPY: Record<Locale, SiteCopy> = { en: EN, bn: BN };
