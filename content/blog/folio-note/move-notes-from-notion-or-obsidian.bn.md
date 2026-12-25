---
title: Notion বা Obsidian থেকে অফলাইনে নোট আনুন
description: Notion বা Obsidian-এর নোট অফলাইন app-এ আনার নিয়ম, কী কী ঠিক থাকে, কী হারায়, আর আনার পর কীভাবে মিলিয়ে দেখবেন।
date: 2026-12-26
updated: 2026-12-26
---
Notion থেকে পেজগুলো Markdown & CSV আকারে export করুন। Obsidian-এর vault আগে থেকেই Markdown ফাইলের একটা folder। সেই zip বা folder অফলাইন app-এ import করুন, আর ফল মিলিয়ে না দেখা পর্যন্ত আসলটা মুছবেন না।

## সরানোর আগে
- কয়েকটা জরুরি পেজ টুকে রাখুন যেগুলোতে link, ছবি আর table আছে। পরে এগুলো মিলিয়ে দেখবেন।
- কোন সুবিধার ওপর নির্ভর করেন লিখে রাখুন: database, plugin, sync বা একসাথে এডিট। সাধারণ ফাইলে এগুলো না-ও আসতে পারে।
- export বা vault-এর একটা কপি আলাদা রেখে দিন।
- আগে ছোট একটা অংশ দিয়ে চেষ্টা করুন।

## Notion থেকে export
1. পেজের menu খুলে Export বাছুন। সবকিছু একসাথে চাইলে Notion-এর settings-এ workspace export খুঁজুন।
2. **Markdown & CSV** বাছুন।
3. subpage আর ফাইল সহ নিন।
4. zip ডাউনলোড করুন।

Notion তাদের menu বদলায়, তাই নাম একটু আলাদা হতে পারে। ডাউনলোড করা zip-এর ভেতরে আরও zip থাকলে সবগুলো unzip করে সেই folder-টা import করুন।

## Obsidian vault খুঁজে নিন
আলাদা export লাগে না। কম্পিউটারে vault folder-টা খুঁজুন। নোটগুলো `.md` ফাইল, attachment-গুলো সাধারণ ফাইল। plugin আর theme-এর সেটিং থাকে লুকানো `.obsidian` folder-এ, অন্য app সাধারণত সেটা ব্যবহার করে না।

## Folio Note-এ import
[Folio Note](/bn/folio-note) হলো ফ্রি beta অফলাইন নোট app, চলে macOS (Apple Silicon) আর Windows x64-এ। পাবেন [folio.ababilx.com](https://folio.ababilx.com)-এ। নোট থাকে আপনার কম্পিউটারের একটা database-এ, অ্যাকাউন্ট লাগে না।

1. Settings থেকে Data-তে গিয়ে **Import** খুঁজুন।
2. vault-এর জন্য **Folder**, Notion export-এর জন্য **Zip**, একটা `.md` ফাইলের জন্য **File** বাছুন।
3. নতুন space-এ রাখুন, তাহলে দেখা আর মুছে ফেলা সহজ।
4. Import চাপুন আর শেষের হিসাবটা পড়ুন। কত পেজ, কত ফাইল, কত link জুড়েছে, কত link লেখা হয়ে রয়ে গেছে আর কী কী বাদ পড়েছে, সব দেখাবে।

## যা ঠিক থাকে
- folder, আর Markdown ফাইলগুলো পেজ হিসেবে।
- `[[Page]]`, `[[Page|অন্য নাম]]` আর ফাইলের মধ্যে relative link।
- পেজে ব্যবহার করা ছবি আর ফাইল।
- পেজের নাম। Notion ফাইলনামের লম্বা ID বাদ যায়।

## যা বদলায় বা হারায়
- Notion-এর CSV ফাইল হিসেবে আসে, চালু database হিসেবে নয়। database-এর row আলাদা পেজ হয়ে আসতে পারে, property থাকে সাধারণ লেখা হিসেবে।
- front matter হয়ে যায় YAML code block। তার tag Folio-র tag হয় না।
- `[[Page#Heading]]`-এর মতো heading link পেজের শুরুতে নিয়ে যায়।
- embed করা নোট `![[Page]]` সাধারণ link হয়ে যায়।
- Obsidian plugin আর সেগুলোর বানানো জিনিস, যেমন Dataview query, চলে না।
- Obsidian callout-এর `[!note]` লেখাটা quote-এর ভেতরে থেকে যায়।
- `.obsidian`, `.trash` সহ লুকানো folder বাদ পড়ে। ২০০ MB-র বড় ফাইলও বাদ পড়ে।
- একবারে সর্বোচ্চ ৫ GB আর ৫০,০০০ item আনা যায়।

দুটো পেজের নাম এক হলে `[[link]]` ভুল পেজে যেতে পারে, সেগুলো দেখে নিন।

## ফল মিলিয়ে দেখুন
আগে টুকে রাখা পেজগুলো খুলুন। link-এ ক্লিক করুন, ছবি আর table দেখুন, মনে থাকা কোনো বাক্য search করুন, পেজের সংখ্যা মেলান। গোলমাল থাকলে নতুন space-টা মুছে, উৎসটা ঠিক করে আবার import করুন।

## অফলাইন আপনার জন্য কি না ভাবুন
অফলাইন মানে sync নেই, একসাথে এডিটও নেই। Folio Note-এর ফোন app নেই। নিয়মিত backup নিন: সবকিছু Markdown zip আকারে export করা যায়, backup-ও বানানো যায়।

আনা পেজগুলো AI agent দিয়ে গোছাতে চাইলে পড়ুন [নিজের agent কীভাবে যুক্ত করবেন](/bn/folio-note/blog/offline-notes-app-with-ai-agent)। agent যা পড়ে, তা আপনার বেছে নেওয়া AI provider-এর কাছে যায়।
