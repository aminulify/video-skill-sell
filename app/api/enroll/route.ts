import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { normalizeEnrollment, validateEnrollment } from "@/lib/validation";
import { site } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "অনুরোধটি সঠিক নয়।" }, { status: 400 });
  }

  // স্প্যাম-বট ধরার ফাঁদ (honeypot): মানুষ এই লুকানো ঘর পূরণ করে না
  const hp = (body as Record<string, unknown>)?.website;
  if (typeof hp === "string" && hp.length > 0) {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  // ব্যাকএন্ড ভ্যালিডেশন — ফ্রন্টএন্ড এড়িয়ে গেলেও খালি/ভুল তথ্য জমা হবে না
  const data = normalizeEnrollment(body);
  const errors = validateEnrollment(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { message: "অনুগ্রহ করে সবগুলো বাধ্যতামূলক ঘর সঠিকভাবে পূরণ করুন।", errors },
      { status: 400 }
    );
  }

  try {
    const sql = getSql();
    await sql`
      INSERT INTO enrollments (full_name, phone, email, trx_id, amount, status)
      VALUES (${data.fullName}, ${data.phone}, ${data.email}, ${data.trxId}, ${site.courseFee}, 'Pending')
    `;
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === "23505") {
      return NextResponse.json(
        {
          message: "এই TrxID দিয়ে আগেই একটি সাবমিশন জমা হয়েছে।",
          errors: { trxId: "এই TrxID আগেই ব্যবহার হয়েছে। সঠিক TrxID দিন।" },
        },
        { status: 409 }
      );
    }
    console.error("enroll insert failed:", err);
    return NextResponse.json(
      { message: "সার্ভারে সমস্যা হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।" },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { ok: true, message: "আপনার তথ্য সফলভাবে জমা হয়েছে! পেমেন্ট যাচাই করে শীঘ্রই এক্সেস লিংক পাঠানো হবে।" },
    { status: 201 }
  );
}
