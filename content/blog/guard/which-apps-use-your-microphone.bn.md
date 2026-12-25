---
title: কোন app আপনার মাইক্রোফোন আর ক্যামেরা ব্যবহার করছে
description: Android-এর Privacy dashboard দিয়ে দেখুন কোন app মাইক্রোফোন, ক্যামেরা আর লোকেশন ব্যবহার করেছে।
date: 2026-12-26
updated: 2026-12-26
---
Android 12 বা তার পরের ফোনে Settings খুলে Security and privacy (বা Privacy) থেকে Privacy dashboard-এ যান। Microphone, Camera বা Location বেছে নিলে দেখবেন কোন app কখন সেটা ব্যবহার করেছে। এর জন্য নতুন কিছু install করতে হয় না।

## Privacy dashboard দেখুন

1. **Settings** খুলুন।
2. **Security and privacy** বা **Privacy** তে ট্যাপ করুন। কিছু ফোনে আবার Privacy তে ট্যাপ করতে হয়।
3. **Privacy dashboard** খুলুন।
4. Microphone, Camera বা Location বেছে নিন।
5. কোনো app-এর permission বদলাতে সেটার নামে ট্যাপ করুন।

Android 12-তে গত ২৪ ঘণ্টার হিসাব দেখা যায়। Android 13-তে গত ৭ দিনের হিসাব দেখা যায়। ফোনের brand ভেদে menu-র নাম একটু আলাদা হয়। খুঁজে না পেলে Settings-এর search box-এ "privacy dashboard" লিখুন।

## সবুজ চিহ্নটা খেয়াল করুন

Android 12 থেকে কোনো app ক্যামেরা বা মাইক্রোফোন ব্যবহার করলে screen-এর ওপরে ডান দিকে সবুজ একটা চিহ্ন আসে। আপনি record, call বা ছবি তোলা কিছুই করছেন না, অথচ চিহ্নটা দেখা গেল, তাহলে dashboard খুলে দেখে নিন কোন app ছিল।

## অপ্রয়োজনীয় permission বন্ধ করুন

permission-এর তালিকায় সাধারণত বেছে নেওয়া যায়: শুধু app চালু থাকলে অনুমতি, প্রতিবার জিজ্ঞেস করা, অথবা অনুমতি না দেওয়া। call করার app-এর মাইক্রোফোন লাগে। সাধারণ calculator-এর লাগে না।

পুরো ফোনের মাইক্রোফোন বা ক্যামেরাও বন্ধ রাখা যায়। ওপর থেকে দুইবার নিচে swipe করে microphone বা camera tile-এ ট্যাপ করুন। tile না থাকলে Quick Settings-এর edit বাটন দিয়ে যোগ করে নিন।

## তালিকা দেখে কী বুঝবেন

তালিকায় নাম থাকলেই app গোয়েন্দাগিরি করছে, এমন না। Maps পথ দেখাতে লোকেশন নেয়। video call-এ ক্যামেরা আর মাইক্রোফোন লাগে। প্রতিটা entry দেখে দুটো জিনিস ভাবুন: তখন আপনি app-টা চালাচ্ছিলেন কি না, আর এই কাজের জন্য app-টার এটা আদৌ দরকার কি না।

দুটোর উত্তরই "না" হলে permission তুলে নিন। app-টার ওপর ভরসা না থাকলে বা আর কাজে না লাগলে uninstall করে দিন।

## AbabilX Guard বাড়তি কী দেয়

[AbabilX Guard](/bn/guard) আমাদের open source app, চলে Android 12 বা তার পরের ফোনে। কোন app কোন permission ব্যবহার করল, Android তার যে record রাখে, Guard সেটা পড়ে নিজের কাছে একটা কপি রাখে।

- ৩০ দিনের history, সাথে ২৪ ঘণ্টা, ৭ দিন আর ৩০ দিনের filter।
- app background-এ থেকে কিছু ব্যবহার করলে আলাদা করে চিহ্ন দেয়।
- মাইক্রোফোন, ক্যামেরা, লোকেশন ছাড়াও contacts, SMS, call log, clipboard আর notification access দেখায়।
- প্রতিটা app-এর আলাদা পাতায় দিন ধরে ধরে কাজের হিসাব।
- সব record আপনার ফোনেই থাকে, আর app-এ PIN lock আছে।

## চেষ্টা করার আগে সীমাবদ্ধতা জেনে নিন

Guard Google Play-তে নেই, আর আমরা এখনো কোনো তৈরি APK প্রকাশ করিনি। আপাতত [GitHub-এর source code](https://github.com/AbabilX/ababilx_gurd) থেকে নিজে build করতে হয়, যার জন্য Android-এর developer tools লাগে। এসব আপনার অচেনা হলে Privacy dashboard-ই ব্যবহার করুন।

ফোনে একবার **Wireless debugging** দিয়ে setup-ও করতে হয়। setup-এ সব permission allow করতে বলে, call log আর notification access সহ, কারণ Guard এগুলোর history-ও রাখে। রাজি হওয়ার আগে তালিকাটা পড়ে নিন।

Guard প্রতি ১৫ মিনিটে একবার check করে, তাই এটা সাথে সাথে সতর্ক করার alarm না। Android-এর record-এ শুধু শেষবারের ব্যবহার থাকে, তাই দুই check-এর মাঝের সব ব্যবহার তালিকায় নাও আসতে পারে। Guard কী ঘটেছে সেটা লিখে রাখে, কোনো app-কে মাইক্রোফোন ব্যবহার থেকে আটকায় না।

app-এ কোনো ad বা analytics নেই। internet লাগে শুধু তখন, যখন আপনি নিজের AbabilX chat link-এ রোজকার report পাঠানো চালু করেন। এটা চালু করা আপনার ইচ্ছা।
