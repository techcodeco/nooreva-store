# راهنمای تکرار Lighthouse برای NOORÉVA

گزارش توسعه‌ای که از `/fa` گرفته شده، شامل Next.js/Turbopack dev server و افزونه‌های مرورگر بوده است. برای مقایسهٔ قابل اتکا، تست را روی build تولیدی و پروفایل بدون افزونه انجام بده.

```bash
# از ریشهٔ پروژه
npm ci
npm run build
npm run start
```

سپس:
1. Chrome را در Incognito باز کن و مطمئن شو هیچ افزونه‌ای اجازهٔ اجرا در Incognito ندارد.
2. DevTools را باز کن و Lighthouse را روی `http://localhost:3000/fa` اجرا کن.
3. Desktop و Mobile را جداگانه اندازه‌گیری کن.
4. تست را دو یا سه بار اجرا کن و مقدار میانهٔ Performance، LCP، TBT، CLS و Speed Index را نگه دار.
5. بعد از هر تغییر تصویری، دوباره LCP را ثبت کن؛ در این نسخه تصویر بوتیک کوچک‌تر شده ولی همچنان preload می‌شود.

نکات تفسیر:
- امتیاز توسعه با امتیاز Production قابل مقایسهٔ مستقیم نیست؛ dev server، HMR، source maps و DevTools bundle اضافه می‌کند.
- افزونهٔ ترجمه و React DevTools که در گزارش قبلی دیده می‌شدند، بخشی از زمان و حجم گزارش بودند و متعلق به کد فروشگاه نیستند.
- TBT تولیدی و long taskهای first-party معیار اصلی برای بررسی بار پردازشی اپ هستند.
