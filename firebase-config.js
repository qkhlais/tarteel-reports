// إعدادات السحابة (Firebase) لمنصة التقارير الشهرية
// هذه المفاتيح ليست سرية؛ حماية البيانات تتم بقواعد Firestore.

window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyC9PlvRqUMz7vf68kty0t0iCRXPUGEjzeU",
  authDomain: "tarteel-reports.firebaseapp.com",
  projectId: "tarteel-reports",
  storageBucket: "tarteel-reports.firebasestorage.app",
  messagingSenderId: "257320037457",
  appId: "1:257320037457:web:8c7d1cb31eee30f854dc70"
};

// مدير المنصة: يرى كل الأقسام ويضيف المستخدمين (نفس البريد في قواعد Firestore)
window.ADMIN_EMAILS = ["dr.fajry@gmail.com"];
