/* Fixora: زرار الوضع الفاتح / الداكن (الافتراضي فاتح، والاختيار بيتحفظ) */
(function(){
  var KEY = 'fixora_theme', root = document.documentElement;
  var saved = null;
  try{ saved = localStorage.getItem(KEY); }catch(e){}
  var theme = saved === 'dark' ? 'dark' : 'light';

  function apply(t){
    theme = t;
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if(m) m.setAttribute('content', t === 'dark' ? '#0C1322' : '#EAF4F4');
    label();
  }
  apply(theme);

  var btn;
  function label(){
    if(!btn) return;
    var en = root.lang === 'en';
    var txt = theme === 'dark'
      ? (en ? 'Switch to light mode' : 'التبديل إلى الوضع الفاتح')
      : (en ? 'Switch to dark mode' : 'التبديل إلى الوضع الداكن');
    btn.setAttribute('aria-label', txt);
    btn.title = txt;
  }

  function init(){
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-btn';
    btn.setAttribute('data-i18n-skip','');
    btn.innerHTML =
      '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
      '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    btn.addEventListener('click', function(){
      var t = theme === 'dark' ? 'light' : 'dark';
      apply(t);
      try{ localStorage.setItem(KEY, t); }catch(e){}
    });

    var bar = document.querySelector('.bar');
    var anchor = bar && (bar.querySelector('.lang') || bar.querySelector('.logo'));
    if(anchor){ anchor.insertAdjacentElement('afterend', btn); }
    else { btn.classList.add('float'); document.body.appendChild(btn); }
    label();
    new MutationObserver(label).observe(root, {attributes:true, attributeFilter:['lang']});
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
