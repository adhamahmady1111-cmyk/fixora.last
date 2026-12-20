import { db } from "./firebase.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const F = window.FIXORA;
const $ = (id) => document.getElementById(id);
const q = new URLSearchParams(location.search);
const bookingId = (q.get("b") || "").trim();
const tech = (q.get("t") || "").trim();
const LABELS = ["", "سيئ", "مش كويس", "معقول", "كويس", "ممتاز"];
let stars = 0;

if (!/^[A-Za-z0-9]{10,40}$/.test(bookingId) || !tech) {
  $("title").textContent = "الرابط غير صالح";
  $("lead").textContent = "اطلب من Fixora رابط التقييم تاني.";
  $("f").hidden = true;
} else {
  $("title").textContent = "قيّم " + tech;
  $("lead").textContent = "الفني اللي حل مشكلتك. رأيك بيساعد عملاء تانيين يختاروا صح.";

  const box = $("stars");
  for (let i = 1; i <= 5; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "★";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", "false");
    b.setAttribute("aria-label", i + " من 5 - " + LABELS[i]);
    b.addEventListener("click", () => { stars = i; paint(); });
    b.addEventListener("mouseenter", () => paint(i));
    box.appendChild(b);
  }
  box.addEventListener("mouseleave", () => paint());

  function paint(hover) {
    const n = hover || stars;
    [...box.children].forEach((b, idx) => {
      b.classList.toggle("on", idx < n);
      b.setAttribute("aria-checked", String(idx + 1 === stars));
    });
    $("starlbl").textContent = n ? LABELS[n] : "اضغط على النجوم";
  }

  $("f").addEventListener("submit", async (e) => {
    e.preventDefault();
    const m = $("msg");
    if (!stars) { m.className = "msg err"; m.textContent = "اختار عدد النجوم الأول."; return; }
    const btn = $("go");
    btn.disabled = true;
    m.className = "msg";
    m.textContent = "جاري الإرسال...";
    try {
      // رقم التقييم = رقم الحجز: يعني تقييم واحد بس لكل حجز، وماينفعش يتعدّل
      await setDoc(doc(db, "ratings", bookingId), {
        tech,
        stars,
        comment: $("comment").value.trim().slice(0, 500),
        createdAt: serverTimestamp()
      });
      $("f").innerHTML = '<div class="done"><b>شكرًا على تقييمك ✓</b><p>رأيك وصل وهيظهر في متوسط تقييم الفني.</p><a class="btn" href="' + F.home + '">رجوع للموقع</a></div>';
    } catch (err) {
      console.error(err);
      m.className = "msg err";
      m.textContent = "ماقدرناش نسجل التقييم. يمكن اتقيّم قبل كده أو الحجز لسه ما اتقفلش.";
      btn.disabled = false;
    }
  });
}
