import { NextResponse } from "next/server";
import { checkCredentials, createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let email = "";
  let password = "";
  try {
    const body = await req.json();
    email = typeof body?.email === "string" ? body.email : "";
    password = typeof body?.password === "string" ? body.password.trim() : "";
  } catch {
    return NextResponse.json({ message: "অনুরোধটি সঠিক নয়।" }, { status: 400 });
  }

  if (!email || !password) {
    return NextResponse.json({ message: "ইমেইল ও পাসওয়ার্ড দুটোই লিখুন।" }, { status: 400 });
  }

  if (!checkCredentials(email, password)) {
    // ভুল চেষ্টায় একটু দেরি — বারবার অনুমান করা কঠিন হবে
    await new Promise((r) => setTimeout(r, 800));
    return NextResponse.json({ message: "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return res;
}
