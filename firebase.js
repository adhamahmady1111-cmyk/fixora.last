import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCg4tHbaoi1ivtLLDuJ08F9e4C7lPcHqvM",
  authDomain: "fixora-d0mzzz.firebaseapp.com",
  projectId: "fixora-d0mzzz",
  storageBucket: "fixora-d0mzzz.firebasestorage.app",
  messagingSenderId: "1029435168517",
  appId: "1:1029435168517:web:b983ae6aea929910a0096c",
  measurementId: "G-YZZYSS8REF"
};

const app = initializeApp(firebaseConfig);

/* App Check (اختياري، بيمنع السبام والاستخدام من برّه موقعك):
   حط هنا الـ site key بتاع reCAPTCHA v3 بعد ما تفعّله من Firebase Console. سيبه فاضي لو لسه. */
const APPCHECK_SITE_KEY = "";
if (APPCHECK_SITE_KEY) {
  const ac = await import("https://www.gstatic.com/firebasejs/13.5.1/firebase-app-check.js");
  ac.initializeAppCheck(app, { provider: new ac.ReCaptchaV3Provider(APPCHECK_SITE_KEY), isTokenAutoRefreshEnabled: true });
}

export const auth = getAuth(app);
export const db = getFirestore(app);