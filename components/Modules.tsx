"use client";

import { motion } from "framer-motion";
import { Bot, Brain, Clapperboard, Palette, Rocket, Type, Wand2, Workflow } from "lucide-react";
import { SectionHeading } from "./Reveal";

type Mod = {
  icon: typeof Bot;
  tag: string;
  title: string;
  text: string;
  points?: string[];
  span: string;
  accent: string;
};

const modules: Mod[] = [
  {
    icon: Brain,
    tag: "মডিউল ০১ · Claude AI",
    title: "Claude AI-এর বেসিক থেকে প্রো প্রম্পটিং",
    text: "Claude কীভাবে চিন্তা করে, কীভাবে নির্দেশ দিলে সেরা আউটপুট আসে — বাস্তব উদাহরণসহ।",
    points: ["প্রম্পট ইঞ্জিনিয়ারিং ফর্মুলা", "স্ক্রিপ্ট ও ক্যাপশন লেখা", "রিসার্চ ও আইডিয়া জেনারেশন"],
    span: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
    accent: "from-purple-500 to-fuchsia-500",
  },
  {
    icon: Wand2,
    tag: "মডিউল ০২ · Claude Skills",
    title: "নিজের Claude Skill তৈরি",
    text: "বারবার করা কাজকে একটি Skill বানিয়ে এক ক্লিকে করিয়ে নেওয়া।",
    span: "lg:col-span-2",
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    icon: Workflow,
    tag: "মডিউল ০৩ · অটোমেশন",
    title: "Claude দিয়ে ওয়ার্কফ্লো অটোমেশন",
    text: "কন্টেন্ট প্ল্যান, ফাইল গোছানো ও রিপিটেটিভ কাজ অটোমেট।",
    span: "",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    icon: Clapperboard,
    tag: "মডিউল ০৪ · এডিটিং",
    title: "র ফুটেজ থেকে স্টোরি কাট",
    text: "হুক, পেসিং ও রিটেনশন ধরে রাখার কাটিং টেকনিক।",
    span: "",
    accent: "from-orange-500 to-pink-500",
  },
  {
    icon: Type,
    tag: "মডিউল ০৫ · মোশন",
    title: "বাংলা কাইনেটিক টাইপোগ্রাফি ও সাবটাইটেল",
    text: "গ্রেডিয়েন্ট সাবটাইটেল, মোশন গ্রাফিক্স, B-roll ও SFX — প্রিমিয়াম লুক।",
    span: "sm:col-span-2 lg:col-span-2",
    accent: "from-violet-500 to-cyan-400",
  },
  {
    icon: Palette,
    tag: "মডিউল ০৬ · কালার",
    title: "কালার গ্রেডিং ও সিনেমাটিক লুক",
    text: "স্কিন টোন ঠিক রেখে মুড তৈরি।",
    span: "",
    accent: "from-amber-500 to-orange-500",
  },
  {
    icon: Rocket,
    tag: "মডিউল ০৭ · পাবলিশ",
    title: "এক্সপোর্ট ও ভাইরাল স্ট্র্যাটেজি",
    text: "সঠিক সেটিংসে এক্সপোর্ট, থাম্বনেইল ও পোস্টিং টিপস।",
    span: "",
    accent: "from-emerald-500 to-cyan-500",
  },
];

export default function Modules() {
  return (
    <section id="modules" className="relative px-4 py-20 sm:px-6 md:py-28">
      <SectionHeading
        eyebrow="কোর্স কারিকুলাম"
        title={
          <>
            কী কী <span className="text-gradient">শিখবেন</span>
          </>
        }
        subtitle="Claude AI-এর স্কিল আর আমার নিজের ভিডিও এডিটিং ওয়ার্কফ্লো — দুটো মিলিয়ে সাজানো ৭টি মডিউল।"
      />

      <div className="mx-auto grid max-w-6xl auto-rows-[minmax(190px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
        {modules.map((m, i) => (
          <motion.article
            key={m.title}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className={`glow-border glass group relative overflow-hidden rounded-3xl p-6 ${m.span}`}
          >
            <div
              className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${m.accent} opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-30`}
            />
            <span
              className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${m.accent} text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`}
            >
              <m.icon size={22} />
            </span>
            <p className="mt-5 text-xs font-medium tracking-wide text-zinc-500">{m.tag}</p>
            <h3 className="mt-1.5 text-lg font-bold leading-snug text-white md:text-xl">{m.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{m.text}</p>
            {m.points && (
              <ul className="mt-5 space-y-2.5">
                {m.points.map((p) => (
                  <li key={p} className="flex items-center gap-2.5 text-sm text-zinc-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_2px_rgba(232,121,249,0.6)]" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
