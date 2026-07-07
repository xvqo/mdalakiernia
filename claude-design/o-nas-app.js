/* o-nas-app.js — mdalakiernia · podstrona "O nas" (nav, stopka, przełącznik wariantów) */
(function () {
  const HOME = 'index.html';

  /* ---- górna nawigacja ---- */
  const MENU = [['Usługi', HOME + '#uslugi'], ['Realizacje', 'realizacje.html'], ['O nas', 'o-nas.html'], ['Kontakt', 'kontakt.html']];
  document.getElementById('nav').innerHTML = MENU.map(([t, h]) => `<a href="${h}">${t}<i class="ln"></i></a>`).join('');

  /* ---- stopka (jak na pozostałych stronach) ---- */
  (function () {
    const el = document.getElementById('site-footer'); if (!el) return;
    const SERVICES = [['Malowanie proszkowe', 'uslugi/malowanie-proszkowe.html'], ['Regeneracja felg', 'uslugi/regeneracja-felg.html'], ['Zaciski', 'realizacje.html#zaciski'], ['Piaskowanie', 'uslugi/piaskowanie.html'], ['Ratujemy klasyki', 'realizacje.html#klasyki'], ['Meble loftowe', 'realizacje.html#meble'], ['Konstrukcje', 'realizacje.html#konstrukcje']];
    const NAV = [['Usługi', HOME + '#uslugi'], ['Realizacje', 'realizacje.html'], ['O nas', 'o-nas.html'], ['Kontakt', 'kontakt.html']];
    const LEGAL = [['Polityka prywatności', '#'], ['Ustawienia cookies', '#']];
    const COMPANY = [['Spółka', 'MDA Lakiernia Sp. z o.o.'], ['Adres', 'ul. Przykładowa 00, 21-310 Wohyń'], ['NIP', '0000000000'], ['KRS', '0000000000']];
    const year = new Date().getFullYear();
    el.innerHTML = `
      <div class="ft-watermark" aria-hidden="true">MDA</div>
      <div class="ft"><div class="ft-main">
        <div class="ft-brand"><div class="fm-logo">MDA<span class="r">.</span></div>
          <p class="fm-claim">Lakiernia proszkowa z Wohynia. Trwałe, równe powłoki i precyzyjne przygotowanie powierzchni — felgi, karoseria i konstrukcje wykończone na najwyższym poziomie.</p></div>
        <div class="ft-cols">
          <div class="ft-col"><h4>Usługi</h4><ul>${SERVICES.map(([t, h]) => `<li><a class="ftsvc" href="${h}">${t}</a></li>`).join('')}</ul></div>
          <div class="ft-col"><h4>Nawigacja</h4><ul>${NAV.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
          <div class="ft-col"><h4>Informacje prawne</h4><ul>${LEGAL.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
          <div class="ft-col"><h4>Dane firmowe</h4><div class="ft-company">${COMPANY.map(([k, v]) => `<div class="frow"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('')}</div></div>
        </div>
      </div></div>
      <div class="ft-bottom"><span class="cpy">© ${year} <b>mdalakiernia</b> — Lakierowanie proszkowe. Wszelkie prawa zastrzeżone.</span><span class="credit">Stworzone przez <a href="#">Avenly</a></span></div>`;
  })();

  /* ---- przełącznik stylów typograficznych ---- */
  (function () {
    const STYLES = [
      ['1', 'Wersaliki'],
      ['2', 'Kontrast'],
      ['3', 'Rozstrzelone'],
      ['4', 'Oversized'],
      ['5', 'Lekki'],
    ];
    const KEY = 'mda_onas_style';
    const btns = document.getElementById('vsBtns');
    const nameEl = document.getElementById('vsName');
    if (!btns) return;

    btns.innerHTML = STYLES.map(([n]) => `<button type="button" data-v="${n}" aria-label="Styl ${n}">${n}</button>`).join('');

    function apply(v) {
      document.body.setAttribute('data-style', v);
      const found = STYLES.find(([n]) => n === v) || STYLES[0];
      if (nameEl) nameEl.textContent = found[1];
      btns.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === v));
      try { localStorage.setItem(KEY, v); } catch (e) {}
    }

    btns.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      apply(b.dataset.v);
    });

    let start = '2';
    try { const s = localStorage.getItem(KEY); if (s && STYLES.some(([n]) => n === s)) start = s; } catch (e) {}
    apply(start);
  })();

  /* ---- hero gaśnie delikatnie przy scrollu ---- */
  const hero = document.querySelector('.uhero');
  const heroInner = document.querySelector('.uhero-inner');
  function heroFade() {
    if (!hero || !heroInner) return;
    const h = hero.offsetHeight || window.innerHeight;
    const scrolled = Math.max(0, -hero.getBoundingClientRect().top);
    const p = Math.min(1, scrolled / (h * 0.85));
    heroInner.style.opacity = (1 - p * 0.92).toFixed(3);
    heroInner.style.transform = 'translate3d(0,' + (p * 90).toFixed(1) + 'px,0)';
  }

  /* ---- warsztat: parallax/zoom zdjęcia + reveal, spod którego wynurza się proces ---- */
  const shop = document.querySelector('.shop');
  const shopPhoto = document.querySelector('.shop-photo');
  const shopVeil = document.querySelector('.shop-veil');
  const shopCap = document.querySelector('.shop-cap');
  function shopFx() {
    if (!shop || !shopPhoto) return;
    const vh = window.innerHeight;
    const total = shop.offsetHeight - vh;
    const p = Math.max(0, Math.min(1, (-shop.getBoundingClientRect().top) / (total || 1)));
    shopPhoto.style.transform = 'scale(' + (1.08 + p * 0.16).toFixed(4) + ') translate3d(0,' + (p * -3).toFixed(2) + '%,0)';
    if (shopVeil) shopVeil.style.opacity = (0.5 + p * 0.34).toFixed(3);
    if (shopCap) {
      shopCap.style.transform = 'translateY(calc(-50% - ' + (p * 70).toFixed(0) + 'px))';
      shopCap.style.opacity = Math.max(0, 1 - p * 1.55).toFixed(3);
    }
  }

  /* ---- płynny scroll ---- */
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    function raf(t) { lenis.raf(t); heroFade(); shopFx(); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }
  window.addEventListener('scroll', function () { heroFade(); shopFx(); }, { passive: true });
  heroFade();
  shopFx();

  /* ---- sekcja "Proces" — pionowy scroll-lock (slider: górny chowa, dolny wysuwa, środek czytelny) ---- */
  (function () {
    const sec = document.getElementById('procPin');
    if (!sec) return;
    const cards = [...sec.querySelectorAll('.dcard')];
    const N = cards.length;
    const mq = window.matchMedia('(max-width: 860px)');
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    function loop() {
      if (mq.matches) { cards.forEach((c) => { c.style.transform = ''; c.style.opacity = ''; c.style.zIndex = ''; }); return requestAnimationFrame(loop); }
      const r = sec.getBoundingClientRect();
      const total = sec.offsetHeight - window.innerHeight;
      const p = total > 0 ? clamp((-r.top) / total, 0, 1) : 0;
      const active = p * (N - 1);
      const step = (cards[0].offsetHeight || 320) + 26;   // pełna wysokość karty + odstęp → brak nachodzenia
      cards.forEach((c, i) => {
        const rel = i - active;                  // 0 = środek (czytelny), +1 niżej, -1 wyżej
        const ar = Math.abs(rel);
        const off = rel * step;
        const scale = 1 - Math.min(ar, 1) * 0.08;
        const op = clamp(1 - ar * 0.78, 0, 1);
        c.style.transform = 'translate(-50%, calc(-50% + ' + off.toFixed(1) + 'px)) scale(' + scale.toFixed(4) + ')';
        c.style.opacity = op.toFixed(3);
        c.style.zIndex = String(100 - Math.round(ar * 10));
      });
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  })();
})();
