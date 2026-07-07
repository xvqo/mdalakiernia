/* streetcred.js — builds the "street cred" / realizacje section into #streetcred */
(function () {
  const el = document.getElementById('streetcred');
  if (!el) return;

  const MARQUEE = ['Lakier proszkowy', 'Felgi', 'Regeneracja', 'Piaskowanie', 'Kolory RAL', 'Czerń mat', 'Chrom', 'Połysk', 'Wohyń'];
  const TILES = [
    { img: 'img/realizacje/felgi/maserati-grafit.jpg', cap: 'Maserati · grafit mat' },
    { img: 'img/realizacje/zaciski/porsche-zolty.jpg', cap: 'Zaciski Porsche · żółty' },
    { img: 'img/realizacje/malowanie/silnik-bmw.jpg', cap: 'Silnik BMW · candy red' },
    { img: 'img/realizacje/felgi/moto-fluo.jpg', cap: 'Felgi moto · fluo' },
    { img: 'img/realizacje/piaskowanie/piasta.jpg', cap: 'Piasta · przed / po' },
    { img: 'img/realizacje/klasyki/rh-zloto.jpg', cap: 'RH · złoto, polerowany rant' },
    { img: 'img/realizacje/meble/stolik-loft-1.jpg', cap: 'Stolik loft · dąb i stal' },
    { img: 'img/realizacje/felgi/bmw-czern-cnc.jpg', cap: 'BMW · czerń diamentowa' },
    { img: 'img/realizacje/zaciski/celica.jpg', cap: 'Zaciski Toyota Celica' },
    { img: 'img/realizacje/felgi/kuta-czern.jpg', cap: 'Felga kuta · czerń połysk' },
  ];
  const IG = 'https://instagram.com/mdalakiernia';

  const mqSpan = `<span>${MARQUEE.join('</span><span>')}</span>`;
  const igIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><line x1="17.5" y1="6.5" x2="17.5" y2="6.5"/></svg>';
  const arrow = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
  const phone = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  const mail = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>';
  const starSvg = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.94 5.96 6.58.96-4.76 4.64 1.12 6.56L12 17.98 6.12 20.08l1.12-6.56L2.48 8.88l6.58-.96z"/></svg>';
  const stars = starSvg.repeat(5);

  /* ---- OPINIE (prawdziwe) — q = treść, name, tag = co robione, date opcjonalna ---- */
  const OPIN = [
    { q: 'To już czwarte felgi malowane w MDA. Wysłałem im tylko zdjęcie innej felgi w kolorze, który mi się podobał, a chłopaki idealnie odwzorowali kolor i dobrali stopień zmatowienia. Zdecydowanie polecam — jak zwykle wyszło solidnie i przepięknie!', name: 'Karol Smogorzewski', tag: 'Felgi · 4. komplet', date: 'rok temu' },
    { q: 'Malowałem u nich już masę rzeczy — ramy do motocykli, części, koła do aut — i za każdym razem robota zrobiona na tip-top. Szkiełkowanie aluminium? Petarda. Piaskowanie, malowanie proszkowe, zaplatanie i centrowanie kół — wszystko ogarnięte fachowo i z dbałością o detale. Kontakt super, terminy trzymane, jakość pierwsza klasa. 5 na 5 bez dwóch zdań. Będę wracał!', name: 'Jakub Kantarowicz', tag: 'Ramy, koła, aluminium', date: 'rok temu' },
    { q: 'Chłopaki mega dobrze wykonali robotę, kolor taki jak chciałem — ciemny fiolet, a w pełnym słońcu dodatkowo lekki brokat. Wymienili mi też łożyska w kołach i ramie, użyli dobrych marek, a nie chińskich. Dobra cena, dobrze wykonana praca, czekałem tylko dwa tygodnie. Zdecydowanie polecam, nie zawiodłem się!', name: 'Igor', tag: 'Koła · ciemny fiolet', date: '2 lata temu' },
    { q: 'Renowacja felg wykonana profesjonalnie, krótki czas oczekiwania. Właściciel miły i wykwalifikowany, potrafi doradzić i pomóc w wyborze koloru. Ceny bardzo przystępne. Współpraca to czysta przyjemność — zdecydowanie jeszcze wrócę do MDA.', name: 'Dawid Chudzik', tag: 'Renowacja felg', date: '2 lata temu' },
    { q: 'Oddałam chłopakom drewniany fotel, który chciałam poddać renowacji. W ciągu jednego dnia fotel był gotowy do odbioru — farba idealnie ściągnięta i w bardzo dobrej cenie. Polecam!', name: 'Ewelina Wiater', tag: 'Renowacja fotela', date: '2 lata temu' },
  ];
  const opInit = (n) => n.replace(/[^A-Za-zÀ-ž ]/g, '').split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const opCard = (o) => `<figure class="op-card">
      <div class="op-stars" aria-label="Ocena 5 na 5">${stars}</div>
      <span class="op-mark" aria-hidden="true">“</span>
      <blockquote class="op-quote">${o.q}</blockquote>
      <figcaption class="op-meta"><span class="op-av">${opInit(o.name)}</span><span class="op-who"><b>${o.name}</b><span>${o.tag}${o.date ? ' · ' + o.date : ''}</span></span></figcaption>
    </figure>`;

  el.innerHTML = `
    <section class="sc" data-galstyle="3">
      <div class="sc-head reveal">
        <div>
          <span class="sc-kick"><i></i>Street cred</span>
          <h2>Roboty, które mówią<br><em>same za siebie</em></h2>
        </div>
        <p class="lead">Bez ściemy i obrobionych zdjęć z internetu — tu trafiają realne realizacje prosto z hali. Zobacz, co wychodzi spod naszego pistoletu.</p>
      </div>

      <div class="sc-mosaic">
        ${TILES.map((t, i) => `
          <div class="sc-tile reveal" style="transition-delay:${(i % 4) * 50}ms">
            <img class="sc-img" src="${t.img}" alt="${t.cap}" loading="lazy" />
            <div class="cap"><b></b><span>${t.cap}</span></div>
          </div>`).join('')}
      </div>
      <a class="sc-cta reveal" href="realizacje.html">
        <canvas class="cta-shader"></canvas>
        <span class="cta-k">Pełne portfolio</span>
        <span class="cta-h">Zobacz pełną galerię <span class="ar">${arrow}</span></span>
      </a>

      <div class="faq reveal">
        <div class="faq-head">
          <span class="sc-kick"><i></i>FAQ</span>
          <h3 class="faq-h">Najczęstsze <em>pytania</em></h3>
          <p class="faq-lead">Nie ma tu Twojego pytania? Napisz lub zadzwoń — doradzimy i wycenimy bez zobowiązań.</p>
          <a class="faq-cta" href="kontakt.html">Zadaj pytanie <span class="ar">${arrow}</span></a>
        </div>
        <div class="faq-list">
          ${[
            ['Jakie elementy lakierujecie proszkowo?', 'Felgi, elementy karoserii, ramy, bramy, balustrady oraz konstrukcje stalowe i aluminiowe. Jeśli nie masz pewności — wyślij zdjęcie, ocenimy.'],
            ['Czy przygotowujecie powierzchnię przed lakierem?', 'Tak. Elementy piaskujemy i dokładnie oczyszczamy, żeby powłoka równo się związała i trzymała latami.'],
            ['Jakie kolory i wykończenia są dostępne?', 'Pełna paleta RAL oraz wykończenia: połysk, mat i struktura. Dobierzemy kolor pod Twój projekt.'],
            ['Czy regenerujecie felgi?', 'Tak — prostowanie, oczyszczenie i ponowne lakierowanie. Felgi wracają do stanu jak nowe.'],
            ['Jak wygląda wycena i termin?', 'Prześlij zdjęcia elementów lub zadzwoń. Odpowiemy z wyceną i konkretnym terminem realizacji.'],
          ].map(([q, a], i) => `
            <div class="faq-item${i === 0 ? ' open' : ''}">
              <button class="faq-q" type="button"><span>${q}</span><span class="faq-ic"></span></button>
              <div class="faq-a"><p>${a}</p></div>
            </div>`).join('')}
        </div>
      </div>

      <div class="opin reveal">
        <div class="opin-head">
          <div>
            <span class="sc-kick"><i></i>Opinie</span>
            <h3 class="opin-h">Co mówią <em>klienci</em></h3>
            <p class="opin-lead">Prawdziwe opinie ludzi, którzy zostawili u nas felgi, ramy i nie tylko.</p>
          </div>
        </div>
        <div class="opin-stage" data-opcard="3"></div>
      </div>

      <div class="sc-contact reveal">
        <canvas class="cc-shader"></canvas>
        <span class="cc-k"><b></b>Kontakt</span>
        <h3 class="cc-h">Masz projekt? <em>Wyceń</em> go u nas.</h3>
        <p class="cc-sub">Prześlij zdjęcia elementów lub po prostu zadzwoń — odpowiemy z wyceną i terminem.</p>
        <div class="cc-actions">
          <a class="cc-btn" href="kontakt.html">Wyceń projekt <span class="ar">${arrow}</span></a>
        </div>
        <div class="cc-meta">
          <a class="cc-card" href="tel:+48798913095"><span class="ccm-k">${phone} Damian</span><span class="ccm-v">+48 798 913 095</span></a>
          <a class="cc-card" href="tel:+48503545740"><span class="ccm-k">${phone} Kamil</span><span class="ccm-v">+48 503 545 740</span></a>
          <a class="cc-card" href="mailto:mdalakiernia@gmail.com"><span class="ccm-k">${mail} E-mail</span><span class="ccm-v">mdalakiernia@gmail.com</span></a>
        </div>
      </div>
    </section>`;

  /* ---- shaders: elegant molten haze on the gallery CTA tile + the end CTA ---- */
  if (window.createHeroShader) {
    const ctaCanvas = el.querySelector('.cta-shader');
    if (ctaCanvas) { const s1 = window.createHeroShader(ctaCanvas); if (s1) s1.setParams({ mode: 0, intensity: 0.16, mouseReact: false, accent: '#ff0000' }); }
    const ccCanvas = el.querySelector('.cc-shader');
    if (ccCanvas) {
      const s2 = window.createHeroShader(ccCanvas);
      if (s2) s2.setParams({ mode: 3, intensity: 0.24, speed: 1.6, mouseReact: false, accent: '#ff0000', center: [0.5, 0.48] });
    }
  }

  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      // clear the stagger delay after the reveal, so it doesn't also delay hover transitions
      const raw = e.target.style.transitionDelay || '';
      const ms = raw.endsWith('ms') ? parseFloat(raw) : (parseFloat(raw) || 0) * 1000;
      setTimeout(() => { e.target.style.transitionDelay = '0s'; }, (isNaN(ms) ? 0 : ms) + 900);
      io.unobserve(e.target);
    }
  }), { threshold: 0.12 });
  el.querySelectorAll('.reveal').forEach(n => io.observe(n));

  el.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.contains('open');
      el.querySelectorAll('.faq-item').forEach(it => it.classList.remove('open'));
      if (!open) item.classList.add('open');
    });
  });

  /* reserve a constant height for the FAQ list, so opening answers never shifts the page below */
  const faqList = el.querySelector('.faq-list');
  const faqItems = [...el.querySelectorAll('.faq-item')];
  function measureFaq() {
    if (!faqList || !faqItems.length) return;
    const openIdx = Math.max(0, faqItems.findIndex(it => it.classList.contains('open')));
    faqList.style.minHeight = '';
    faqList.classList.add('measuring');
    let max = 0;
    faqItems.forEach((it) => {
      faqItems.forEach(x => x.classList.remove('open'));
      it.classList.add('open');
      if (faqList.offsetHeight > max) max = faqList.offsetHeight;
    });
    faqItems.forEach((x, i) => x.classList.toggle('open', i === openIdx));
    faqList.classList.remove('measuring');
    faqList.style.minHeight = max + 'px';
  }
  measureFaq();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureFaq);
  let _frt; window.addEventListener('resize', () => { clearTimeout(_frt); _frt = setTimeout(measureFaq, 160); });

  /* ---- OPINIE: taśma (auto-scroll, bez strzałek, pauza na hover) ---- */
  (function opinie() {
    const stage = el.querySelector('.opin-stage');
    if (!stage) return;
    const dur = 56;
    const it = OPIN.map(opCard).join('');
    stage.innerHTML = `<div class="op-marq"><div class="op-marq-track" style="--dur:${dur}s">${it}${it}</div></div>`;
  })();

  /* ---- lightbox: enlarge realizacje + smooth arrow nav ---- */
  (function lightbox() {
    const photoTiles = [...el.querySelectorAll('.sc-tile:not(.sc-cta)')];
    if (!photoTiles.length) return;
    const svg = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
    const lb = document.createElement('div');
    lb.className = 'lb'; lb.setAttribute('aria-hidden', 'true');
    lb.innerHTML =
      '<button class="lb-close" aria-label="Zamknij">' + svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>') + '</button>' +
      '<button class="lb-nav lb-prev" aria-label="Poprzednie zdjęcie">' + svg('<polyline points="15 18 9 12 15 6"/>') + '</button>' +
      '<button class="lb-nav lb-next" aria-label="Następne zdjęcie">' + svg('<polyline points="9 18 15 12 9 6"/>') + '</button>' +
      '<div class="lb-count"></div>' +
      '<div class="lb-stage"><img class="lb-img" alt=""><img class="lb-img" alt=""></div>' +
      '<div class="lb-cap"></div>';
    document.body.appendChild(lb);
    const layers = [...lb.querySelectorAll('.lb-img')];
    const capEl = lb.querySelector('.lb-cap'), countEl = lb.querySelector('.lb-count');
    let items = [], idx = 0, cur = 0, isOpen = false;

    function tileSrc(t) {
      const img = t.querySelector('img.sc-img');
      const s = img && img.getAttribute('src');
      return s || null;
    }
    function gather() {
      items = [];
      photoTiles.forEach(t => { const s = tileSrc(t); if (s) items.push({ src: s, cap: ((t.querySelector('.cap span') || {}).textContent || ''), tile: t }); });
    }
    function meta() {
      capEl.innerHTML = items[idx].cap ? ('<b>·</b> ' + items[idx].cap) : '';
      countEl.textContent = (idx + 1) + ' / ' + items.length;
    }
    function swapTo() {
      const off = layers[1 - cur], on = layers[cur];
      let done = false;
      const reveal = () => { if (done) return; done = true; off.classList.add('on'); on.classList.remove('on'); cur = 1 - cur; };
      off.onload = reveal;
      off.src = items[idx].src;
      if (off.complete && off.naturalWidth) reveal();
      meta();
    }
    function openAt(t) {
      gather(); if (!items.length) return;
      const i = items.findIndex(it => it.tile === t); idx = i < 0 ? 0 : i;
      layers.forEach(l => l.classList.remove('on'));
      cur = 0;
      const on = layers[0];
      on.onload = () => on.classList.add('on');
      on.src = items[idx].src;
      if (on.complete && on.naturalWidth) on.classList.add('on');
      cur = 1; meta();
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); isOpen = true;
      document.body.style.overflow = 'hidden';
      if (window.__lenis) window.__lenis.stop();
    }
    function go(dir) { if (!isOpen || items.length < 2) return; idx = (idx + dir + items.length) % items.length; swapTo(); }
    function close() {
      lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); isOpen = false;
      document.body.style.overflow = '';
      if (window.__lenis) window.__lenis.start();
    }

    photoTiles.forEach(t => t.addEventListener('click', (e) => {
      if (tileSrc(t)) { e.preventDefault(); e.stopPropagation(); openAt(t); }
    }, true));
    lb.querySelector('.lb-prev').addEventListener('click', (e) => { e.stopPropagation(); go(-1); });
    lb.querySelector('.lb-next').addEventListener('click', (e) => { e.stopPropagation(); go(1); });
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
    document.addEventListener('keydown', (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'ArrowRight') go(1);
    });
  })();
})();
