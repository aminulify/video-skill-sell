"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "./Reveal";

// ডেস্কটপে পাতার মতো ছড়ানো (fan) লেআউটের জন্য প্রতিটি কার্ডের ঘূর্ণন ও উচ্চতা
const fan = [
  { rotate: -6, y: 24 },
  { rotate: -2, y: 0 },
  { rotate: 2, y: 0 },
  { rotate: 6, y: 24 },
];
const labels = ["রিল এডিট #১", "রিল এডিট #২", "রিল এডিট #৩", "রিল এডিট #৪"];

function AutoVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  // কিছু ব্রাউজারে (বিশেষ করে iOS) muted অ্যাট্রিবিউট নিশ্চিত করে play() ডাকতে হয়
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    // স্ক্রিনে দেখা গেলে আবার চালু করা (ব্রাউজার পজ করলে)
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && v.paused && tryPlay(), { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      controlsList="nodownload nofullscreen noremoteplayback"
      onContextMenu={(e) => e.preventDefault()}
      className="h-full w-full object-cover"
    />
  );
}

export default function VideoGallery() {
  return (
    <section id="gallery" className="relative px-4 py-20 sm:px-6 md:py-28">
      <SectionHeading
        eyebrow="আমার কাজ"
        title={
          <>
            যেভাবে আমি <span className="text-gradient">ভিডিও এডিট</span> করি
          </>
        }
        subtitle="নিচের প্রতিটি ভিডিও আমার নিজের এডিট করা — এই কোর্সে ঠিক এই স্টাইল ও ওয়ার্কফ্লোটাই ধাপে ধাপে শেখানো হবে।"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* কানেক্টর লাইন — ডেস্কটপে আনুভূমিক, ট্যাবলেট/মোবাইলে উল্লম্ব */}
        <div className="flow-line pointer-events-none absolute left-[6%] right-[6%] top-1/2 hidden h-[2px] -translate-y-1/2 opacity-70 lg:block" />
        <div className="flow-line-v pointer-events-none absolute bottom-6 left-1/2 top-6 w-[2px] -translate-x-1/2 opacity-60 sm:hidden" />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-6">
          {site.videos.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 80, rotate: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-[320px]"
            >
              {/* lg স্ক্রিনে fan ঘূর্ণন; হোভারে সোজা হয়ে বড় হয় */}
              <div
                style={{ ["--r" as string]: `${fan[i].rotate}deg`, ["--ty" as string]: `${fan[i].y}px` }}
                className="group relative transition-transform duration-500 ease-out lg:[transform:rotate(var(--r))_translateY(var(--ty))] lg:hover:z-20 lg:hover:[transform:rotate(0deg)_translateY(-12px)_scale(1.06)] max-lg:hover:-translate-y-2"
              >
                {/* কানেক্টর বিন্দু */}
                <span className="absolute -top-4 left-1/2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_14px_4px_rgba(232,121,249,0.6)] lg:hidden" />

                <div className="glow-border relative overflow-hidden rounded-[28px] bg-panel p-[6px] shadow-2xl shadow-black/60 transition-shadow duration-500 group-hover:shadow-[0_20px_60px_-10px_rgba(217,70,239,0.45)]">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[22px] bg-black">
                    <AutoVideo src={src} />
                    {/* ওপরের ও নিচের গ্রেডিয়েন্ট + লেবেল */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/60 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" /> LIVE
                    </div>
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                      <span className="text-sm font-semibold text-white">{labels[i]}</span>
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition group-hover:scale-110 group-hover:bg-fuchsia-500">
                        <Play size={14} fill="currentColor" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
