# KenWoodWebsite — موقع صيانة عربي RTL / Astro

مشروع موقع خدمات متعدد الصفحات، ثابت (Static) ومهيّأ لمحركات البحث المحلي في تبوك. لا يستخدم نظام تسجيل دخول، أو قاعدة بيانات، أو Backend في نسخته الأولى.

> **مهم:** هذا المشروع نسخة تطويرية، وليس موقعًا جاهزًا للنشر العام بدون اعتماد صاحب النشاط. اسم المركز والخدمات والعنوان ورقم الهاتف وواتساب **غير مؤكدة** بعد. كل الصفحات `noindex` تلقائيًا حتى يتأكد المحتوى ويُسمح بالإطلاق.

## المتطلبات

- Node.js 22 أو Node.js 20.19+، وnpm.
- Git وVS Code (اختياري، لكنهما المسار المقترح).

## التشغيل المحلي

```bash
npm install
cp .env.example .env
npm run dev
```

افتح `http://localhost:4321`. يمكن العمل محليًا مع `PUBLIC_SITE_LIVE=false`.

```bash
npm run check:content # فحص بنية الخدمات وملفات المشروع
npm run check       # فحص Astro/TypeScript
npm run build       # إنتاج HTML وCSS وJS في dist/
npm run preview     # معاينة الإنتاج المحلي
```

**تنويه الاختبارات:** إذا استلمت هذا الملف دون مجلد `node_modules`، يلزم تنفيذ `npm install` قبل أوامر `check` و`build`.

## تصميم الصفحات

| الرابط | المحتوى |
|---|---|
| `/` | الصفحة الرئيسية — التعريف بالخدمات وCTA والعنوان |
| `/services/` | قائمة فئات الخدمات |
| `/services/blender-repair/` | صفحة الخلاطات — مسودة |
| `/services/stand-mixer-repair/` | صفحة العجانات — مسودة |
| `/services/coffee-machine-repair/` | صفحة ماكينات القهوة — مسودة |
| `/about/` | نبذة المركز — دون ادعاءات غير موثقة |
| `/service-areas/` | نطاق الخدمة — بعد اعتماده |
| `/contact/` | الهاتف/واتساب/خرائط جوجل |
| `/privacy/` | نص خصوصية أولي يُراجع قبل الإطلاق |
| `/404/` | صفحة خطأ مخصصة (ملف 404.html) |

## تعديل معلومات المركز

1. افتح `src/data/business.json`.
2. عدّل `workingName`, `address`, `phone`, `whatsapp`, `hours`, `serviceAreas` وفق وثائق وتأكيد صاحب المركز.
3. اجعل رايات التحقق (`nameVerified`, `addressVerified`, `phone.verified`, `whatsapp.verified`, `mapVerified`, `serviceAreasVerified`) **true فقط بعد التأكيد**. `brandAuthorizationConfirmed` لا يعني تلقائيًا أن النشاط معتمد إلا إذا وُجد إثبات مكتوب.
4. بعد الموافقة على الموقع، عدّل `businessApproval` إلى `true`.
5. لا تعدّل نصوص SEO لتوحي بأن المركز تابع لعلامة تجارية أو مركز معتمد دون مستندات.

زر الاتصال `tel:` يظهر فقط عند تأكيد رقم الهاتف. زر واتساب `wa.me` يظهر فقط بعد إدخال رقم صالح بصيغة دولية (`9665xxxxxxxx`) وتأكيده. زر الاتجاهات يستعمل رابط خرائط جوجل الذي قدّمه العميل، ويجب التحقق من تطابقه مع المركز.

## إضافة صفحة خدمة جديدة

أضف عنصرًا إلى مصفوفة `services` في `src/data/services.json`، ويشمل:

- `slug`, `title`, `shortTitle`, `excerpt`, `intro`, `seoTitle`, `metaDescription`
- `symptoms` (أمثلة للمشكلات، لا تمثل وعودًا بالإصلاح)
- `questions` (أسئلة وأجوبة خاصة بالخدمة)
- `icon` من أنواع الأيقونات المدعومة في `ServiceIcon.astro`، و`approved: true` **بعد الموافقة**.

سيولد Astro الصفحة آليًا عبر `src/pages/services/[slug].astro`، وتظهر بطاقة الخدمة في الصفحة الرئيسية وصفحة الخدمات. لا يلزم Backend أو CRUD API، فالتعديل يتم من Git.

## التحقق من الإطلاق وإعدادات SEO

ملف `.env` في بيئة الإنتاج:

```env
PUBLIC_SITE_URL=https://your-real-domain.sa
PUBLIC_SITE_LIVE=true
```

شغّل:

```bash
npm run check:launch
npm run check
npm run build
```

تتحقق سكربتات الإطلاق من الموافقات الأساسية، ويُمنع `npm run build` بوضع Live إذا كانت بعض الشروط غير مستوفاة. **لكن هذا فحص تقني للحقول فقط** ولا يغني عن فحص الصور، والحقوق، والروابط، والقانون أو الموافقة البشرية.

- `SEOHead.astro`: Title / Meta Description / Canonical / Open Graph / noindex.
- `src/pages/robots.txt.ts`: يمنع الزحف في النسخة التجريبية ويسمح به بعد الاعتماد.
- `@astrojs/sitemap`: يولد `/sitemap-index.xml` عند البناء، والرابط النهائي يعتمد على `PUBLIC_SITE_URL`.
- `LocalBusiness` و`BreadcrumbList` JSON-LD: لا يتم إظهار بيانات النشاط المنظمة إلا بعد موافقة صاحب المركز والتحقق من المعلومات.
- لا توجد تقييمات نجوم ملفقة، ولا صور من خرائط جوجل تم نسخها أو كشطها.

> قد لا تعرض جوجل عنوان الصفحة أو بيانات Schema كما توقعنا. لا يوجد ضمان لترتيب أو نتائج غنية.

## النشر

- **Cloudflare Pages (المسار المقترح):** اربط GitHub، واختر Astro، ثم Build command: `npm run build`، Output: `dist`. أضف متغيرات الإنتاج وصِل الدومين من إعدادات Cloudflare. التحديث عبر `git push`.
- **Cloudflare Workers (اختياري):** موقع Static يمكن استضافته كأصول Workers من خلال نسخ `wrangler.example.jsonc` إلى `wrangler.jsonc` وتشغيل `npx wrangler deploy` بعد البناء. لا يلزم Adapter طالما لا توجد صفحات SSR/APIs.
- **Hostinger:** ارفع **محتوى** مجلد `dist/` إلى `public_html/` في خطة استضافة تقبل رفع ملفات HTML الثابتة، ثم فعّل HTTPS واضبط الدومين. Cloudflare `_headers` لا يضبط ترويسات Apache على Hostinger تلقائيًا.

راجع `docs/DEPLOYMENT.md` للخطوات التفصيلية.

## أمان وخصوصية

- لا يتم تخزين أو معالجة بيانات أشخاص أو كلمات مرور.
- لا توجد نماذج بيانات أو اتصالات API للحفظ في الإصدار الحالي.
- لا يتم تحميل GA4 افتراضيًا؛ هناك حدث محلي باسم `site:contact-click` يمكن ربطه بمزوّد القياس لاحقًا بعد تنفيذ سياسة الخصوصية والمتطلبات المطبقة.
- روابط خارجية تستخدم `rel="noopener noreferrer"`.
- Cloudflare Pages يدعم ملف `_headers` لترويسات أمان مبدئية. يجب اختبار سياسة CSP بشكل منفصل قبل تفعيلها لتجنب كسر المزايا.
- حماية إضافية وخطة نسخ احتياطي تُضبط على الحسابات والأصول المملوكة لصاحب المشروع.

## ملفات إضافية

- `docs/PROJECT_SPEC.md`: المعمارية، الجمهور، المتطلبات والمخططات النصية.
- `docs/SEO_PLAN.md`: خطة التهيئة والقياس والبحث المحلي.
- `docs/DEPLOYMENT.md`: Cloudflare Pages / Workers / Hostinger.
- `docs/QA_CHECKLIST.md`: شروط التسليم والقبول.

## متى نحتاج Backend؟

فقط عند إضافة حجز حقيقي أو تذاكر أعطال أو حسابات موظفين أو إدارة محتوى من المتصفح. حينها يمكن إضافة Cloudflare Workers (API) وقاعدة بيانات مناسبة وتسجيل دخول مع صلاحيات دون تغيير الهيكل العام للصفحات. لا تضف API أو Authentication أو Docker الآن بلا داعٍ.

## معاينة التصميم دون تثبيت الحزم

ملف `docs/design-preview.html` معاينة ثابتة لتوجه الواجهة، وليس ناتج Astro ولا بديلًا عن بناء المشروع. افتحه في متصفح عادي للمراجعة البصرية.
