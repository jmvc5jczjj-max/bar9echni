BAR9ECHNI — ملفات الموقع مع Backend وD1 وDashboard

قبل النشر:
1) ارفع الملفات والمجلدات كما هي إلى GitHub Repository bar9echni.
2) في Cloudflare اربط النشر بهذا المستودع، واستعمل ملف wrangler.toml الموجود في جذر المشروع.
3) افتح D1 > bar9echni-orders وانسخ Database ID. بدّل النص REMPLACE_PAR_LE_DATABASE_ID_CLOUDFLARE في wrangler.toml بالـ ID الحقيقي.
4) نفّذ محتوى schema.sql مرة واحدة في D1 Console (Paste ثم Execute).
5) في Worker > Settings > Variables and Secrets أضف Secret اسمه BAR9ECHNI_ADMIN_PASSWORD وضع كلمة سر قوية من اختيارك. لا تضعها في GitHub.
6) اعمل Deploy.

بعد النشر:
- المتجر: رابط Worker.
- لوحة الإدارة: أضف /admin إلى رابط Worker، ثم أدخل كلمة سر الإدارة.
- الطلب يتسجل في D1 ثم يفتح WhatsApp برسالة جاهزة للرقم 21656069296. الحريف لازم يضغط Send بنفسه.

مهم:
- Database ID لازم يتبدل قبل النشر.
- المنتجات والأسعار داخل public/index.html مازالت أمثلة؛ بدّلها قبل البيع.
- لا تشارك كلمة سر الإدارة.
