/* تبويب المحادثات في لوحة المشرف: قراءة بس (للمتابعة ولو حصلت شكوى). */
import { auth, db } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { collection, getDocs, query, orderBy, limit } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const ADMIN_UID = "JUIxerMkdhNrnFJep86yEoXvWIh2";
const panel = document.getElementById("tab-chats");

function el(tag, cls, text){ const e = document.createElement(tag); if(cls) e.className = cls; if(text != null) e.textContent = text; return e; }
const ref6 = id => String(id).slice(-6).toUpperCase();

async function loadChats(){
  panel.innerHTML = "";
  const top = el("div", "acts"); const re = el("button", "btn alt", "تحديث"); re.type = "button"; re.onclick = loadChats; top.appendChild(re);
  panel.appendChild(top);
  const list = el("div"); panel.appendChild(list);
  list.appendChild(el("p", "fine", "جاري التحميل..."));
  try{
    const snap = await getDocs(query(collection(db, "chats"), orderBy("createdAt", "desc"), limit(50)));
    list.innerHTML = "";
    if(snap.empty){ list.appendChild(el("div", "empty", "مفيش محادثات لسه.")); return; }
    snap.forEach(d => {
      const c = d.data();
      const card = el("div", "bk");
      const h = el("h3"); h.append(el("span", "ref", ref6(d.id)), el("span", null, (c.service || "") + " · " + (c.customerName || "") + " ↔ " + (c.techName || "")));
      card.appendChild(h);
      card.appendChild(el("p", "fine", "الفني دخل: " + (c.techUid ? "أيوه" : "لسه")));
      const btn = el("button", "btn alt", "عرض الرسايل"); btn.type = "button";
      const box = el("div"); card.append(btn, box);
      btn.onclick = async () => {
        box.innerHTML = ""; box.appendChild(el("p", "fine", "جاري التحميل..."));
        try{
          const ms = await getDocs(query(collection(db, "chats", d.id, "messages"), orderBy("at"), limit(300)));
          box.innerHTML = "";
          if(ms.empty) box.appendChild(el("p", "fine", "مفيش رسايل."));
          ms.forEach(m => {
            const x = m.data();
            const t = x.at && x.at.toDate ? x.at.toDate().toLocaleString("ar-EG") : "";
            box.appendChild(el("p", "pre", (x.role === "tech" ? "الفني" : "العميل") + " (" + t + "): " + x.text));
          });
        }catch(e){ console.warn(e); box.innerHTML = ""; box.appendChild(el("p", "msg err", "مش قادر أحمّل الرسايل.")); }
      };
      list.appendChild(card);
    });
  }catch(e){ console.warn(e); list.innerHTML = ""; list.appendChild(el("p", "msg err", "مش قادر أحمّل المحادثات. اتأكد إن القواعد اتنشرت.")); }
}

onAuthStateChanged(auth, u => { if(u && u.uid === ADMIN_UID && !u.isAnonymous) loadChats(); });
