import "server-only";
import { neon } from "@neondatabase/serverless";

type Sql = ReturnType<typeof neon>;
let client: Sql | null = null;

// প্রথমবার দরকার হলে কানেকশন তৈরি হয় (বিল্ডের সময় DATABASE_URL না থাকলেও সমস্যা নেই)
export function getSql(): Sql {
  if (!client) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL environment variable সেট করা নেই।");
    client = neon(url);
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
