/* بيجيب الفنيين المضافين من الأدمن + متوسط التقييمات من Firebase ويدمجهم مع data.js.
   لو Firebase مش متاح الموقع بيفضل شغال بالبيانات الثابتة. */
import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

export async function loadLive(F){
  try{
    const [t, r] = await Promise.all([
      getDocs(collection(db, "technicians")),
      getDocs(collection(db, "ratings"))
    ]);

    const techs = [];
    t.forEach(d => { const x = d.data(); if(x.active !== false && x.name && x.phone) techs.push(x); });

    const sums = {};
    r.forEach(d => {
      const x = d.data();
      if(!x.tech || !(x.stars >= 1 && x.stars <= 5)) return;
      const a = sums[x.tech] || (sums[x.tech] = {s:0, n:0});
      a.s += x.stars; a.n++;
    });

    F.S.forEach(s => {
      techs.filter(x => x.service === s.id).forEach(x => {
        const dup = s.pros.some(p => p.n === x.name || F.digits(p.t) === F.digits(x.phone));
        if(!dup) s.pros.push({n:x.name, t:x.phone, a:x.area || ""});
      });
      s.pros.forEach(p => {
        const a = sums[p.n];
        if(a){ p.r = (a.s / a.n).toFixed(1); p.c = a.n; }
      });
    });
    return true;
  }catch(e){
    console.warn("live data unavailable:", e);
    return false;
  }
}
