import type { Product } from "./types";

export const GUARD_REPO_URL = "https://github.com/AbabilX/ababilx_gurd";

export const guard: Product = {
  slug: "guard",
  name: "AbabilX Guard",
  icon: "/products/guard.svg",
  bird: "/products/guard-bird.webp",
  updated: "2026-12-26",
  schemaType: "MobileApplication",
  schemaCategory: "SecurityApplication",
  operatingSystem: "Android 12 or later",
  actions: [
    { href: GUARD_REPO_URL, label: { en: "Get the code on GitHub", bn: "GitHub থেকে কোড নিন" } },
  ],
  text: {
    en: {
      kind: "App watcher",
      short: "See which apps use your mic, camera and location, and when.",
      headline: "See which apps use your mic, camera and location",
      summary:
        "AbabilX Guard is an open-source Android app that keeps a record of which apps touched your microphone, camera, location, contacts or messages, at what time, and whether they did it in the background.",
      seoTitle: "AbabilX Guard: see which apps use your mic and camera",
      seoDescription:
        "Open-source Android app that shows which apps use your microphone, camera, location and contacts, when, and in the background. Stays on your phone.",
      facts: [
        { title: "Runs on", text: "Android 12 or later" },
        { title: "Price", text: "Free and open source" },
        { title: "To start", text: "Build it from GitHub" },
      ],
      features: [
        { title: "Who used what", text: "Microphone, camera, location, contacts, SMS, call log and clipboard, each with the time. Background use is marked in red." },
        { title: "Screen time and limits", text: "See the time spent in each app. Give an app a daily limit, and Guard locks it for 24 hours when the limit is used up." },
        { title: "Notification history", text: "Find a notification you swiped away. The text is stored encrypted on your phone." },
        { title: "Call history you keep", text: "A private copy of your call log, so a deleted call is still there." },
        { title: "Stays on your phone", text: "Records are encrypted, locked with your PIN and deleted after 30 days." },
        { title: "Open to check", text: "The code is public under AGPL-3.0. There are no ads and no tracking." },
      ],
      goodToKnow: [
        "It is not on Google Play and there is no ready-made APK yet. You build it from the code.",
        "It needs a one-time setup through Wireless debugging. The app walks you through it on the phone.",
        "It checks every 15 minutes and shows what happened. It does not block an app's microphone or camera.",
      ],
      faqs: [
        { question: "Can I see which app used my microphone?", answer: "Yes. Guard lists each app that used the microphone, with the time, and marks the ones that did it in the background." },
        { question: "Does Guard send my data anywhere?", answer: "Not by default. You can turn on a daily report to your own AbabilX chat. It carries counts and times only, never message text, names or numbers." },
        { question: "Does it need root?", answer: "No. It uses Android's own Wireless debugging once, to allow the system access log." },
        { question: "Is it on Google Play?", answer: "No. The code is on GitHub and you can build it with Android's standard tools." },
      ],
    },
    bn: {
      kind: "অ্যাপের পাহারাদার",
      short: "কোন অ্যাপ কখন মাইক, ক্যামেরা আর লোকেশন ব্যবহার করছে, দেখুন।",
      headline: "কোন অ্যাপ মাইক, ক্যামেরা ও লোকেশন ব্যবহার করছে, দেখুন",
      summary:
        "AbabilX Guard একটা ওপেন সোর্স Android অ্যাপ। কোন অ্যাপ কখন আপনার মাইক্রোফোন, ক্যামেরা, লোকেশন, কন্টাক্ট বা মেসেজ ছুঁয়েছে আর ব্যাকগ্রাউন্ডে করেছে কি না, সব লিখে রাখে।",
      seoTitle: "AbabilX Guard: কোন অ্যাপ মাইক-ক্যামেরা ব্যবহার করে",
      seoDescription:
        "ওপেন সোর্স Android অ্যাপ। কোন অ্যাপ কখন মাইক্রোফোন, ক্যামেরা, লোকেশন বা কন্টাক্ট ব্যবহার করেছে, ব্যাকগ্রাউন্ডে কি না, সব দেখুন।",
      facts: [
        { title: "যেখানে চলে", text: "Android 12 বা তার পরের" },
        { title: "দাম", text: "ফ্রি ও ওপেন সোর্স" },
        { title: "শুরু করতে", text: "GitHub থেকে build করুন" },
      ],
      features: [
        { title: "কে কী ব্যবহার করল", text: "মাইক্রোফোন, ক্যামেরা, লোকেশন, কন্টাক্ট, SMS, কল লগ আর ক্লিপবোর্ড, সময়সহ। ব্যাকগ্রাউন্ডে হলে লাল চিহ্ন থাকে।" },
        { title: "স্ক্রিন টাইম ও লিমিট", text: "কোন অ্যাপে কত সময় গেল দেখুন। দৈনিক লিমিট দিন, শেষ হলে Guard অ্যাপটা ২৪ ঘণ্টার জন্য লক করে দেয়।" },
        { title: "নোটিফিকেশন হিস্ট্রি", text: "সরিয়ে ফেলা নোটিফিকেশনও খুঁজে পাবেন। লেখা ফোনেই এনক্রিপ্ট হয়ে থাকে।" },
        { title: "কল হিস্ট্রি থেকে যায়", text: "কল লগের একটা প্রাইভেট কপি থাকে, তাই মুছে ফেলা কলও দেখা যায়।" },
        { title: "সব আপনার ফোনে", text: "রেকর্ড এনক্রিপ্টেড, আপনার PIN দিয়ে লক করা, আর ৩০ দিন পর মুছে যায়।" },
        { title: "কোড যাচাই করতে পারেন", text: "AGPL-3.0 লাইসেন্সে কোড সবার জন্য খোলা। বিজ্ঞাপন বা ট্র্যাকিং নেই।" },
      ],
      goodToKnow: [
        "এটা Google Play-তে নেই, তৈরি APK-ও এখনো দেওয়া হয়নি। কোড থেকে build করতে হয়।",
        "শুরুতে একবার Wireless debugging দিয়ে সেটআপ করতে হয়। অ্যাপই ফোনে ধাপে ধাপে দেখিয়ে দেয়।",
        "প্রতি ১৫ মিনিটে দেখে এবং কী হয়েছে জানায়। অ্যাপের মাইক বা ক্যামেরা বন্ধ করে না।",
      ],
      faqs: [
        { question: "কোন অ্যাপ আমার মাইক্রোফোন ব্যবহার করেছে, দেখা যায়?", answer: "হ্যাঁ। কোন অ্যাপ কখন মাইক্রোফোন ব্যবহার করেছে Guard তার তালিকা দেয়, ব্যাকগ্রাউন্ডে করলে আলাদা করে দেখায়।" },
        { question: "Guard কি আমার ডেটা কোথাও পাঠায়?", answer: "নিজে থেকে না। চাইলে নিজের AbabilX চ্যাটে দৈনিক রিপোর্ট চালু করতে পারেন। তাতে শুধু সংখ্যা আর সময় থাকে, মেসেজের লেখা, নাম বা নম্বর না।" },
        { question: "Root লাগে?", answer: "না। সিস্টেমের access log দেখার অনুমতির জন্য একবার Android-এর নিজের Wireless debugging লাগে।" },
        { question: "Google Play-তে আছে?", answer: "না। কোড GitHub-এ আছে, Android-এর সাধারণ টুল দিয়ে build করা যায়।" },
      ],
    },
  },
};
