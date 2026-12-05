# محمد الذاهبي — الموقع الشخصي

موقع شخصي عربي (RTL) لعرض أعمال ومشاريع **محمد الذاهبي (Mohammed AL-Dhahebi)**، مؤسس **ModWeeb**. بُني كموقع ساكن خفيف بلا أُطر عمل، مستوحى من قالب [vCard](https://github.com/codewithsadee/vcard-personal-portfolio) (MIT) وأُعيد تصميمه من الصفر باتجاه RTL ووضعين ليلي ونهاري.

## البنية

```
.
├── index.html            # الصفحة الرئيسية (نبذة، سيرة، أعمال، مقالات، تواصل)
├── articles/             # صفحات المقالات التقنية
├── assets/
│   ├── css/style.css     # نظام التصميم (متغيرات ألوان، RTL، تجاوب)
│   ├── js/script.js      # التنقل، السمة، الفلاتر، نموذج التواصل
│   └── images/           # الصورة الشخصية وأغلفة المشاريع والمقالات
├── favicon.*             # أيقونات الموقع
├── sitemap.xml
└── vercel.json           # نشر ساكن على Vercel
```

## التطوير محلياً

لا يحتاج تثبيت أي حزم. شغّل خادماً ساكناً من جذر المشروع:

```bash
python3 -m http.server 4173
# ثم افتح http://localhost:4173/
```

## النشر

- **Vercel:** المشروع ملفات ساكنة فقط؛ `vercel.json` يثبّت الخروج إلى الجذر، لذا يكفي ربط المستودع وإعادة النشر.
- **GitHub Pages:** يمكن نشره مباشرة من فرع `main` عبر إعداد Pages (Source: Deploy from a branch → `/ (root)`).

النسخة القديمة المبنية على Nuxt محفوظة في الفرع `archive/nuxt-portfolio`.

## التخصيص

- **البيانات الشخصية:** قسم الهيدر في `index.html` (الاسم، الصورة، البريد، الهاتف).
- **الألوان:** متغيرات `:root` و`[data-theme="light"]` في `assets/css/style.css`.
- **المشاريع:** قائمة `.project-list` في `index.html` مع `data-category` للتصفية.
- **المقالات:** أضف صفحة في `articles/` وبطاقة في صفحة المقالات ومساراً في `sitemap.xml`.

## الترخيص

محتوى الموقع وأعماله © محمد الذاهبي. هيكل التصميم مستوحى من قالب vCard المرخّص بـ MIT بواسطة [codewithsadee](https://github.com/codewithsadee).
