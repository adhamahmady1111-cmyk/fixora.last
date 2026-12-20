/* الكود المشترك لكل الصفحات: النافبار، الأيقونات، المستخدم، زرار واتساب العايم. مش محتاج تعدل فيه. */
(function(){
  var D = window.FIXORA_DATA || {S:[]};
  var I = {
    bolt:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    drop:'<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/><path d="M9.500 14.500a2.500 2.500 0 0 0 2.500 2.500"/>',
    roller:'<rect x="4" y="3" width="14" height="5" rx="1"/><path d="M18 5.500h2v5h-8v3"/><rect x="10" y="13.500" width="4" height="7" rx="1"/>',
    tile:'<rect x="3" y="3" width="18" height="18" rx="1.500"/><path d="M12 3v9M3 12h18M7.500 12v9M16.500 12v9"/>',
    trowel:'<path d="M4 20l6-6"/><path d="M9 11l7-7 4 4-7 7z"/><path d="M9 11l4 4"/>',
    board:'<path d="M3 8l9-4 9 4-9 4z"/><path d="M3 12l9 4 9-4"/><path d="M3 16l9 4 9-4"/>',
    hammer:'<path d="M5 21l8-8"/><path d="M11 6l3-3 7 7-3 3z"/><path d="M10 7l7 7"/>',
    tools:'<path d="M14.700 6.300a4 4 0 0 0-5.400 5.100L3 17.700 6.300 21l6.300-6.300a4 4 0 0 0 5.100-5.400l-2.600 2.600-2.400-.6-.6-2.400z"/>',
    snow:'<path d="M12 2v20M4.500 6.500l15 11M19.500 6.500l-15 11"/><path d="M9.500 3.500 12 6l2.500-2.500M9.500 20.500 12 18l2.500 2.500"/>',
    washer:'<rect x="4" y="2.500" width="16" height="19" rx="2"/><path d="M4 7h16"/><circle cx="12" cy="14" r="4"/><path d="M7.500 4.800h.01M10.500 4.800h.01"/>',
    window:'<rect x="3.500" y="3.500" width="17" height="17" rx="1.500"/><path d="M12 3.500v17M3.500 12h17"/>',
    sparkle:'<path d="M11 3l1.800 5.200L18 10l-5.200 1.800L11 17l-1.800-5.200L4 10l5.200-1.800z"/><path d="M19 15l.8 2.200L22 18l-2.200.8L19 21l-.8-2.200L16 18l2.200-.8z"/>',
    truck:'<path d="M2 6h11v10H2z"/><path d="M13 9h4l4 4v3h-8z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    camera:'<path d="M4 8h3l1.500-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.500"/>',
    sofa:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 18v2M19 18v2"/>',
    bug:'<rect x="8" y="8" width="8" height="11" rx="4"/><path d="M12 8V5M9 5l1.500 1.500M15 5l-1.500 1.500M4 12h4M16 12h4M5 18l3-2M19 18l-3-2M5 7l3 2M19 7l-3 2"/>',
    leaf:'<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-4 6-7 10-9"/>',
    gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900 7 7M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100"/>',
    glass:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 15l6-6M9 19l8-8"/>',
    shield:'<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    flame:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
    key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
    cube:'<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z"/><path d="M12 12l8-4.500M12 12v9M12 12L4 7.500"/>',
    planks:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9h18M3 14h18M9 4v5M15 9v5M9 14v6"/>',
    lamp:'<path d="M8 3h8l3 9H5z"/><path d="M12 12v6M8 21h8"/>',
    headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/><path d="M19 20c0 1.500-2 2-5 2"/>'
  };
  var WA_PATH = 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.300 0 .5l-.3.400-.4.500c-.1.100-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.5.300.1.200.1.800-.1 1.400z';
  var S = D.S || [];
  /* الفنيين التجريبيين ("demo":1 في data.js) بيختفوا لو showDemo = false */
  if(D.showDemo === false){ S.forEach(function(s){ s.pros = (s.pros || []).filter(function(p){ return !p.demo; }); }); }

  function esc(t){
    return String(t==null?'':t).replace(/[&<>"']/g,function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function digits(t){
    return String(t==null?'':t).replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632;}).replace(/[\u06F0-\u06F9]/g,function(c){return c.charCodeAt(0)-1776;});
  }
  function wa(t){ return '20' + digits(t).replace(/\D/g,'').replace(/^0/,''); }
  var PAL = {elec:'#C2570C',plumb:'#1565C0',paint:'#B5246B',tiler:'#00796B',plast:'#7A5C4D',gyps:'#5E35B1',carp:'#2E7D32',other:'#455A64',ac:'#0277BD',appl:'#3949AB',alum:'#7A7A12',clean:'#0B7285',move:'#5D4037',cam:'#6A1B9A',upho:'#9C27B0',pest:'#33691E',garden:'#2E7D5B',weld:'#424242',glass:'#0097A7',insul:'#4527A0',gas:'#D84315',lock:'#B26A00',marble:'#616161',floor:'#795548',decor:'#AD1457'};
  var EXTRA = ['#B8460E','#3949AB','#00695C','#AD1457','#5D4037','#0277BD'];
  function col(s){
    if(PAL[s.id]) return PAL[s.id];
    var h = 0, k = String(s.id||'');
    for(var i=0;i<k.length;i++) h = (h*31 + k.charCodeAt(i)) >>> 0;
    return EXTRA[h % EXTRA.length];
  }
  function stars(r, c){
    var meter = function(p){ return '<span class="stars" style="--p:'+p+'%" aria-hidden="true"></span>'; };
    if(!r) return '<span class="rate none">'+meter(0)+' بدون تقييمات لسه</span>';
    var pct = Math.max(0, Math.min(100, Math.round(parseFloat(r) / 5 * 100)));
    return '<span class="rate" aria-label="التقييم '+esc(r)+' من 5">'+meter(pct)+' '+esc(r)+(c?' <small>('+esc(c)+' تقييم)</small>':'')+'</span>';
  }
  /* ترتيب الفنيين: الأعلى تقييمًا الأول، وبدون تقييم في الآخر */
  function byRating(a, b){ return (parseFloat(b.r)||0) - (parseFloat(a.r)||0) || (b.c||0) - (a.c||0); }
  var WA = wa(D.bookingPhone || '01065428357');
  var HOME = /github\.io$/.test(location.hostname) ? '/'+location.pathname.split('/')[1]+'/' : (location.protocol==='file:' ? 'index.html' : '/');
  function svg(k){ return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(I[k]||I.tools)+'</svg>'; }
  function nav(active){
    var h = '<a href="'+HOME+'"'+(active==='home'?' aria-current="page"':'')+'>الرئيسية</a>';
    S.forEach(function(s){
      if(s.id==='other') return;
      h += '<a href="trade.html?t='+esc(s.id)+'"'+(active===s.id?' aria-current="page"':'')+'>'+esc(s.n)+'</a>';
    });
    h += '<a href="chat.html"'+(active==='chat'?' aria-current="page"':'')+'>المحادثات</a>';
    h += '<a href="support.html"'+(active==='support'?' aria-current="page"':'')+'>خدمة العملاء</a>';
    h += '<a class="join-link" href="join.html"'+(active==='join'?' aria-current="page"':'')+'>سجّل كفني</a>';
    return h;
  }

  /* ===== بيانات العميل (اختيارية، محفوظة على جهازه بس) ===== */
  var KEY = 'fixora_user';
  function user(){ try{ return JSON.parse(localStorage.getItem(KEY)); }catch(e){ return null; } }
  function setUser(u){ try{ localStorage.setItem(KEY, JSON.stringify(u)); return true; }catch(e){ return false; } }
  function logout(){ try{ localStorage.removeItem(KEY); }catch(e){} location.href = HOME; }

  window.FIXORA = {col:col, stars:stars, byRating:byRating, D:D, home:HOME, WA:WA, I:I, S:S, svg:svg, wa:wa, digits:digits, esc:esc, nav:nav, user:user, setUser:setUser, logout:logout};

  /* الفوتر: "أهلاً فلان · خروج" أو "سجّل بياناتك" */
  var w = document.getElementById('who'), u = user();
  if(w){
    var a = document.createElement('a');
    if(u){
      w.textContent = 'أهلاً ' + (u.name||'') + ' · ';
      a.href = '#'; a.textContent = 'مسح بياناتي من الجهاز';
      a.onclick = function(e){ e.preventDefault(); logout(); };
    }else{
      a.href = 'login.html'; a.textContent = 'سجّل بياناتك عشان الحجز يبقى أسرع';
    }
    w.appendChild(a);
  }

  /* زرار تسجيل الدخول فوق جنب زرار اللغة (مش بيظهر في صفحة الدخول نفسها) */
  function addLoginBtn(){
    var bar = document.querySelector('.bar');
    if(!bar || /login\.html/.test(location.pathname) || bar.querySelector('.login-btn')) return;
    var b = document.createElement('a');
    b.className = 'login-btn';
    b.href = 'login.html';
    var logged = !!user();
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg><span>' + (logged ? 'حسابي' : 'تسجيل الدخول') + '</span>';
    b.setAttribute('aria-label', logged ? 'حسابي' : 'تسجيل الدخول');
    if(logged && user().name) b.title = user().name;
    var anchor = bar.querySelector('.theme-btn') || bar.querySelector('.lang') || bar.querySelector('.logo');
    if(anchor) anchor.insertAdjacentElement('afterend', b); else bar.appendChild(b);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addLoginBtn);
  else addLoginBtn();

  /* زرار واتساب عايم (إلا في صفحة الحجز نفسها) */
  if(!document.body.hasAttribute('data-no-fab')){
    var fab = document.createElement('a');
    fab.className = 'fab';
    fab.target = '_blank'; fab.rel = 'noopener';
    fab.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('أهلاً Fixora، عاوز أحجز فني.');
    fab.setAttribute('aria-label', 'كلمنا على واتساب');
    fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+WA_PATH+'"/></svg><span>كلمنا واتساب</span>';
    document.body.appendChild(fab);
  }

  /* بيانات منظمة لجوجل (LocalBusiness) من رقم الحجز */
  try{
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context':'https://schema.org','@type':'HomeAndConstructionBusiness',
      'name':'Fixora','description':'خدمات صيانة وتشطيب: كهربائي، سباك، نقاش، مبلط، نجار وأكتر.',
      'telephone':'+'+WA,'areaServed':'EG','url':location.origin + HOME
    });
    document.head.appendChild(ld);
  }catch(e){}
})();
