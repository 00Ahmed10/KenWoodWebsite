# النشر — Cloudflare Pages وCloudflare Workers وHostinger

## المتطلبات المشتركة

1. أنشئ حسابات GitHub والاستضافة تحت ملكية صاحب المشروع أو بصلاحيات موثّقة للمطور.
2. أكّد الدومين، بيانات المركز، الأنشطة، الحقوق في الصور والشعارات، وأرقام الاتصال.
3. حدّث `src/data/business.json` واعتمد صفحات `src/data/services.json`.
4. ضع `PUBLIC_SITE_URL=https://YOUR-DOMAIN` و`PUBLIC_SITE_LIVE=true` في بيئة البناء.
5. نفّذ `npm run check:launch`, `npm run check`, `npm run build`.
6. اختبر كل رابط وCTA بعد النشر، ثم اربط Search Console وقدم Sitemap.

> التبديل إلى وضع Live دون استيفاء رايات الموافقة يوقف البناء عبر `prebuild`. لا يثبت فحص الكود صحة معلومات النشاط تلقائيًا.

## A) Cloudflare Pages — الموصى به لهذا المشروع

1. أنشئ Repository خاصًا أو عامًا في GitHub وارفع كود المشروع إليه.
2. في Cloudflare افتح **Workers & Pages** > إنشاء تطبيق > **Pages** > الربط مع Git (قد تتغير التسمية بالواجهة).
3. اختر المستودع والإعدادات: Framework = Astro، Build command = `npm run build`، Output directory = `dist`.
4. أضف المتغيرات `PUBLIC_SITE_URL` و`PUBLIC_SITE_LIVE` ضمن إعدادات الإنتاج. في Preview اترك `PUBLIC_SITE_LIVE=false`.
5. انشر، ثم أضف الدومين من قسم Custom domains واضبط DNS وفق شاشة Cloudflare.
6. تحقق من HTTPS و`/robots.txt` و`/sitemap-index.xml` وروابط الصفحات.
7. بعد كده، كل `git push` للفرع المرتبط سيبدأ عملية نشر آلية ما دامت إعدادات الربط مفعلة.

**ملاحظة:** تظهر Cloudflare الآن توصية باستخدام Workers للمشروعات الجديدة، لكن Pages ما يزال مناسبًا لاستضافة موقع Astro ثابت مع Git deployment. لا تحتاج Workers منفصلة للـMVP.

## B) Cloudflare Workers — اختياري دون Backend

إذا اخترت Workers لاستضافة الملفات الثابتة:

```bash
cp wrangler.example.jsonc wrangler.jsonc
npm install
npm run build
npx wrangler login
npx wrangler deploy
```

ملف `wrangler.jsonc` يحتوي `assets.directory="./dist"`. حدّث تاريخ التوافق إن لزم. في حالة إضافة SSR/API لاحقًا سيختلف التكوين وقد نحتاج `@astrojs/cloudflare`، وهو ليس جزءًا من النسخة الحالية.

## C) Hostinger — استضافة HTML ثابت

1. استأجر استضافة تدعم رفع ملفات HTML مخصّصة، ولا تستخدم باقة Builder مغلقة إذا كنت تريد رفع الكود يدويًا.
2. ابْنِ الموقع محليًا بعد وضع الدومين النهائي ومتغيرات الإنتاج.
3. ارفع **كل محتويات** `dist/` (وليس المجلد كطبقة إضافية) إلى `public_html/` عبر File Manager أو SFTP.
4. اضبط DNS أو nameservers حسب إعدادات Hostinger، ثم فعّل شهادة SSL/HTTPS.
5. راجع أن `index.html` يُخدم من جذر الدومين وأن روابط `/services/.../` تعمل.
6. راجع إعدادات الترويسات الأمنية: `_headers` خاص ببيئات مثل Cloudflare Pages وقد تحتاج `.htaccess` أو إعدادات خادم بديلة في Hostinger.
7. تحديثات GitHub لا تنتقل إلى Hostinger تلقائيًا بهذه الطريقة؛ ستحتاج نشرًا يدويًا أو GitHub Actions/SFTP بعد تأمين الاعتمادات.

## تحققات الإنتاج

- `curl -I https://YOUR-DOMAIN/`
- `curl https://YOUR-DOMAIN/robots.txt`
- `curl -I https://YOUR-DOMAIN/services/blender-repair/`
- افتح sitemap من المتصفح، وتحقق من الروابط canonical.
- اختبر موبايل وشاشة كبيرة وبطء الشبكة والمكونات التفاعلية.

**المتغيرات المتاحة:** `PUBLIC_SITE_URL`، `PUBLIC_SITE_LIVE`. لا توجد أسرار على العميل. أي متغير `PUBLIC_` يوضع في حزمة HTML/JS العامة، فلا تضع مفاتيح سرية فيه.
