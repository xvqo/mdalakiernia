/* realizacje-app.js — mdalakiernia · gallery page logic */
(function () {
  const HOME = 'index.html';

  /* ---- top nav (same items as the homepage navbar) ---- */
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

  /* ---- gallery cells (realne realizacje, pogrupowane wg usług) ---- */
  const CAT = {
    malowanie: 'Malowanie proszkowe', felgi: 'Regeneracja felg', meble: 'Meble loftowe',
    piaskowanie: 'Piaskowanie', klasyki: 'Ratujemy klasyki', zaciski: 'Zaciski', konstrukcje: 'Konstrukcje',
  };
  const ITEMS = [
    ['felgi', 'BMW · czerń diamentowa', 'img/realizacje/felgi/bmw-czern-cnc.jpg'],
    ['zaciski', 'Zaciski Nissan · czerń', 'img/realizacje/zaciski/nissan-czern.jpg'],
    ['piaskowanie', 'Felga Forda · przed / po', 'img/realizacje/piaskowanie/felga-ford.jpg'],
    ['malowanie', 'Pokrywy silnika BMW · candy red', 'img/realizacje/malowanie/silnik-bmw.jpg'],
    ['klasyki', 'Drzwi sosnowe · zdjęcie powłoki', 'img/realizacje/klasyki/drzwi-sosnowe.jpg'],
    ['felgi', 'Maserati · grafit mat', 'img/realizacje/felgi/maserati-grafit.jpg'],
    ['zaciski', 'Zaciski Porsche · żółty', 'img/realizacje/zaciski/porsche-zolty.jpg'],
    ['meble', 'Stolik loft · dąb i stal', 'img/realizacje/meble/stolik-loft-1.jpg'],
    ['felgi', 'Felgi motocyklowe · fluo', 'img/realizacje/felgi/moto-fluo.jpg'],
    ['piaskowanie', 'Piasta ciężarowa · przed / po', 'img/realizacje/piaskowanie/piasta.jpg'],
    ['zaciski', 'Zaciski BMW · niebieski', 'img/realizacje/zaciski/bmw-niebieski.jpg'],
    ['konstrukcje', 'Balustrada schodowa · stal', 'img/realizacje/konstrukcje/balustrada.jpg'],
    ['felgi', 'BMW M · grafit', 'img/realizacje/felgi/bmw-m-grafit.jpg'],
    ['malowanie', 'Rama motocykla · zieleń połysk', 'img/realizacje/malowanie/rama-moto-zielen.jpg'],
    ['zaciski', 'Zaciski Nissan · czerwień', 'img/realizacje/zaciski/nissan-czerwien.jpg'],
    ['klasyki', 'ATS · klasyczna felga', 'img/realizacje/klasyki/ats-srebrny.jpg'],
    ['piaskowanie', 'Deski · oczyszczone', 'img/realizacje/piaskowanie/deski.jpg'],
    ['felgi', 'Felga kuta · czerń połysk', 'img/realizacje/felgi/kuta-czern.jpg'],
    ['zaciski', 'Zacisk · żółty fluo', 'img/realizacje/zaciski/fluo.jpg'],
    ['meble', 'Zydle loft · dąb', 'img/realizacje/meble/zydle-loft.jpg'],
    ['felgi', 'Felga kuta · grafit', 'img/realizacje/felgi/kuta-grafit.jpg'],
    ['zaciski', 'Zaciski Toyota Celica', 'img/realizacje/zaciski/celica.jpg'],
    ['klasyki', 'RH · złoto, polerowany rant', 'img/realizacje/klasyki/rh-zloto.jpg'],
    ['piaskowanie', 'Najazd stalowy · po piaskowaniu', 'img/realizacje/piaskowanie/najazd.jpg'],
    ['meble', 'Stolik loft · komplet', 'img/realizacje/meble/stolik-loft-2.jpg'],
    ['zaciski', 'Zaciski · niebieski połysk', 'img/realizacje/zaciski/niebieski-polysk.jpg'],
  ];
  const grid = document.getElementById('grid');
  grid.innerHTML = ITEMS.map(([cat, title, src], i) => `
    <button class="rz-cell reveal" type="button" data-cat="${cat}" aria-label="Powiększ: ${title}" style="animation-delay:${(i % 4) * 60}ms">
      <img class="rz-img" loading="lazy" src="${src}" alt="${title}" />
      <span class="rz-cap"><span class="t">${title}</span><span class="c">${CAT[cat]}</span></span>
    </button>`).join('');
  const cells = [...grid.querySelectorAll('.rz-cell')];

  /* ---- filters ---- */
  let activeCat = 'all';
  const filterBtns = [...document.querySelectorAll('#filters button')];
  function applyFilter() {
    const filtered = activeCat !== 'all';
    cells.forEach(c => c.classList.toggle('hide', filtered && c.dataset.cat !== activeCat));
    grid.classList.toggle('lay-masonry', !filtered);
    grid.classList.toggle('lay-rows', filtered);
  }
  filterBtns.forEach(b => b.addEventListener('click', () => {
    activeCat = b.dataset.cat;
    filterBtns.forEach(x => x.classList.toggle('on', x === b));
    applyFilter();
  }));

  /* ---- pre-filtr z adresu (np. realizacje.html#zaciski) ---- */
  function applyHash() {
    const cat = decodeURIComponent((location.hash || '').replace('#', '')).trim();
    if (!cat) return;
    const b = filterBtns.find(x => x.dataset.cat === cat);
    if (b) b.click();
  }
  applyHash();
  window.addEventListener('hashchange', applyHash);

  /* ---- read image src from a cell ---- */
  function slotSrc(cell) {
    const img = cell.querySelector('img.rz-img');
    return img ? img.getAttribute('src') : null;
  }

  /* ---- layout: masonry (zróżnicowane wysokości, bez kadrowania) ---- */
  grid.classList.remove('lay-mix');
  grid.classList.add('lay-masonry');

  /* ---- lightbox ---- */
  const lb = document.getElementById('lightbox');
  const layers = [...document.querySelectorAll('.rz-lbimg')];
  const lbCap = document.getElementById('lbCap');
  const lbCount = document.getElementById('lbCount');
  let lbList = [], lbIdx = 0, cur = 0;
  function buildList() {
    lbList = cells.filter(c => !c.classList.contains('hide') && slotSrc(c));
  }
  function paint(src) {
    const next = 1 - cur, on = layers[next], off = layers[cur];
    let done = false;
    const reveal = () => { if (done) return; done = true; on.classList.add('on'); off.classList.remove('on'); cur = next; };
    on.onload = reveal;
    on.src = src;
    if (on.complete && on.naturalWidth) reveal();
  }
  function show(i) {
    if (!lbList.length) return;
    lbIdx = (i + lbList.length) % lbList.length;
    const cell = lbList[lbIdx];
    paint(slotSrc(cell));
    const t = cell.querySelector('.rz-cap .t'), c = cell.querySelector('.rz-cap .c');
    if (lbCap) lbCap.innerHTML = '<span class="t">' + (t ? t.textContent : '') + '</span><span class="c">' + (c ? c.textContent : '') + '</span>';
    if (lbCount) lbCount.textContent = (lbIdx + 1) + ' / ' + lbList.length;
  }
  function open(cell) {
    buildList();
    const idx = lbList.indexOf(cell);
    if (idx < 0) return;
    layers.forEach(l => { l.classList.remove('on'); l.removeAttribute('src'); });
    cur = 0;
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    show(idx);
  }
  function close() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); layers.forEach(l => { l.classList.remove('on'); l.removeAttribute('src'); }); }
  grid.addEventListener('click', (e) => {
    const cell = e.target.closest('.rz-cell');
    if (!cell) return;
    e.preventDefault();
    open(cell);
  });
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', () => show(lbIdx - 1));
  document.getElementById('lbNext').addEventListener('click', () => show(lbIdx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(lbIdx - 1);
    else if (e.key === 'ArrowRight') show(lbIdx + 1);
  });

  /* ---- CTA shader: very dark, barely-there red clouds ---- */
  (function () {
    const cc = document.querySelector('.cc-shader');
    if (cc && window.createHeroShader) {
      const s = window.createHeroShader(cc);
      if (s) s.setParams({ mode: 0, intensity: 0.1, speed: 1.3, mouseReact: false, accent: '#ff0000', center: [0.5, 0.48] });
    }
  })();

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
    if (lenis.on) lenis.on('scroll', heroFade);
    function raf(t) { lenis.raf(t); heroFade(); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
  }
  window.addEventListener('scroll', heroFade, { passive: true });
  heroFade();
})();
