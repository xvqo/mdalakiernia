/* uslugi.js — builds the services grid (cards) into #uslugi · locked style: 04 Oversized */
(function () {
  const el = document.getElementById('uslugi');
  if (!el) return;
  const SERVICES = [
    { href: 'uslugi/malowanie-proszkowe.html', name: 'Malowanie proszkowe', size: 'wide', img: 'img/realizacje/malowanie/silnik-bmw.jpg',
      desc: 'Trwała, równa powłoka w pełnej palecie RAL — od części motocykla po pokrywy silnika. Połysk, mat lub struktura.' },
    { href: 'uslugi/regeneracja-felg.html', name: 'Regeneracja felg', size: 'narrow', img: 'img/realizacje/felgi/bmw-czern-cnc.jpg',
      desc: 'Krzywe i obtłuczone wracają jak nowe — prostowanie, oczyszczenie i świeży lakier w jednym.' },
    { href: 'realizacje.html#zaciski', name: 'Zaciski', size: 'narrow', img: 'img/realizacje/zaciski/porsche-zolty.jpg',
      desc: 'Zaciski hamulcowe w mocnych kolorach — z logo lub bez. Odporne na temperaturę i lata jazdy.' },
    { href: 'uslugi/piaskowanie.html', name: 'Piaskowanie', size: 'wide', img: 'img/realizacje/piaskowanie/felga-ford.jpg',
      desc: 'Zdzieramy rdzę, stary lakier i brud aż do czystego metalu. Idealna baza pod każdą powłokę.' },
    { href: 'realizacje.html#klasyki', name: 'Ratujemy klasyki', size: 'wide', img: 'img/realizacje/klasyki/rh-zloto.jpg',
      desc: 'Youngtimery i klasyki — od felg po detale. Przywracamy oryginalny wygląd albo tworzymy coś zupełnie nowego.' },
    { href: 'realizacje.html#meble', name: 'Meble loftowe', size: 'narrow', img: 'img/realizacje/meble/stolik-loft-1.jpg',
      desc: 'Stoły, zydle i konstrukcje w stylu loft — stal malowana proszkowo łączona z litym dębem.' },
    { href: 'realizacje.html#konstrukcje', name: 'Konstrukcje', size: 'full', img: 'img/realizacje/konstrukcje/balustrada.jpg',
      desc: 'Balustrady, bramy, ogrodzenia i konstrukcje stalowe — wykończenie odporne na korozję i lata użytkowania.' },
  ];
  const arrow = `<i class="ar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></i>`;
  const head = `<div class="svc-head reveal"><div>
      <span class="svc-kick"><i></i>Zakres usług</span>
      <h2>Co <em>robimy</em></h2></div>
      <p class="lead">Kompleksowa obróbka i wykończenie metalu — oraz meble loftowe na zamówienie. Wszystko w jednym miejscu, z dbałością o każdy detal.</p></div>`;

  el.innerHTML = `<section class="svc" data-cardstyle="4" data-pack="3">${head}
    <div class="grid">${SERVICES.map((s, i) => `
      <a class="card ${s.size} reveal" style="transition-delay:${i * 70}ms" href="${s.href}">
        <div class="cimg"><img src="${s.img}" alt="${s.name}" loading="lazy" /></div>
        <div class="cbody">
          <h3>${s.name}</h3>
          <span class="crule"></span>
          <p>${s.desc}</p>
          <span class="more">Zobacz ${arrow}</span>
        </div>
      </a>`).join('')}</div></section>`;

  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  el.querySelectorAll('.reveal').forEach(n => io.observe(n));
})();
