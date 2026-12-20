import { db } from "./firebase.js";

import { loadLive } from "./live.js";
import { createChat } from "./chatlib.js";

import {
  addDoc,
  collection,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

(function(){

  var F = FIXORA, S = F.S, svg = F.svg, esc = F.esc, WA = F.WA, D = F.D;
  var $ = function(id){ return document.getElementById(id); };

  var cur = null;        // الخدمة المختارة
  var loc = null;        // إحداثيات الموقع
  var savedId = null;    // رقم الحجز بعد الحفظ (عشان مانكررش نفس الطلب)
  var chat = null;       // روابط الشات بعد الحفظ
  var logoClicks = 0, logoTimer = null;
  var DRAFT = 'fixora_draft';
  var FIELDS = ['governorate','area','street','building','floor'];

  var GOVS = ['القاهرة','الجيزة','الإسكندرية','القليوبية','الشرقية','الدقهلية','الغربية','المنوفية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح','شمال سيناء','جنوب سيناء'];

  /* ---------- تجهيز الصفحة ---------- */
  $('nav').innerHTML = F.nav('home');
  $('logo').href = F.home;
  $('bookNum').textContent = D.bookingPhone || '';
  $('heroWa').href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('أهلاً Fixora، عاوز أحجز فني.');
  $('govs').innerHTML = GOVS.map(function(g){ return '<option value="'+g+'">'; }).join('');

  /* الدخول المخفي للأدمن: الضغط 5 مرات على اللوجو */
  $('logo').addEventListener('click', function(e){
    e.preventDefault();
    logoClicks++;
    clearTimeout(logoTimer);
    if(logoClicks >= 5){ location.href = 'admin.html'; return; }
    logoTimer = setTimeout(function(){
      var n = logoClicks; logoClicks = 0;
      if(n < 5) window.scrollTo({top:0, behavior:'smooth'});
    }, 600);
  });

  /* الخدمات */
  S.forEach(function(s){
    var li = document.createElement('li');
    li.innerHTML =
      '<button type="button" class="tile" style="--c:'+F.col(s)+'" data-id="'+esc(s.id)+'" aria-pressed="false">' +
      '<span class="ico">'+svg(s.i)+'</span>' +
      '<b>'+esc(s.n)+'</b><small>'+esc(s.d)+'</small>' +
      (s.p ? '<em class="price">'+esc(s.p)+'</em>' : '') +
      '</button>';
    $('tiles').appendChild(li);
  });

  /* الفنيين */
  function renderPros(){
    var box = $('pros');
    box.innerHTML = '';
    var all = [];
    S.forEach(function(s){ s.pros.forEach(function(p){ all.push({s:s, p:p}); }); });
    all.sort(function(a, b){ return F.byRating(a.p, b.p); });
    all.slice(0, 6).forEach(function(x){
      var s = x.s, p = x.p;
        var d = document.createElement('div');
        d.className = 'pro big';
        d.style.setProperty('--c', F.col(s));
        d.innerHTML =
          '<span class="ico">'+svg(s.i)+'</span>'+
          '<div class="t"><strong>'+esc(p.n)+'</strong>'+
          F.stars(p.r, p.c)+
          '<span><a href="trade.html?t='+esc(s.id)+'">'+esc(s.n)+'</a>'+(p.a?' · '+esc(p.a):'')+'</span>'+
          '<span class="num" dir="ltr">'+esc(p.t)+'</span>'+
          '<div class="acts">'+
            '<a class="btn" href="tel:'+esc(p.t)+'">اتصل</a>'+
            '<a class="btn alt" target="_blank" rel="noopener" href="https://wa.me/'+F.wa(p.t)+'">واتساب</a>'+
            '<button type="button" data-id="'+esc(s.id)+'" data-tech="'+esc(p.n)+'">احجز</button>'+
          '</div></div>';
        box.appendChild(d);
    });
    if(!box.children.length){
      box.innerHTML = '<div class="empty">الفنيين هيظهروا هنا قريب. ابعت طلبك وهنوصلك بأقرب فني متاح.</div>';
    }
  }
  renderPros();

  /* بعد ما الصفحة تظهر: هات الفنيين المضافين من الأدمن والتقييمات */
  loadLive(F).then(function(ok){
    if(!ok) return;
    renderPros();
    if(cur) pick(cur.id, false, $('tech').value);
  });

  /* الأسئلة المتكررة */
  (D.faq || []).forEach(function(x){
    var d = document.createElement('details'); d.className = 'faq';
    var s = document.createElement('summary'); s.textContent = x.q;
    var p = document.createElement('p'); p.textContent = x.a;
    d.appendChild(s); d.appendChild(p); $('faq').appendChild(d);
  });

  /* ---------- اختيار الخدمة والفني ---------- */
  function pick(id, scroll, techName){
    var found = S.filter(function(s){ return s.id === id; })[0];
    if(!found) return;
    cur = found;

    Array.prototype.forEach.call(document.querySelectorAll('.tile'), function(b){
      b.setAttribute('aria-pressed', b.getAttribute('data-id') === id ? 'true' : 'false');
    });

    $('chosen').style.setProperty('--c', F.col(cur));
    $('chosen').innerHTML = '<span class="ico">'+svg(cur.i)+'</span><span>'+esc(cur.n)+'</span>';
    $('chosen').classList.add('on');

    var t = $('tech');
    t.innerHTML = '<option value="">أي فني متاح</option>';
    cur.pros.forEach(function(p){
      var o = document.createElement('option');
      o.value = p.n; o.textContent = p.n + ' - ' + cur.n;
      t.appendChild(o);
    });
    if(techName) t.value = techName;
    else if(cur.pros.length === 1) t.value = cur.pros[0].n;

    build();
    if(scroll) $('book').scrollIntoView({behavior:'smooth', block:'start'});
  }

  document.addEventListener('click', function(e){
    var b = e.target.closest('[data-id]');
    if(b) pick(b.getAttribute('data-id'), true, b.getAttribute('data-tech'));
  });

  /* ---------- النصوص ---------- */
  function val(id){ return $(id).value.trim(); }

  function whenText(){
    return $('whenSel').value === '__custom' ? val('when') : $('whenSel').value;
  }

  function addressText(){
    return [
      'المحافظة: ' + val('governorate'),
      'المنطقة: ' + val('area'),
      'الشارع: ' + val('street'),
      'رقم العمارة: ' + val('building'),
      'الدور: ' + val('floor')
    ].join('\n');
  }

  function text(){
    var u = F.user() || {};
    var L = ['طلب حجز جديد من Fixora'];
    if(savedId) L.push('رقم الحجز: ' + ref(savedId));
    L.push('',
      'الخدمة: ' + (cur ? cur.n : ''),
      'الفني: ' + ($('tech').value || 'أي فني متاح'),
      'الاسم: ' + val('name'),
      'الموبايل: ' + F.digits(val('phone')));
    if(u.email) L.push('الإيميل: ' + u.email);
    L.push('', 'العنوان بالتفصيل:', addressText());
    if(loc) L.push('الموقع على الخريطة: https://www.google.com/maps?q=' + loc);
    if(whenText()) L.push('الموعد: ' + whenText());
    L.push('', 'شرح المشكلة بالتفصيل:', val('issue'));
    if(chat) L.push('', 'شات الفني مع العميل (افتحه من الموبايل): ' + chat.techLink);
    return L.join('\n');
  }

  function ref(id){ return String(id).slice(-6).toUpperCase(); }

  function techPhone(){
    var n = $('tech').value;
    if(!cur || !n) return null;
    var p = cur.pros.filter(function(x){ return x.n === n; })[0];
    return p ? p.t : null;
  }

  function build(){
    var enc = encodeURIComponent(text());
    $('send').setAttribute('href', 'https://wa.me/' + WA + '?text=' + enc);
    var tp = techPhone(), st = $('sendTech');
    if(tp){
      st.hidden = false;
      st.setAttribute('href', 'https://wa.me/' + F.wa(tp) + '?text=' + enc);
      $('techHint').hidden = true;
    }else{
      st.hidden = true;
      $('techHint').hidden = false;
    }
  }

  ['tech','whenSel','when','name','phone','governorate','area','street','building','floor','issue'].forEach(function(id){
    $(id).addEventListener('input', function(){ clearErr(id); build(); });
    $(id).addEventListener('change', build);
  });

  $('whenSel').addEventListener('change', function(){
    $('whenBox').hidden = $('whenSel').value !== '__custom';
    if(!$('whenBox').hidden) $('when').focus();
  });

  $('f').addEventListener('submit', function(e){ e.preventDefault(); });

  /* ---------- التحقق (رسالة تحت كل خانة) ---------- */
  function setErr(id, m){
    var e = $('e-' + id);
    if(e) e.textContent = m;
    $(id).setAttribute('aria-invalid', 'true');
  }
  function clearErr(id){
    var e = $('e-' + id);
    if(e) e.textContent = '';
    $(id).removeAttribute('aria-invalid');
  }

  function validate(){
    var first = null, m = $('msg');
    m.className = 'msg'; m.textContent = '';
    ['name','phone','governorate','area','street','building','floor','issue'].forEach(clearErr);

    function bad(id, text){ setErr(id, text); if(!first) first = id; }

    if(!cur){
      m.className = 'msg err';
      m.textContent = 'اختار الخدمة المطلوبة الأول.';
      $('services').scrollIntoView({behavior:'smooth', block:'start'});
      return false;
    }
    if(!val('name')) bad('name', 'اكتب اسمك.');
    if(!/^(\+?20)?0?1[0125]\d{8}$/.test(F.digits($('phone').value).replace(/[\s\-]/g,'')))
      bad('phone', 'اكتب رقم موبايل مصري صحيح (مثال: 01012345678).');
    if(!val('governorate')) bad('governorate', 'اكتب المحافظة.');
    if(!val('area')) bad('area', 'اكتب المنطقة.');
    if(!val('street')) bad('street', 'اكتب اسم الشارع.');
    if(!val('building')) bad('building', 'اكتب رقم العمارة.');
    if(!val('floor')) bad('floor', 'اكتب الدور.');
    if(val('issue').length < 10) bad('issue', 'اكتب تفاصيل أكتر عن المشكلة (10 حروف على الأقل).');
    if($('whenSel').value === '__custom' && !val('when')) bad('when', '');

    if(first){
      m.className = 'msg err';
      m.textContent = 'في بيانات ناقصة، راجع الخانات المعلّمة.';
      $(first).focus();
      return false;
    }
    return true;
  }

  /* ---------- حفظ الحجز في Firebase (نفس الحقول القديمة بالظبط) ---------- */
  async function saveBooking(){
    var u = F.user() || {};
    var booking = {
      name: val('name'),
      phone: F.digits(val('phone')).replace(/[\s\-]/g,''),
      service: cur.n,
      tech: $('tech').value || 'أي فني متاح',
      address: addressText(),
      issue: val('issue'),
      status: 'new',
      createdAt: serverTimestamp()
    };
    if(u.email) booking.email = u.email;
    if(loc) booking.location = loc;
    if(whenText()) booking.when = whenText();
    var result = await addDoc(collection(db, 'bookings'), booking);
    // الشات إضافة: لو فشل (مثلاً الدخول المجهول مش مفعّل) الحجز يكمل عادي
    try{
      chat = await createChat(result.id, {name: booking.name, phone: booking.phone, tech: booking.tech, techPhone: F.digits(techPhone() || ''), service: booking.service});
    }catch(err){ console.warn('chat unavailable:', err); chat = null; }
    return result.id;
  }

  function saveDraft(){
    var d = {name: val('name'), phone: val('phone')};
    FIELDS.forEach(function(k){ d[k] = val(k); });
    try{ localStorage.setItem(DRAFT, JSON.stringify(d)); }catch(e){}
  }

  /* ---------- إرسال الطلب ---------- */
  async function sendBooking(e){
    e.preventDefault();
    if(!validate()) return;

    var button = e.currentTarget, m = $('msg');
    var toTech = button.id === 'sendTech';
    button.style.pointerEvents = 'none';
    button.style.opacity = '0.6';

    // بنفتح التبويب قبل الحفظ عشان المتصفح مايمنعوش
    var waWindow = window.open('about:blank', '_blank');
    m.className = 'msg';
    m.textContent = 'جاري حفظ طلب الحجز...';

    try{
      if(!savedId) savedId = await saveBooking();
      saveDraft();
      build(); // دلوقتي النص فيه رقم الحجز

      $('ptext').textContent = text();
      $('pTitle').textContent = 'نص الطلب (رقم الحجز ' + ref(savedId) + ')';
      $('preview').classList.add('show');
      $('again').hidden = false;
      var cl = $('chatLink');
      if(cl){ cl.hidden = !chat; if(chat) cl.href = chat.customerLink; }

      m.className = 'msg ok';
      m.textContent = 'تم حفظ طلبك. رقم الحجز: ' + ref(savedId) + '. كمّل الإرسال من واتساب.';

      var dest = toTech ? $('sendTech').getAttribute('href') : $('send').getAttribute('href');
      if(waWindow) waWindow.location.href = dest;
      else window.location.href = dest;
    }catch(error){
      console.error('Booking error:', error);
      if(waWindow) waWindow.close();
      m.className = 'msg err';
      m.textContent = 'حصلت مشكلة أثناء حفظ الحجز. تأكد من النت وحاول تاني، أو ابعت الطلب على واتساب: ' + (D.bookingPhone || '');
    }finally{
      button.style.pointerEvents = '';
      button.style.opacity = '';
    }
  }

  $('send').addEventListener('click', sendBooking);
  $('sendTech').addEventListener('click', sendBooking);

  /* طلب جديد بعد الإرسال */
  $('again').addEventListener('click', function(){
    savedId = null; chat = null;
    if($('chatLink')) $('chatLink').hidden = true;
    $('issue').value = '';
    $('preview').classList.remove('show');
    $('again').hidden = true;
    $('msg').className = 'msg'; $('msg').textContent = '';
    build();
    $('issue').focus();
  });

  /* نسخ النص */
  $('copy').addEventListener('click', function(){
    var b = $('copy');
    function done(ok){ b.textContent = ok ? 'تم النسخ ✓' : 'حدد النص وانسخه يدويًا'; }
    function sel(){
      var r = document.createRange(); r.selectNodeContents($('ptext'));
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
    }
    try{
      navigator.clipboard.writeText(text()).then(function(){ done(true); }, function(){ sel(); done(false); });
    }catch(err){ sel(); done(false); }
  });

  /* تحديد الموقع */
  $('loc').addEventListener('click', function(){
    var st = $('locst');
    if(!navigator.geolocation){ st.textContent = 'المتصفح ده مابيدعمش تحديد الموقع.'; return; }
    st.textContent = 'جاري تحديد موقعك...';
    navigator.geolocation.getCurrentPosition(
      function(pos){
        loc = pos.coords.latitude.toFixed(6) + ',' + pos.coords.longitude.toFixed(6);
        st.textContent = 'تم تحديد موقعك ✓';
        build();
      },
      function(){
        loc = null; build();
        st.textContent = 'ماقدرناش نحدد موقعك. اسمح للمتصفح بالموقع أو اكتب العنوان بس.';
      },
      {enableHighAccuracy:true, timeout:15000}
    );
  });

  /* ---------- تعبئة تلقائية: من حساب العميل أو آخر حجز ---------- */
  var u = F.user() || {}, draft = {};
  try{ draft = JSON.parse(localStorage.getItem(DRAFT)) || {}; }catch(e){}
  $('name').value = draft.name || u.name || '';
  $('phone').value = draft.phone || u.phone || '';
  FIELDS.forEach(function(k){ if(draft[k]) $(k).value = draft[k]; });

  build();

  /* لو جاي من صفحة فني: ?s=الخدمة&tech=الاسم */
  var q = new URLSearchParams(location.search);
  if(q.get('s')) pick(q.get('s'), true, q.get('tech'));

})();
