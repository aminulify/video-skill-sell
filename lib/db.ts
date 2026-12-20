import "server-only";
import postgres from "postgres";

type Sql = ReturnType<typeof postgres>;
let client: Sql | null = null;

// Supabase Postgres কানেকশন (প্রথমবার দরকার হলে তৈরি হয়)
export function getSql(): Sql {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL environment variable সেট করা নেই।");
    client = postgres(url, {
      ssl: "require",
      max: 1, // Vercel serverless-এ প্রতিটি ফাংশনে ১টি কানেকশনই যথেষ্ট
      prepare: false, // Supabase pooler (Transaction mode) এর জন্য বাধ্যতামূলক
      idle_timeout: 20,
      connect_timeout: 15,
    });
  }
  return client;
}

export type EnrollmentStatus = "Pending" | "Paid";

export type Enrollment = {
  id: number;
  full_name: string;
  phone: string;
  email: string;
  trx_id: string;
  amount: number;
  status: EnrollmentStatus;
  created_at: string;
};
