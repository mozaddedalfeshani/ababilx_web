import { WORKSPACE_URL } from "@/lib/seo";
import type { Product } from "./types";

export const workspace: Product = {
  slug: "workspace",
  name: "AbabilX Workspace",
  icon: "/products/workspace.png",
  bird: "/products/workspace-bird.webp",
  updated: "2026-12-26",
  schemaType: "WebApplication",
  schemaCategory: "BusinessApplication",
  operatingSystem: "Web",
  actions: [
    { href: WORKSPACE_URL, label: { en: "Open Workspace", bn: "Workspace খুলুন" } },
  ],
  text: {
    en: {
      kind: "Team board",
      short: "A board for the work and a wall for the news.",
      headline: "One board and one wall for your whole team",
      summary:
        "AbabilX Workspace gives a small team one place to plan and share. Put the work on a Kanban board, post updates on the team wall, and talk in AbabilX Talk.",
      seoTitle: "AbabilX Workspace: Kanban board and wall for teams",
      seoDescription:
        "Plan work on a Kanban board and share updates on a team wall. Made for small teams and startups. Free plan, with Plus paid by bKash.",
      facts: [
        { title: "Runs on", text: "Any web browser" },
        { title: "Price", text: "Free, or Plus per person" },
        { title: "To start", text: "Google, email or a QR scan" },
      ],
      features: [
        { title: "Kanban board", text: "Move tasks from to-do to done. Each task holds notes, comments and files." },
        { title: "Team wall", text: "Posts, comments and files in one feed, so news does not get lost in chat." },
        { title: "Members and roles", text: "Invite people and decide what each role can do." },
        { title: "Only your team sees it", text: "Boards and posts are visible to workspace members only, and encrypted in transit and at rest." },
        { title: "Pay with bKash", text: "Start on the Free plan. Move to Plus per person and pay with bKash." },
      ],
      goodToKnow: [
        "Chat is not inside Workspace. Your team talks in AbabilX Talk with the same account.",
        "Board and wall content is not end-to-end encrypted. Private chats in Talk are.",
      ],
      faqs: [
        { question: "Is there a free Kanban board for small teams?", answer: "Yes. AbabilX Workspace has a Free plan with a board and a team wall." },
        { question: "Can I pay with bKash?", answer: "Yes. The Plus plan is paid per person with bKash." },
        { question: "Who can see our board?", answer: "Only the members of your workspace. Roles decide what each person can do." },
      ],
    },
    bn: {
      kind: "টিমের বোর্ড",
      short: "কাজের জন্য বোর্ড, খবরের জন্য ওয়াল।",
      headline: "পুরো টিমের জন্য একটা বোর্ড, একটা ওয়াল",
      summary:
        "AbabilX Workspace ছোট টিমকে প্ল্যান করা আর খবর জানানোর একটাই জায়গা দেয়। কাজ রাখুন Kanban বোর্ডে, আপডেট দিন টিম ওয়ালে, কথা বলুন AbabilX Talk-এ।",
      seoTitle: "AbabilX Workspace: টিমের Kanban বোর্ড ও ওয়াল",
      seoDescription:
        "Kanban বোর্ডে কাজ সাজান আর টিম ওয়ালে আপডেট দিন। ছোট টিম ও স্টার্টআপের জন্য। ফ্রি প্ল্যান আছে, Plus-এর টাকা দেওয়া যায় বিকাশে।",
      facts: [
        { title: "যেখানে চলে", text: "যেকোনো ব্রাউজার" },
        { title: "দাম", text: "ফ্রি, অথবা জনপ্রতি Plus" },
        { title: "শুরু করতে", text: "Google, ইমেইল বা QR" },
      ],
      features: [
        { title: "Kanban বোর্ড", text: "কাজ to-do থেকে done-এ নিয়ে যান। প্রতিটা কাজে নোট, কমেন্ট আর ফাইল রাখা যায়।" },
        { title: "টিম ওয়াল", text: "পোস্ট, কমেন্ট আর ফাইল এক জায়গায়, তাই জরুরি খবর চ্যাটে হারায় না।" },
        { title: "সদস্য ও রোল", text: "মানুষ যোগ করুন, আর কোন রোল কী করতে পারবে ঠিক করে দিন।" },
        { title: "শুধু আপনার টিম দেখে", text: "বোর্ড আর পোস্ট শুধু সদস্যরাই দেখতে পায়। পাঠানো ও জমা রাখা, দুই সময়েই এনক্রিপ্টেড থাকে।" },
        { title: "বিকাশে পেমেন্ট", text: "ফ্রি প্ল্যানে শুরু করুন। লাগলে জনপ্রতি Plus নিন, টাকা দিন বিকাশে।" },
      ],
      goodToKnow: [
        "Workspace-এর ভেতরে চ্যাট নেই। একই অ্যাকাউন্টে টিম কথা বলে AbabilX Talk-এ।",
        "বোর্ড আর ওয়াল এন্ড-টু-এন্ড এনক্রিপ্টেড নয়। Talk-এর প্রাইভেট চ্যাট এন্ড-টু-এন্ড এনক্রিপ্টেড।",
      ],
      faqs: [
        { question: "ছোট টিমের জন্য ফ্রি Kanban বোর্ড আছে?", answer: "হ্যাঁ। AbabilX Workspace-এর ফ্রি প্ল্যানে বোর্ড আর টিম ওয়াল আছে।" },
        { question: "বিকাশে টাকা দেওয়া যায়?", answer: "হ্যাঁ। Plus প্ল্যানের টাকা জনপ্রতি হিসেবে বিকাশে দেওয়া যায়।" },
        { question: "আমাদের বোর্ড কে দেখতে পারে?", answer: "শুধু আপনার workspace-এর সদস্যরা। কে কী করতে পারবে তা রোল দিয়ে ঠিক হয়।" },
      ],
    },
  },
};
