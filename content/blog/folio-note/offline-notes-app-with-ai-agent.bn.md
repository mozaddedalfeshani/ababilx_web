---
title: নিজের AI agent সহ অফলাইন নোট app
description: নোট নিজের কম্পিউটারে রেখে Claude Code, Gemini, OpenRouter বা যেকোনো MCP client দিয়ে পড়া আর এডিট করানোর উপায়।
date: 2026-12-26
updated: 2026-12-26
---
এমন নোট app লাগবে যা নোট আপনার কম্পিউটারেই রাখে আর একটা MCP server দেয়। MCP হলো AI agent-কে tool ব্যবহার করতে দেওয়ার একটা প্রচলিত নিয়ম। Folio Note দুটোই করে, তবে মনে রাখবেন: নোট অফলাইনে চললেও বেশিরভাগ AI agent-এর internet লাগে, আর agent যা পড়ে তা তার provider-এর কাছে যায়।

## অফলাইন আর AI একসাথে মানে কী
"অফলাইন নোট" আর "cloud AI" আলাদা জিনিস। লেখা, খোঁজা আর গোছানো পুরোটা নিজের কম্পিউটারে হতে পারে। কিন্তু অনলাইন model-কে কোনো নোট নিয়ে কিছু বললে, সে যে লেখাটা পড়ে সেটা কম্পিউটার থেকে বাইরে যায়।

সব নোট app আর সব অনলাইন agent-এর বেলায় এটা খাটে। কোনো agent যুক্ত করার আগে:

- লেখা কোন কোম্পানির কাছে যাচ্ছে জানুন, তাদের data নীতি পড়ুন।
- agent পড়তে পারে এমন নোটে password, API key বা NID নম্বর রাখবেন না।
- agent দিয়ে অনেক পেজ বদলানোর আগে backup নিন।
- শুরুতে এমন mode রাখুন যা এডিটের আগে অনুমতি চায়।
- বদলগুলো মিলিয়ে দেখুন। agent তালিকা ভুল পড়তে পারে, লাইন বাদ দিতে পারে, বানিয়েও লিখতে পারে।

MCP-এর সুবিধা হলো এটা কোনো একটা agent-এ আটকে রাখে না। agent বদলালেও নোট আগের জায়গাতেই থাকে।

## Folio Note সেটআপ
[Folio Note](/bn/folio-note) হলো AbabilX-এর ফ্রি beta app, চলে macOS (Apple Silicon) আর Windows x64-এ। কোনো অ্যাকাউন্ট লাগে না। [folio.ababilx.com](https://folio.ababilx.com) থেকে নিতে পারেন।

app-এর ভেতরের agent panel ব্যবহার করতে পারেন, অথবা বাইরে চালানো agent যুক্ত করতে পারেন।

### app-এর agent panel-এ
- **Claude Code** আপনার নিজের Claude Code login ব্যবহার করে।
- **Gemini** চলে Antigravity দিয়ে, আপনার নিজের Google login-এ।
- **OpenRouter**-এ শুধু নিজের API key লাগে। Settings থেকে Agents খুলে key বসান, **Test key** চাপুন, save করুন, model বেছে **Use OpenRouter** চাপুন। টাকার model-এর জন্য OpenRouter অ্যাকাউন্টে credit লাগে।

### app-এর বাইরের agent থেকে
Settings থেকে Agents খুলে আপনার agent বাছুন। app আপনার কম্পিউটারের সঠিক path সহ command বা settings-এর লেখা দেখাবে। সেটাই copy করুন। Claude Code-এর command দেখতে এমন:

```
claude mcp add folio -- "/path/to/folio-mcp"
```

Codex CLI-তে লাগে `codex mcp add`। Gemini CLI, Cursor আর অন্য MCP client-এর জন্য app একটা ছোট JSON দেয়, যা তাদের settings-এ যোগ করতে হয়।

## প্রথম কাজ দিয়ে দেখুন
মিটিংয়ের এলোমেলো কিছু লেখা দিয়ে একটা test পেজ বানান। তারপর agent-কে বলুন:

```
Read my page "Weekly meeting" and turn the action items into a table with owner and due date. Do not guess missing values.
```

বাংলাতেও নির্দেশ দিয়ে দেখতে পারেন। ফল মূল লেখার সাথে মিলিয়ে নিন।

## নিয়ন্ত্রণ নিজের হাতে রাখুন
agent panel-এ permission mode বেছে নেওয়া যায়। **Manual** এডিটের আগে জিজ্ঞেস করে। **Plan** শুধু পড়ে আর প্রস্তাব দেয়, লেখে না। **Bypass** কিছু না জিজ্ঞেস করে সব চালায়, ঝুঁকি না বুঝলে এটা দেবেন না। agent পেজ বদলালে সেই বদল রাখতে বা ফিরিয়ে নিতে পারবেন।

এই নিয়ন্ত্রণগুলো app-এর panel-এর জন্য। বাইরের agent চলে তার নিজের permission সেটিংয়ে।

কোনো পেজ lock করলে agent সেটা বদলাতে পারে না। agent কিছু Trash-এ পাঠালে ৩০ দিন পর্যন্ত ফেরত আনা যায়।

## কম্পিউটার থেকে কী বাইরে যায়
Folio Note নিজে শুধু update আছে কি না দেখতে network ব্যবহার করে, সেটাও বন্ধ করা যায়। agent চালালে আপনার মেসেজ, যুক্ত করা পেজ আর agent যা পড়ে, সব আপনার বেছে নেওয়া provider-এর কাছে যায়। OpenRouter key কম্পিউটারের একটা সাধারণ ফাইলে থাকে, Mac-এ শুধু আপনার user সেটা পড়তে পারে, আর key যায় OpenRouter-এর কাছে।

## সীমাবদ্ধতা
Folio Note এখনো beta। কোনো sync server বা ফোন app নেই। ফোনে একই নোট বা টিমের সাথে একসাথে এডিট দরকার হলে এটা আপনার জন্য নয়। নিজের backup নিজে রাখুন।

অন্য জায়গায় নোট জমে থাকলে দেখুন [Notion বা Obsidian থেকে কীভাবে আনবেন](/bn/folio-note/blog/move-notes-from-notion-or-obsidian)।
