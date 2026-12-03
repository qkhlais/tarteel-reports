// إعدادات السحابة (Firebase) لمنصة التقارير الشهرية
// 1) الصق هنا إعدادات مشروعك من Firebase بدل null (الخطوات في README.md)
// 2) اكتب بريد مدير المنصة في ADMIN_EMAILS (يرى كل الأقسام ويضيف المستخدمين)
// ما دام FIREBASE_CONFIG = null تعمل المنصة بالحفظ على الجهاز فقط كما كانت.

window.FIREBASE_CONFIG = null;
/* مثال:
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "tarteel-reports.firebaseapp.com",
  projectId: "tarteel-reports",
  storageBucket: "tarteel-reports.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
*/

window.ADMIN_EMAILS = ["admin@example.com"];
