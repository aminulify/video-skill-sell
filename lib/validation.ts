// ফ্রন্টএন্ড ও ব্যাকএন্ড — দুই জায়গাতেই এই একই ভ্যালিডেশন ব্যবহার হয়।

export type EnrollField = "fullName" | "phone" | "email" | "trxId";
export type EnrollInput = Record<EnrollField, string>;
export type EnrollErrors = Partial<Record<EnrollField, string>>;

// বাংলা সংখ্যা (০-৯) → ইংরেজি সংখ্যা (0-9)
export function toEnglishDigits(value: string): string {
  return value.replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6));
}

const PHONE_RE = /^01[3-9]\d{8}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TRX_RE = /^[A-Z0-9]{8,12}$/;

export function normalizeEnrollment(raw: unknown): EnrollInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const str = (k: string) => (typeof r[k] === "string" ? (r[k] as string) : "");

  let phone = toEnglishDigits(str("phone")).replace(/[\s-]/g, "");
  if (phone.startsWith("+88")) phone = phone.slice(3);
  else if (phone.startsWith("88") && phone.length === 13) phone = phone.slice(2);

  return {
    fullName: str("fullName").trim().replace(/\s+/g, " "),
    phone,
    email: str("email").trim().toLowerCase(),
    trxId: toEnglishDigits(str("trxId")).replace(/\s/g, "").toUpperCase(),
  };
}

export function validateEnrollment(input: EnrollInput): EnrollErrors {
  const e: EnrollErrors = {};

  if (!input.fullName) e.fullName = "পূর্ণ নাম লিখুন — এই ঘরটি বাধ্যতামূলক।";
  else if (input.fullName.length < 3) e.fullName = "নাম কমপক্ষে ৩ অক্ষরের হতে হবে।";
  else if (input.fullName.length > 120) e.fullName = "নাম অনেক বড় হয়ে গেছে (সর্বোচ্চ ১২০ অক্ষর)।";

  if (!input.phone) e.phone = "মোবাইল নম্বর লিখুন — এই ঘরটি বাধ্যতামূলক।";
  else if (!PHONE_RE.test(input.phone)) e.phone = "সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন (যেমন: 01XXXXXXXXX)।";

  if (!input.email) e.email = "ইমেইল অ্যাড্রেস লিখুন — এই ঘরটি বাধ্যতামূলক।";
  else if (!EMAIL_RE.test(input.email) || input.email.length > 255) e.email = "সঠিক ইমেইল অ্যাড্রেস দিন (যেমন: name@gmail.com)।";

  if (!input.trxId) e.trxId = "বিকাশ ট্রানজেকশন আইডি (TrxID) লিখুন — এই ঘরটি বাধ্যতামূলক।";
  else if (!TRX_RE.test(input.trxId)) e.trxId = "সঠিক TrxID দিন (৮–১২ অক্ষরের ইংরেজি অক্ষর ও সংখ্যা)।";

  return e;
}
