"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CheckCircle2, Clock, Copy, Home, Loader2, LogOut, RefreshCw, Search, Users, Wallet } from "lucide-react";
import type { Enrollment, EnrollmentStatus } from "@/lib/db";

type Filter = "all" | EnrollmentStatus;

const bnDigits = (n: number | string) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);

function formatTime(iso: string) {
  return new Date(iso).toLocaleString("bn-BD", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function StatusBadge({ status }: { status: EnrollmentStatus }) {
  return status === "Paid" ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
      <CheckCircle2 size={13} /> Paid
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
      <Clock size={13} /> Pending
    </span>
  );
}

function CopyText({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(text).catch(() => {});
        setOk(true);
        setTimeout(() => setOk(false), 1500);
      }}
      className="ml-1.5 inline-grid h-6 w-6 place-items-center rounded-md text-zinc-500 hover:bg-white/10 hover:text-white"
      aria-label="কপি করুন"
      title={ok ? "কপি হয়েছে!" : "কপি করুন"}
    >
      {ok ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
    </button>
  );
}

export default function Dashboard({ initialRows, dbError }: { initialRows: Enrollment[]; dbError: string }) {
  const router = useRouter();
  const [rows, setRows] = useState(initialRows);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [busy, setBusy] = useState<number | null>(null);
  const [toast, setToast] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const stats = useMemo(() => {
    const paid = rows.filter((r) => r.status === "Paid");
    return {
      total: rows.length,
      paid: paid.length,
      pending: rows.length - paid.length,
      revenue: paid.reduce((s, r) => s + r.amount, 0),
    };
  }, [rows]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (filter === "all" || r.status === filter) &&
        (!q || [r.full_name, r.phone, r.email, r.trx_id].some((v) => v.toLowerCase().includes(q)))
    );
  }, [rows, query, filter]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  }

  async function setStatus(id: number, status: EnrollmentStatus) {
    setBusy(id);
    const prev = rows;
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
    try {
      const res = await fetch(`/api/admin/enrollments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.refresh();
        return;
      }
      if (!res.ok) throw new Error(data.message);
      showToast(status === "Paid" ? "✅ Paid হিসেবে আপডেট হয়েছে" : "⏳ Pending-এ ফেরত নেওয়া হয়েছে");
    } catch (e) {
      setRows(prev);
      showToast((e as Error).message || "আপডেট ব্যর্থ হয়েছে");
    } finally {
      setBusy(null);
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  function refresh() {
    setRefreshing(true);
    router.refresh();
    setTimeout(() => setRefreshing(false), 800);
  }

  // সার্ভার থেকে নতুন ডেটা এলে আপডেট
  const [lastInitial, setLastInitial] = useState(initialRows);
  if (initialRows !== lastInitial) {
    setLastInitial(initialRows);
    setRows(initialRows);
  }

  const statCards = [
    { label: "মোট সাবমিশন", value: bnDigits(stats.total), icon: Users, accent: "from-purple-500 to-fuchsia-500" },
    { label: "Pending", value: bnDigits(stats.pending), icon: Clock, accent: "from-amber-500 to-orange-500" },
    { label: "Paid", value: bnDigits(stats.paid), icon: CheckCircle2, accent: "from-emerald-500 to-teal-500" },
    { label: "মোট আয়", value: `৳${bnDigits(stats.revenue)}`, icon: Wallet, accent: "from-pink-500 to-rose-500" },
  ];

  const ActionButton = ({ r }: { r: Enrollment }) =>
    r.status === "Pending" ? (
      <button
        onClick={() => setStatus(r.id, "Paid")}
        disabled={busy === r.id}
        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
      >
        {busy === r.id ? <Loader2 size={13} className="animate-spin" /> : <Check size={13} />} Paid করুন
      </button>
    ) : (
      <button
        onClick={() => setStatus(r.id, "Pending")}
        disabled={busy === r.id}
        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-300 transition hover:bg-white/10 disabled:opacity-50"
      >
        {busy === r.id ? <Loader2 size={13} className="animate-spin" /> : <Clock size={13} />} Pending করুন
      </button>
    );

  return (
    <main className="relative min-h-screen px-4 py-8 sm:px-6">
      <div className="bg-grid absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h1 className="text-2xl font-bold text-white">এডমিন ড্যাশবোর্ড</h1>
            <p className="text-sm text-zinc-400">পেমেন্ট যাচাই করে স্ট্যাটাস আপডেট করুন ও এক্সেস লিংক পাঠান</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={refresh} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 hover:bg-white/10">
              <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} /> রিফ্রেশ
            </button>
            <Link href="/" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 hover:bg-white/10">
              <Home size={16} /> হোম
            </Link>
            <button onClick={logout} className="inline-flex items-center gap-2 rounded-xl bg-red-600/90 px-4 py-2 text-sm font-medium text-white hover:bg-red-600">
              <LogOut size={16} /> লগআউট
            </button>
          </div>
        </motion.header>

        {dbError && <p className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-red-300">{dbError}</p>}

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="glow-border glass rounded-2xl p-5"
            >
              <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${s.accent} text-white`}>
                <s.icon size={18} />
              </span>
              <p className="mt-4 text-sm text-zinc-400">{s.label}</p>
              <p className="mt-1 text-2xl font-bold text-white sm:text-3xl">{s.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="নাম, ফোন, ইমেইল বা TrxID দিয়ে খুঁজুন"
              className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-10 pr-4 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-fuchsia-400/60"
            />
          </div>
          <div className="flex gap-1 rounded-xl border border-white/10 bg-black/30 p-1">
            {(["all", "Pending", "Paid"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative rounded-lg px-4 py-1.5 text-sm transition ${filter === f ? "text-white" : "text-zinc-400 hover:text-zinc-200"}`}
              >
                {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-lg bg-white/10" />}
                <span className="relative">{f === "all" ? "সব" : f}</span>
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="glass mt-6 rounded-2xl p-12 text-center text-zinc-400">কোনো সাবমিশন পাওয়া যায়নি।</div>
        ) : (
          <>
            {/* ডেস্কটপ: টেবিল */}
            <div className="glass mt-6 hidden overflow-x-auto rounded-2xl lg:block">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 text-xs uppercase tracking-wide text-zinc-400">
                  <tr>
                    <th className="px-5 py-4 font-medium">নাম</th>
                    <th className="px-5 py-4 font-medium">মোবাইল</th>
                    <th className="px-5 py-4 font-medium">ইমেইল</th>
                    <th className="px-5 py-4 font-medium">TrxID</th>
                    <th className="px-5 py-4 font-medium">সময়</th>
                    <th className="px-5 py-4 font-medium">স্ট্যাটাস</th>
                    <th className="px-5 py-4 font-medium">অ্যাকশন</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence initial={false}>
                    {visible.map((r) => (
                      <motion.tr
                        key={r.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="border-b border-white/5 transition-colors hover:bg-white/[0.03]"
                      >
                        <td className="px-5 py-4 font-medium text-white">{r.full_name}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-zinc-300">
                          <a href={`tel:${r.phone}`} className="hover:text-white">{r.phone}</a>
                          <CopyText text={r.phone} />
                        </td>
                        <td className="px-5 py-4 text-zinc-300">
                          <a href={`mailto:${r.email}`} className="hover:text-white">{r.email}</a>
                          <CopyText text={r.email} />
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 font-mono text-zinc-200">
                          {r.trx_id}
                          <CopyText text={r.trx_id} />
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-zinc-400">{formatTime(r.created_at)}</td>
                        <td className="px-5 py-4"><StatusBadge status={r.status} /></td>
                        <td className="px-5 py-4"><ActionButton r={r} /></td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* মোবাইল/ট্যাবলেট: কার্ড */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:hidden">
              {visible.map((r, i) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.04, 0.4) }}
                  className="glass rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-white">{r.full_name}</p>
                    <StatusBadge status={r.status} />
                  </div>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between gap-2"><dt className="text-zinc-500">মোবাইল</dt><dd className="text-zinc-200">{r.phone}<CopyText text={r.phone} /></dd></div>
                    <div className="flex justify-between gap-2"><dt className="text-zinc-500">ইমেইল</dt><dd className="truncate text-zinc-200">{r.email}<CopyText text={r.email} /></dd></div>
                    <div className="flex justify-between gap-2"><dt className="text-zinc-500">TrxID</dt><dd className="font-mono text-zinc-200">{r.trx_id}<CopyText text={r.trx_id} /></dd></div>
                    <div className="flex justify-between gap-2"><dt className="text-zinc-500">সময়</dt><dd className="text-zinc-400">{formatTime(r.created_at)}</dd></div>
                  </dl>
                  <div className="mt-4 flex justify-end"><ActionButton r={r} /></div>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="glass fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3 text-sm text-white shadow-2xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
