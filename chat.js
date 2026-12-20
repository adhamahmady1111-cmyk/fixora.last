import { db } from "./firebase.js";
import { ensureUser, chatUrl, remember, LS } from "./chatlib.js";
import {
  doc, getDoc, updateDoc, collection, addDoc, query, orderBy, limitToLast, onSnapshot, serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const F = window.FIXORA;
const $ = id => document.getElementById(id);
const qs = new URLSearchParams(location.search);
const id = qs.get("c"), ck = qs.get("ck"), tk = qs.get("tk");

function state(t, err){ $("state").className = "msg" + (err ? " err" : ""); $("state").textContent = t || ""; }

/* ---------- قائمة المحادثات ---------- */
function showList(){
  $("listView").hidden = false;
  let l = [];
  try{ l = JSON.parse(localStorage.getItem(LS)) || []; }catch(e){}
  const box = $("chatList");
  if(!l.length){ box.innerHTML = '<div class="empty">مفيش محادثات لسه. بعد ما تحجز فني هتلاقي الشات هنا.</div>'; return; }
  box.innerHTML = "";
  l.forEach(x => {
    const a = document.createElement("a");
    a.className = "chat-item";
    a.href = chatUrl(x.id, x.tk ? "tech" : "customer", x.tk || x.ck);
    const b = document.createElement("b"); b.textContent = (x.service || "حجز") + " · " + (x.tech || "");
    const s = document.createElement("small"); s.textContent = "رقم الحجز " + String(x.id).slice(-6).toUpperCase();
    a.append(b, s);
    box.appendChild(a);
  });
}

/* ---------- الغرفة ---------- */
async function openRoom(){
  let user;
  try{ user = await ensureUser(); }
  catch(e){ console.warn(e); return state("الشات مش متاح دلوقتي. جرب بعد شوية.", true); }

  const ref = doc(db, "chats", id);
  const load = async () => { try{ const s = await getDoc(ref); return s.exists() ? s.data() : null; }catch(e){ return null; } };
  const roleOf = c => !c ? null : c.customerUid === user.uid ? "customer" : c.techUid === user.uid ? "tech" : null;

  let chat = await load(), role = roleOf(chat);

  // أول دخول (أو جهاز جديد): بنثبّت الجهاز ده بالمفتاح اللي في الرابط
  if(!role && (ck || tk)){
    try{ await updateDoc(ref, tk ? { techUid: user.uid, joinKey: tk } : { customerUid: user.uid, joinKey: ck }); }
    catch(e){ console.warn(e); return state("الرابط ده غلط أو اتغيّر. اطلب رابط جديد.", true); }
    chat = await load(); role = roleOf(chat);
  }
  if(!role) return state("مش مسموحلك تفتح المحادثة دي. افتحها من الرابط اللي وصلك أو من نفس الجهاز اللي حجزت منه.", true);

  if(role === "customer" && ck) remember({ id, ck, tech: chat.techName, service: chat.service, at: Date.now() });
  if(role === "tech" && tk) remember({ id, tk, tech: chat.customerName, service: chat.service, at: Date.now() });

  const other = role === "customer"
    ? { name: chat.techName, phone: chat.techPhone, label: "الفني" }
    : { name: chat.customerName, phone: chat.customerPhone, label: "العميل" };

  $("who").textContent = other.label + ": " + (other.name || "");
  $("sub").textContent = (chat.service || "") + " · رقم الحجز " + String(id).slice(-6).toUpperCase();
  $("room").hidden = false;

  // زرار الاتصال: مكالمة عادية من الموبايل
  const digits = F.digits(other.phone || "").replace(/\D/g, "");
  if(digits.length >= 8){
    $("callBtn").href = "tel:+" + F.wa(other.phone);
    $("callBtn").hidden = false;
    $("callBtn").textContent = "📞 اتصل بـ" + other.label;
    // تنبيه على واتساب برابط الشات بتاع الطرف التاني
    const link = role === "customer" ? chatUrl(id, "tech", chat.techKey) : chatUrl(id, "customer", chat.customerKey);
    const msg = (role === "customer" ? "عندك رسالة جديدة من العميل على Fixora. افتح الشات: " : "الفني رد عليك على Fixora. افتح الشات: ") + link;
    $("waBtn").href = "https://wa.me/" + F.wa(other.phone) + "?text=" + encodeURIComponent(msg);
    $("waBtn").hidden = false;
  }else if(role === "customer"){
    $("sub").textContent += " · لسه ما اتحددش فني بعينه";
  }

  // الرسايل لحظيًا
  const box = $("msgs");
  const q = query(collection(db, "chats", id, "messages"), orderBy("at"), limitToLast(200));
  onSnapshot(q, snap => {
    const near = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
    box.innerHTML = "";
    if(snap.empty){ const e = document.createElement("div"); e.className = "empty"; e.textContent = "ابدأ المحادثة بأول رسالة."; box.appendChild(e); }
    snap.forEach(d => {
      const m = d.data({ serverTimestamps: "estimate" });
      const row = document.createElement("div");
      row.className = "bubble " + (m.role === role ? "me" : "them");
      const t = document.createElement("div"); t.className = "bt"; t.textContent = m.text;
      const time = document.createElement("small");
      time.textContent = m.at ? m.at.toDate().toLocaleTimeString("ar-EG", { hour: "numeric", minute: "2-digit" }) : "";
      row.append(t, time);
      box.appendChild(row);
    });
    if(near || snap.metadata.hasPendingWrites) box.scrollTop = box.scrollHeight;
  }, err => { console.warn(err); state("مش قادر أحمّل الرسايل. اتأكد من النت.", true); });

  // الإرسال
  const form = $("composer"), ta = $("text");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const text = ta.value.trim();
    if(!text) return;
    $("sendBtn").disabled = true;
    try{
      await addDoc(collection(db, "chats", id, "messages"), { text, role, uid: user.uid, at: serverTimestamp() });
      ta.value = ""; ta.style.height = ""; state("");
    }catch(err){ console.warn(err); state("الرسالة ما اتبعتتش. حاول تاني.", true); }
    $("sendBtn").disabled = false;
    ta.focus();
  });
  ta.addEventListener("keydown", e => { if(e.key === "Enter" && !e.shiftKey){ e.preventDefault(); form.requestSubmit(); } });
  ta.addEventListener("input", () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 140) + "px"; });
}

if(id) openRoom(); else showList();
