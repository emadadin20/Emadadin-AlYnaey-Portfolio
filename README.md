# Interstellar Deep Space Luxury Portfolio (Next.js 15 + TypeScript + Supabase + Admin CMS)

مشروع موقع شخصي فائق الفخامة بهوية **الفضاء العميق والنجوم المتدرجة وأفق الكوكب المضيء**، مبني بنفس البنية التقنية: **Next.js 15.2.0 + React 19 + TypeScript Strict + Tailwind CSS + Supabase RLS + Zod + الترجمة الثنائية (`/en` و `/ar`) + لوحة تحكم شاملة (`/[locale]/admin`)**.

## التشغيل والنشر المباشر على GitHub + Vercel
1. فك الضغط وادخل لمجلد المشروع:
   ```bash
   pnpm install
   pnpm test
   pnpm dev
   ```
2. لتخصيص الاسم والصورة الشخصية والمشاريع والألوان، افتح **`/ar/admin`** أو **`/en/admin`** أو عدّل ملف `lib/data/defaultPortfolio.ts` وضع صورتك في `public/images/`.
3. ارفع المجلد إلى مستودع جديد على **GitHub** ثم اربطه في **Vercel** واضغط **Deploy** (ملف `vercel.json` جاهز تلقائياً).
