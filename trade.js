import { loadLive } from "./live.js";

(function(){
  var F = FIXORA, $ = function(id){ return document.getElementById(id); };
  $('logo').href = F.home; $('call').href = F.home + '#book';
  var id = new URLSearchParams(location.search).get('t');
  var s = F.S.filter(function(x){ return x.id === id; })[0];

  if(!s){
    $('nav').innerHTML = F.nav('home');
    $('head').innerHTML = '<div><h1>القسم مش موجود</h1><p><a href="'+F.home+'">ارجع للرئيسية</a></p></div>';
    return;
  }
  $('nav').innerHTML = F.nav(s.id);
  document.title = s.n + ' | Fixora';
  var md = document.querySelector('meta[name=description]');
  if(md) md.content = s.n + ' لحد البيت: ' + s.d + '. اتصل أو ابعت واتساب أو احجز مع فنيين Fixora.';
  document.querySelector('.trade-head').style.setProperty('--c', F.col(s));
  $('head').innerHTML = '<span class="ico">'+F.svg(s.i)+'</span><div><h1>'+F.esc(s.n)+'</h1><p>'+F.esc(s.d)+(s.p?' · '+F.esc(s.p):'')+'</p></div>';

  var box = $('pros'), areaBox = $('areas'), curArea = '';

  function render(){
    box.innerHTML = '';
    if(!s.pros.length){
      box.innerHTML = '<div class="empty">لسه مفيش فنيين متسجلين في القسم ده. تقدر تبعت طلبك وهنوصلك بأقرب فني متاح.<div class="acts"><a class="btn" href="'+F.home+'?s='+encodeURIComponent(s.id)+'#book">احجز دلوقتي</a></div></div>';
      return;
    }
    s.pros.filter(function(p){ return !curArea || p.a === curArea; }).sort(F.byRating).forEach(function(p){
      var d = document.createElement('div');
      d.className = 'pro big';
      d.style.setProperty('--c', F.col(s));
      d.innerHTML =
        '<span class="ico">'+F.svg(s.i)+'</span>'+
        '<div class="t"><strong>'+F.esc(p.n)+'</strong>'+F.stars(p.r, p.c)+
        '<span>'+F.esc(s.n)+(p.a?' · '+F.esc(p.a):'')+'</span>'+
        '<span class="num" dir="ltr">'+F.esc(p.t)+'</span>'+
        '<div class="acts">'+
          '<a class="btn" href="tel:'+F.esc(p.t)+'">اتصل</a>'+
          '<a class="btn alt" target="_blank" rel="noopener" href="https://wa.me/'+F.wa(p.t)+'">واتساب</a>'+
          '<a class="btn alt" href="'+F.home+'?s='+encodeURIComponent(s.id)+'&tech='+encodeURIComponent(p.n)+'#book">احجز</a>'+
        '</div></div>';
      box.appendChild(d);
    });
  }

  function renderAreas(){
    var areas = [];
    s.pros.forEach(function(p){ if(p.a && areas.indexOf(p.a) < 0) areas.push(p.a); });
    areaBox.hidden = !areas.length;
    if(!areas.length) return;
    areaBox.innerHTML = '<a href="#" data-a="">كل المناطق</a>' +
      areas.map(function(a){ return '<a href="#" data-a="'+F.esc(a)+'">'+F.esc(a)+'</a>'; }).join('');
    Array.prototype.forEach.call(areaBox.children, function(c){
      if(c.getAttribute('data-a') === curArea) c.setAttribute('aria-current', 'page');
    });
  }

  areaBox.addEventListener('click', function(e){
    var c = e.target.closest('a'); if(!c) return;
    e.preventDefault();
    curArea = c.getAttribute('data-a');
    renderAreas(); render();
  });

  renderAreas(); render();
  loadLive(F).then(function(ok){ if(ok){ renderAreas(); render(); } });
})();
