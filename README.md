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

## دیپلوی روی cPanel (روش اصلی)

خروجی `dist/` کاملاً استاتیک است و به Node روی هاست نیازی ندارد.

1. `npm run build` (یا از ریشه‌ی `site/` اسکریپت `python package_for_cpanel.py` را اجرا کن تا زیپ هم ساخته شود).
2. در cPanel → **File Manager** فایل `deploy/amirmarashi-main.zip` را در `public_html/` آپلود و **Extract** کن.
3. فایل زیپ را پاک کن. محتوای `public_html/` باید `index.html`، `.htaccess`، `_astro/`، `course/`، `resume/`، `en/` و ... باشد.
4. اگر سایت قبلی (React) هنوز آن‌جا است، اول از آن بکاپ بگیر و فایل‌های قدیمی (`assets/` قدیمی و ...) را حذف کن.

فایل `.htaccess` این کارها را انجام می‌دهد: ریدایرکت HTTPS، تبدیل `www` به دامنه‌ی اصلی، صفحه‌ی ۴۰۴، کش دارایی‌ها و فشرده‌سازی.

### دیپلوی خودکار (اختیاری) با GitHub Actions

در مخزن → Settings → Secrets and variables → Actions این‌ها را بساز:

| Secret | مقدار نمونه |
|---|---|
| `FTP_SERVER` | `ftp.amirmarashi.ir` یا IP هاست |
| `FTP_USERNAME` | یوزر FTP (در cPanel → FTP Accounts) |
| `FTP_PASSWORD` | رمز همان یوزر |
| `FTP_DIR` | `public_html` |

بعد از هر push روی `main`، ورک‌فلو `deploy-cpanel.yml` سایت را بیلد و از طریق FTP آپلود می‌کند.

## دیپلوی روی cPanel (روش اصلی)

خروجی `dist/` کاملاً استاتیک است و به Node روی هاست نیازی ندارد.

1. `npm run build` (یا از ریشه‌ی `site/` اسکریپت `python package_for_cpanel.py` را اجرا کن تا زیپ هم ساخته شود).
2. در cPanel → **File Manager** فایل `deploy/amirmarashi-main.zip` را در `public_html/` آپلود و **Extract** کن.
3. فایل زیپ را پاک کن. محتوای `public_html/` باید `index.html`، `.htaccess`، `_astro/`، `course/`، `resume/`، `en/` و ... باشد.
4. اگر سایت قبلی (React) هنوز آن‌جا است، اول از آن بکاپ بگیر و فایل‌های قدیمی (`assets/` قدیمی و ...) را حذف کن.

فایل `.htaccess` این کارها را انجام می‌دهد: ریدایرکت HTTPS، تبدیل `www` به دامنه‌ی اصلی، صفحه‌ی ۴۰۴، کش دارایی‌ها و فشرده‌سازی.

### دیپلوی خودکار (اختیاری) با GitHub Actions

در مخزن → Settings → Secrets and variables → Actions این‌ها را بساز:

| Secret | مقدار نمونه |
|---|---|
| `FTP_SERVER` | `ftp.amirmarashi.ir` یا IP هاست |
| `FTP_USERNAME` | یوزر FTP (در cPanel → FTP Accounts) |
| `FTP_PASSWORD` | رمز همان یوزر |
| `FTP_DIR` | `public_html` |

بعد از هر push روی `main`، ورک‌فلو `deploy-cpanel.yml` سایت را بیلد و از طریق FTP آپلود می‌کند.
