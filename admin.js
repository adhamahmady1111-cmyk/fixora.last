import { auth, db } from "./firebase.js";

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  browserSessionPersistence,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
  collection,
  getDocs,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

/* ملحوظة أمان: الفحص ده على المتصفح بس. الحماية الحقيقية هي قواعد Firestore (ملف firestore.rules). */
const ADMIN_UID = "JUIxerMkdhNrnFJep86yEoXvWIh2";

const F = window.FIXORA;
const $ = (id) => document.getElementById(id);
const STATUS = { new: "جديد", in_progress: "قيد التنفيذ", completed: "مكتمل", cancelled: "ملغي" };

let bookings = [], ratings = {}, techs = [], apps = [];
let built = false;

/* ---------- الدخول ---------- */
/* حماية إضافية على المتصفح: قفل مؤقت بعد 5 محاولات غلط، والجلسة بتخلص لما تقفل المتصفح.
   (الحماية الحقيقية: قواعد Firestore + حد المحاولات بتاع Firebase نفسه) */
const LOCK_KEY = "fixora_admin_lock", MAX_TRIES = 5, LOCK_MS = 5 * 60 * 1000;
function lockState() { try { return JSON.parse(localStorage.getItem(LOCK_KEY)) || { n: 0, until: 0 }; } catch (e) { return { n: 0, until: 0 }; } }
function setLock(v) { try { localStorage.setItem(LOCK_KEY, JSON.stringify(v)); } catch (e) {} }

$("adminForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = $("adminMsg"), st = lockState();
  if (st.until > Date.now()) {
    msg.className = "msg err";
    msg.textContent = "محاولات كتير غلط. جرّب كمان " + Math.ceil((st.until - Date.now()) / 60000) + " دقيقة.";
    return;
  }
  msg.className = "msg";
  msg.textContent = "جاري تسجيل الدخول...";
  try {
    await setPersistence(auth, browserSessionPersistence);
    await signInWithEmailAndPassword(auth, $("adminEmail").value.trim(), $("adminPassword").value);
    setLock({ n: 0, until: 0 });
    $("adminPassword").value = "";
  } catch (error) {
    const n = (st.until && st.until <= Date.now() ? 0 : st.n) + 1;
    setLock(n >= MAX_TRIES ? { n: 0, until: Date.now() + LOCK_MS } : { n, until: 0 });
    msg.className = "msg err";
    msg.textContent = error && error.code === "auth/too-many-requests"
      ? "محاولات كتير. استنى شوية وحاول تاني."
      : "الإيميل أو كلمة المرور غير صحيحة.";
  }
});

/* خروج تلقائي بعد 30 دقيقة من غير نشاط */
const IDLE_MS = 30 * 60 * 1000;
let idleTimer = null;
function armIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => signOut(auth), IDLE_MS);
}
["pointerdown", "keydown", "scroll"].forEach((ev) => window.addEventListener(ev, () => { if (auth.currentUser && !auth.currentUser.isAnonymous) armIdle(); }, { passive: true }));

onAuthStateChanged(auth, async (user) => {
  if (!user || user.uid !== ADMIN_UID) {
    $("adminApp").style.display = "none";
    $("adminLogin").style.display = "block";
    clearTimeout(idleTimer);
    // الدخول المجهول بتاع الشات ما بنخرّجوش، بس أي حساب تاني غير الأدمن بيتخرّج
    if (user && !user.isAnonymous) await signOut(auth);
    return;
  }
  $("adminLogin").style.display = "none";
  $("adminApp").style.display = "block";
  armIdle();

  if (!$("adminLogout")) {
    const logout = document.createElement("button");
    logout.id = "adminLogout";
    logout.className = "call";
    logout.textContent = "تسجيل الخروج";
    logout.onclick = () => signOut(auth);
    $("adminApp").querySelector(".bar").appendChild(logout);
  }

  if (!built) { buildPanels(); built = true; }
  loadAll();
});

/* ---------- تبويبات ---------- */
document.querySelectorAll(".tab").forEach((t) => {
  t.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((x) => {
      const on = x === t;
      x.classList.toggle("on", on);
      x.setAttribute("aria-selected", String(on));
    });
    document.querySelectorAll(".tabpanel").forEach((p) => { p.hidden = p.id !== "tab-" + t.dataset.tab; });
  });
});

/* ---------- أدوات ---------- */
function el(tag, props = {}, kids = []) {
  const e = document.createElement(tag);
  for (const k in props) {
    if (k === "text") e.textContent = props[k];
    else if (k === "className") e.className = props[k];
    else if (k.startsWith("on")) e[k] = props[k];
    else e.setAttribute(k, props[k]);
  }
  kids.forEach((c) => e.append(c));
  return e;
}

function waLink(phone, text) {
  const n = String(phone || "").replace(/\D/g, "").replace(/^20/, "").replace(/^0/, "");
  return "https://wa.me/20" + n + (text ? "?text=" + encodeURIComponent(text) : "");
}

function serviceName(id) {
  const s = F.S.find((x) => x.id === id);
  return s ? s.n : id || "-";
}

/* كل أسماء الفنيين (data.js + اللي اتضافوا من الأدمن) */
function allTechNames() {
  const names = [];
  F.S.forEach((s) => s.pros.forEach((p) => p.n && !names.includes(p.n) && names.push(p.n)));
  techs.forEach((t) => t.data.name && !names.includes(t.data.name) && names.push(t.data.name));
  return names;
}

function avgFor(name) {
  let s = 0, n = 0;
  Object.values(ratings).forEach((r) => { if (r.tech === name) { s += r.stars; n++; } });
  return n ? { avg: (s / n).toFixed(1), n } : null;
}

async function loadAll() {
  await Promise.all([loadTechs(), loadRatings()]);
  await Promise.all([loadBookings(), loadApps(), loadCustomers()]);
}

/* ---------- هيكل التبويبات ---------- */
function buildPanels() {
  $("tab-bookings").innerHTML = `
    <h2 class="sec-title">إدارة الحجوزات</h2>
    <div class="stats" id="stats"></div>
    <div class="toolbar">
      <input id="q" type="search" placeholder="ابحث بالاسم أو الموبايل أو رقم الحجز أو الخدمة" aria-label="بحث">
      <select id="flt" aria-label="فلترة بالحالة">
        <option value="">كل الحالات</option>
        ${Object.entries(STATUS).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}
      </select>
    </div>
    <p class="fine" id="bstatus">جاري تحميل الحجوزات...</p>
    <div id="blist"></div>
    <details class="faq" style="margin-top:18px">
      <summary>العملاء المسجلون <span id="custCount"></span></summary>
      <div id="clist" style="margin-top:10px">جاري التحميل...</div>
    </details>`;

  $("tab-apps").innerHTML = `
    <h2 class="sec-title">طلبات الانضمام كفني</h2>
    <p class="fine" id="astatus">جاري التحميل...</p>
    <div id="alist"></div>`;

  $("tab-techs").innerHTML = `
    <h2 class="sec-title">إضافة فني</h2>
    <form id="techForm" class="card adm" novalidate>
      <div class="adm-row3">
        <label>الاسم<input id="tn" type="text" placeholder="اسم الفني"></label>
        <label>الموبايل<input id="tp" class="ltr" type="tel" inputmode="tel" placeholder="01xxxxxxxxx"></label>
        <label>التخصص<select id="ts">${F.S.map((s) => `<option value="${F.esc(s.id)}">${F.esc(s.n)}</option>`).join("")}</select></label>
        <label>المنطقة (اختياري)<input id="ta" type="text" placeholder="مثلاً: مدينة نصر"></label>
      </div>
      <div class="msg" id="tmsg" role="status"></div>
      <button type="submit" class="btn" style="justify-self:start">+ إضافة الفني</button>
    </form>
    <h2 class="sec-title">الفنيين المضافين من هنا</h2>
    <p class="fine">الفني بيظهر على الموقع فورًا من غير ما ترفع أي ملف. الفنيين القدام لسه في data.js من تبويب "الأقسام والإعدادات".</p>
    <div id="tlist"></div>`;

  $("q").addEventListener("input", renderBookings);
  $("flt").addEventListener("change", renderBookings);
  $("techForm").addEventListener("submit", addTech);
}

/* ---------- الحجوزات ---------- */
async function loadBookings() {
  try {
    const snap = await getDocs(collection(db, "bookings"));
    bookings = [];
    snap.forEach((d) => bookings.push({ id: d.id, data: d.data() }));
    bookings.sort((a, b) => (b.data.createdAt?.seconds || 0) - (a.data.createdAt?.seconds || 0));
    renderBookings();
  } catch (error) {
    console.error(error);
    $("bstatus").className = "msg err";
    $("bstatus").textContent = "حصل خطأ أثناء تحميل الحجوزات. اتأكد من قواعد Firestore.";
  }
}

async function loadRatings() {
  try {
    const snap = await getDocs(collection(db, "ratings"));
    ratings = {};
    snap.forEach((d) => { ratings[d.id] = d.data(); });
  } catch (e) { console.warn("ratings:", e); }
}

function renderStats() {
  const c = { new: 0, in_progress: 0, completed: 0, cancelled: 0 };
  bookings.forEach((b) => { const k = b.data.status || "new"; c[k] = (c[k] || 0) + 1; });
  const today = new Date().toDateString();
  const todayN = bookings.filter((b) => b.data.createdAt?.toDate && b.data.createdAt.toDate().toDateString() === today).length;
  $("stats").innerHTML =
    `<div class="stat new"><b>${c.new}</b><span>جديد</span></div>` +
    `<div class="stat"><b>${c.in_progress}</b><span>قيد التنفيذ</span></div>` +
    `<div class="stat"><b>${c.completed}</b><span>مكتمل</span></div>` +
    `<div class="stat"><b>${todayN}</b><span>النهارده</span></div>` +
    `<div class="stat"><b>${bookings.length}</b><span>الإجمالي</span></div>`;
}

function renderBookings() {
  renderStats();
  const q = $("q").value.trim().toLowerCase();
  const f = $("flt").value;
  const list = $("blist");
  list.innerHTML = "";

  const shown = bookings.filter(({ id, data }) => {
    if (f && (data.status || "new") !== f) return false;
    if (!q) return true;
    return [data.name, data.phone, data.service, data.tech, data.solvedBy, id.slice(-6)]
      .some((v) => String(v || "").toLowerCase().includes(q));
  });

  $("bstatus").className = "fine";
  $("bstatus").textContent = bookings.length ? `بيعرض ${shown.length} من ${bookings.length} حجز` : "لا توجد حجوزات حتى الآن.";

  shown.forEach((b) => list.appendChild(bookingCard(b)));
}

function bookingCard({ id, data }) {
  const status = data.status || "new";
  const ref = id.slice(-6).toUpperCase();
  const card = el("article", { className: "bk s-" + status });

  const date = data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString("ar-EG") : "غير متاح";
  card.appendChild(el("h3", {}, [
    el("span", { className: "ref", text: ref }),
    el("span", { className: "badge", text: STATUS[status] || status }),
    el("span", { className: "fine", text: date })
  ]));

  [
    ["الخدمة", data.service], ["الفني المطلوب", data.tech], ["الاسم", data.name],
    ["الموبايل", data.phone], ["الموعد", data.when], ["العنوان", data.address, true],
    ["المشكلة", data.issue, true], ["الإيميل", data.email]
  ].forEach(([label, value, pre]) => {
    if (!value) return;
    card.appendChild(el("p", { className: pre ? "pre" : "" }, [el("b", { text: label + ": " }), document.createTextNode(value)]));
  });

  // أزرار تواصل
  const acts = el("div", { className: "acts" }, [
    el("a", { className: "btn", href: "tel:" + (data.phone || ""), text: "اتصل بالعميل" }),
    el("a", { className: "btn alt", target: "_blank", rel: "noopener", text: "واتساب العميل",
      href: waLink(data.phone, `أهلاً ${data.name || ""}، معاك Fixora بخصوص حجزك رقم ${ref}.`) })
  ]);
  if (data.location) {
    acts.appendChild(el("a", { className: "btn alt", target: "_blank", rel: "noopener", text: "الموقع على الخريطة",
      href: "https://www.google.com/maps?q=" + encodeURIComponent(data.location) }));
  }
  card.appendChild(acts);

  // الحالة + الفني اللي حل المشكلة
  const statusSel = el("select", { "aria-label": "حالة الحجز" });
  Object.entries(STATUS).forEach(([v, l]) => statusSel.appendChild(el("option", { value: v, text: l })));
  statusSel.value = status;

  const solvedSel = el("select", { "aria-label": "الفني اللي حل المشكلة" });
  solvedSel.appendChild(el("option", { value: "", text: "الفني اللي حل المشكلة (اختار)" }));
  allTechNames().forEach((n) => solvedSel.appendChild(el("option", { value: n, text: n })));
  solvedSel.value = data.solvedBy || "";

  const note = el("p", { className: "fine" });
  const rateBox = el("div", { className: "ratebox" });

  const save = async (patch) => {
    statusSel.disabled = solvedSel.disabled = true;
    note.className = "fine";
    note.textContent = "جاري الحفظ...";
    try {
      await updateDoc(doc(db, "bookings", id), patch);
      Object.assign(data, patch);
      renderBookings();
    } catch (error) {
      console.error(error);
      note.className = "msg err";
      note.textContent = "فشل الحفظ. حاول مرة أخرى.";
      statusSel.value = status;
      solvedSel.value = data.solvedBy || "";
      statusSel.disabled = solvedSel.disabled = false;
    }
  };

  statusSel.addEventListener("change", () => {
    const patch = { status: statusSel.value };
    // لو اتقفل والفني اتحدد وقت الحجز، نسجله تلقائي كأنه اللي حل
    if (patch.status === "completed" && !data.solvedBy && data.tech && data.tech !== "أي فني متاح") patch.solvedBy = data.tech;
    save(patch);
  });
  solvedSel.addEventListener("change", () => save({ solvedBy: solvedSel.value }));

  card.append(
    el("div", { className: "row2" }, [
      el("label", {}, [document.createTextNode("الحالة"), statusSel]),
      el("label", {}, [document.createTextNode("الفني اللي حل المشكلة"), solvedSel])
    ]),
    note, rateBox
  );

  // التقييم: لو اتقيّم نعرضه، لو لا نطلع زرار رابط التقييم
  const rt = ratings[id];
  if (rt) {
    rateBox.append(
      el("b", { text: "تقييم العميل: " }),
      el("span", { className: "rate", text: "★".repeat(rt.stars) + " " + rt.stars + "/5" }),
      el("p", { className: "pre", text: rt.comment ? "«" + rt.comment + "»" : "" })
    );
  } else if (status === "completed") {
    if (!data.solvedBy) {
      rateBox.appendChild(el("p", { className: "fine", text: "اختار الفني اللي حل المشكلة عشان يتفعّل رابط التقييم." }));
    } else {
      const base = location.href.replace(/admin\.html.*$/, "");
      const link = `${base}rate.html?b=${encodeURIComponent(id)}&t=${encodeURIComponent(data.solvedBy)}`;
      const msg = `أهلاً ${data.name || ""}، شكرًا لاستخدامك Fixora. ممكن تقيّم ${data.solvedBy} اللي حل مشكلتك؟ ياخد 10 ثواني:\n${link}`;
      rateBox.appendChild(el("a", { className: "btn", target: "_blank", rel: "noopener", text: "ابعت رابط التقييم للعميل (واتساب)", href: waLink(data.phone, msg) }));
      rateBox.appendChild(el("button", { type: "button", className: "btn alt", text: "نسخ الرابط", onclick: async (ev) => {
        try { await navigator.clipboard.writeText(link); ev.target.textContent = "تم النسخ ✓"; } catch (e) { prompt("انسخ الرابط:", link); }
      } }));
    }
  }
  return card;
}

/* ---------- العملاء ---------- */
async function loadCustomers() {
  const box = $("clist");
  try {
    const snap = await getDocs(collection(db, "customers"));
    $("custCount").textContent = "(" + snap.size + ")";
    box.innerHTML = "";
    snap.forEach((d) => {
      const c = d.data();
      box.appendChild(el("div", { style: "padding:10px 0;border-bottom:1px solid var(--line)" }, [
        el("b", { text: c.name || "بدون اسم" }),
        el("p", { style: "margin:2px 0 0", text: "الموبايل: " + (c.phone || "-") + " | الإيميل: " + (c.email || "-") })
      ]));
    });
    if (!snap.size) box.textContent = "لا يوجد عملاء مسجلون.";
  } catch (error) {
    console.error(error);
    box.textContent = "حصل خطأ أثناء تحميل بيانات العملاء.";
  }
}

/* ---------- طلبات الانضمام ---------- */
async function loadApps() {
  try {
    const snap = await getDocs(collection(db, "applications"));
    apps = [];
    snap.forEach((d) => apps.push({ id: d.id, data: d.data() }));
    const rank = { pending: 0, approved: 1, rejected: 2 };
    apps.sort((a, b) => (rank[a.data.status] ?? 3) - (rank[b.data.status] ?? 3) || (b.data.createdAt?.seconds || 0) - (a.data.createdAt?.seconds || 0));
    renderApps();
  } catch (error) {
    console.error(error);
    $("astatus").className = "msg err";
    $("astatus").textContent = "حصل خطأ أثناء تحميل الطلبات. اتأكد من قواعد Firestore.";
  }
}

function renderApps() {
  const pending = apps.filter((a) => a.data.status === "pending").length;
  $("appsCnt").textContent = pending ? pending : "";
  $("astatus").className = "fine";
  $("astatus").textContent = apps.length ? `${pending} طلب جديد من ${apps.length}` : "مفيش طلبات انضمام لسه.";
  const list = $("alist");
  list.innerHTML = "";

  apps.forEach(({ id, data }) => {
    const st = data.status || "pending";
    const card = el("article", { className: "bk s-" + (st === "pending" ? "new" : st === "approved" ? "completed" : "cancelled") });
    const date = data.createdAt?.toDate ? data.createdAt.toDate().toLocaleString("ar-EG") : "";
    card.appendChild(el("h3", {}, [
      el("span", { text: data.name || "بدون اسم" }),
      el("span", { className: "badge", text: st === "pending" ? "جديد" : st === "approved" ? "تمت الموافقة" : "مرفوض" }),
      el("span", { className: "fine", text: date })
    ]));
    [["التخصص", serviceName(data.service)], ["الموبايل", data.phone], ["المنطقة", data.area],
     ["الخبرة", data.experience], ["نبذة", data.about, true]].forEach(([l, v, pre]) => {
      if (v) card.appendChild(el("p", { className: pre ? "pre" : "" }, [el("b", { text: l + ": " }), document.createTextNode(v)]));
    });

    const acts = el("div", { className: "acts" }, [
      el("a", { className: "btn", href: "tel:" + (data.phone || ""), text: "اتصل" }),
      el("a", { className: "btn alt", target: "_blank", rel: "noopener", text: "واتساب",
        href: waLink(data.phone, `أهلاً ${data.name || ""}، معاك Fixora بخصوص طلب انضمامك كفني.`) })
    ]);

    if (st === "pending") {
      acts.append(
        el("button", { type: "button", className: "btn ok", text: "قبول وإضافته للموقع", onclick: async (ev) => {
          ev.target.disabled = true;
          try {
            await addDoc(collection(db, "technicians"), {
              name: data.name, phone: data.phone, service: data.service, area: data.area || "",
              active: true, source: "application", createdAt: serverTimestamp()
            });
            await updateDoc(doc(db, "applications", id), { status: "approved" });
            await Promise.all([loadTechs(), loadApps()]);
          } catch (e) { console.error(e); ev.target.disabled = false; alert("فشل الحفظ. راجع قواعد Firestore."); }
        } }),
        el("button", { type: "button", className: "btn alt danger", text: "رفض", onclick: async () => {
          if (!confirm("رفض طلب " + (data.name || "") + "؟")) return;
          try { await updateDoc(doc(db, "applications", id), { status: "rejected" }); await loadApps(); }
          catch (e) { console.error(e); alert("فشل الحفظ."); }
        } })
      );
    }
    acts.appendChild(el("button", { type: "button", className: "btn alt danger", text: "حذف", onclick: async () => {
      if (!confirm("حذف الطلب نهائيًا؟")) return;
      try { await deleteDoc(doc(db, "applications", id)); await loadApps(); } catch (e) { console.error(e); alert("فشل الحذف."); }
    } }));
    card.appendChild(acts);
    list.appendChild(card);
  });
}

/* ---------- الفنيين (Firestore) ---------- */
async function loadTechs() {
  try {
    const snap = await getDocs(collection(db, "technicians"));
    techs = [];
    snap.forEach((d) => techs.push({ id: d.id, data: d.data() }));
    techs.sort((a, b) => (a.data.service || "").localeCompare(b.data.service || "") || (a.data.name || "").localeCompare(b.data.name || ""));
    if (built) { renderTechs(); renderBookings(); }
  } catch (error) {
    console.error(error);
    if ($("tlist")) $("tlist").textContent = "حصل خطأ أثناء تحميل الفنيين. اتأكد من قواعد Firestore.";
  }
}

async function addTech(e) {
  e.preventDefault();
  const m = $("tmsg");
  const name = $("tn").value.trim();
  const phone = F.digits($("tp").value).replace(/[\s\-]/g, "");
  m.className = "msg err";
  if (name.length < 2) { m.textContent = "اكتب اسم الفني."; return; }
  if (!/^01[0125]\d{8}$/.test(phone)) { m.textContent = "الرقم لازم يكون 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015."; return; }
  m.className = "msg";
  m.textContent = "جاري الإضافة...";
  try {
    await addDoc(collection(db, "technicians"), {
      name, phone, service: $("ts").value, area: $("ta").value.trim(), active: true, source: "admin", createdAt: serverTimestamp()
    });
    $("techForm").reset();
    m.className = "msg ok";
    m.textContent = "تمت الإضافة. الفني ظاهر على الموقع دلوقتي.";
    await loadTechs();
  } catch (error) {
    console.error(error);
    m.className = "msg err";
    m.textContent = "فشلت الإضافة. راجع قواعد Firestore.";
  }
}

function renderTechs() {
  const list = $("tlist");
  list.innerHTML = "";
  if (!techs.length) { list.appendChild(el("div", { className: "empty", text: "لسه ماضفتش فنيين من هنا." })); return; }

  techs.forEach(({ id, data }) => {
    const r = avgFor(data.name);
    const active = data.active !== false;
    list.appendChild(el("div", { className: "pro big", style: "--c:" + F.col({ id: data.service }) }, [
      el("div", { className: "t" }, [
        el("strong", { text: data.name }),
        el("span", { text: serviceName(data.service) + (data.area ? " · " + data.area : "") + (active ? "" : " · موقوف") }),
        el("span", { className: "num", dir: "ltr", text: data.phone }),
        el("span", { className: "rate" + (r ? "" : " none"), text: r ? `★ ${r.avg} (${r.n} تقييم)` : "بدون تقييمات لسه" }),
        el("div", { className: "acts" }, [
          el("button", { type: "button", className: "btn alt", text: active ? "إيقاف" : "تفعيل", onclick: async () => {
            try { await updateDoc(doc(db, "technicians", id), { active: !active }); await loadTechs(); } catch (e) { console.error(e); alert("فشل الحفظ."); }
          } }),
          el("button", { type: "button", className: "btn alt danger", text: "حذف", onclick: async () => {
            if (!confirm("حذف " + data.name + " نهائيًا؟")) return;
            try { await deleteDoc(doc(db, "technicians", id)); await loadTechs(); } catch (e) { console.error(e); alert("فشل الحذف."); }
          } })
        ])
      ])
    ]));
  });
}
