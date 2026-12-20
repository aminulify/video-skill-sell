"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Clapperboard, PlayCircle, Sparkles, Star } from "lucide-react";
import { site } from "@/lib/site";

// হেডলাইন: প্রথম লাইনে সমস্যা, দ্বিতীয় লাইনে সমাধান (গ্রেডিয়েন্ট)
const words = ["আর", "নয়", "ঘণ্টার", "পর", "ঘণ্টা", "এডিটিং—"];
const words2 = ["Claude", "দিয়েই", "বানান", "Pro", "লেভেলের", "ভিডিও"];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } };
const word = {
  hidden: { opacity: 0, y: 40, rotateX: -60, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden px-4 pb-20 pt-32 sm:px-6 md:pb-28 md:pt-40">
      {/* অ্যানিমেটেড পটভূমি */}
      <div className="bg-grid absolute inset-0 -z-10" />
      <motion.div
        className="absolute -left-32 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-purple-600/30 blur-[120px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-32 top-40 -z-10 h-[380px] w-[380px] rounded-full bg-fuchsia-600/25 blur-[120px]"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 -z-10 h-[300px] w-[300px] rounded-full bg-cyan-500/20 blur-[120px]"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-6xl text-center">
        {/* গোল প্রোফাইল পিকচার — ঘুরন্ত গ্রেডিয়েন্ট রিং ও আলোর আভাসহ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 16 }}
          className="mb-7 flex flex-col items-center"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="group relative h-28 w-28 sm:h-32 sm:w-32"
          >
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-purple-600 via-fuchsia-500 to-cyan-400 opacity-40 blur-xl transition-opacity duration-500 group-hover:opacity-70" />
            <div className="absolute -inset-[3px] animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,#a855f7,#ec4899,#fb923c,#22d3ee,#a855f7)]" />
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-ink bg-zinc-200">
              <Image
                src={site.ownerPhoto}
                alt={site.ownerName}
                fill
                priority
                sizes="128px"
                className="scale-125 object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-[1.35]"
              />
            </div>
            <span className="absolute bottom-2 right-2 h-4 w-4 rounded-full border-[3px] border-ink bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
          </motion.div>
          <p className="mt-4 text-lg font-semibold text-white">{site.ownerName}</p>
          <p className="text-sm text-zinc-400">{site.ownerRole}</p>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glow-border inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-zinc-200"
        >
          <Sparkles size={15} className="text-fuchsia-400" />
          নতুন ব্যাচে ভর্তি চলছে
        </motion.span>

        <motion.h1
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto mt-7 max-w-5xl text-4xl font-bold leading-[1.3] text-white [perspective:800px] sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="block">
            {words.map((w, i) => (
              <span key={i}>
                <motion.span variants={word} className="inline-block">
                  {w}
                </motion.span>{" "}
              </span>
            ))}
          </span>
          <span className="mt-1 block">
            {words2.map((w, i) => (
              <span key={i}>
                <motion.span variants={word} className="inline-block">
                  {/* প্রতিটি শব্দে একটু পিছিয়ে শুরু — তাই রঙ শব্দ থেকে শব্দে ঢেউয়ের মতো বয়ে যায় */}
                  <span className="text-gradient" style={{ animationDelay: `${-i * 0.45}s` }}>
                    {w}
                  </span>
                </motion.span>{" "}
              </span>
            ))}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {site.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#payment"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-8 py-4 text-lg font-semibold text-white shadow-[0_0_40px_rgba(217,70,239,0.45)] transition hover:scale-[1.03] hover:shadow-[0_0_60px_rgba(217,70,239,0.65)]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            এখনই শিখুন — {site.courseFeeBn} টাকা
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#gallery"
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-7 py-4 text-base font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/10"
          >
            <PlayCircle size={20} /> আমার কাজ দেখুন
          </a>
        </motion.div>

        {/* ছোট বেন্টো হাইলাইট কার্ড */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Bot, title: "Claude AI স্কিল", text: "প্রম্পট থেকে অটোমেশন" },
            { icon: Clapperboard, title: "ভিডিও এডিটিং", text: "ভাইরাল রিল ওয়ার্কফ্লো" },
            { icon: Star, title: "লাইফটাইম এক্সেস", text: "একবার পেমেন্ট, সবসময় শিখুন" },
          ].map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.4 + i * 0.12 }}
              whileHover={{ y: -6 }}
              className="glass glow-border flex items-center gap-4 rounded-2xl p-4 text-left"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple-500/30 to-fuchsia-500/30 text-fuchsia-300">
                <c.icon size={20} />
              </span>
              <span>
                <span className="block font-semibold text-white">{c.title}</span>
                <span className="block text-sm text-zinc-400">{c.text}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
