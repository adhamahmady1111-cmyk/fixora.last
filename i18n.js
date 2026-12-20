/* Fixora - زرار تبديل اللغة (عربي / English)
   بيترجم النصوص اللي على الشاشة بس. نص رسالة الواتساب وبيانات الحجز بتفضل عربي عشان الفنيين والإدارة.
   لو ضفت خدمة أو سؤال جديد في data.js، زوّد ترجمته في DICT تحت. */
(function(){
  var KEY = 'fixora_lang';
  var DICT = {
    /* ---- عام ---- */
    "الرئيسية":"Home","خدمة العملاء":"Customer support","سجّل كفني":"Join as a technician",
    "احجز دلوقتي":"Book now","تسجيل الدخول":"Log in","حسابي":"My account","احجز":"Book","اتصل":"Call","واتساب":"WhatsApp","الأقسام":"Sections",
    "الفنيين":"Technicians","الفني":"Technician","اختار الخدمة":"Choose a service",
    "روح لفورم الحجز":"Skip to the booking form",
    "رجوع للرئيسية":"Back to home","رجوع للموقع":"Back to the site","ارجع للرئيسية":"Back to home",
    "كلمنا واتساب":"Chat on WhatsApp","كلمنا على واتساب":"Chat with us on WhatsApp",
    "مسح بياناتي من الجهاز":"Clear my data from this device",
    "سجّل بياناتك عشان الحجز يبقى أسرع":"Save your details to book faster",
    "خدمات صيانة وتشطيب":"Repair & finishing services",
    "بدون تقييمات لسه":"No ratings yet",

    /* ---- الخدمات والأسئلة (data.js) ---- */
    "كهربائي":"Electrician","سباك":"Plumber","نقاش":"Painter","مبلط":"Tiler","مبيض محارة":"Plasterer",
    "جبسبورد":"Gypsum board","نجار":"Carpenter","خدمة تانية":"Other service",
    "أعطال وتأسيس":"Faults & installation","مواسير وتسريب":"Pipes & leaks","دهانات وتجديد":"Paint & refurbishing",
    "سيراميك وبورسلين":"Ceramic & porcelain","محارة وتشطيب حوائط":"Plastering & wall finishing",
    "أسقف وديكور":"Ceilings & decor","أبواب ومطابخ وأثاث":"Doors, kitchens & furniture",
    "فني تكييف":"AC technician","تركيب وصيانة وشحن غاز":"Installation, servicing & gas refill",
    "أجهزة منزلية":"Home appliances","غسالات وثلاجات وبوتاجازات":"Washers, fridges & cookers",
    "ألوميتال":"Aluminium","شبابيك وأبواب وحديد":"Windows, doors & ironwork",
    "نظافة":"Cleaning","شقق وفلل وبعد التشطيب":"Apartments, villas & post-construction",
    "نقل أثاث":"Furniture moving","فك وتركيب ونقل":"Dismantling, assembly & transport",
    "كاميرات وشبكات":"Cameras & networks","كاميرات مراقبة وإنترنت":"CCTV & internet",
    "تنجيد وستائر":"Upholstery & curtains","كنب وستائر وبرادي":"Sofas, curtains & blinds",
    "مكافحة حشرات":"Pest control","رش وتعقيم":"Spraying & disinfection",
    "حدائق":"Gardens","زراعة وتنسيق وصيانة":"Planting, landscaping & upkeep",
    "حداد ولحام":"Blacksmith & welding","بوابات وسلالم ودربزين":"Gates, stairs & railings",
    "زجاج ومرايات":"Glass & mirrors","سيكوريت وواجهات":"Tempered glass & facades",
    "عزل":"Insulation","عزل مائي وحراري":"Waterproofing & thermal",
    "غاز وسخانات":"Gas & water heaters","تركيب وصيانة وكشف تسريب":"Installation, servicing & leak checks",
    "أقفال ومفاتيح":"Locks & keys","فتح وتركيب وتغيير كالون":"Opening, fitting & changing locks",
    "رخام وجرانيت":"Marble & granite","تركيب وتلميع":"Fitting & polishing",
    "أرضيات باركيه":"Parquet flooring","تركيب وتجليخ":"Installation & sanding",
    "ديكور":"Decor","تصميم وتنفيذ داخلي":"Interior design & fit-out",
    "أعلى الفنيين تقييمًا":"Top-rated technicians",
    "الأعلى تقييمًا من كل الأقسام. اختار القسم من فوق عشان تشوف باقي الفنيين.":"The highest rated from every section. Pick a section above to see the rest of the technicians.",
    "مدينة نصر":"Nasr City","المعادي":"Maadi","الهرم":"Haram","6 أكتوبر":"6th of October","التجمع الخامس":"Fifth Settlement",
    "شبرا":"Shubra","حلوان":"Helwan","الشيخ زايد":"Sheikh Zayed","المهندسين":"Mohandessin","فيصل":"Faisal",
    "الإسكندرية":"Alexandria","طنطا":"Tanta","المنصورة":"Mansoura","الزقازيق":"Zagazig",
    "اكتبها في المشكلة":"Describe it in the problem box",
    "إزاي أحجز فني؟":"How do I book a technician?",
    "اختار الخدمة من الصفحة الرئيسية، املا بياناتك واضغط إرسال على واتساب. الطلب بيوصل لـ Fixora، وتقدر تبعته للفني مباشرة كمان.":"Choose a service on the home page, fill in your details and tap send on WhatsApp. The request reaches Fixora, and you can send it straight to the technician too.",
    "إزاي أتواصل مع فني معين؟":"How do I contact a specific technician?",
    "ادخل على صفحة القسم من الشريط اللي فوق، وهتلاقي زرار اتصال وزرار واتساب جنب كل فني.":"Open the section page from the bar at the top and you'll find a call button and a WhatsApp button next to each technician.",
    "واتساب مابيفتحش معايا، أعمل إيه؟":"WhatsApp won't open for me. What do I do?",
    "انسخ نص الطلب من الزرار اللي تحت الفورم وابعته على رقم الحجز بإيدك.":"Copy the request text using the button under the form and send it to the booking number yourself.",

    /* ---- الصفحة الرئيسية ---- */
    "Fixora | احجز فني كهربائي، سباك، نقاش ونجار لحد البيت":"Fixora | Book an electrician, plumber, painter or carpenter at your door",
    "Fixora بتوصلك بفني شاطر لحد البيت: كهربائي، سباك، نقاش، مبلط، مبيض محارة، جبسبورد ونجار. اختار الخدمة، اكتب مشكلتك، وابعت الطلب على واتساب في دقيقة.":"Fixora connects you with a skilled technician at your door: electrician, plumber, painter, tiler, plasterer, gypsum board and carpenter. Pick a service, describe the problem, and send your request on WhatsApp in a minute.",
    "كهربائي، سباك، نقاش، نجار وأكتر. اختار الخدمة، اكتب مشكلتك، وطلبك يوصل على واتساب في دقيقة.":"Electrician, plumber, painter, carpenter and more. Pick a service, describe the problem, and your request reaches us on WhatsApp in a minute.",
    "أو كلمنا على واتساب":"Or chat with us on WhatsApp",
    "رقم حجز لكل طلب":"A booking number for every request",
    "تواصل مباشر مع الفني":"Direct contact with the technician",
    "بدون تسجيل ولا حساب":"No sign-up or account needed",
    "إزاي بتتم الخدمة؟":"How does it work?",
    "اضغط على الفني اللي محتاجه.":"Tap the technician you need.",
    "اكتب مشكلتك وعنوانك":"Describe your problem and address",
    "وحدد موقعك بضغطة لو عاوز.":"Pin your location with one tap if you like.",
    "ابعت على واتساب":"Send it on WhatsApp",
    "طلبك بيتسجل برقم حجز ويوصلنا فورًا.":"Your request gets a booking number and reaches us instantly.",
    "أنت فني أو صنايعي؟":"Are you a technician or craftsman?",
    "سجّل في Fixora واستقبل طلبات شغل من عملاء في منطقتك. التسجيل مجاني.":"Join Fixora and receive job requests from customers in your area. Sign-up is free.",
    "احجز خدمتك":"Book your service",
    "املأ البيانات واضغط إرسال الطلب. مش محتاج حساب.":"Fill in the details and tap Send. No account needed.",
    "اختار الخدمة من فوق":"Choose a service above",
    "أي فني متاح":"Any available technician",
    "الموعد المناسب":"Preferred time","في أسرع وقت":"As soon as possible","النهارده":"Today","بكرة":"Tomorrow",
    "وقت تاني (أكتبه)":"Another time (type it)","اكتب الموعد":"Enter the time",
    "مثلاً: الجمعة بعد العصر":"e.g. Friday afternoon",
    "الاسم":"Name","اسمك بالكامل":"Your full name","رقم الموبايل":"Mobile number",
    "عنوانك بالتفصيل":"Your full address",
    "المحافظة":"Governorate","اختار أو اكتب المحافظة":"Choose or type the governorate",
    "المنطقة":"Area","اسم المنطقة":"Area name","الشارع":"Street","اسم الشارع":"Street name",
    "رقم العمارة":"Building number","الدور":"Floor","الدور والشقة":"Floor and apartment",
    "📍 حدد موقعي على الخريطة":"📍 Pin my location on the map",
    "اشرح المشكلة بالتفصيل":"Describe the problem in detail",
    "اشرح العطل بالتفصيل (أي معلومات تساعد الفني يفهم المشكلة قبل ما يوصلك)":"Describe the fault in detail (anything that helps the technician understand the problem before they arrive)",
    "ابعت الطلب لـ Fixora على واتساب":"Send the request to Fixora on WhatsApp",
    "ابعت نفس الطلب للفني مباشرة":"Send the same request to the technician directly",
    "اختار فني من القايمة عشان يظهر زرار الإرسال ليه مباشرة.":"Choose a technician from the list to show the button that sends to them directly.",
    "نص الطلب":"Request text","نسخ النص":"Copy text","طلب جديد":"New request",
    "لو واتساب ما فتحش، انسخ النص وابعته على رقم الحجز":"If WhatsApp doesn't open, copy the text and send it to the booking number",
    "أسئلة متكررة":"Frequently asked questions",
    "الفنيين هيظهروا هنا قريب. ابعت طلبك وهنوصلك بأقرب فني متاح.":"Technicians will appear here soon. Send your request and we'll connect you with the nearest available technician.",
    "اختار الخدمة المطلوبة الأول.":"Choose the service you need first.",
    "اكتب اسمك.":"Enter your name.",
    "اكتب رقم موبايل مصري صحيح (مثال: 01012345678).":"Enter a valid Egyptian mobile number (e.g. 01012345678).",
    "اكتب المحافظة.":"Enter the governorate.","اكتب المنطقة.":"Enter the area.","اكتب اسم الشارع.":"Enter the street name.",
    "اكتب رقم العمارة.":"Enter the building number.","اكتب الدور.":"Enter the floor.",
    "اكتب تفاصيل أكتر عن المشكلة (10 حروف على الأقل).":"Add more detail about the problem (at least 10 characters).",
    "في بيانات ناقصة، راجع الخانات المعلّمة.":"Some details are missing. Check the highlighted fields.",
    "جاري حفظ طلب الحجز...":"Saving your booking...",
    "تم النسخ ✓":"Copied ✓","حدد النص وانسخه يدويًا":"Select the text and copy it manually",
    "المتصفح ده مابيدعمش تحديد الموقع.":"This browser doesn't support location.",
    "جاري تحديد موقعك...":"Finding your location...","تم تحديد موقعك ✓":"Location set ✓",
    "ماقدرناش نحدد موقعك. اسمح للمتصفح بالموقع أو اكتب العنوان بس.":"We couldn't find your location. Allow location access or just type your address.",

    /* ---- صفحة القسم ---- */
    "Fixora | فنيين":"Fixora | Technicians",
    "فنيين Fixora: اتصل أو ابعت واتساب أو احجز مباشرة.":"Fixora technicians: call, message on WhatsApp or book directly.",
    "القسم مش موجود":"Section not found",
    "لسه مفيش فنيين متسجلين في القسم ده. تقدر تبعت طلبك وهنوصلك بأقرب فني متاح.":"No technicians are registered in this section yet. You can send your request and we'll connect you with the nearest available technician.",
    "كل المناطق":"All areas",

    /* ---- سجّل كفني ---- */
    "أنت فني أو صنايعي؟ سجّل في Fixora واستقبل طلبات شغل من عملاء في منطقتك. التسجيل مجاني.":"Are you a technician or craftsman? Join Fixora and receive job requests from customers in your area. Sign-up is free.",
    "سجّل كفني في Fixora":"Join Fixora as a technician",
    "سيب بياناتك وهنراجعها ونكلمك. التسجيل مجاني.":"Leave your details and we'll review them and get in touch. Sign-up is free.",
    "طلبات شغل من عملاء في منطقتك":"Job requests from customers in your area",
    "تقييمات حقيقية من العملاء بتبني سمعتك":"Real customer ratings build your reputation",
    "بتتواصل مع العميل مباشرة":"You contact the customer directly",
    "الاسم بالكامل":"Full name","اسمك":"Your name","رقم الموبايل (واتساب)":"Mobile number (WhatsApp)",
    "التخصص":"Specialty","سنين الخبرة":"Years of experience",
    "أقل من سنة":"Less than a year","من 1 إلى 3 سنين":"1 to 3 years","من 3 إلى 5 سنين":"3 to 5 years","أكتر من 5 سنين":"More than 5 years",
    "المنطقة اللي بتشتغل فيها":"Area you work in","مثلاً: مدينة نصر والتجمع":"e.g. Nasr City and New Cairo",
    "نبذة عن شغلك (اختياري)":"About your work (optional)",
    "أنواع الشغل اللي بتعملها، أعمال سابقة، أي حاجة تساعدنا نعرفك":"The kinds of work you do, past jobs, anything that helps us get to know you",
    "ابعت طلب الانضمام":"Send join request",
    "بنستخدم بياناتك بس للتواصل معاك ومراجعة طلبك. بعد الموافقة بيظهر اسمك ورقمك للعملاء في قسم تخصصك.":"We only use your details to contact you and review your request. After approval, your name and number are shown to customers in your specialty section.",
    "اكتب اسمك بالكامل.":"Enter your full name.","اكتب رقم موبايل مصري صحيح.":"Enter a valid Egyptian mobile number.",
    "راجع الخانات المعلّمة.":"Check the highlighted fields.",
    "طلبك اتبعت قبل كده وبنراجعه. هنكلمك قريب.":"Your request was already sent and we're reviewing it. We'll call you soon.",
    "جاري إرسال طلبك...":"Sending your request...","تم استلام طلبك ✓":"Request received ✓",

    /* ---- خدمة العملاء ---- */
    "كلم خدمة عملاء Fixora بالتليفون أو واتساب، أو ابعت استفسارك أو شكواك.":"Call Fixora customer support or message us on WhatsApp, or send your question or complaint.",
    "لو عندك استفسار أو شكوى، كلمنا.":"Got a question or complaint? Talk to us.",
    "كلمنا مباشرة":"Talk to us directly","اتصال":"Call","اتصل بينا":"Call us",
    "ابعتلنا رسالة وهنرد عليك.":"Send us a message and we'll reply.","افتح واتساب":"Open WhatsApp",
    "ابعتلنا رسالة":"Send us a message","اكتب استفسارك أو شكواك":"Write your question or complaint",
    "اكتب رسالتك هنا":"Write your message here","ابعت الرسالة على واتساب":"Send the message on WhatsApp",
    "اكتب رسالتك الأول.":"Write your message first.",
    "اضغط إرسال جوه واتساب عشان الرسالة توصل.":"Tap Send inside WhatsApp so your message goes through.",

    /* ---- تسجيل الدخول ---- */
    "تسجيل الدخول - Fixora":"Sign in - Fixora","أهلاً بيك في Fixora":"Welcome to Fixora",
    "التسجيل اختياري. بنحفظ بياناتك على جهازك عشان تملا الحجز أسرع المرة الجاية.":"Sign-up is optional. We save your details on your device so booking is faster next time.",
    "انت مسجل باسم":"You're signed in as","كمّل للموقع":"Continue to the site","تسجيل بحساب تاني":"Use a different account",
    "الإيميل":"Email","تسجيل الدخول":"Sign in","تخطي وكمّل بدون تسجيل":"Skip and continue without signing in",
    "بياناتك بنستخدمها بس عشان نوصلك بالفني ونملا طلب الحجز تلقائي.":"We only use your details to connect you with the technician and auto-fill your booking.",
    "اكتب إيميل صحيح.":"Enter a valid email address.","جاري حفظ بياناتك...":"Saving your details...",
    "تم تسجيل بياناتك بنجاح.":"Your details were saved.",
    "حصلت مشكلة في حفظ البيانات. حاول تاني.":"Something went wrong saving your details. Try again.",

    /* ---- التقييم ---- */
    "قيّم الفني":"Rate the technician","قيّم الفني | Fixora":"Rate the technician | Fixora",
    "رأيك بيساعد عملاء تانيين يختاروا صح.":"Your opinion helps other customers choose well.",
    "الفني اللي حل مشكلتك. رأيك بيساعد عملاء تانيين يختاروا صح.":"The technician who fixed your problem. Your opinion helps other customers choose well.",
    "الرابط غير صالح":"Invalid link","اطلب من Fixora رابط التقييم تاني.":"Ask Fixora for the rating link again.",
    "سيئ":"Bad","مش كويس":"Not good","معقول":"Okay","كويس":"Good","ممتاز":"Excellent",
    "اضغط على النجوم":"Tap the stars","التقييم من 1 لـ 5":"Rating from 1 to 5",
    "تعليقك (اختياري)":"Your comment (optional)",
    "الفني خلّص المشكلة؟ كان ملتزم بالمعاد؟ السعر مناسب؟":"Did the technician fix the problem? Were they on time? Was the price fair?",
    "ابعت التقييم":"Send rating","اختار عدد النجوم الأول.":"Choose a star rating first.",
    "جاري الإرسال...":"Sending...","شكرًا على تقييمك ✓":"Thanks for your rating ✓",
    "رأيك وصل وهيظهر في متوسط تقييم الفني.":"Your feedback was received and will count toward the technician's average rating.",
    "ماقدرناش نسجل التقييم. يمكن اتقيّم قبل كده أو الحجز لسه ما اتقفلش.":"We couldn't save your rating. It may have already been rated, or the booking isn't closed yet."
  };
  var RX = [
    [/^نص الطلب \(رقم الحجز (.+)\)$/, function(m){ return "Request text (booking no. " + m[1] + ")"; }],
    [/^تم حفظ طلبك\. رقم الحجز: (.+)\. كمّل الإرسال من واتساب\.$/, function(m){ return "Your request is saved. Booking no.: " + m[1] + ". Continue sending from WhatsApp."; }],
    [/^حصلت مشكلة أثناء حفظ الحجز\. تأكد من النت وحاول تاني، أو ابعت الطلب على واتساب:\s*(.*)$/, function(m){ return "Something went wrong saving the booking. Check your connection and try again, or send the request on WhatsApp: " + m[1]; }],
    [/^حصلت مشكلة في الإرسال\. حاول تاني، أو كلمنا على واتساب:\s*(.*)$/, function(m){ return "Something went wrong sending. Try again, or message us on WhatsApp: " + m[1]; }],
    [/^هنراجع بياناتك ونتواصل معاك على الرقم (.+) خلال أيام قليلة\.$/, function(m){ return "We'll review your details and contact you on " + m[1] + " within a few days."; }],
    [/^مواعيد الرد: (.+)$/, function(m,tr){ return "Reply hours: " + tr(m[1]); }],
    [/^قيّم (.+)$/, function(m){ return "Rate " + m[1]; }],
    [/^أهلاً (.+)$/, function(m){ return "Hi " + m[1]; }],
    [/^\((\d+) تقييم\)$/, function(m){ return "(" + m[1] + " reviews)"; }],
    [/^التقييم (.+) من 5$/, function(m){ return "Rating " + m[1] + " of 5"; }],
    [/^(\d) من 5 - (.+)$/, function(m,tr){ return m[1] + " of 5 - " + tr(m[2]); }],
    [/^(.+) لحد البيت: (.+)\. اتصل أو ابعت واتساب أو احجز مع فنيين Fixora\.$/, function(m,tr){ return tr(m[1]) + " to your door: " + tr(m[2]) + ". Call, message on WhatsApp or book with Fixora technicians."; }]
  ];
  var AR = /[\u0600-\u06FF]/;
  var lang = 'ar';

  function norm(s){ return s.replace(/\s+/g,' ').trim(); }
  function t(s){
    var core = norm(s);
    if(!core || !AR.test(core)) return null;
    if(Object.prototype.hasOwnProperty.call(DICT, core)) return DICT[core];
    for(var i=0;i<RX.length;i++){
      var m = core.match(RX[i][0]);
      if(m) return RX[i][1](m, tr);
    }
    var parts = core.split(/(\s*[·|]\s*|\s+-\s+)/);
    if(parts.length > 1){
      var any = false;
      var out = parts.map(function(p, idx){
        if(idx % 2) return p;
        var r = t(p);
        if(r !== null){ any = true; return r; }
        return p;
      });
      return any ? out.join('') : null;
    }
    return null;
  }
  function tr(s){ var r = t(s); return r === null ? s : r; }
  function pad(src, en){ return src.match(/^\s*/)[0] + en + src.match(/\s*$/)[0]; }

  var SKIP = {SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1};
  var nodes = new Map();     // نص: {ar, en}
  var attrs = new Map();     // عنصر: {attr: {ar, en}}
  var ATTRS = ['placeholder','aria-label','title','alt'];
  var titleRec = null, metaRec = null;

  function skipped(el){ return !el || SKIP[el.nodeName] || (el.closest && el.closest('[data-i18n-skip]')); }

  function applyEn(){
    obs.disconnect();
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
    while((n = w.nextNode())){
      if(skipped(n.parentNode)) continue;
      var rec = nodes.get(n);
      if(rec && n.nodeValue === rec.en) continue;
      var r = t(n.nodeValue);
      if(r === null){ if(rec) nodes.delete(n); continue; }
      var en = pad(n.nodeValue, r);
      nodes.set(n, {ar:n.nodeValue, en:en});
      n.nodeValue = en;
    }
    Array.prototype.forEach.call(document.querySelectorAll('[placeholder],[aria-label],[title],[alt]'), function(el){
      if(el.closest('[data-i18n-skip]')) return;
      var rec = attrs.get(el) || {};
      ATTRS.forEach(function(a){
        if(!el.hasAttribute(a)) return;
        var cur = el.getAttribute(a);
        if(rec[a] && cur === rec[a].en) return;
        var r = t(cur);
        if(r === null){ delete rec[a]; return; }
        rec[a] = {ar:cur, en:r};
        el.setAttribute(a, r);
      });
      attrs.set(el, rec);
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-en-html]'), function(el){
      if(!el.hasAttribute('data-ar-html')) el.setAttribute('data-ar-html', el.innerHTML);
      el.innerHTML = el.getAttribute('data-en-html');
    });
    if(!titleRec || document.title !== titleRec.en){
      var tt = t(document.title);
      titleRec = {ar:document.title, en:tt === null ? document.title : tt};
      document.title = titleRec.en;
    }
    var md = document.querySelector('meta[name=description]');
    if(md && (!metaRec || md.content !== metaRec.en)){
      var mt = t(md.content);
      metaRec = {ar:md.content, en:mt === null ? md.content : mt};
      md.content = metaRec.en;
    }
    watch();
  }

  function toAr(){
    obs.disconnect();
    nodes.forEach(function(rec, n){ if(n.nodeValue === rec.en) n.nodeValue = rec.ar; });
    nodes.clear();
    attrs.forEach(function(rec, el){
      Object.keys(rec).forEach(function(a){ if(el.getAttribute(a) === rec[a].en) el.setAttribute(a, rec[a].ar); });
    });
    attrs.clear();
    Array.prototype.forEach.call(document.querySelectorAll('[data-ar-html]'), function(el){
      el.innerHTML = el.getAttribute('data-ar-html'); el.removeAttribute('data-ar-html');
    });
    if(titleRec){ if(document.title === titleRec.en) document.title = titleRec.ar; titleRec = null; }
    var md = document.querySelector('meta[name=description]');
    if(metaRec){ if(md && md.content === metaRec.en) md.content = metaRec.ar; metaRec = null; }
  }

  var CFG = {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:['placeholder','aria-label','title','content']};
  var obs = new MutationObserver(function(){ if(lang === 'en') applyEn(); });
  function watch(){ obs.observe(document.documentElement, CFG); }

  var btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'lang'; btn.setAttribute('data-i18n-skip','');
  var bar = document.querySelector('.bar'), logo = bar && bar.querySelector('.logo');
  if(logo){ logo.insertAdjacentElement('afterend', btn); }
  else { btn.classList.add('float'); document.body.appendChild(btn); }
  btn.addEventListener('click', function(){ setLang(lang === 'en' ? 'ar' : 'en'); });

  function setLang(l){
    lang = l;
    var h = document.documentElement;
    h.lang = l; h.dir = l === 'en' ? 'ltr' : 'rtl';
    if(l === 'en') applyEn(); else toAr();
    btn.textContent = l === 'en' ? 'عربي' : 'EN';
    btn.lang = l === 'en' ? 'ar' : 'en';
    btn.setAttribute('aria-label', l === 'en' ? 'التبديل إلى العربية' : 'Switch to English');
    try{ localStorage.setItem(KEY, l); }catch(e){}
  }

  var saved = null;
  try{ saved = localStorage.getItem(KEY); }catch(e){}
  setLang(saved === 'en' ? 'en' : 'ar');
})();
