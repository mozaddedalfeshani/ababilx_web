import type { Product } from "./types";

export const wallet: Product = {
  slug: "wallet",
  name: "AbabilX Wallet",
  alternateName: "MCLX Wallet",
  icon: "/products/wallet.png",
  bird: "/products/wallet-bird.webp",
  updated: "2026-12-26",
  schemaType: "MobileApplication",
  schemaCategory: "FinanceApplication",
  operatingSystem: "Android",
  // Google is reviewing the release; add the store link here once the listing opens.
  actions: [],
  comingSoon: { en: "Coming to Google Play", bn: "শিগগিরই Google Play-তে" },
  text: {
    en: {
      kind: "Money tracker",
      short: "See what you have and what you can spend each day.",
      headline: "Know what you can spend today, till the month ends",
      summary:
        "AbabilX Wallet is a friendly money tracker that works fully offline. Write down what goes out and comes in, and it tells you how much you have per day for the rest of the month.",
      seoTitle: "AbabilX Wallet: offline expense tracker, no sign-up",
      seoDescription:
        "A simple offline expense tracker for Android. No account and no internet permission. See your balance and what you can spend each day this month.",
      facts: [
        { title: "Runs on", text: "Android" },
        { title: "Price", text: "Free" },
        { title: "To start", text: "No account, no internet" },
      ],
      features: [
        { title: "A daily amount", text: "Your balance divided over the days left in the month, so you know what today can take." },
        { title: "Written down in seconds", text: "A number pad, a category and an optional note. Save things you pay for often and add them with one tap." },
        { title: "See where it went", text: "Each month shows what went out, what came in and which category took the most." },
        { title: "Nothing leaves your phone", text: "The app has no internet permission. We collect nothing." },
        { title: "A bird that is yours", text: "Pick one of nine birds. It reacts to what you do." },
        { title: "Take your history out", text: "Share a month or everything as Excel, PDF or CSV." },
      ],
      goodToKnow: [
        "Google is reviewing the app, so it is not on Google Play yet.",
        "There is no backup. Uninstalling the app deletes your data, so share a file first.",
        "It changes the currency sign but does not convert amounts.",
      ],
      faqs: [
        { question: "Does the expense tracker work without internet?", answer: "Yes, always. AbabilX Wallet does not even ask for internet permission." },
        { question: "Do I need an account?", answer: "No. You tell it a name, pick a bird and choose your currency. All of that stays on your phone." },
        { question: "Can I export my expenses to Excel?", answer: "Yes. Share one month or your whole history as an Excel, PDF or CSV file." },
        { question: "When can I download it?", answer: "The release is in review at Google Play. The download button will appear on this page when it opens." },
      ],
    },
    bn: {
      kind: "টাকার হিসাব",
      short: "হাতে কত আছে আর দিনে কত খরচ করা যাবে, দেখুন এক নজরে।",
      headline: "মাস শেষ হওয়া পর্যন্ত আজ কত খরচ করা যাবে, জানুন",
      summary:
        "AbabilX Wallet সহজ একটা টাকার হিসাবের অ্যাপ, পুরোপুরি অফলাইনে চলে। কত গেল আর কত এলো লিখে রাখুন। মাসের বাকি দিনগুলোতে দিনে কত খরচ করা যাবে, অ্যাপ বলে দেবে।",
      seoTitle: "AbabilX Wallet: অফলাইন খরচের হিসাবের অ্যাপ",
      seoDescription:
        "Android-এর সহজ অফলাইন খরচের হিসাবের অ্যাপ। অ্যাকাউন্ট বা ইন্টারনেট লাগে না। হাতে কত আছে আর দিনে কত খরচ করা যাবে, দেখুন।",
      facts: [
        { title: "যেখানে চলে", text: "Android" },
        { title: "দাম", text: "ফ্রি" },
        { title: "শুরু করতে", text: "অ্যাকাউন্ট, ইন্টারনেট লাগে না" },
      ],
      features: [
        { title: "দিনের হিসাব", text: "হাতের টাকা মাসের বাকি দিনগুলোতে ভাগ করে দেখায়, তাই আজ কতটুকু খরচ করা যায় বোঝা যায়।" },
        { title: "কয়েক সেকেন্ডে লেখা", text: "সংখ্যা চাপুন, ধরন বাছুন, চাইলে নোট দিন। যেটা বারবার লাগে সেভ করে রাখুন, পরে এক চাপেই যোগ হবে।" },
        { title: "কোথায় গেল দেখুন", text: "প্রতি মাসে কত গেল, কত এলো আর কোন খাতে বেশি গেল, সব দেখায়।" },
        { title: "ফোন থেকে কিছু বের হয় না", text: "অ্যাপটার ইন্টারনেট permission-ই নেই। আমরা কিছু সংগ্রহ করি না।" },
        { title: "আপনার নিজের পাখি", text: "নয়টা পাখি থেকে একটা বেছে নিন। আপনি যা করেন, সে সাড়া দেয়।" },
        { title: "হিসাব বের করে নিন", text: "এক মাস বা পুরো হিসাব Excel, PDF বা CSV করে শেয়ার করুন।" },
      ],
      goodToKnow: [
        "Google অ্যাপটা রিভিউ করছে, তাই এখনো Google Play-তে নেই।",
        "ব্যাকআপ নেই। আনইনস্টল করলে হিসাব মুছে যায়, তাই আগে ফাইল শেয়ার করে রাখুন।",
        "মুদ্রার চিহ্ন বদলানো যায়, তবে টাকার অঙ্ক কনভার্ট হয় না।",
      ],
      faqs: [
        { question: "ইন্টারনেট ছাড়া কি খরচের হিসাব রাখা যায়?", answer: "হ্যাঁ, সব সময়। AbabilX Wallet ইন্টারনেট permission-ই চায় না।" },
        { question: "অ্যাকাউন্ট খুলতে হবে?", answer: "না। একটা নাম দিন, পাখি আর মুদ্রা বেছে নিন। সবই আপনার ফোনে থাকে।" },
        { question: "খরচের হিসাব Excel-এ নেওয়া যায়?", answer: "হ্যাঁ। এক মাস বা পুরো হিসাব Excel, PDF বা CSV ফাইল করে শেয়ার করা যায়।" },
        { question: "কবে ডাউনলোড করতে পারব?", answer: "অ্যাপটা এখন Google Play-এর রিভিউতে আছে। চালু হলেই এই পেজে ডাউনলোড বাটন আসবে।" },
      ],
    },
  },
};
