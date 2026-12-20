// ব্যবহার: npm run db:setup
// .env.local-এর DATABASE_URL দিয়ে Supabase-এ কানেক্ট করে db/schema.sql রান করে (বারবার চালালেও ক্ষতি নেই)।
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const url = process.env.DATABASE_URL;

if (!url) {
  console.error("❌ DATABASE_URL পাওয়া যায়নি। .env.local ফাইলে DATABASE_URL=\"...\" লাইনটি (শুরুতে # ছাড়া) বসান।");
  process.exit(1);
}
if (url.includes("YOUR-PASSWORD") || url.includes("[YOUR-PASSWORD]")) {
  console.error("❌ connection string-এ [YOUR-PASSWORD] এখনো বদলানো হয়নি।");
  process.exit(1);
}

const sql = postgres(url, { ssl: "require", max: 1, prepare: false, connect_timeout: 15 });

try {
  const [{ now }] = await sql`select now()`;
  console.log("✅ Supabase-এ কানেকশন সফল:", now.toISOString());

  await sql.unsafe(fs.readFileSync(path.join(root, "db", "schema.sql"), "utf8"));
  console.log("✅ enrollments টেবিল তৈরি/যাচাই হয়েছে");

  const [{ count }] = await sql`select count(*)::int as count from enrollments`;
  console.log(`📊 এখন টেবিলে ${count}টি সাবমিশন আছে`);
} catch (err) {
  console.error("❌ ব্যর্থ:", err.message);
  if (/password authentication|ENOTFOUND|getaddrinfo/i.test(err.message))
    console.error("   → পাসওয়ার্ড ভুল, অথবা host ঠিক নেই। Supabase → Connect থেকে Transaction pooler string আবার কপি করুন।");
  process.exitCode = 1;
} finally {
  await sql.end({ timeout: 5 });
}
