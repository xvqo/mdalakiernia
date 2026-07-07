/* hero-app.jsx — mdalakiernia · cinematic scroll-lock intro:
   workshop photo + MDA → scroll zooms/dissolves it → main hero resolves → page continues.
   Nav appears with the hero, auto-hides on scroll-down / shows on scroll-up. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "mood": "Roztopiony metal",
  "intensity": 20,
  "accent": "#ff0000"
}/*EDITMODE-END*/;

const MOODS = ["Roztopiony metal", "Iskry spawalnicze", "Proszek w świetle", "Czerwona mgła"];
const MENU = ["Usługi", "Realizacje", "O nas", "Kontakt"];

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const ArrowR = () => (
  <svg className="arr" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);

const HCta = ({ ghost = 'Realizacje' }) => (
  <div className="cta">
    <a className="btn btn-primary" href="kontakt.html">Wyceń projekt <ArrowR /></a>
    <a className="btn btn-ghost" href="#uslugi">{ghost}</a>
  </div>
);

const TagLine = ({ children }) => (
  <div className="tag-line"><i className="dot"></i><span>{children}</span></div>
);

/* ── 01 · Editorial — nagłówek z lewej, CTA z prawej ── */
const V1 = () => (
  <div className="hlx v1">
    <div className="l">
      <h1 className="h">Powłoki proszkowe<span className="dot">.</span></h1>
      <p className="sub">Felgi, karoseria i konstrukcje stalowe — wykończenie, które trzyma się latami.</p>
    </div>
    <div className="r"><HCta /></div>
  </div>
);

/* ── 02 · Footline — trzy kolumny pod włoskową linią ── */
const V2 = () => (
  <div className="hlx v2">
    <div className="col"><span className="k">Lakiernia</span><span className="v">Proszkowa · Wohyń</span></div>
    <div className="col"><span className="k">Usługi</span><span className="v">Felgi · Karoseria · Konstrukcje</span></div>
    <div className="col end"><span className="k">Zlecenie</span><HCta /></div>
  </div>
);

/* ── 03 · Kinetyka — rotujące słowo, CTA z prawej ── */
function V3() {
  const WORDS = ['Felgi', 'Karoserie', 'Konstrukcje'];
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setI(x => (x + 1) % WORDS.length), 2100);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="hlx v3">
      <div className="l">
        <TagLine>Lakiernia proszkowa · Wohyń</TagLine>
        <h1 className="h">
          <span className="a">Lakierujemy</span>
          <span className="rot">{WORDS.map((w, k) => <span key={w} className={'w' + (k === i ? ' on' : '')}>{w}.</span>)}</span>
        </h1>
      </div>
      <div className="r"><HCta /></div>
    </div>
  );
}

/* ── 04 · Kontrast — kontur+wypełnienie z lewej, lista usług z prawej ── */
const V4 = () => (
  <div className="hlx v4">
    <div className="l">
      <TagLine>Lakiernia proszkowa · Wohyń</TagLine>
      <h1 className="h">
        <span className="a">Kolor, który</span>
        <span className="b">nie odpuszcza<span className="dot">.</span></span>
      </h1>
    </div>
    <div className="r meta">
      <ul className="svc"><li>Felgi</li><li>Karoseria</li><li>Konstrukcje</li><li>Kolory RAL</li></ul>
      <HCta />
    </div>
  </div>
);

/* ── 05 · Statement — obietnica z lewej, sygnatura+CTA z prawej ── */
const V5 = () => (
  <div className="hlx v5">
    <div className="l">
      <span className="rule"></span>
      <h1 className="q">Lakierujemy tak, jakby każdy detal miał zostać <em>na lata.</em></h1>
    </div>
    <div className="r">
      <div className="sig">MDA · Lakiernia proszkowa, Wohyń</div>
      <HCta />
    </div>
  </div>
);

const VARIANTS = [
  { name: 'Editorial', node: <V1 /> },
  { name: 'Footline', node: <V2 /> },
  { name: 'Kinetyka', node: <V3 /> },
  { name: 'Kontrast', node: <V4 /> },
  { name: 'Statement', node: <V5 /> },
];

function HeroLeft({ variant }) {
  const v = VARIANTS[variant] || VARIANTS[0];
  return <div className="hl" key={variant}>{v.node}</div>;
}

function VariantSwitch({ variant, setVariant }) {
  const n = VARIANTS.length;
  return (
    <div className="hl-switch">
      <button className="arw" aria-label="Poprzedni wariant" onClick={() => setVariant((variant + n - 1) % n)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <div className="meta">
        <span className="lab">Wariant sekcji hero</span>
        <span className="name"><span className="no">0{variant + 1}</span> · {VARIANTS[variant].name}</span>
      </div>
      <div className="dots">
        {VARIANTS.map((_, k) => (
          <button key={k} className={'dot' + (k === variant ? ' on' : '')} aria-label={'Wariant ' + (k + 1)} onClick={() => setVariant(k)}></button>
        ))}
      </div>
      <button className="arw" aria-label="Następny wariant" onClick={() => setVariant((variant + 1) % n)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [variant] = React.useState(0);
  const shaderRef = React.useRef(null);
  const ctrlRef = React.useRef(null);
  const trackRef = React.useRef(null);
  const photoRef = React.useRef(null);
  const veilRef = React.useRef(null);
  const mdaRef = React.useRef(null);
  const coreRef = React.useRef(null);
  const navRef = React.useRef(null);
  const cueRef = React.useRef(null);
  const navHidden = React.useRef(false);
  const lastY = React.useRef(0);
  const introStart = React.useRef(null);

  React.useEffect(() => {
    if (!shaderRef.current) return;
    const c = window.createHeroShader(shaderRef.current);
    ctrlRef.current = c;
    return () => { if (c) c.destroy(); };
  }, []);
  React.useEffect(() => {
    const c = ctrlRef.current; if (!c) return;
    c.setParams({ mode: Math.max(0, MOODS.indexOf(t.mood)), intensity: (t.intensity ?? 30) / 100, mouseReact: false, accent: t.accent || "#ff0000", speed: 1.85 });
  }, [t.mood, t.intensity, t.accent]);

  React.useEffect(() => {
    let raf;
    function frame() {
      const track = trackRef.current, photo = photoRef.current, veil = veilRef.current, mda = mdaRef.current, core = coreRef.current, nav = navRef.current;
      if (track && core) {
        const total = Math.max(1, track.offsetHeight - window.innerHeight);
        const p = clamp(-track.getBoundingClientRect().top / total, 0, 1);

        if (photo) photo.style.transform = `scale(${(1 + p * 0.16).toFixed(3)}) translateY(${(p * -2).toFixed(2)}%)`;
        if (veil) veil.style.opacity = (smooth(0.0, 0.72, p) * 0.74).toFixed(3);
        if (mda) {
          // time-based entrance (rAF-driven so it never freezes at opacity 0)
          if (introStart.current == null) introStart.current = performance.now();
          const e = smooth(0, 1, (performance.now() - introStart.current) / 950);
          // MDA dominuje środek sekcji (duże, lekko uniesione), tekst ląduje u dołu
          const move = smooth(0.08, 0.62, p);
          const mScale = (1 - 0.22 * move).toFixed(3);   // 1 → 0.78
          const mY = (move * -6 + (1 - e) * 2.4).toFixed(2);
          mda.style.transform = `translate(0vw, ${mY}vh) scale(${mScale})`;
          mda.style.opacity = e.toFixed(3);
        }
        if (cueRef.current) cueRef.current.style.opacity = (1 - smooth(0.03, 0.30, p)).toFixed(3);
        const cop = smooth(0.50, 0.80, p);
        core.style.opacity = cop.toFixed(3);
        core.style.transform = `translateY(${((1 - cop) * 30).toFixed(1)}px)`;
        core.style.pointerEvents = cop > 0.6 ? 'auto' : 'none';

        const introDone = p > 0.5;
        const y = window.scrollY || 0;
        if (!introDone) navHidden.current = false;
        else if (p >= 0.999) {
          const dy = y - lastY.current;
          if (dy > 2) navHidden.current = true; else if (dy < -2) navHidden.current = false;
        }
        lastY.current = y;
        if (nav) {
          nav.style.transform = (!introDone || navHidden.current) ? 'translateY(-115%)' : 'translateY(0)';
          nav.classList.toggle('solid', introDone);
        }
      }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <React.Fragment>
      <header className="topbar" ref={navRef}>
        <a className="logo" href="#" aria-label="mdalakiernia"><span className="m">MDA</span><span className="r">LAKIERNIA</span><span className="dotmark"></span></a>
        <nav className="nav">{MENU.map(m => <a key={m} href={m === 'Usługi' ? '#uslugi' : m === 'Realizacje' ? 'realizacje.html' : m === 'O nas' ? 'o-nas.html' : m === 'Kontakt' ? 'kontakt.html' : '#'}>{m}<i className="ln"></i></a>)}</nav>
        <div className="actions">
          <a className="phone" href="tel:+48798913095">
            <span className="ico"><PhoneIcon /></span>
            <span className="meta"><span className="lbl">Zadzwoń</span><br/><span className="num">+48 798 913 095</span></span>
          </a>
        </div>
      </header>

      <div className="track" ref={trackRef}>
        <div className="pin">
          <image-slot id="hero-bg" class="hero-photo" ref={photoRef} src="img/warsztat.jpg" placeholder="Przeciągnij zdjęcie warsztatu"></image-slot>
          <canvas id="shader" ref={shaderRef}></canvas>
          <div className="overlay"></div>
          <div className="veil" ref={veilRef}></div>
          <div className="edge"></div>
          <div className="seam"></div>

          <div className="mda-hero" ref={mdaRef}>
            <div className="mda">MDA</div>
          </div>

          <div className="hero-core" ref={coreRef}>
            <div className="core-inner">
              <HeroLeft variant={variant} />
            </div>
          </div>

          <div className="scrollcue-intro" ref={cueRef} aria-hidden="true"><span>Przewiń</span><span className="bar"></span></div>

          <TweaksPanel>
            <TweakSection label="Tło / ember" />
            <TweakSelect label="Klimat" value={t.mood} options={MOODS} onChange={(v) => setTweak('mood', v)} />
            <TweakSlider label="Intensywność" value={t.intensity} min={0} max={100} unit="%" onChange={(v) => setTweak('intensity', v)} />
            <TweakColor label="Akcent" value={t.accent} options={['#ff0000', '#d40000', '#ff2a00']} onChange={(v) => setTweak('accent', v)} />
          </TweaksPanel>
        </div>
      </div>
    </React.Fragment>
  );
}

if (typeof window !== 'undefined') window.VARIANTS = VARIANTS;
const __rootEl = document.getElementById('root');
if (__rootEl) ReactDOM.createRoot(__rootEl).render(<App />);
