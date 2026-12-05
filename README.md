# محمد الذاهبي — الموقع الشخصي

موقع شخصي مبني على قالب [vCard](https://github.com/codewithsadee/vcard-personal-portfolio) نفسه (نفس الألوان والترتيب والأحجام)، مع محتوى عربي وبيانات **محمد الذاهبي (Mohammed AL-Dhahebi)** مؤسس **ModWeeb**.

## البنية

```
.
├── index.html            # الصفحة الرئيسية: نبذة، سيرة، أعمال، مقالات، تواصل
├── articles/             # صفحات المقالات التقنية
├── assets/
│   ├── css/style.css     # أنماط قالب vCard الأصلية كما هي
│   ├── css/rtl.css       # تعديلات RTL والخط العربي (تجاوزات فقط)
│   ├── css/articles.css  # أنماط صفحات المقالات بألوان القالب
│   ├── js/script.js      # سلوك القالب: التنقل، التصفية، النموذج
│   └── images/           # الصورة الشخصية وأغلفة المشاريع والمقالات
├── sitemap.xml
└── vercel.json           # نشر ساكن على Vercel
```

## المعاينة محلياً

```bash
python3 -m http.server 4173
# افتح http://localhost:4173/
```

## التخصيص

- **البيانات:** قسم الهيدر في `index.html` (الاسم، الصورة، البريد، الهاتف، الروابط).
- **الأعمال:** عناصر `.project-item` مع `data-category` المطابقة لأزرار التصفية.
- **المقالات:** صفحة في `articles/` وبطاقة في `index.html` ومسار في `sitemap.xml`.
- **الصور:** استبدل الملفات في `assets/images/` مع إبقاء الأسماء.

## النشر

Vercel ينشر المستودع كملفات ساكنة عبر `vercel.json`. النسخة السابقة (Nuxt) محفوظة في الفرع `archive/nuxt-portfolio`.

## الترخيص

قالب vCard مرخّص MIT © codewithsadee (انظر `LICENSE`). محتوى الموقع وأعماله © محمد الذاهبي.
