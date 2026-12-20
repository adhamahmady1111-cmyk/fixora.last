import { db } from "./firebase.js";
import { addDoc, collection, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const F = window.FIXORA;
const $ = (id) => document.getElementById(id);
const SENT = "fixora_join_sent";

$("logo").href = F.home;
$("call").href = F.home + "#book";
$("nav").innerHTML = F.nav("join");

$("service").innerHTML = F.S.map((s) => `<option value="${F.esc(s.id)}">${F.esc(s.n)}</option>`).join("");

const u = F.user() || {};
$("name").value = u.name || "";
$("phone").value = u.phone || "";

const bad = (id, m) => { $("e-" + id).textContent = m; $(id).setAttribute("aria-invalid", "true"); };
const clear = () => document.querySelectorAll(".err-txt").forEach((e) => { e.textContent = ""; e.parentElement.querySelector("input")?.removeAttribute("aria-invalid"); });

$("f").addEventListener("submit", async (e) => {
  e.preventDefault();
  clear();
  const m = $("msg");
  m.className = "msg";
  m.textContent = "";

  const name = $("name").value.trim();
  const phone = F.digits($("phone").value).replace(/[\s\-]/g, "");
  const governorate = $("governorate").value.trim();
  const area = $("area").value.trim();
  let first = null;

  if (name.length < 3) { bad("name", "اكتب اسمك بالكامل."); first = first || "name"; }
  if (!/^(\+?20)?0?1[0125]\d{8}$/.test(phone)) { bad("phone", "اكتب رقم موبايل مصري صحيح."); first = first || "phone"; }
  if (!governorate) { bad("governorate", "اكتب المحافظة."); first = first || "governorate"; }
  if (!area) { bad("area", "اكتب المنطقة."); first = first || "area"; }
  if (first) { m.className = "msg err"; m.textContent = "راجع الخانات المعلّمة."; $(first).focus(); return; }

  if (localStorage.getItem(SENT) === phone) {
    m.className = "msg ok";
    m.textContent = "طلبك اتبعت قبل كده وبنراجعه. هنكلمك قريب.";
    return;
  }

  const btn = $("go");
  btn.disabled = true;
  m.textContent = "جاري إرسال طلبك...";

  try {
    await addDoc(collection(db, "applications"), {
      name,
      phone,
      service: $("service").value,
      area: governorate + " - " + area,
      experience: $("exp").value,
      about: $("about").value.trim().slice(0, 800),
      status: "pending",
      createdAt: serverTimestamp()
    });
    try { localStorage.setItem(SENT, phone); } catch (e2) {}
    $("f").innerHTML = `<div class="done"><b>تم استلام طلبك ✓</b><p>هنراجع بياناتك ونتواصل معاك على الرقم ${F.esc(phone)} خلال أيام قليلة.</p><a class="btn" href="${F.home}">رجوع للرئيسية</a></div>`;
  } catch (err) {
    console.error(err);
    m.className = "msg err";
    m.textContent = "حصلت مشكلة في الإرسال. حاول تاني، أو كلمنا على واتساب: " + (F.D.bookingPhone || "");
    btn.disabled = false;
  }
});
