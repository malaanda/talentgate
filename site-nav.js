/* TalentGate shared top menu (12.12.2026). Same look as the home page menu; a drop-down on phones.
   Every page except the home page loads this file. Change the menu HERE, once.
   It moves the page's own language button (#langbtn or #langBtn) into the menu, so each page's
   existing English/Vietnamese switching keeps working, and follows that button to translate the menu. */
(function () {
  var LINKS = [
    ['/', 'Home', 'Trang chủ'],
    ['/jobs', 'Jobs', 'Việc làm'],
    ['/insights', 'News & Insights', 'Tin tức & Phân tích'],
    ['/partner-with-us', 'Partner with us', 'Trở thành đối tác'],
    ['/apply', 'Apply', 'Ứng tuyển']
  ];
  var CTA = ['/employer-enquiry', 'Employer enquiry', 'Yêu cầu tuyển dụng'];
  var css = '' +
    'html{scroll-padding-top:78px}' +
    'header.tgnav{position:sticky;top:0;z-index:50;background:rgba(20,48,39,.96);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-bottom:1px solid rgba(233,201,122,.18);font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif}' +
    '.tgnav .tgn-in{max-width:1120px;margin:0 auto;padding:0 22px;display:flex;align-items:center;justify-content:space-between;gap:22px;height:66px}' +
    '.tgnav .tgn-logo{display:flex;align-items:center;gap:11px;color:#F7F4EC;text-decoration:none}' +
    '.tgnav .tgn-logo img{width:38px;height:38px;border-radius:8px;object-fit:cover}' +
    '.tgnav .tgn-logo span{font-family:Fraunces,Georgia,serif;font-size:1.1rem;font-weight:600}' +
    '.tgnav .tgn-links{display:flex;gap:16px;align-items:center}' +
    '.tgnav .tgn-links a{color:#DCE6DE;text-decoration:none;font-size:.88rem;font-weight:500}' +
    '.tgnav .tgn-links a:hover,.tgnav .tgn-links a[aria-current=page]{color:#F2DF81}' +
    '.tgnav .tgn-links a[aria-current=page]{font-weight:700}' +
    '.tgnav .tgn-cta{background:#E7C97A;border:1.5px solid #143027;color:#143027!important;padding:7.5px 14.5px;border-radius:999px;font-weight:600!important}' +
    '.tgnav .tgn-lang{background:transparent;border:1.5px solid rgba(233,201,122,.5);color:#E7C97A;border-radius:999px;padding:7px 14px;font:600 .82rem Inter,system-ui,sans-serif;cursor:pointer;margin:0}' +
    '.tgnav .tgn-burger{display:none;flex-direction:column;justify-content:center;gap:6px;width:44px;height:44px;padding:0;background:transparent;border:0;cursor:pointer}' +
    '.tgnav .tgn-burger span{display:block;width:24px;height:2px;margin:0 auto;background:#E7C97A;border-radius:2px;transition:transform .25s ease,opacity .2s ease}' +
    '.tgnav.open .tgn-burger span:nth-child(1){transform:translateY(8px) rotate(45deg)}.tgnav.open .tgn-burger span:nth-child(2){opacity:0}.tgnav.open .tgn-burger span:nth-child(3){transform:translateY(-8px) rotate(-45deg)}' +
    '.tgnav a:focus-visible,.tgnav button:focus-visible{outline:2px solid #F2DF81;outline-offset:3px}' +
    '@media(max-width:900px){.tgnav .tgn-burger{display:inline-flex}' +
    '.tgnav .tgn-links{position:absolute;top:66px;left:0;right:0;flex-direction:column;align-items:stretch;gap:0;background:rgba(20,48,39,.985);border-bottom:1px solid rgba(233,201,122,.2);box-shadow:0 18px 34px rgba(0,0,0,.3);padding:6px 0 16px;display:none;max-height:calc(100vh - 66px);overflow-y:auto}' +
    '.tgnav.open .tgn-links{display:flex}' +
    '.tgnav .tgn-links a{display:block;padding:13px 26px;font-size:1.02rem;border-bottom:1px solid rgba(233,201,122,.08)}' +
    '.tgnav .tgn-links .tgn-lang{margin:14px 26px 4px;align-self:flex-start}' +
    '.tgnav .tgn-links .tgn-cta{margin:10px 26px 2px;text-align:center;padding:14px 26px;border-bottom:0}}' +
    '@media(prefers-reduced-motion:reduce){.tgnav .tgn-burger span{transition:none}}';
  // Press animation on every button: shrinks while pressed, springs back on release.
  css += '.btn,a.btn,button.btn,.langbtn,.reset,.pager .pg,.tgnav .tgn-cta,.tgnav button,button[type=submit]{transition:transform .26s cubic-bezier(.34,1.56,.64,1),box-shadow .15s ease,background-color .15s ease,color .15s ease;-webkit-tap-highlight-color:transparent}.btn:active,a.btn:active,button.btn:active,.langbtn:active,.reset:active,.pager .pg:active,.tgnav .tgn-cta:active,.tgnav button:active,button[type=submit]:active{transform:scale(.94) !important;transition-duration:.08s}@media (prefers-reduced-motion:reduce){.btn,a.btn,button.btn,.langbtn,.reset,.pager .pg,.tgnav .tgn-cta,.tgnav button,button[type=submit]{transition:none}.btn:active,a.btn:active,button.btn:active,.langbtn:active,.reset:active,.pager .pg:active,.tgnav .tgn-cta:active,.tgnav button:active,button[type=submit]:active{transform:none !important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  document.addEventListener('touchstart', function(){}, {passive:true}); // lets iPhone Safari show :active


  var here = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
  function a(l, cls) {
    var el = document.createElement('a'); el.href = l[0]; el.textContent = l[1];
    el.setAttribute('data-tgn-en', l[1]); el.setAttribute('data-tgn-vi', l[2]);
    if (cls) el.className = cls;
    if ((l[0] === '/' && here === '/') || (l[0] !== '/' && here.indexOf(l[0]) === 0)) el.setAttribute('aria-current', 'page');
    return el;
  }
  var hd = document.createElement('header'); hd.className = 'tgnav';
  var inn = document.createElement('div'); inn.className = 'tgn-in';
  var logo = document.createElement('a'); logo.className = 'tgn-logo'; logo.href = '/'; logo.setAttribute('aria-label', 'TalentGate home');
  var img = document.createElement('img'); img.src = '/img/asset-45a690bc.jpg'; img.alt = '';
  var nm = document.createElement('span'); nm.textContent = 'TalentGate';
  logo.appendChild(img); logo.appendChild(nm);
  var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'tgn-burger';
  bt.setAttribute('aria-label', 'Open menu'); bt.setAttribute('aria-expanded', 'false'); bt.setAttribute('aria-controls', 'tgn-links');
  bt.innerHTML = '<span></span><span></span><span></span>';
  var nav = document.createElement('nav'); nav.className = 'tgn-links'; nav.id = 'tgn-links'; nav.setAttribute('aria-label', 'Main');
  LINKS.forEach(function (l) { nav.appendChild(a(l)); });
  var cta = a(CTA, 'tgn-cta'); nav.appendChild(cta);
  inn.appendChild(logo); inn.appendChild(bt); inn.appendChild(nav); hd.appendChild(inn);
  document.body.insertBefore(hd, document.body.firstChild);

  function setOpen(o) { hd.classList.toggle('open', o); bt.setAttribute('aria-expanded', o ? 'true' : 'false'); bt.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); }
  bt.addEventListener('click', function () { setOpen(!hd.classList.contains('open')); });
  document.addEventListener('click', function (e) { if (hd.classList.contains('open') && (!hd.contains(e.target) || (e.target.closest && e.target.closest('.tgn-links a')))) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hd.classList.contains('open')) { setOpen(false); bt.focus(); } });

  function adoptLang() {
    var lb = document.getElementById('langbtn') || document.getElementById('langBtn');
    if (!lb) return;
    lb.classList.add('tgn-lang'); lb.hidden = false; lb.style.display = '';
    nav.insertBefore(lb, cta);
    function sync() {
      var vi = /^\s*English\s*$/.test(lb.textContent);
      nav.querySelectorAll('[data-tgn-en]').forEach(function (x) { x.textContent = x.getAttribute(vi ? 'data-tgn-vi' : 'data-tgn-en'); });
      bt.setAttribute('aria-label', vi ? (hd.classList.contains('open') ? 'Đóng menu' : 'Mở menu') : (hd.classList.contains('open') ? 'Close menu' : 'Open menu'));
    }
    new MutationObserver(sync).observe(lb, { childList: true, characterData: true, subtree: true });
    sync();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', adoptLang); else adoptLang();
})();
