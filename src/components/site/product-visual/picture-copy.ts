import type { Locale } from "@/content/products";

interface PictureCopy {
  alt: Record<"talk" | "workspace" | "paper" | "folio" | "walletHome" | "walletMonth" | "guard", string>;
  chat: { name: string; status: string; lines: string[]; call: string; note: string };
  board: { columns: { title: string; cards: { text: string; by: string }[] }[]; wall: string };
  document: { status: string; share: string; title: string; start: string; typing: string; end: string };
}

export const PICTURE_COPY: Record<Locale, PictureCopy> = {
  en: {
    alt: {
      talk: "Drawing of a private chat in AbabilX Talk",
      workspace: "Drawing of a Kanban board and team wall in AbabilX Workspace",
      paper: "Drawing of a document two people are writing in AbabilX Paper",
      folio: "Folio Note with a meeting page and an AI agent that tidied it up",
      walletHome: "AbabilX Wallet home screen: balance 6,910 taka and 863 taka a day till the month ends",
      walletMonth: "AbabilX Wallet month screen: where the money went by category",
      guard: "AbabilX Guard list of apps that used the microphone, contacts or location in the background",
    },
    chat: {
      name: "Rina",
      status: "Encrypted chat",
      lines: ["Did you reach home?", "Just now. The bus was slow.", "Good. Call me when you are free."],
      call: "Voice call, 12 minutes",
      note: "Only you and Rina can open this chat",
    },
    board: {
      columns: [
        { title: "To do", cards: [{ text: "Print the menu", by: "Tania" }, { text: "Call the supplier", by: "Rafi" }] },
        { title: "Doing", cards: [{ text: "New shop photos", by: "Mim" }] },
        { title: "Done", cards: [{ text: "Order boxes", by: "Rafi" }] },
      ],
      wall: "Tania posted on the wall: We open at 10 on Friday.",
    },
    document: {
      status: "Two people are here",
      share: "Share",
      title: "Trip to Sylhet",
      start: "We leave on Thursday night and come back on Sunday.",
      typing: "Rafi is adding the train times",
      end: "Bring a raincoat and one warm layer.",
    },
  },
  bn: {
    alt: {
      talk: "AbabilX Talk-এর একটা প্রাইভেট চ্যাটের আঁকা ছবি",
      workspace: "AbabilX Workspace-এর Kanban বোর্ড ও টিম ওয়ালের আঁকা ছবি",
      paper: "AbabilX Paper-এ দুজন মিলে লেখা একটা ডকুমেন্টের আঁকা ছবি",
      folio: "Folio Note-এ একটা মিটিংয়ের পেজ, পাশে AI সেটা গুছিয়ে দিয়েছে",
      walletHome: "AbabilX Wallet হোম স্ক্রিন: হাতে ৬,৯১০ টাকা, মাস শেষ পর্যন্ত দিনে ৮৬৩ টাকা",
      walletMonth: "AbabilX Wallet মাসের স্ক্রিন: কোন খাতে কত টাকা গেছে",
      guard: "AbabilX Guard-এর তালিকা: কোন অ্যাপ ব্যাকগ্রাউন্ডে মাইক্রোফোন, কন্টাক্ট বা লোকেশন ব্যবহার করেছে",
    },
    chat: {
      name: "রিনা",
      status: "এনক্রিপ্টেড চ্যাট",
      lines: ["বাসায় পৌঁছেছ?", "এইমাত্র। বাস অনেক আস্তে চলছিল।", "আচ্ছা। ফ্রি হলে কল দিও।"],
      call: "ভয়েস কল, ১২ মিনিট",
      note: "এই চ্যাট শুধু আপনি আর রিনা খুলতে পারেন",
    },
    board: {
      columns: [
        { title: "করতে হবে", cards: [{ text: "মেনু ছাপানো", by: "তানিয়া" }, { text: "সাপ্লায়ারকে কল", by: "রাফি" }] },
        { title: "চলছে", cards: [{ text: "দোকানের নতুন ছবি", by: "মিম" }] },
        { title: "শেষ", cards: [{ text: "বাক্স অর্ডার", by: "রাফি" }] },
      ],
      wall: "তানিয়া ওয়ালে লিখেছে: শুক্রবার আমরা ১০টায় খুলব।",
    },
    document: {
      status: "দুজন এখানে আছেন",
      share: "শেয়ার",
      title: "সিলেট ভ্রমণ",
      start: "বৃহস্পতিবার রাতে রওনা, রবিবার ফেরা।",
      typing: "রাফি ট্রেনের সময় লিখছে",
      end: "রেইনকোট আর একটা গরম কাপড় সাথে নিও।",
    },
  },
};
