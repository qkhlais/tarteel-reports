# منصة التقارير الشهرية - الجمعية الخيرية لتحفيظ القرآن الكريم بمحافظة خليص

صفحة واحدة (index.html) تُرفع على GitHub Pages.

- كل محور له رابط مستقل، مثل `#res-3` و`#media-4` و`#media-files` و`#res-view`.
- بدون إعداد Firebase: التقارير تُحفظ في متصفح الجهاز.
- مع Firebase: تسجيل دخول بالبريد وكلمة المرور، والتقارير تُحفظ على السحابة.
  - مدير القسم يرى تقارير قسمه فقط، والإدارة ترى الكل وتدير المستخدمين من صفحة `#users`.

## إعداد Firebase (مرة واحدة)

1. ادخل https://console.firebase.google.com وأنشئ مشروعاً (Google Analytics غير مطلوب).
2. Build ← Authentication ← Get started ← Email/Password ← Enable ← Save.
3. Authentication ← Settings ← Authorized domains ← Add domain: `qkhlais.github.io`.
4. Authentication ← Users ← Add user: بريد مدير المنصة وكلمة مروره.
5. Build ← Firestore Database ← Create database ← اختر الموقع (مثل europe-west أو me-central) ← Production mode.
6. Firestore ← Rules: الصق محتوى `firestore.rules` بعد وضع بريد المدير، ثم Publish.
7. Project settings (الترس) ← General ← Your apps ← زر `</>` (Web) ← سجّل التطبيق ← انسخ `firebaseConfig`.
8. الصق الإعدادات في `firebase-config.js` بدل `null`، وضع بريد المدير في `ADMIN_EMAILS`.
