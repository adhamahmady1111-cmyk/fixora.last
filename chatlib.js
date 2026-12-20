/* مكتبة الشات: دخول مجهول للعميل والفني + إنشاء المحادثة.
   مفيش حسابات للعملاء ولا للفنيين: كل طرف بيدخل برابط فيه مفتاح سري بتاعه. */
import { auth, db } from "./firebase.js";
import { signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

export const LS = "fixora_chats";

export function rand(n = 24){
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  const abc = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from(a, x => abc[x % abc.length]).join("");
}

export function ensureUser(){
  return new Promise((resolve, reject) => {
    if(auth.currentUser) return resolve(auth.currentUser);
    const off = auth.onAuthStateChanged(async u => {
      off();
      if(u) return resolve(u);
      try{ resolve((await signInAnonymously(auth)).user); }catch(e){ reject(e); }
    });
  });
}

export function chatUrl(id, role, key){
  return new URL("chat.html?c=" + encodeURIComponent(id) + "&" + (role === "tech" ? "tk=" : "ck=") + encodeURIComponent(key), location.href).href;
}

export function remember(item){
  try{
    const l = (JSON.parse(localStorage.getItem(LS)) || []).filter(x => x.id !== item.id);
    l.unshift(item);
    localStorage.setItem(LS, JSON.stringify(l.slice(0, 20)));
  }catch(e){}
}

/* بتتنده بعد حفظ الحجز. رقم المحادثة = رقم الحجز. */
export async function createChat(id, d){
  const u = await ensureUser();
  const customerKey = rand(), techKey = rand();
  await setDoc(doc(db, "chats", id), {
    customerUid: u.uid, customerKey,
    techUid: null, techKey,
    customerName: d.name, customerPhone: d.phone,
    techName: d.tech, techPhone: d.techPhone || "",
    service: d.service,
    createdAt: serverTimestamp()
  });
  remember({id, ck: customerKey, tech: d.tech, service: d.service, at: Date.now()});
  return {
    customerLink: chatUrl(id, "customer", customerKey),
    techLink: chatUrl(id, "tech", techKey)
  };
}
