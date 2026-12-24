import type { HomeLocale } from "@/constant/home/copy";

export interface TalkDesktopCopy {
  badge: string;
  title: string;
  titleAccent: string;
  description: string;
  highlights: string[];
  installLabel: string;
  requirements: string;
}

export const TALK_DESKTOP_COPY: Record<HomeLocale, TalkDesktopCopy> = {
  en: {
    badge: "Desktop App",
    title: "AbabilX",
    titleAccent: "Talk",
    description:
      "End-to-end encrypted chat and calls on your computer. Paste one command in your terminal to install it.",
    highlights: [
      "Private chats and groups",
      "Voice and video calls",
      "Run the same command again to update",
    ],
    installLabel: "Install in one command",
    requirements:
      "macOS needs an Apple Silicon Mac (M1 or newer). Windows needs a 64-bit PC; use PowerShell.",
  },
  bn: {
    badge: "ডেস্কটপ অ্যাপ",
    title: "AbabilX",
    titleAccent: "Talk",
    description:
      "আপনার কম্পিউটারে এন্ড-টু-এন্ড এনক্রিপ্টেড চ্যাট ও কল। টার্মিনালে একটি কমান্ড পেস্ট করেই ইনস্টল করুন।",
    highlights: [
      "প্রাইভেট চ্যাট ও গ্রুপ",
      "ভয়েস ও ভিডিও কল",
      "আপডেট করতে একই কমান্ড আবার চালান",
    ],
    installLabel: "এক কমান্ডে ইনস্টল করুন",
    requirements:
      "macOS-এর জন্য Apple Silicon Mac (M1 বা তার পরের) লাগবে। Windows-এর জন্য 64-bit PC লাগবে; PowerShell ব্যবহার করুন।",
  },
};
