"use client";

import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 px-4 pb-10 pt-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="group flex items-center gap-3">
              <BrandLogo size={44} />
              <span className="text-lg font-bold text-white">{site.brandName}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">{site.tagline} — সহজ বাংলায়, হাতে-কলমে।</p>
          </div>

          <div>
            <h4 className="font-semibold text-white">দ্রুত লিংক</h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-zinc-400 transition hover:translate-x-1 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white">পেমেন্ট তথ্য</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                কোর্স ফি: <del className="text-zinc-500">৳{site.regularFeeBn}</del>{" "}
                <span className="font-semibold text-white">৳{site.courseFeeBn} টাকা</span>
              </li>
              <li>বিকাশ (Send Money): {site.bkashNumber}</li>
              <li>পেমেন্ট যাচাইয়ের পর ইমেইলে এক্সেস লিংক</li>
            </ul>
          </div>
        </div>

        {/* লাল রঙের কপিরাইট সতর্কবার্তা */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-2xl border-2 border-red-600 bg-red-950/60 p-5 shadow-[0_0_40px_rgba(220,38,38,0.25)] sm:p-6"
          role="alert"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 shrink-0 animate-pulse text-red-500" size={26} />
            <p className="text-sm font-medium leading-relaxed text-red-400 sm:text-base">
              <strong className="font-bold text-red-500">সতর্কবার্তা:</strong> এই ওয়েবসাইট ও প্রজেক্ট ফোল্ডারের সমস্ত কন্টেন্ট, ভিডিও
              এবং রিসোর্স সম্পূর্ণ কপিরাইট সংরক্ষিত। আমার পূর্বানুমতি ছাড়া এই ফোল্ডার বা এর কোনো অংশ কারো সাথে শেয়ার করা, বিনা অনুমতিতে
              বিতরণ করা বা কোথাও ব্যবহার করা সম্পূর্ণ বেআইনি। এমন কিছু প্রমাণিত হলে কঠোর আইনি ব্যবস্থা নেওয়া হবে।
            </p>
          </div>
        </motion.div>

        <p className="mt-8 text-center text-xs text-zinc-500">
          © {year} {site.brandName} · সর্বস্বত্ব সংরক্ষিত
        </p>
      </div>
    </footer>
  );
}
