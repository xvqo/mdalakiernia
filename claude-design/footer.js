/* footer.js — builds the footer + sitemap into #site-footer */
(function () {
  const el = document.getElementById('site-footer');
  if (!el) return;

  const SERVICES = [
    ['Malowanie proszkowe', 'uslugi/malowanie-proszkowe.html'],
    ['Regeneracja felg', 'uslugi/regeneracja-felg.html'],
    ['Zaciski', 'realizacje.html#zaciski'],
    ['Piaskowanie', 'uslugi/piaskowanie.html'],
    ['Ratujemy klasyki', 'realizacje.html#klasyki'],
    ['Meble loftowe', 'realizacje.html#meble'],
    ['Konstrukcje', 'realizacje.html#konstrukcje'],
  ];
  const NAV = [
    ['Usługi', '#uslugi'],
    ['Realizacje', 'realizacje.html'],
    ['O nas', 'o-nas.html'],
    ['Kontakt', 'kontakt.html'],
  ];
  const LEGAL = [
    ['Polityka prywatności', '#'],
    ['Ustawienia cookies', '#'],
  ];
  const year = new Date().getFullYear();
  const icPhone = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  const icMail = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>';
  const icPin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  const COMPANY = [
    ['Spółka', 'MDA Lakiernia Sp. z o.o.'],
    ['Adres', 'ul. Przykładowa 00, 21-310 Wohyń'],
    ['NIP', '0000000000'],
    ['KRS', '0000000000'],
  ];

  el.innerHTML = `
    <div class="ft-watermark" aria-hidden="true">MDA</div>

    <div class="ft">
      <div class="ft-main">
        <div class="ft-brand">
          <div class="fm-logo">MDA<span class="r">.</span></div>
          <p class="fm-claim">Lakiernia proszkowa z Wohynia. Trwałe, równe powłoki i precyzyjne przygotowanie powierzchni — felgi, karoseria i konstrukcje wykończone na najwyższym poziomie.</p>
        </div>

        <div class="ft-cols">
          <div class="ft-col">
            <h4>Usługi</h4>
            <ul>${SERVICES.map(([t, h]) => `<li><a class="ftsvc" href="${h}">${t}</a></li>`).join('')}</ul>
          </div>
          <div class="ft-col">
            <h4>Nawigacja</h4>
            <ul>${NAV.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
          </div>
          <div class="ft-col">
            <h4>Informacje prawne</h4>
            <ul>${LEGAL.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
          </div>
          <div class="ft-col">
            <h4>Dane firmowe</h4>
            <div class="ft-company">
              ${COMPANY.map(([k, v]) => `<div class="frow"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="ft-bottom">
      <span class="cpy">© ${year} <b>mdalakiernia</b> — Lakierowanie proszkowe. Wszelkie prawa zastrzeżone.</span>
      <span class="credit">Stworzone przez <a href="#">Avenly</a></span>
    </div>`;
})();
