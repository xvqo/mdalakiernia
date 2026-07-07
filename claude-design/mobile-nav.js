/* mobile-nav.js — mdalakiernia · współdzielone menu mobilne (hamburger + pełnoekranowy overlay).
   Self-contained: wstrzykuje własne style, czyta linki z istniejącego .topbar #nav w momencie otwarcia. */
(function () {
  function init() {
    var bar = document.querySelector('.topbar');
    if (!bar || document.getElementById('mnav-btn')) return;

    var css = document.createElement('style');
    css.id = 'mnav-style';
    css.textContent = [
      '.mnav-btn{ display:none; }',
      '@media (max-width:720px){',
      '  .topbar .nav{ display:none; }',
      '  .mnav-btn{ display:inline-flex; align-items:center; justify-content:center; width:44px; height:44px;',
      '    border:1px solid var(--line,#2A2A2A); border-radius:9px; background:transparent; cursor:pointer;',
      '    -webkit-tap-highlight-color:transparent; flex:none; }',
      '  .mnav-btn span, .mnav-btn span::before, .mnav-btn span::after{ content:""; display:block; width:18px;',
      '    height:2px; background:#fff; border-radius:2px; transition:transform .32s cubic-bezier(.2,.7,.2,1), opacity .2s; }',
      '  .mnav-btn span{ position:relative; }',
      '  .mnav-btn span::before, .mnav-btn span::after{ position:absolute; left:0; }',
      '  .mnav-btn span::before{ top:-6px; } .mnav-btn span::after{ top:6px; }',
      '  body.mnav-open .mnav-btn span{ background:transparent; }',
      '  body.mnav-open .mnav-btn span::before{ top:0; transform:rotate(45deg); }',
      '  body.mnav-open .mnav-btn span::after{ top:0; transform:rotate(-45deg); }',
      '  body.mnav-open .topbar{ z-index:70; }',
      '  body.mnav-open{ overflow:hidden; }',
      '}',
      '.mnav-overlay{ position:fixed; inset:0; z-index:60; display:flex; flex-direction:column; justify-content:center;',
      '  gap:2px; padding:0 clamp(28px,8vw,56px); opacity:0; pointer-events:none; visibility:hidden;',
      '  background:rgba(15,15,15,.985); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px);',
      '  transition:opacity .4s ease, visibility .4s; }',
      'body.mnav-open .mnav-overlay{ opacity:1; pointer-events:auto; visibility:visible; }',
      '.mnav-overlay a.mnav-link{ display:flex; align-items:center; gap:16px; text-decoration:none; color:#fff;',
      '  font-family:var(--disp,system-ui,sans-serif); font-weight:700; font-size:clamp(32px,11vw,52px); letter-spacing:-.025em;',
      '  line-height:1.16; padding:9px 0; border-bottom:1px solid var(--line,#2A2A2A);',
      '  opacity:0; transform:translateY(16px); transition:opacity .45s ease, transform .45s cubic-bezier(.2,.7,.2,1); }',
      '.mnav-overlay a.mnav-link:last-of-type{ border-bottom:0; }',
      'body.mnav-open .mnav-overlay a.mnav-link{ opacity:1; transform:none; }',
      '.mnav-overlay a.mnav-link .dot{ width:9px; height:9px; border-radius:50%; background:var(--red,#ff0000);',
      '  box-shadow:0 0 12px rgba(255,0,0,.6); flex:none; }',
      '.mnav-tel{ margin-top:clamp(30px,5vh,48px); display:flex; flex-direction:column; gap:5px; text-decoration:none;',
      '  opacity:0; transform:translateY(16px); transition:opacity .45s ease .1s, transform .45s cubic-bezier(.2,.7,.2,1) .1s; }',
      'body.mnav-open .mnav-tel{ opacity:1; transform:none; }',
      '.mnav-tel .k{ font-family:var(--body,system-ui,sans-serif); font-size:11px; font-weight:700; letter-spacing:.26em;',
      '  text-transform:uppercase; color:var(--faint,#707070); }',
      '.mnav-tel .v{ font-family:var(--disp,system-ui,sans-serif); font-weight:700; font-size:clamp(24px,7vw,32px); color:#fff; }'
    ].join('');
    document.head.appendChild(css);

    var btn = document.createElement('button');
    btn.id = 'mnav-btn';
    btn.className = 'mnav-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span></span>';
    (bar.querySelector('.actions') || bar).appendChild(btn);

    var ov = document.createElement('nav');
    ov.className = 'mnav-overlay';
    ov.setAttribute('aria-label', 'Menu mobilne');
    document.body.appendChild(ov);

    function build() {
      var links = [].slice.call(bar.querySelectorAll('#nav a, .nav a'));
      var html = links.map(function (a, i) {
        return '<a class="mnav-link" href="' + a.getAttribute('href') + '" style="transition-delay:' +
          (i * 55 + 70) + 'ms"><span class="dot"></span>' + a.textContent.trim() + '</a>';
      }).join('');
      var ph = bar.querySelector('.phone');
      if (ph) {
        var numEl = ph.querySelector('.num');
        var num = numEl ? numEl.textContent.trim() : 'Zadzwoń';
        html += '<a class="mnav-tel" href="' + (ph.getAttribute('href') || '#') + '">' +
          '<span class="k">Zadzwoń</span><span class="v">' + num + '</span></a>';
      }
      ov.innerHTML = html;
    }

    function openMenu() { build(); document.body.classList.add('mnav-open'); btn.setAttribute('aria-expanded', 'true'); }
    function closeMenu() { document.body.classList.remove('mnav-open'); btn.setAttribute('aria-expanded', 'false'); }

    btn.addEventListener('click', function () {
      document.body.classList.contains('mnav-open') ? closeMenu() : openMenu();
    });
    ov.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
