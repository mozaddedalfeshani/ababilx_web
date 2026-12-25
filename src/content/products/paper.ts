import { PAPER_URL } from "@/lib/seo";
import type { Product } from "./types";

export const paper: Product = {
  slug: "paper",
  name: "AbabilX Paper",
  alternateName: "MPaper",
  icon: "/products/paper.svg",
  bird: "/products/paper-bird.webp",
  updated: "2026-12-26",
  schemaType: "WebApplication",
  schemaCategory: "ProductivityApplication",
  operatingSystem: "Web",
  actions: [{ href: PAPER_URL, label: { en: "Open Paper", bn: "Paper খুলুন" } }],
  text: {
    en: {
      kind: "Online documents",
      short: "Write in the browser and share it at once.",
      headline: "Open the page, write, and share it",
      summary:
        "AbabilX Paper is a free online text editor. Write and format a document in your browser, share it, and work on it together in real time.",
      seoTitle: "AbabilX Paper: free online text editor to write and share",
      seoDescription:
        "Free online text editor. Write and format documents in your browser, share them at once and edit together in real time. Nothing to install.",
      facts: [
        { title: "Runs on", text: "Any web browser" },
        { title: "Price", text: "Free" },
        { title: "To start", text: "Nothing to install" },
      ],
      features: [
        { title: "Clean writing page", text: "Rich text formatting without a crowded toolbar." },
        { title: "Instant sharing", text: "Send your document to someone as soon as it is ready." },
        { title: "Write together", text: "Edit the same document with others in real time." },
        { title: "Works with files", text: "Bring files into your work as you write." },
      ],
      goodToKnow: [
        "The editor still shows its earlier name, MPaper. It is the same app.",
        "It runs online. For notes that stay on your computer, use Folio Note.",
      ],
      faqs: [
        { question: "Is AbabilX Paper free?", answer: "Yes, it is free to use in your browser." },
        { question: "Is MPaper the same as AbabilX Paper?", answer: "Yes. MPaper is the earlier name, and you will still see it inside the editor." },
        { question: "Should I use Paper or Folio Note?", answer: "Use Paper to write something and share it online. Use Folio Note for private notes that stay on your computer." },
      ],
    },
    bn: {
      kind: "অনলাইন ডকুমেন্ট",
      short: "ব্রাউজারে লিখুন, সাথে সাথে শেয়ার করুন।",
      headline: "পেজ খুলুন, লিখুন, শেয়ার করুন",
      summary:
        "AbabilX Paper একটা ফ্রি অনলাইন টেক্সট এডিটর। ব্রাউজারেই ডকুমেন্ট লিখে সাজান, শেয়ার করুন, আর একসাথে রিয়েল টাইমে কাজ করুন।",
      seoTitle: "AbabilX Paper: ফ্রি অনলাইন টেক্সট এডিটর",
      seoDescription:
        "ফ্রি অনলাইন টেক্সট এডিটর। ব্রাউজারেই ডকুমেন্ট লিখুন, সাজান, সাথে সাথে শেয়ার করুন আর একসাথে এডিট করুন। কিছু ইনস্টল করতে হয় না।",
      facts: [
        { title: "যেখানে চলে", text: "যেকোনো ব্রাউজার" },
        { title: "দাম", text: "ফ্রি" },
        { title: "শুরু করতে", text: "কিছু ইনস্টল করতে হয় না" },
      ],
      features: [
        { title: "পরিষ্কার লেখার পাতা", text: "টুলবারের ভিড় ছাড়াই লেখা সাজানো যায়।" },
        { title: "সাথে সাথে শেয়ার", text: "লেখা শেষ হলেই ডকুমেন্ট কাউকে পাঠিয়ে দিন।" },
        { title: "একসাথে লেখা", text: "একই ডকুমেন্টে অন্যদের সাথে রিয়েল টাইমে কাজ করুন।" },
        { title: "ফাইল নিয়ে কাজ", text: "লেখার সময় দরকারি ফাইলও যোগ করুন।" },
      ],
      goodToKnow: [
        "এডিটরে এখনো আগের নাম MPaper দেখায়। দুটো একই অ্যাপ।",
        "এটা অনলাইনে চলে। কম্পিউটারেই থাকবে এমন নোটের জন্য Folio Note ব্যবহার করুন।",
      ],
      faqs: [
        { question: "AbabilX Paper কি ফ্রি?", answer: "হ্যাঁ, ব্রাউজারে ফ্রিতেই ব্যবহার করা যায়।" },
        { question: "MPaper আর AbabilX Paper কি একই?", answer: "হ্যাঁ। MPaper আগের নাম, এডিটরের ভেতরে এখনো সেটাই দেখা যায়।" },
        { question: "Paper নাকি Folio Note, কোনটা নেব?", answer: "অনলাইনে কিছু লিখে শেয়ার করতে চাইলে Paper। নিজের কম্পিউটারে রাখা প্রাইভেট নোটের জন্য Folio Note।" },
      ],
    },
  },
};
