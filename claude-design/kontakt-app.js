/* kontakt-app.js — mdalakiernia · contact page logic */
(function () {
  const HOME = 'index.html';

  /* ---- top nav ---- */
  const MENU = [['Usługi', HOME + '#uslugi'], ['Realizacje', 'realizacje.html'], ['O nas', 'o-nas.html'], ['Kontakt', 'kontakt.html']];
  document.getElementById('nav').innerHTML = MENU.map(([t, h]) => `<a href="${h}">${t}<i class="ln"></i></a>`).join('');

  /* ---- footer ---- */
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

  /* ---- contact form → mailto ---- */
  const form = document.getElementById('ktForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('ktName').value || '').trim();
      const phone = (document.getElementById('ktPhone').value || '').trim();
      const email = (document.getElementById('ktEmail').value || '').trim();
      const msg = (document.getElementById('ktMsg').value || '').trim();
      const consent = document.getElementById('ktConsent');
      if (consent && !consent.checked) { consent.focus(); alert('Zaznacz zgodę na politykę prywatności, aby wysłać.'); return; }
      const subject = 'Zapytanie ze strony — ' + (name || 'kontakt');
      const body = 'Imię: ' + name + '\nTelefon: ' + phone + '\nE-mail: ' + email + '\n\nWiadomość:\n' + msg;
      window.location.href = 'mailto:mdalakiernia@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  /* ---- hero text fades gently on scroll ---- */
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

  /* ---- smooth scroll ---- */
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.__lenis = lenis;
    function raf(t) { lenis.raf(t); heroFade(); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }
  window.addEventListener('scroll', heroFade, { passive: true });
  heroFade();
})();
