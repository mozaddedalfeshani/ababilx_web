import { FOLIO_NOTE_REPO_URL } from "@/lib/seo";
import type { Product } from "./types";

export const folioNote: Product = {
  slug: "folio-note",
  name: "Folio Note",
  icon: "/products/folio-note.png",
  bird: "/products/folio-note-bird.webp",
  updated: "2026-12-26",
  schemaType: "SoftwareApplication",
  schemaCategory: "ProductivityApplication",
  operatingSystem: "macOS, Windows",
  actions: [
    { href: "#download", label: { en: "Download for Mac or Windows", bn: "Mac বা Windows-এ ডাউনলোড" } },
    { href: FOLIO_NOTE_REPO_URL, label: { en: "See the code", bn: "কোড দেখুন" } },
  ],
  text: {
    en: {
      kind: "Offline notes",
      short: "Notes that stay on your computer, and your own AI can edit them.",
      headline: "Offline notes that your own AI can tidy up",
      summary:
        "Folio Note is a free notes app for Mac and Windows. Every page stays in one file on your computer, with no account. Connect Claude Code, Gemini or OpenRouter and it can read and edit your notes with you.",
      seoTitle: "Folio Note: free offline notes app with your own AI",
      seoDescription:
        "Free offline notes app for Mac and Windows. Pages, tables, databases and tasks stay on your computer. Your own AI agent can read and edit them.",
      facts: [
        { title: "Runs on", text: "Mac (Apple Silicon), Windows" },
        { title: "Price", text: "Free beta" },
        { title: "To start", text: "No account" },
      ],
      features: [
        { title: "Your notes stay with you", text: "Pages, files and history live in one local database on your computer. It works with the internet off." },
        { title: "Bring your own AI", text: "Use Claude Code, Gemini, OpenRouter or any MCP client. You see each change and can undo it." },
        { title: "A full editor", text: "Slash menu, tables, code, maths, diagrams, callouts and page covers. Move whole blocks with the keyboard." },
        { title: "Databases and tasks", text: "See pages as a table, board, calendar, gallery or list. One Tasks page gathers every to-do." },
        { title: "Opens your files", text: "Read PDF, Word, Excel and pictures beside your notes." },
        { title: "Good with Bangla", text: "Bangla type is built in. Export pages to Markdown, Word or PDF." },
      ],
      goodToKnow: [
        "It is a beta, so keep a backup. Backup and export are built in.",
        "Notes do not sync between computers.",
        "If you use an AI agent, the notes it reads go to the AI provider you chose.",
        "The app is not signed yet. Windows may show a warning: choose More info, then Run anyway.",
      ],
      faqs: [
        { question: "Does Folio Note work offline?", answer: "Yes. Notes are saved on your computer and open without internet. The app itself only checks for updates, and you can turn that off." },
        { question: "Which AI can edit my notes?", answer: "Claude Code with your own login, Gemini through Antigravity, OpenRouter with your own key, or any MCP client through the app's local server." },
        { question: "Can I bring notes from Notion or Obsidian?", answer: "Yes. Folio Note can import from both." },
        { question: "Does it run on Intel Macs or Linux?", answer: "Not now. It runs on Macs with Apple Silicon and on 64-bit Windows." },
      ],
    },
    bn: {
      kind: "অফলাইন নোট",
      short: "নোট থাকে আপনার কম্পিউটারে, গুছিয়ে দেয় আপনার নিজের AI।",
      headline: "অফলাইন নোট, গুছিয়ে দেবে আপনার নিজের AI",
      summary:
        "Folio Note হলো Mac ও Windows-এর জন্য ফ্রি নোট অ্যাপ। সব পেজ আপনার কম্পিউটারেই একটা ফাইলে থাকে, অ্যাকাউন্ট লাগে না। Claude Code, Gemini বা OpenRouter যুক্ত করলে সেটা আপনার সাথে নোট পড়তে ও সাজাতে পারে।",
      seoTitle: "Folio Note: AI-সহ ফ্রি অফলাইন নোট অ্যাপ",
      seoDescription:
        "Mac ও Windows-এর ফ্রি অফলাইন নোট অ্যাপ। পেজ, টেবিল, ডেটাবেস ও টাস্ক থাকে আপনার কম্পিউটারে, আর আপনার নিজের AI সেগুলো সাজাতে পারে।",
      facts: [
        { title: "যেখানে চলে", text: "Mac (Apple Silicon), Windows" },
        { title: "দাম", text: "ফ্রি বেটা" },
        { title: "শুরু করতে", text: "অ্যাকাউন্ট লাগে না" },
      ],
      features: [
        { title: "নোট থাকে আপনার কাছে", text: "পেজ, ফাইল আর হিস্ট্রি আপনার কম্পিউটারের একটা লোকাল ডেটাবেসে থাকে। ইন্টারনেট বন্ধ থাকলেও চলে।" },
        { title: "নিজের AI আনুন", text: "Claude Code, Gemini, OpenRouter বা যেকোনো MCP client ব্যবহার করুন। প্রতিটা বদল দেখতে পাবেন, চাইলে ফিরিয়েও নিতে পারবেন।" },
        { title: "পূর্ণাঙ্গ এডিটর", text: "স্ল্যাশ মেনু, টেবিল, কোড, গণিত, ডায়াগ্রাম, কলআউট আর পেজ কভার। কিবোর্ড দিয়েই পুরো ব্লক সরানো যায়।" },
        { title: "ডেটাবেস ও টাস্ক", text: "পেজগুলো টেবিল, বোর্ড, ক্যালেন্ডার, গ্যালারি বা লিস্ট হিসেবে দেখুন। সব কাজ একসাথে পাবেন Tasks পেজে।" },
        { title: "ফাইল খোলে ভেতরেই", text: "নোটের পাশেই PDF, Word, Excel আর ছবি দেখুন।" },
        { title: "বাংলায় আরাম", text: "বাংলা ফন্ট ভেতরেই আছে। পেজ এক্সপোর্ট করুন Markdown, Word বা PDF-এ।" },
      ],
      goodToKnow: [
        "এটা বেটা, তাই ব্যাকআপ রাখুন। ব্যাকআপ ও এক্সপোর্ট অ্যাপেই আছে।",
        "এক কম্পিউটার থেকে আরেকটায় নোট সিঙ্ক হয় না।",
        "AI ব্যবহার করলে সে যে নোট পড়ে, তা আপনার বেছে নেওয়া AI প্রোভাইডারের কাছে যায়।",
        "অ্যাপটা এখনো signed নয়। Windows সতর্ক করলে More info, তারপর Run anyway চাপুন।",
      ],
      faqs: [
        { question: "Folio Note কি অফলাইনে চলে?", answer: "হ্যাঁ। নোট আপনার কম্পিউটারে সেভ হয় এবং ইন্টারনেট ছাড়াই খোলে। অ্যাপ নিজে শুধু আপডেট আছে কি না দেখে, সেটাও বন্ধ করা যায়।" },
        { question: "কোন AI আমার নোট এডিট করতে পারে?", answer: "নিজের লগইনসহ Claude Code, Antigravity দিয়ে Gemini, নিজের key দিয়ে OpenRouter, অথবা অ্যাপের লোকাল সার্ভার দিয়ে যেকোনো MCP client।" },
        { question: "Notion বা Obsidian থেকে নোট আনা যায়?", answer: "হ্যাঁ। Folio Note দুটো থেকেই ইমপোর্ট করতে পারে।" },
        { question: "Intel Mac বা Linux-এ চলে?", answer: "এখন না। Apple Silicon Mac আর 64-bit Windows-এ চলে।" },
      ],
    },
  },
};
