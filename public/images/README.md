# إضافة صور الخدمات لاحقًا

ضع الصور التي لديك حق استخدامها داخل `public/images/services/` بصيغة WebP أو AVIF.
مثال: `public/images/services/blender.webp`.

ثم افتح `src/data/services.json` وأضف داخل كائن الخدمة المطلوب:

```json
"image": "/images/services/blender.webp",
"imageAlt": "خلاط مطبخ معروض للصيانة"
```

كرر ذلك لباقي الخدمات. لا تُضف مسار صورة غير موجودة؛ التصميم الحالي يعرض بديلًا نصيًا نظيفًا تلقائيًا.

بالنسبة لصورة المكان، احتفظ بالملف الأصلي داخل `public/images/`، ولا تستخدم صور عملاء Google Maps دون حقوق مناسبة.
