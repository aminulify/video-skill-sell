"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Lock, ShieldCheck } from "lucide-react";

export default function AdminLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("ইমেইল ও পাসওয়ার্ড দুটোই লিখুন।");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password: password.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.message || "লগইন ব্যর্থ হয়েছে।");
        return;
      }
      // পুরো পেজ রিলোড — কুকি নিশ্চিতভাবে নিয়ে ড্যাশবোর্ড খোলে
      window.location.assign("/admin");
    } catch {
      setError("নেটওয়ার্ক সমস্যা। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  }

  const input =
    "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-white placeholder:text-zinc-500 outline-none transition focus:border-fuchsia-400/60 focus:shadow-[0_0_0_4px_rgba(217,70,239,0.15)]";

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="mb-6 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white shadow-lg shadow-fuchsia-500/30">
          <ShieldCheck size={22} />
        </span>
        <div>
          <h3 className="text-xl font-bold text-white">এডমিন লগইন</h3>
          <p className="text-sm text-zinc-400">শুধুমাত্র অনুমোদিত এডমিনের জন্য</p>
        </div>
      </div>

      <label className="mb-1.5 block text-sm text-zinc-300" htmlFor="admin-email">ইমেইল</label>
      <input
        id="admin-email"
        type="email"
        autoComplete="username"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={input}
        placeholder="admin@example.com"
      />

      <label className="mb-1.5 mt-4 block text-sm text-zinc-300" htmlFor="admin-pass">পাসওয়ার্ড</label>
      <div className="relative">
        <input
          id="admin-pass"
          type={show ? "text" : "password"}
          autoComplete="current-password"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={`${input} pr-12`}
          placeholder="••••••••"
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
          className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-300"
        >
          {error}
        </motion.p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 py-3 font-semibold text-white shadow-lg shadow-fuchsia-600/30 transition hover:brightness-110 disabled:opacity-60"
      >
        {loading ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />}
        {loading ? "যাচাই হচ্ছে..." : "ড্যাশবোর্ডে প্রবেশ করুন"}
      </button>
    </form>
  );
}
