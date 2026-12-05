// সাইটের সব লেখা ও তালিকা এখানে। কিছু বদলাতে চাইলে শুধু এই ফাইলটি এডিট করুন।

export const site = {
  name: "মৃধা এগ্রো ফার্ম",
  description:
    "দেশি মাছ ও কার্প জাতীয় মাছের যত্নে গড়া খামার। পুকুরের অভিজ্ঞতা থেকে মাছ চাষের সহজ টিপস ভাগ করি সবার সাথে।",
  facebook: "https://www.facebook.com/mridhaagrofarm2026",
};

export const navLinks = [
  { href: "#about", label: "পরিচিতি" },
  { href: "#owner", label: "প্রতিষ্ঠাতা" },
  { href: "#fish", label: "মাছ" },
  { href: "#videos", label: "ভিডিও" },
  { href: "#tips", label: "টিপস" },
  { href: "#follow", label: "ফলো করুন" },
  { href: "#contact", label: "যোগাযোগ" },
];

export type FishShape = "fish" | "whiskers" | "shrimp";

export type Fish = {
  name: string;
  layer: string;
  color: string;
  scale: number;
  shape?: FishShape;
};

export const fishes: Fish[] = [
  { name: "রুই", layer: "মধ্য স্তর", color: "#c98b6b", scale: 1 },
  { name: "কাতলা", layer: "উপরের স্তর", color: "#8fa3a8", scale: 1.15 },
  { name: "মৃগেল", layer: "তলার স্তর", color: "#c9a36b", scale: 0.95 },
  { name: "সিলভার কার্প", layer: "উপরের স্তর", color: "#cfd8dc", scale: 1.05 },
  { name: "জাপানি কার্প", layer: "তলার স্তর", color: "#b9894a", scale: 1 },
  { name: "বাটা", layer: "তলার স্তর", color: "#a8b0a0", scale: 0.8 },
  { name: "টেংরা", layer: "দেশি মাছ", color: "#b8a06a", scale: 0.85, shape: "whiskers" },
  { name: "পাবদা", layer: "দেশি মাছ", color: "#d9cfb8", scale: 0.95, shape: "whiskers" },
  { name: "তেলাপিয়া", layer: "চাষের জনপ্রিয় মাছ", color: "#7d8f8a", scale: 1 },
  { name: "চিংড়ি", layer: "তলার স্তর", color: "#e98a5a", scale: 1, shape: "shrimp" },
  { name: "দেশি মাছ", layer: "বিভিন্ন জাত", color: "#e8c46a", scale: 0.9 },
];

export type Episode = {
  no: string;
  title: string;
  description: string;
  /** ভিডিওর লিংক থাকলে এখানে দিন, তাহলে কার্ডটি ক্লিক করা যাবে */
  url?: string;
};

// পর্বের নামগুলো নমুনা — আপনার আসল ভিডিওর নাম ও লিংক দিয়ে বদলে নিন।
export const episodes: Episode[] = [
  { no: "১", title: "পুকুর প্রস্তুতি", description: "চুন, পানি আর তলার কাদা — শুরুটা ঠিক করলে অর্ধেক কাজ শেষ।" },
  { no: "২", title: "পোনা ছাড়ার নিয়ম", description: "পোনা ছাড়ার আগে পানির তাপমাত্রা মিলিয়ে নেওয়ার কৌশল।" },
  { no: "৩", title: "মিশ্র চাষের হিসাব", description: "কোন মাছ কত অনুপাতে ছাড়লে সবগুলো ভালো বাড়ে।" },
  { no: "৪", title: "পানির রং দেখে বোঝা", description: "সবুজ, ঘোলা না স্বচ্ছ — পানির রং কী বলছে।" },
  { no: "৫", title: "অক্সিজেনের অভাব", description: "ভোরে মাছ ভেসে উঠলে কী করবেন।" },
  { no: "৬", title: "খাবারের সঠিক পরিমাণ", description: "মাছের ওজন অনুযায়ী দৈনিক খাবারের হিসাব।" },
];

export const tips = [
  { title: "পানির গুণাগুণ", body: "নিয়মিত পানির রং, গন্ধ আর মাছের আচরণ লক্ষ্য রাখুন। সমস্যা আগে ধরা পড়লে ক্ষতি কম।" },
  { title: "সঠিক খাবার", body: "মাছের মোট ওজন অনুযায়ী খাবার দিন। বেশি খাবার পানি নষ্ট করে, খরচও বাড়ায়।" },
  { title: "সঠিক মজুদ", body: "পুকুরের আয়তন অনুযায়ী পোনা ছাড়ুন। বেশি ঘনত্বে মাছ ধীরে বাড়ে।" },
  { title: "রোগ প্রতিরোধ", body: "পরিষ্কার পুকুর আর সুস্থ পোনা — রোগ ঠেকানোর সবচেয়ে সহজ উপায়।" },
  { title: "মৌসুম বুঝে যত্ন", body: "শীতে খাবার কমান, গরমে অক্সিজেনের দিকে বাড়তি নজর দিন।" },
  { title: "হিসাব রাখুন", body: "খাবার, ওষুধ আর বিক্রির খাতা রাখলে লাভ-ক্ষতি পরিষ্কার বোঝা যায়।" },
];

export const socials = [
  {
    name: "Facebook",
    label: "ফেসবুক পেজ",
    color: "#1877f2",
    url: "https://www.facebook.com/mridhaagrofarm2026",
    icon: "M14 8h3V4h-3c-3 0-5 2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z",
  },
  {
    name: "YouTube",
    label: "ইউটিউব চ্যানেল",
    color: "#ff0000",
    url: "https://youtube.com/@mridhaagrofarm2026",
    icon: "M22 8.5c-.2-1.5-1.3-2.6-2.8-2.7C17 5.6 14.5 5.5 12 5.5s-5 .1-7.2.3C3.3 5.9 2.2 7 2 8.5 1.8 10 1.8 14 2 15.5c.2 1.5 1.3 2.6 2.8 2.7 2.2.2 4.7.3 7.2.3s5-.1 7.2-.3c1.5-.1 2.6-1.2 2.8-2.7.2-1.5.2-5.5 0-7zM10 15V9l5 3z",
  },
  {
    name: "TikTok",
    label: "টিকটক",
    color: "#111111",
    url: "https://www.tiktok.com/@mridha.agro.farm",
    icon: "M16 3c.4 2.3 1.9 3.9 4 4.2v3.3c-1.5 0-2.9-.4-4-1.2V15a6 6 0 1 1-6-6v3.3a2.7 2.7 0 1 0 2.7 2.7V3z",
  },
  {
    name: "Instagram",
    label: "ইনস্টাগ্রাম",
    color: "#d6249f",
    url: "https://www.instagram.com/mridhaagrofarm2026/",
    icon: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
  },
  {
    name: "Threads",
    label: "থ্রেডস",
    color: "#000000",
    url: "https://www.threads.com/@mridhaagrofarm2026",
    icon: "M12 2a10 10 0 1 0 6 18l-1.2-1.6A8 8 0 1 1 20 12v1a2 2 0 0 1-4 0V8h-2v.8A4 4 0 1 0 16.6 15 4 4 0 0 0 22 13v-1A10 10 0 0 0 12 2zm0 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4z",
  },
];

export const contactSubjects = ["মাছ কিনতে চাই", "চাষ নিয়ে পরামর্শ", "অন্যান্য"];
