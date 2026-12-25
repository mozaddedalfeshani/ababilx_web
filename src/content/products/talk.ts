import { PLAY_STORE_URL, WEB_CHAT_URL } from "@/lib/seo";
import type { Product } from "./types";

export const talk: Product = {
  slug: "talk",
  name: "AbabilX Talk",
  alternateName: "AbabilX Chat",
  icon: "/products/talk.png",
  bird: "/products/talk-bird.webp",
  updated: "2026-12-26",
  schemaType: "MobileApplication",
  schemaCategory: "CommunicationApplication",
  operatingSystem: "Android, Web, macOS, Windows",
  actions: [
    { href: PLAY_STORE_URL, label: { en: "Get it on Google Play", bn: "Google Play থেকে নিন" } },
    { href: WEB_CHAT_URL, label: { en: "Open on the web", bn: "ওয়েবে খুলুন" } },
  ],
  text: {
    en: {
      kind: "Private messenger",
      short: "Chats and calls only you and the other person can open.",
      headline: "Chat and call in private, without giving your number",
      summary:
        "AbabilX Talk is a free messenger with end-to-end encrypted chats and calls. Start with no phone number and no email. Our servers delete a message once your devices have it.",
      seoTitle: "AbabilX Talk: private chat app, no phone number needed",
      seoDescription:
        "Free end-to-end encrypted chat and calls for Android, web, Mac and Windows. Start without a phone number or email. No ads, no trackers.",
      facts: [
        { title: "Runs on", text: "Android, web, Mac, Windows" },
        { title: "Price", text: "Free, no ads" },
        { title: "To start", text: "No phone number or email" },
      ],
      features: [
        { title: "Encrypted on your device", text: "Direct messages, private groups and files are locked before they leave your phone. We hold no key that opens them." },
        { title: "Deleted from our servers", text: "A message leaves our servers once every one of your devices has it, or after 30 days at most." },
        { title: "Calls made for weak data", text: "One-to-one voice and video go from device to device. When mobile data is weak, the voice is packed smaller to keep the call going." },
        { title: "Ghost Chat", text: "A side chat that goes straight from phone to phone and is never stored." },
        { title: "Quiet when you want", text: "Privacy mode hides when you are online, typing or reading. You also choose who can message you." },
        { title: "Big files", text: "Send photos, videos and files up to 1 GB each. Local Share sends them over the same Wi-Fi without our servers." },
      ],
      goodToKnow: [
        "There is no iPhone app yet. The web version works in Safari.",
        "Calls work in the Android and desktop apps, not on the web.",
        "Public groups are open to anyone, so they are not end-to-end encrypted.",
        "An account with no number or email is deleted after 30 days without use.",
        "The encryption has not had its own independent audit yet.",
      ],
      faqs: [
        { question: "Can I use AbabilX Talk without a phone number?", answer: "Yes. Tap Skip on the first screen and the app makes an account from a key kept on your phone. No number, email or name is needed." },
        { question: "Can AbabilX read my messages?", answer: "No. Direct messages and private groups are encrypted on your device and only the people in the chat hold the keys. Public groups are open and are not encrypted this way." },
        { question: "How do I use it on a computer?", answer: "Open chat.ababilx.com and scan the QR code with your phone, or install the desktop app for Mac or Windows with the command on this page." },
        { question: "Is it free?", answer: "Yes. Chats, calls and files are free, with no ads." },
      ],
    },
    bn: {
      kind: "প্রাইভেট মেসেঞ্জার",
      short: "এমন চ্যাট ও কল, যা শুধু আপনি আর অন্যজন খুলতে পারেন।",
      headline: "নম্বর না দিয়েই নিরাপদে চ্যাট আর কল করুন",
      summary:
        "AbabilX Talk একটা ফ্রি মেসেঞ্জার, যেখানে চ্যাট ও কল এন্ড-টু-এন্ড এনক্রিপ্টেড। ফোন নম্বর বা ইমেইল ছাড়াই শুরু করা যায়। আপনার ডিভাইসে মেসেজ পৌঁছে গেলে আমাদের সার্ভার থেকে তা মুছে যায়।",
      seoTitle: "AbabilX Talk: ফোন নম্বর ছাড়া প্রাইভেট চ্যাট অ্যাপ",
      seoDescription:
        "Android, ওয়েব, Mac ও Windows-এর জন্য ফ্রি এনক্রিপ্টেড চ্যাট ও কল অ্যাপ। ফোন নম্বর বা ইমেইল ছাড়াই শুরু করুন। কোনো বিজ্ঞাপন নেই।",
      facts: [
        { title: "যেখানে চলে", text: "Android, ওয়েব, Mac, Windows" },
        { title: "দাম", text: "ফ্রি, বিজ্ঞাপন নেই" },
        { title: "শুরু করতে", text: "ফোন নম্বর বা ইমেইল লাগে না" },
      ],
      features: [
        { title: "আপনার ডিভাইসেই এনক্রিপ্ট হয়", text: "ডিরেক্ট মেসেজ, প্রাইভেট গ্রুপ আর ফাইল ফোন থেকে বের হওয়ার আগেই লক হয়ে যায়। খোলার চাবি আমাদের কাছে নেই।" },
        { title: "সার্ভার থেকে মুছে যায়", text: "আপনার সব ডিভাইসে পৌঁছে গেলে মেসেজ আমাদের সার্ভার থেকে মুছে যায়, সর্বোচ্চ ৩০ দিন পর।" },
        { title: "দুর্বল নেটের কথা ভেবে বানানো কল", text: "দুজনের ভয়েস ও ভিডিও কল সরাসরি এক ডিভাইস থেকে আরেক ডিভাইসে যায়। নেট দুর্বল হলে কল চালু রাখতে ভয়েস ছোট করে পাঠানো হয়।" },
        { title: "Ghost Chat", text: "সরাসরি ফোন থেকে ফোনে যায়, কোথাও জমা থাকে না।" },
        { title: "নিজের মতো নিরিবিলি", text: "Privacy mode চালু করলে আপনি কখন অনলাইন, টাইপ করছেন বা পড়ছেন তা দেখা যায় না। কে মেসেজ দিতে পারবে সেটাও আপনি ঠিক করেন।" },
        { title: "বড় ফাইল", text: "প্রতিটা ১ জিবি পর্যন্ত ছবি, ভিডিও ও ফাইল পাঠান। একই Wi-Fi-তে থাকলে Local Share আমাদের সার্ভার ছাড়াই পাঠায়।" },
      ],
      goodToKnow: [
        "iPhone অ্যাপ এখনো নেই। ওয়েব ভার্সন Safari-তে চলে।",
        "কল করা যায় Android ও ডেস্কটপ অ্যাপে, ওয়েবে নয়।",
        "পাবলিক গ্রুপ সবার জন্য খোলা, তাই সেগুলো এন্ড-টু-এন্ড এনক্রিপ্টেড নয়।",
        "নম্বর বা ইমেইল ছাড়া খোলা অ্যাকাউন্ট ৩০ দিন ব্যবহার না হলে মুছে যায়।",
        "এনক্রিপশনের আলাদা স্বাধীন অডিট এখনো হয়নি।",
      ],
      faqs: [
        { question: "ফোন নম্বর ছাড়া কি AbabilX Talk চালানো যায়?", answer: "হ্যাঁ। প্রথম স্ক্রিনে Skip চাপলে আপনার ফোনে রাখা একটা চাবি দিয়েই অ্যাকাউন্ট তৈরি হয়। নম্বর, ইমেইল বা নাম কিছুই লাগে না।" },
        { question: "AbabilX কি আমার মেসেজ পড়তে পারে?", answer: "না। ডিরেক্ট মেসেজ আর প্রাইভেট গ্রুপ আপনার ডিভাইসেই এনক্রিপ্ট হয়, চাবি থাকে শুধু চ্যাটের মানুষদের কাছে। পাবলিক গ্রুপ খোলা, সেগুলো এভাবে এনক্রিপ্টেড নয়।" },
        { question: "কম্পিউটারে কীভাবে চালাব?", answer: "chat.ababilx.com খুলে ফোন দিয়ে QR কোড স্ক্যান করুন, অথবা এই পেজের কমান্ড দিয়ে Mac বা Windows-এর ডেস্কটপ অ্যাপ ইনস্টল করুন।" },
        { question: "এটা কি ফ্রি?", answer: "হ্যাঁ। চ্যাট, কল আর ফাইল পাঠানো ফ্রি, কোনো বিজ্ঞাপন নেই।" },
      ],
    },
  },
};
