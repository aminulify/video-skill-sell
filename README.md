# আমিনুল একাডেমি — Claude AI ও ভিডিও এডিটিং কোর্স ওয়েবসাইট

Next.js 16 (App Router) · Tailwind CSS v4 · Framer Motion · Neon Postgres

## ফোল্ডার স্ট্রাকচার

```
Video project/
├── app/
│   ├── layout.tsx                 # ফন্ট (Hind Siliguri), মেটাডেটা
│   ├── page.tsx                   # হোমপেজ (সব সেকশন)
│   ├── globals.css                # থিম, গ্লোয়িং বর্ডার, অ্যানিমেশন
│   ├── admin/page.tsx             # সুরক্ষিত এডমিন ড্যাশবোর্ড
│   └── api/
│       ├── enroll/route.ts        # ফর্ম সাবমিট → ডাটাবেজ (ব্যাকএন্ড ভ্যালিডেশন)
│       └── admin/
│           ├── login/route.ts     # এডমিন লগইন (.env থেকে যাচাই)
│           ├── logout/route.ts
│           └── enrollments/[id]/route.ts   # Paid / Pending আপডেট
├── components/
│   ├── Navbar.tsx  LoginModal.tsx  Hero.tsx  VideoGallery.tsx
│   ├── Modules.tsx  Payment.tsx  Footer.tsx  Reveal.tsx
│   └── admin/ AdminLoginForm.tsx  Dashboard.tsx
├── lib/
│   ├── site.ts        # ব্র্যান্ড নাম, ফি, বিকাশ নম্বর — এখান থেকে বদলান
│   ├── validation.ts  # ফ্রন্টএন্ড + ব্যাকএন্ড একই ভ্যালিডেশন
│   ├── db.ts          # Neon কানেকশন
│   └── auth.ts        # সাইন করা সেশন কুকি
├── db/schema.sql      # টেবিল তৈরির SQL
├── public/videos/     # video1.mp4 … video4.mp4
└── .env.example       # কোন কোন Environment Variable লাগবে
```

## লোকালি চালানো

```powershell
npm install
copy .env.example .env.local   # তারপর .env.local-এ আসল মান বসান
npm run dev
```
ব্রাউজারে খুলুন: http://localhost:3000 — এডমিন: http://localhost:3000/admin (অথবা হেডারের প্রোফাইল আইকন)

---

## ডিপ্লয়মেন্ট — ধাপে ধাপে

### ধাপ ১: GitHub-এ আপলোড (push)

1. https://github.com এ লগইন করে ডান ওপরের **+ → New repository** চাপুন।
2. নাম দিন (যেমন `bangla-skill-academy`), **Private** সিলেক্ট করুন (কপিরাইট কন্টেন্ট তাই প্রাইভেট রাখাই ভালো), README যোগ করবেন না → **Create repository**।
3. প্রজেক্ট ফোল্ডারে PowerShell খুলে একে একে চালান (`YOUR-USERNAME` বদলে দিন):

```powershell
git init
git add .
git commit -m "প্রথম ভার্সন"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/bangla-skill-academy.git
git push -u origin main
```

> `.env.local` (পাসওয়ার্ড) এবং রুট ফোল্ডারের `1.mp4…4.mp4` `.gitignore`-এ আছে, তাই এগুলো GitHub-এ যাবে না। `public/videos/` এর ভিডিওগুলো যাবে।

### ধাপ ২: ডাটাবেজ তৈরি ও টেবিল সেটআপ (Neon — ফ্রি)

1. https://neon.tech এ গিয়ে GitHub দিয়ে সাইন আপ করুন।
2. **Create project** → নাম দিন, Region হিসেবে **Singapore (ap-southeast-1)** বেছে নিন (বাংলাদেশের কাছে, তাই দ্রুত)।
3. বাম মেনু থেকে **SQL Editor** খুলুন → `db/schema.sql` ফাইলের পুরো কোড পেস্ট করে **Run** চাপুন। ✅ `enrollments` টেবিল তৈরি হয়ে যাবে।
4. ড্যাশবোর্ডে **Connect** বাটনে চাপুন → connection string (`postgresql://...sslmode=require`) কপি করে রাখুন। এটাই আপনার `DATABASE_URL`।

> চাইলে Vercel ড্যাশবোর্ডের **Storage → Neon** থেকেও ডাটাবেজ বানানো যায়; তখন `DATABASE_URL` নিজে থেকেই প্রজেক্টে যোগ হয়ে যায়। টেবিল বানাতে তখনও SQL Editor-এ `schema.sql` রান করতে হবে।

### ধাপ ৩: Vercel-এ লাইভ করা

1. https://vercel.com এ **Continue with GitHub** দিয়ে লগইন করুন।
2. **Add New… → Project** → আপনার `bangla-skill-academy` রিপোজিটরির পাশে **Import**।
3. Framework নিজে থেকেই **Next.js** দেখাবে। **Environment Variables** অংশ খুলে নিচের ৪টি যোগ করুন:

| Name | Value |
|---|---|
| `DATABASE_URL` | Neon থেকে কপি করা connection string |
| `ADMIN_EMAIL` | আপনার এডমিন ইমেইল |
| `ADMIN_PASSWORD` | শক্তিশালী পাসওয়ার্ড (১২+ অক্ষর) |
| `ADMIN_SESSION_SECRET` | ৩২+ অক্ষরের র‍্যান্ডম স্ট্রিং (নিচের কমান্ডে বানান) |

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

4. **Deploy** চাপুন। ১–২ মিনিটে `https://আপনার-প্রজেক্ট.vercel.app` লিংকে সাইট লাইভ হবে।
5. টেস্ট করুন: একটি ডেমো সাবমিশন দিন → প্রোফাইল আইকন → লগইন → ড্যাশবোর্ডে এন্ট্রিটি দেখুন ও **Paid করুন** চাপুন।

**পরে কোড বদলালে:** শুধু `git add .` → `git commit -m "আপডেট"` → `git push` করলেই Vercel নিজে থেকে নতুন ভার্সন লাইভ করবে।
**Environment Variable বদলালে:** Vercel → Project → Settings → Environment Variables থেকে বদলে **Deployments → Redeploy** করুন।

---

## গুরুত্বপূর্ণ টিপস

- **ভিডিওর সাইজ:** ৪টি ভিডিও মিলিয়ে ~৬৭ MB। মোবাইল ডেটায় লোড হতে সময় লাগবে। প্রতিটি ভিডিও HandBrake বা CapCut দিয়ে 720p, ~২–৪ MB করে এক্সপোর্ট করে `public/videos/` এ একই নামে রেখে দিলে সাইট অনেক দ্রুত হবে।
- **নাম/নম্বর/ফি বদলাতে:** শুধু `lib/site.ts` এডিট করুন।
- **নিরাপত্তা:** এডমিন সেশন httpOnly কুকিতে HMAC-সাইন করা; সব এডমিন API সার্ভারে যাচাই হয়। একই TrxID দুইবার জমা হয় না।
