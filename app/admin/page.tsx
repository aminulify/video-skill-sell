import type { Metadata } from "next";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { getSql, type Enrollment } from "@/lib/db";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import Dashboard from "@/components/admin/Dashboard";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "এডমিন ড্যাশবোর্ড", robots: { index: false, follow: false } };

export default async function AdminPage() {
  // লগইন না থাকলে শুধু লগইন ফর্ম দেখাবে — কোনো ডেটা লোড হবে না
  if (!(await isAdmin())) {
    return (
      <main className="relative grid min-h-screen place-items-center px-4">
        <div className="bg-grid absolute inset-0 -z-10" />
        <div className="glow-border glass w-full max-w-md rounded-3xl p-7">
          <AdminLoginForm />
          <Link href="/" className="mt-5 block text-center text-sm text-zinc-400 hover:text-white">
            ← হোমপেজে ফিরে যান
          </Link>
        </div>
      </main>
    );
  }

  let rows: Enrollment[] = [];
  let dbError = "";
  try {
    const sql = getSql();
    const result = (await sql`
      SELECT id, full_name, phone, email, trx_id, amount, status, created_at
      FROM enrollments
      ORDER BY created_at DESC
    `) as Record<string, unknown>[];
    rows = result.map((r) => ({
      id: Number(r.id),
      full_name: String(r.full_name),
      phone: String(r.phone),
      email: String(r.email),
      trx_id: String(r.trx_id),
      amount: Number(r.amount),
      status: r.status === "Paid" ? "Paid" : "Pending",
      created_at: new Date(r.created_at as string).toISOString(),
    }));
  } catch (err) {
    console.error("admin load failed:", err);
    dbError = "ডাটাবেজ থেকে তথ্য আনা যায়নি। DATABASE_URL ও টেবিল ঠিক আছে কিনা দেখুন।";
  }

  return <Dashboard initialRows={rows} dbError={dbError} />;
}
