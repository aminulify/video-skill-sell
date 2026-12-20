import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const runtime = "nodejs";

// স্ট্যাটাস আপডেট: Pending ⇄ Paid (শুধু লগইন করা এডমিন পারবে)
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) {
    return NextResponse.json({ message: "অনুমতি নেই। আবার লগইন করুন।" }, { status: 401 });
  }

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ message: "ভুল আইডি।" }, { status: 400 });
  }

  let status: unknown;
  try {
    status = (await req.json())?.status;
  } catch {
    return NextResponse.json({ message: "অনুরোধটি সঠিক নয়।" }, { status: 400 });
  }
  if (status !== "Paid" && status !== "Pending") {
    return NextResponse.json({ message: "স্ট্যাটাস শুধু Paid অথবা Pending হতে পারে।" }, { status: 400 });
  }

  try {
    const sql = getSql();
    const rows = (await sql`
      UPDATE enrollments SET status = ${status} WHERE id = ${numericId} RETURNING id, status
    `) as { id: number; status: string }[];
    if (rows.length === 0) {
      return NextResponse.json({ message: "এই সাবমিশনটি পাওয়া যায়নি।" }, { status: 404 });
    }
    return NextResponse.json({ ok: true, row: rows[0] });
  } catch (err) {
    console.error("status update failed:", err);
    return NextResponse.json({ message: "সার্ভারে সমস্যা হয়েছে।" }, { status: 500 });
  }
}
