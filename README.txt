# مشروع مدرستي — المرحلة الأولى
واجهة HTML/CSS/JavaScript عربية RTL جاهزة للعرض داخل Android WebView.

## الملفات
- index.html: هيكل الواجهة.
- style.css: التصميم المتجاوب.
- app.js: التنقل والتفاعلات الأولية.
- assets/madrasti-logo.png: شعار التطبيق.
- assets/school-hero-bg.png: خلفية الهوية البصرية.

## التشغيل داخل Sketchware Pro
1. أنشئ مجلد assets داخل مشروع Sketchware Pro إذا لم يكن موجوداً.
2. انسخ index.html وstyle.css وapp.js إلى assets.
3. انسخ مجلد assets الموجود داخل هذا المشروع (الذي يحتوي الصور) إلى مجلد assets الخاص بتطبيقك، مع دمج المحتويات.
4. أضف WebView إلى الشاشة واجعله بعرض وارتفاع الشاشة.
5. فعّل JavaScript في إعدادات WebView.
6. حمّل الصفحة:
   webView1.loadUrl("file:///android_asset/index.html");

## ملاحظة
النسخة الحالية واجهة أمامية تجريبية. بيانات الطالب والإحصائيات تجريبية/فارغة، ولا يوجد اتصال Firebase بعد. في المرحلة الثانية سنضيف إعداد Firebase الحقيقي باستخدام إعدادات مشروعك، ثم نبني تسجيل الدخول والصلاحيات والبيانات.
