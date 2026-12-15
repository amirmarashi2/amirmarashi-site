# amirmarashi.ir — سایت اصلی

سایت شخصی امیرحسین مرعشی‌زاده (مهندس شبکه و زیرساخت IT) — طراحی‌شده مثل یک پنل/نقشه‌ی شبکه،
با Astro به‌صورت کاملاً استاتیک و فارسی راست‌چین.

## اجرا

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # خروجی در dist/
npm run preview
```

## ساختار

```
src/
  pages/index.astro      کل صفحه‌ی اصلی (هیرو، خدمات، پرونده‌ها، تماس، فوتر)
  pages/404.astro
  layouts/Base.astro     head، متا تگ‌ها، JSON-LD، فونت‌ها
  styles/global.css      تمام استایل‌ها + ریسپانسیو + reduced-motion
public/
  favicon.svg
  robots.txt
```

## بخش‌های صفحه

| بخش | توضیح |
|---|---|
| هیرو | تیتر + دیاگرام SVG توپولوژی با بسته‌های متحرک (SMIL) |
| نوار وضعیت | UPTIME / LAST BACKUP / CONFIG DRIFT |
| `#services` | خدمات در قالب جدول روتینگ (`show ip route`) |
| `#cases` | پرونده‌ها در قالب لاگ رخداد (`tail -f incidents.log`) |
| `#contact` | باکس دعوت به اقدام |

## دیپلوی روی Cloudflare Pages

1. Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → مخزن `amirmarashi-site`.
2. Framework preset: **Astro** · Build command: `npm run build` · Output: `dist` · `NODE_VERSION=22`.
3. بعد از اولین دیپلوی، در **Custom domains** دامنه‌ی `amirmarashi.ir` (و `www`) را وصل کن.
4. رکوردهای قبلی DNS که به سایت قدیمی اشاره می‌کنند را با رکوردهای Cloudflare Pages جایگزین کن.

## نکات

- اعداد و پرونده‌های بخش `#cases` و نوار وضعیت نمونه‌اند؛ با داده‌های واقعی جایگزین شوند.
- متن‌ها و لینک‌ها در `src/pages/index.astro` است.
- برای تغییر پالت، متغیرهای `:root` در `src/styles/global.css` را ویرایش کن.
