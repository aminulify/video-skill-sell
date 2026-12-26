"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileArchive,
  Hash,
  Loader2,
  Mail,
  MailCheck,
  Phone,
  PlayCircle,
  Send,
  User,
} from "lucide-react";
import { site } from "@/lib/site";
import { normalizeEnrollment, validateEnrollment, type EnrollErrors, type EnrollField } from "@/lib/validation";
import Reveal, { SectionHeading } from "./Reveal";

// ফর্ম সাবমিটের পর ব্যবহারকারীকে দেখানো পরবর্তী ধাপগুলো
const afterSteps = [
  {
    icon: Clock,
    title: "পেমেন্ট স্ট্যাটাস: Pending",
    text: "আপনার ফর্ম সফলভাবে জমা হয়েছে এবং পেমেন্ট বর্তমানে পেন্ডিং (Pending) অবস্থায় রয়েছে। পেমেন্ট অনুমোদনের পর পরবর্তী ধাপ শুরু হবে।",
    accent: "from-amber-500 to-orange-500",
  },
  {
    icon: MailCheck,
    title: "ড্রাইভ লিংক আসবে ইমেইলে",
    text: "পেমেন্ট অনুমোদিত হওয়ার সাথে সাথেই ড্রাইভের ইউআরএল (Drive URL) আপনার ইমেইলে পাঠিয়ে দেওয়া হবে। অনুগ্রহ করে আপনার ইমেইল ইনবক্স চেক করুন।",
    accent: "from-sky-500 to-cyan-400",
  },
  {
    icon: FileArchive,
    title: "জিপ ফাইল ডাউনলোড ও এক্সট্রাক্ট",
    text: "ইমেইলে প্রাপ্ত ড্রাইভ লিংক থেকে জিপ (ZIP) ফাইলটি ডাউনলোড করুন। এরপর ফাইলের ওপর রাইট ক্লিক করে 'Extract' বা আনজিপ করে ফাইলগুলো ব্যবহার করুন।",
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    icon: PlayCircle,
    title: "ভিডিও গাইড দেখুন",
    text: "ড্রাইভ ফোল্ডারের ভেতরে থাকা ভিডিওটি দেখে পুরো প্রক্রিয়াটি ভালোভাবে বুঝে নিন।",
    accent: "from-purple-500 to-violet-500",
  },
];

const steps = [
  "বিকাশ অ্যাপ বা *247# ডায়াল করে Send Money সিলেক্ট করুন",
  "নিচের বিকাশ নম্বরটি দিন (পার্সোনাল)",
  `টাকার পরিমাণ লিখুন: ${site.courseFeeBn} টাকা`,
  "পেমেন্ট শেষে SMS থেকে TrxID কপি করে ফর্মে দিন",
];

const fields: { name: EnrollField; label: string; placeholder: string; type: string; icon: typeof User; mode?: "tel" | "email" | "text" }[] = [
  { name: "fullName", label: "পূর্ণ নাম", placeholder: "আপনার পূর্ণ নাম লিখুন", type: "text", icon: User },
  { name: "phone", label: "মোবাইল নম্বর", placeholder: "01XXXXXXXXX", type: "tel", icon: Phone, mode: "tel" },
  { name: "email", label: "ইমেইল অ্যাড্রেস", placeholder: "name@gmail.com", type: "email", icon: Mail, mode: "email" },
  { name: "trxId", label: "বিকাশ ট্রানজেকশন আইডি (TrxID)", placeholder: "যেমন: 9A7B6C5D4E", type: "text", icon: Hash },
];

function CopyNumber() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.bkashNumber);
    } catch {
      // পুরনো ব্রাউজারের জন্য বিকল্প পদ্ধতি
      const ta = document.createElement("textarea");
      ta.value = site.bkashNumber;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div className="relative flex flex-col items-stretch gap-3 rounded-2xl border border-bkash/30 bg-bkash/10 p-4 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch">
      <div>
        <p className="text-xs text-pink-200/80">বিকাশ নম্বর (Send Money · পার্সোনাল)</p>
        <p className="mt-1 font-mono text-2xl font-bold tracking-wider text-white sm:text-3xl">{site.bkashNumber}</p>
      </div>
      <motion.button
        type="button"
        onClick={copy}
        whileTap={{ scale: 0.94 }}
        className={`flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 font-semibold text-white transition ${
          copied ? "bg-emerald-500 shadow-[0_0_24px_rgba(16,185,129,0.5)]" : "bg-bkash hover:brightness-110 shadow-[0_0_24px_rgba(226,19,110,0.45)]"
        }`}
      >
        {copied ? <Check size={18} /> : <Copy size={18} />}
        {copied ? "কপি হয়েছে!" : "কপি করুন"}
      </motion.button>
      <AnimatePresence>
        {copied && (
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute -top-3 right-4 rounded-full bg-emerald-500 px-3 py-0.5 text-xs font-medium text-white shadow-lg"
            role="status"
          >
            কপি হয়েছে!
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Payment() {
  const [values, setValues] = useState<Record<EnrollField, string>>({ fullName: "", phone: "", email: "", trxId: "" });
  const [errors, setErrors] = useState<EnrollErrors>({});
  const [touched, setTouched] = useState<Partial<Record<EnrollField, boolean>>>({});
  const [honeypot, setHoneypot] = useState("");
  const [loading, setLoading] = useState(false);
  const [serverMsg, setServerMsg] = useState("");
  const [success, setSuccess] = useState(false);

  function update(name: EnrollField, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validateEnrollment(normalizeEnrollment(next)));
  }

  function blur(name: EnrollField) {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validateEnrollment(normalizeEnrollment(values)));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerMsg("");
    const data = normalizeEnrollment(values);
    const errs = validateEnrollment(data);
    setErrors(errs);
    setTouched({ fullName: true, phone: true, email: true, trxId: true });
    if (Object.keys(errs).length > 0) {
      setServerMsg("অনুগ্রহ করে সবগুলো বাধ্যতামূলক ঘর সঠিকভাবে পূরণ করুন।");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: honeypot }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setServerMsg(json.message || "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        return;
      }
      setSuccess(true);
    } catch {
      setServerMsg("নেটওয়ার্ক সমস্যা। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="payment" className="relative overflow-hidden px-4 py-20 sm:px-6 md:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-bkash/10 blur-[140px]" />

      <SectionHeading
        eyebrow="ভর্তি ও পেমেন্ট"
        title={
          <>
            মাত্র <span className="text-gradient">{site.courseFeeBn} টাকায়</span> আজই শুরু করুন
          </>
        }
        subtitle="বিকাশে Send Money করে নিচের ফর্মটি পূরণ করুন। পেমেন্ট যাচাই হলে আপনার ইমেইলে কোর্সের এক্সেস লিংক পাঠানো হবে।"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-5">
        {/* বাম পাশ: ফি ও পেমেন্ট নির্দেশনা */}
        <Reveal className="glow-border glass rounded-3xl p-6 sm:p-8 lg:col-span-2">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-bkash px-3 py-1 text-xs font-semibold text-white">bKash</span>
            <span className="text-xs text-zinc-400">একবারের পেমেন্ট</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p className="text-sm text-zinc-400">
              রেগুলার ফি:{" "}
              <del className="text-xl font-semibold text-zinc-400 decoration-red-500 decoration-2">৳{site.regularFeeBn} টাকা</del>
            </p>
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">{site.discountBn} ছাড়</span>
          </div>
          <p className="mt-4 text-sm font-medium text-zinc-300">ডিসকাউন্ট প্রাইস</p>
          <div className="mt-1 flex items-end gap-2">
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 12 }}
              className="text-gradient text-6xl font-bold leading-none sm:text-7xl"
            >
              ৳{site.courseFeeBn}
            </motion.span>
            <span className="mb-2 text-lg text-zinc-300">টাকা</span>
          </div>
          <p className="mt-2 text-sm text-zinc-500">পেমেন্ট পদ্ধতি: বিকাশ Send Money (পার্সোনাল)</p>

          <div className="mt-7">
            <CopyNumber />
          </div>

          <ol className="mt-7 space-y-4">
            {steps.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex gap-3 text-sm leading-relaxed text-zinc-300"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-bkash to-fuchsia-600 text-xs font-bold text-white">
                  {["১", "২", "৩", "৪"][i]}
                </span>
                {s}
              </motion.li>
            ))}
          </ol>
        </Reveal>

        {/* ডান পাশ: বাধ্যতামূলক ফর্ম */}
        <Reveal delay={0.15} className="glow-border glass relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-3">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center"
              >
                <motion.span
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                  className="grid h-20 w-20 place-items-center rounded-full bg-emerald-500/15 text-emerald-400 shadow-[0_0_60px_rgba(16,185,129,0.4)]"
                >
                  <CheckCircle2 size={46} />
                </motion.span>
                <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">ধন্যবাদ, {values.fullName.split(" ")[0]}!</h3>
                <p className="mt-2 text-zinc-300">আপনার ফর্ম সফলভাবে জমা হয়েছে।</p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-sm">
                  <span className="rounded-xl bg-white/5 px-3 py-1.5 font-mono text-zinc-400">TrxID: {normalizeEnrollment(values).trxId}</span>
                  <span className="rounded-xl bg-white/5 px-3 py-1.5 text-zinc-400">
                    ইমেইল: <span className="text-white">{normalizeEnrollment(values).email}</span>
                  </span>
                </div>

                <h4 className="mt-8 w-full text-left text-lg font-bold text-white">এরপর যা হবে</h4>
                <ol className="mt-4 w-full space-y-3 text-left">
                  {afterSteps.map((s, i) => (
                    <motion.li
                      key={s.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      {/* ধাপগুলোর মাঝের সংযোগ রেখা */}
                      {i < afterSteps.length - 1 && (
                        <span className="absolute bottom-[-14px] left-[38px] top-[60px] w-[2px] bg-gradient-to-b from-white/20 to-transparent" />
                      )}
                      <span className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${s.accent} text-white shadow-lg`}>
                        <s.icon size={20} />
                        <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[11px] font-bold text-white ring-1 ring-white/20">
                          {["১", "২", "৩", "৪"][i]}
                        </span>
                      </span>
                      <span>
                        <span className="block font-semibold text-white">{s.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-zinc-400">{s.text}</span>
                      </span>
                    </motion.li>
                  ))}
                </ol>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -20 }}>
                <h3 className="text-xl font-bold text-white sm:text-2xl">রেজিস্ট্রেশন ফর্ম</h3>
                <p className="mt-1 text-sm text-zinc-400">
                  <span className="text-red-400">*</span> চিহ্নিত সবগুলো ঘর পূরণ করা বাধ্যতামূলক
                </p>

                {/* স্প্যাম-বট ফাঁদ: মানুষ এটি দেখতে পায় না */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  aria-hidden="true"
                />

                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {fields.map((f, i) => {
                    const err = touched[f.name] ? errors[f.name] : undefined;
                    return (
                      <motion.div
                        key={f.name}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + i * 0.08 }}
                        className={f.name === "trxId" ? "md:col-span-2" : ""}
                      >
                        <label htmlFor={f.name} className="mb-1.5 block text-sm font-medium text-zinc-200">
                          {f.label} <span className="text-red-400">*</span>
                        </label>
                        <div className="relative">
                          <f.icon
                            size={18}
                            className={`pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 ${err ? "text-red-400" : "text-zinc-500"}`}
                          />
                          <input
                            id={f.name}
                            name={f.name}
                            type={f.type}
                            inputMode={f.mode}
                            required
                            aria-invalid={!!err}
                            aria-describedby={err ? `${f.name}-err` : undefined}
                            value={values[f.name]}
                            onChange={(e) => update(f.name, e.target.value)}
                            onBlur={() => blur(f.name)}
                            placeholder={f.placeholder}
                            className={`w-full rounded-xl border bg-black/40 py-3.5 pl-11 pr-4 text-white outline-none transition placeholder:text-zinc-600 ${
                              f.name === "trxId" ? "font-mono uppercase tracking-wider" : ""
                            } ${
                              err
                                ? "border-red-500/60 focus:shadow-[0_0_0_4px_rgba(239,68,68,0.15)]"
                                : "border-white/10 focus:border-fuchsia-400/60 focus:shadow-[0_0_0_4px_rgba(217,70,239,0.15)]"
                            }`}
                          />
                        </div>
                        <AnimatePresence>
                          {err && (
                            <motion.p
                              id={`${f.name}-err`}
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-1.5 flex items-start gap-1.5 text-sm text-red-400"
                            >
                              <AlertCircle size={15} className="mt-0.5 shrink-0" /> {err}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {serverMsg && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0, x: [0, -6, 6, -3, 3, 0] }}
                      exit={{ opacity: 0 }}
                      className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                      role="alert"
                    >
                      {serverMsg}
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative mt-7 flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-bkash via-fuchsia-600 to-purple-600 py-4 text-lg font-semibold text-white shadow-[0_0_40px_rgba(226,19,110,0.4)] transition disabled:opacity-60"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  {loading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
                  {loading ? "জমা হচ্ছে..." : "সাবমিট করুন"}
                </motion.button>

                <p className="mt-4 text-center text-xs text-zinc-500">
                  সাবমিট করার পর আপনার তথ্য নিরাপদে সংরক্ষিত হবে এবং পেমেন্ট যাচাইয়ের পর এক্সেস দেওয়া হবে।
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
