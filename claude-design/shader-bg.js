/* shader-bg.js — mdalakiernia · WebGL background shaders.
   - window.createHeroShader(canvas): additive accent glow over the hero photo.
       setParams({ mode, intensity, speed, accent, center, mouseReact }).
       modes: 0 molten metal · 1 welding sparks · 2 powder in light · 3 red mist
   - window.createSprayShader(canvas): "spray paint" red streaks (service pages).
       auto-attaches to <canvas class="spray-fx"> (data-intensity / data-speed / data-fade). */
(function () {
  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';

  const NOISE = `
  float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    float a=hash(i), b=hash(i+vec2(1.0,0.0)), c=hash(i+vec2(0.0,1.0)), d=hash(i+vec2(1.0,1.0));
    vec2 u=f*f*(3.0-2.0*f);
    return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
  }
  float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<6;i++){ v+=a*noise(p); p=p*2.02+vec2(1.7,9.2); a*=0.5; } return v; }`;

  function hexToRgb(hex) {
    hex = (hex || '#ff0000').replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const n = parseInt(hex, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function build(gl, frag) {
    function compile(type, src) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return prog;
  }

  function sizer(gl, canvas) {
    let W = 1, H = 1;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, Math.floor((r.width || canvas.clientWidth || 1) * dpr));
      H = Math.max(1, Math.floor((r.height || canvas.clientHeight || 1) * dpr));
      canvas.width = W; canvas.height = H;
      gl.viewport(0, 0, W, H);
    }
    const ro = ('ResizeObserver' in window) ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(canvas); else window.addEventListener('resize', resize);
    resize();
    return { get W() { return W; }, get H() { return H; }, stop() { if (ro) ro.disconnect(); } };
  }

  /* ---------------- hero shader (additive accent glow) ---------------- */
  const HERO_FRAG = `
  precision highp float;
  uniform vec2 uRes; uniform float uTime; uniform float uInt; uniform int uMode;
  uniform vec3 uAccent; uniform vec2 uCenter;
  ${NOISE}

  float gMolten(vec2 p){
    // elegant smoky red haze with molten blooms (domain-warped)
    vec2 q=p*1.4; float t=uTime*0.08;
    vec2 w1=vec2(fbm(q+vec2(0.0,t)), fbm(q+vec2(5.2,1.3)-t));
    vec2 w2=vec2(fbm(q+2.4*w1+vec2(1.7,9.2)+t*0.6), fbm(q+2.4*w1+vec2(8.3,2.8)));
    float f=fbm(q+2.4*w2);
    float smoke=smoothstep(0.08,0.74,f);
    float bloom=smoothstep(0.54,0.95,f);
    return smoke + bloom*0.6;
  }
  float gSparks(vec2 p){
    float g=0.0;
    for(int i=0;i<3;i++){ float fi=float(i); float sc=7.0+fi*5.0; vec2 q=p*sc; q.y+=uTime*(0.5+fi*0.3);
      vec2 id=floor(q); vec2 f=fract(q)-0.5; float h=hash(id+fi*17.0);
      float tw=0.5+0.5*sin(uTime*2.2*(0.4+h)+h*34.0); float r2=dot(f,f);
      g+=smoothstep(0.22,0.0,r2)*step(0.86,h)*tw*1.4; }
    return g;
  }
  float gPowder(vec2 p){
    float d=fbm(p*6.0+vec2(uTime*0.05,uTime*0.02));
    float motes=pow(fbm(p*9.0-vec2(0.0,uTime*0.1)),3.0)*2.2;
    return d*0.35+motes;
  }
  float gMist(vec2 p){
    float m=fbm(p*1.4+vec2(uTime*0.05,uTime*0.02));
    return pow(m,1.6);
  }
  void main(){
    vec2 p=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
    p -= (uCenter-0.5)*vec2(uRes.x/uRes.y,1.0);
    float g;
    if(uMode==1) g=gSparks(p);
    else if(uMode==2) g=gPowder(p);
    else if(uMode==3) g=gMist(p);
    else g=gMolten(p);
    float vig=smoothstep(2.4,0.05,length(p));
    g*=mix(0.45,1.02,vig);
    float a=clamp(g*uInt*2.1,0.0,1.0);
    vec3 col=mix(uAccent, vec3(1.0,0.42,0.14), smoothstep(0.85,1.45,g))*(0.5+0.5*g);
    gl_FragColor=vec4(col*a, a);
  }`;

  function createHeroShader(canvas) {
    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl) return null;
    const prog = build(gl, HERO_FRAG);
    const U = {
      res: gl.getUniformLocation(prog, 'uRes'),
      time: gl.getUniformLocation(prog, 'uTime'),
      int: gl.getUniformLocation(prog, 'uInt'),
      mode: gl.getUniformLocation(prog, 'uMode'),
      accent: gl.getUniformLocation(prog, 'uAccent'),
      center: gl.getUniformLocation(prog, 'uCenter'),
    };
    const opts = { mode: 0, intensity: 0.3, speed: 1.85, accent: [1, 0, 0], center: [0.5, 0.5] };
    const sz = sizer(gl, canvas);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let raf;
    function frame(now) {
      const t = reduce ? 8.0 : ((now - start) / 1000) * opts.speed;
      gl.uniform2f(U.res, sz.W, sz.H);
      gl.uniform1f(U.time, t);
      gl.uniform1f(U.int, opts.intensity);
      gl.uniform1i(U.mode, opts.mode | 0);
      gl.uniform3f(U.accent, opts.accent[0], opts.accent[1], opts.accent[2]);
      gl.uniform2f(U.center, opts.center[0], opts.center[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return {
      setParams(o) {
        o = o || {};
        if (o.mode != null) opts.mode = o.mode | 0;
        if (o.intensity != null) opts.intensity = o.intensity;
        if (o.speed != null) opts.speed = o.speed;
        if (o.center != null) opts.center = o.center;
        if (o.accent != null) opts.accent = Array.isArray(o.accent) ? o.accent : hexToRgb(o.accent);
      },
      destroy() { cancelAnimationFrame(raf); sz.stop(); }
    };
  }
  window.createHeroShader = createHeroShader;

  /* ---------------- portfolio CTA shader (5 selectable looks) ---------------- */
  const CTA_FRAG = `
  precision highp float;
  uniform vec2 uRes; uniform float uTime; uniform int uVariant; uniform vec3 uAccent;
  ${NOISE}
  void main(){
    vec2 uv=gl_FragCoord.xy/uRes;
    vec2 p=(gl_FragCoord.xy-0.5*uRes)/uRes.y;
    vec3 BG=vec3(0.031,0.031,0.035);
    vec3 A=uAccent;
    vec3 col=BG;
    if(uVariant==1){            // Fale — concentric metal ripples
      float r=length(p);
      float ring=0.5+0.5*sin(r*20.0 - uTime*3.0);
      float g=pow(ring,3.0)*smoothstep(1.5,0.0,r);
      col += A*g*0.8;
    } else if(uVariant==2){     // Komórki — voronoi cells
      vec2 q=p*4.2; vec2 ip=floor(q); vec2 fp=fract(q);
      float md=8.0;
      for(int j=-1;j<=1;j++){ for(int i=-1;i<=1;i++){
        vec2 gg=vec2(float(i),float(j));
        float h=hash(ip+gg);
        vec2 o=gg+0.5+0.5*vec2(sin(uTime*0.7+6.28*h), cos(uTime*0.6+6.28*h))-fp;
        float d=dot(o,o); md=min(md,d);
      }}
      float cells=1.0-smoothstep(0.0,0.55,sqrt(md));
      col += A*pow(cells,1.5)*0.6;
    } else if(uVariant==3){     // Radar — sweeping scanline
      float sweep=fract(uv.x - uTime*0.1);
      float bar=smoothstep(0.0,0.05,sweep)*smoothstep(0.16,0.05,sweep);
      float sl=0.5+0.5*sin(uv.y*180.0);
      col += A*bar*(0.5+0.5*sl)*1.0;
      col += A*0.025*sl;
    } else if(uVariant==4){     // Plazma — molten metaballs
      float m=0.0;
      for(int i=0;i<4;i++){ float fi=float(i);
        vec2 c=0.55*vec2(sin(uTime*0.5+fi*1.7), cos(uTime*0.42+fi*2.3));
        m += 0.055/(length(p-c)+0.02);
      }
      float core=smoothstep(0.7,1.8,m);
      col += A*core*0.75;
    } else {                    // Moiré — interference weave
      float w1=sin(p.x*15.0 + uTime*1.1);
      float w2=sin((p.x*0.6+p.y)*15.0 - uTime*1.4);
      float m=0.5+0.5*w1*w2;
      col += A*pow(m,3.0)*0.55;
    }
    float vig=smoothstep(1.7,0.1,length(p));
    col *= mix(0.7,1.05,vig);
    col = col/(col+0.85); col=pow(col,vec3(0.9));
    gl_FragColor=vec4(col,1.0);
  }`;

  const CTA_NAMES = ['Fale', 'Komórki', 'Radar', 'Plazma', 'Moiré'];

  function buildCtaDock(api, getVar) {
    if (document.getElementById('cta-dock')) return;
    if (!document.getElementById('cta-dock-style')) {
      const st = document.createElement('style');
      st.id = 'cta-dock-style';
      st.textContent =
        '#cta-dock{position:fixed;z-index:80;right:20px;bottom:20px;display:flex;align-items:center;gap:11px;' +
        'padding:8px 8px 8px 15px;border-radius:100px;background:rgba(12,12,13,.78);border:1px solid rgba(243,241,239,.14);' +
        'backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 50px -22px rgba(0,0,0,.85);font-family:Satoshi,system-ui,sans-serif;}' +
        '#cta-dock .lbl{font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:rgba(243,241,239,.4);}' +
        '#cta-dock .opts{display:flex;gap:4px;}' +
        '#cta-dock button{font:600 12.5px Satoshi,system-ui,sans-serif;color:rgba(243,241,239,.6);background:transparent;border:1px solid transparent;' +
        'border-radius:100px;padding:7px 13px;cursor:pointer;transition:.22s;}' +
        '#cta-dock button:hover{color:#fff;}' +
        '#cta-dock button.on{color:#fff;background:rgba(255,0,0,.16);border-color:rgba(255,0,0,.5);}' +
        '@media(max-width:640px){#cta-dock{left:50%;right:auto;transform:translateX(-50%);flex-wrap:wrap;justify-content:center;max-width:calc(100vw - 24px);}#cta-dock .lbl{width:100%;text-align:center;}}';
      document.head.appendChild(st);
    }
    const dock = document.createElement('div');
    dock.id = 'cta-dock';
    dock.innerHTML = '<span class="lbl">Shader portfolio</span><div class="opts">' +
      CTA_NAMES.map((n, i) => `<button type="button" data-v="${i + 1}">${n}</button>`).join('') + '</div>';
    document.body.appendChild(dock);
    const btns = [...dock.querySelectorAll('button')];
    function sync() { btns.forEach(b => b.classList.toggle('on', parseInt(b.dataset.v, 10) === getVar())); }
    btns.forEach(b => b.addEventListener('click', () => { api.setVariant(parseInt(b.dataset.v, 10)); sync(); }));
    sync();
  }

  function createCtaShader(canvas, opts) {
    opts = opts || {};
    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl) return null;
    const prog = build(gl, CTA_FRAG);
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uVar = gl.getUniformLocation(prog, 'uVariant');
    const uAcc = gl.getUniformLocation(prog, 'uAccent');
    const accent = hexToRgb(opts.accent || '#ff0000');
    const KEY = 'mda-cta-shader';
    let variant = parseInt(localStorage.getItem(KEY), 10);
    if (!(variant >= 1 && variant <= 5)) variant = opts.variant || 1;
    const sz = sizer(gl, canvas);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let raf;
    function frame(now) {
      const t = reduce ? 6.0 : (now - start) / 1000;
      gl.uniform2f(uRes, sz.W, sz.H);
      gl.uniform1f(uTime, t);
      gl.uniform1i(uVar, variant);
      gl.uniform3f(uAcc, accent[0], accent[1], accent[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    const api = {
      setVariant(v) { variant = v | 0; localStorage.setItem(KEY, variant); },
      destroy() { cancelAnimationFrame(raf); sz.stop(); }
    };
    if (opts.dock) buildCtaDock(api, () => variant);
    return api;
  }
  window.createCtaShader = createCtaShader;

  /* ---------------- generic shader toggle dock ---------------- */
  function buildShaderToggle(o) {
    if (document.getElementById(o.id)) return;
    if (!document.getElementById('shader-dock-style')) {
      const st = document.createElement('style');
      st.id = 'shader-dock-style';
      st.textContent =
        '.shdk{position:fixed;z-index:80;right:20px;bottom:20px;display:flex;align-items:center;gap:11px;' +
        'padding:8px 8px 8px 15px;border-radius:100px;background:rgba(12,12,13,.78);border:1px solid rgba(243,241,239,.14);' +
        'backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 18px 50px -22px rgba(0,0,0,.85);font-family:Satoshi,system-ui,sans-serif;}' +
        '.shdk .lbl{font-size:10px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:rgba(243,241,239,.4);}' +
        '.shdk .opts{display:flex;gap:4px;}' +
        '.shdk button{font:600 12.5px Satoshi,system-ui,sans-serif;color:rgba(243,241,239,.6);background:transparent;border:1px solid transparent;' +
        'border-radius:100px;padding:7px 13px;cursor:pointer;transition:.22s;}' +
        '.shdk button:hover{color:#fff;}' +
        '.shdk button.on{color:#fff;background:rgba(255,0,0,.16);border-color:rgba(255,0,0,.5);}' +
        '@media(max-width:640px){.shdk{left:50%;right:auto;transform:translateX(-50%);flex-wrap:wrap;justify-content:center;max-width:calc(100vw - 24px);}.shdk .lbl{width:100%;text-align:center;}}';
      document.head.appendChild(st);
    }
    let idx = parseInt(localStorage.getItem(o.key), 10);
    if (!(idx >= 0 && idx < o.names.length)) idx = o.def || 0;
    const dock = document.createElement('div');
    dock.id = o.id; dock.className = 'shdk';
    dock.innerHTML = '<span class="lbl">' + o.label + '</span><div class="opts">' +
      o.names.map((n, i) => '<button type="button" data-i="' + i + '">' + n + '</button>').join('') + '</div>';
    document.body.appendChild(dock);
    const btns = [...dock.querySelectorAll('button')];
    function sync() { btns.forEach(b => b.classList.toggle('on', +b.dataset.i === idx)); }
    btns.forEach(b => b.addEventListener('click', () => { idx = +b.dataset.i; localStorage.setItem(o.key, idx); o.apply(idx); sync(); }));
    o.apply(idx); sync();
  }
  window.buildShaderToggle = buildShaderToggle;

  /* ---------------- spray-paint shader (service pages) ---------------- */
  /* SPRAY_FRAG — 6 distinct looks selected via uVar (0..5):
     0 streaks (default · also the contact CTA) · 1 powder drift · 2 molten bands
     3 sparks · 4 mist plumes · 5 lacquer drips. All share base + tonemap + bottom fade. */
  const SPRAY_FRAG = `
  precision highp float;
  uniform vec2 uRes; uniform float uTime; uniform float uInt; uniform float uFade; uniform float uVar;
  ${NOISE}
  const vec3 BG    = vec3(0.030,0.030,0.032);
  const vec3 RED   = vec3(1.0,0.02,0.04);
  const vec3 EMBER = vec3(1.0,0.20,0.05);
  void main(){
    vec2 p = (gl_FragCoord.xy-0.5*uRes)/uRes.y;
    vec3 col = mix(BG, vec3(0.12,0.012,0.014), fbm(p*1.3+uTime*0.04));

    if(uVar < 0.5){
      /* 0 · diagonal red streaks */
      float a1=-0.5; mat2 R1=mat2(cos(a1),-sin(a1),sin(a1),cos(a1));
      vec2 q1=R1*p;
      float f1=fbm(vec2(q1.x*0.6+uTime*0.05, q1.y*0.6));
      float st1=pow(0.5+0.5*sin(q1.x*9.0+f1*7.0-uTime*0.9), 7.0);
      float a2=-0.33; mat2 R2=mat2(cos(a2),-sin(a2),sin(a2),cos(a2));
      vec2 q2=R2*p;
      float f2=fbm(vec2(q2.x*0.95+uTime*0.04, q2.y*0.8+3.0));
      float st2=pow(0.5+0.5*sin(q2.x*15.0+f2*6.0+uTime*0.6), 11.0)*0.42;
      float mist=pow(fbm(p*5.5+vec2(uTime*0.07,uTime*0.02)), 3.0)*0.22;
      float fade=smoothstep(1.2,-0.05,abs(q1.y));
      col += mix(RED,EMBER,0.4)*(st1+st2+mist)*fade*uInt;
    } else if(uVar < 1.5){
      /* 1 · powder drift — fine glowing dust rising, warm top haze */
      vec2 pd=p; pd.y+=uTime*0.05;
      float grains=pow(fbm(pd*7.0+1.7), 4.0)*2.2;
      float fine=pow(noise(pd*23.0+uTime*0.12), 9.0)*1.8;
      float dust=pow(fbm(p*3.0+vec2(0.0,uTime*0.05)), 2.5)*0.30;
      float cone=smoothstep(1.15,-0.5, length(vec2(p.x*1.35, p.y+0.62)))*0.5;
      col += mix(RED, vec3(1.0,0.5,0.25), 0.5)*(grains+fine+dust)*0.55*uInt;
      col += vec3(1.0,0.82,0.62)*cone*0.16*uInt;
    } else if(uVar < 2.5){
      /* 2 · molten bands rising from the bottom */
      float w=fbm(vec2(p.x*1.6, p.y*2.2 - uTime*0.18));
      float bands=pow(0.5+0.5*sin(p.y*7.0+w*5.0 - uTime*0.5), 4.0);
      float flow=pow(fbm(vec2(p.x*1.2+uTime*0.05, p.y*1.4-uTime*0.12)), 2.0);
      float heat=smoothstep(0.95,-0.35,p.y);
      col += mix(EMBER,RED,0.3)*(bands*0.65+flow*0.5)*heat*uInt;
    } else if(uVar < 3.5){
      /* 3 · welding sparks — twinkling embers rising */
      vec2 sp=p; sp.y+=uTime*0.22;
      float cells=0.0;
      for(int i=0;i<3;i++){
        float fi=float(i);
        vec2 g=sp*(6.0+fi*5.5)+fi*13.7;
        vec2 id=floor(g); vec2 f=fract(g);
        float h=hash(id+fi*7.0);
        float tw=0.5+0.5*sin(uTime*(3.0+h*6.0)+h*30.0);
        float d=length(f-0.5);
        cells += smoothstep(0.34,0.0,d)*step(0.83,h)*tw*(1.0-fi*0.25);
      }
      float emb=pow(fbm(p*4.0+vec2(0.0,uTime*0.1)), 3.0)*0.25;
      col += mix(EMBER, vec3(1.0,0.8,0.3), 0.4)*(cells*1.5+emb)*uInt;
    } else if(uVar < 4.5){
      /* 4 · soft red mist plumes */
      float m1=pow(fbm(p*1.8+vec2(uTime*0.04,uTime*0.02)), 2.2);
      float m2=pow(fbm(p*3.2-vec2(uTime*0.03,0.0)), 3.0)*0.6;
      float plume=smoothstep(1.35,-0.25, length(p*vec2(0.8,1.1)));
      col += mix(RED,EMBER,0.35)*(m1+m2)*plume*0.95*uInt;
    } else {
      /* 5 · vertical lacquer drips with sheen */
      float colsx=fbm(vec2(p.x*9.0, p.x*2.0));
      float drip=pow(0.5+0.5*sin(p.x*26.0+colsx*8.0), 9.0);
      float flow=fract(p.y*0.6 - uTime*0.12 + fbm(vec2(p.x*8.0,0.0))*1.5);
      float gloss=smoothstep(0.0,0.25,flow)*smoothstep(1.0,0.4,flow);
      float sheen=pow(fbm(vec2(p.x*5.0, p.y*1.2+uTime*0.05)), 2.0)*0.3;
      col += mix(RED, vec3(1.0,0.15,0.1), 0.4)*(drip*gloss*1.35+sheen)*uInt;
    }

    float vig=smoothstep(1.45,0.2,length(p));
    col *= mix(0.78,1.05,vig);
    col = col/(col+0.8);
    col = pow(col, vec3(0.86));
    float a = 1.0;
    if(uFade > 0.5){ float yb = gl_FragCoord.y/uRes.y; a = smoothstep(0.0, 0.30, yb); }
    gl_FragColor = vec4(col*a, a);
  }`;

  function createSprayShader(canvas, opts) {
    opts = Object.assign({ intensity: 1.1, speed: 1.0, fade: 0, variant: 0 }, opts || {});
    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl) return null;
    const prog = build(gl, SPRAY_FRAG);
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uInt = gl.getUniformLocation(prog, 'uInt');
    const uFade = gl.getUniformLocation(prog, 'uFade');
    const uVar = gl.getUniformLocation(prog, 'uVar');
    const sz = sizer(gl, canvas);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let raf;
    function frame(now) {
      const t = reduce ? 6.0 : ((now - start) / 1000) * opts.speed;
      gl.uniform2f(uRes, sz.W, sz.H);
      gl.uniform1f(uTime, t);
      gl.uniform1f(uInt, opts.intensity);
      gl.uniform1f(uFade, opts.fade);
      gl.uniform1f(uVar, opts.variant || 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return { setParams: o => Object.assign(opts, o), destroy() { cancelAnimationFrame(raf); sz.stop(); } };
  }
  window.createSprayShader = createSprayShader;

  /* ---------------- flow shader (powder-coating · liquid metal) ----------------
     Elegant domain-warped liquid-metal flow: dark steel base, red heat in the
     creases, warm ember highlights, plus a fine layer of drifting "powder"
     sparkle. Calm and slow — built to sit behind hero / CTA text. */
  const FLOW_FRAG = `
  precision highp float;
  uniform vec2 uRes; uniform float uTime; uniform float uInt; uniform float uFade;
  ${NOISE}
  void main(){
    vec2 uv = gl_FragCoord.xy/uRes;
    vec2 p  = (gl_FragCoord.xy - 0.5*uRes)/uRes.y;
    float t = uTime*0.05;

    // two-stage domain warp → silky flowing bands
    vec2 q  = vec2(fbm(p*1.4 + vec2(0.0,t)), fbm(p*1.4 + vec2(3.2,1.7) - t*0.8));
    vec2 r2 = vec2(fbm(p*1.4 + 2.1*q + vec2(1.7,9.2) + t*0.5),
                   fbm(p*1.4 + 2.1*q + vec2(8.3,2.8) - t*0.4));
    float f = fbm(p*1.4 + 2.3*r2);

    float flow  = smoothstep(0.08,0.96,f);
    float bands = pow(0.5 + 0.5*sin((r2.x - r2.y)*9.4 + f*4.0), 2.0);

    vec3 steel = vec3(0.045,0.045,0.055);
    vec3 mid   = vec3(0.20,0.035,0.045);
    vec3 hot   = vec3(1.0,0.05,0.07);
    vec3 ember = vec3(1.0,0.34,0.12);

    vec3 col = mix(steel, mid, flow);
    col = mix(col, hot,   smoothstep(0.52,0.96,f)*bands);
    col = mix(col, ember, smoothstep(0.80,1.06,f*bands)*0.55);

    // drifting powder sparkle
    vec2 sp = p; sp.y += uTime*0.03;
    float grains = pow(fbm(sp*8.5 + 4.0), 6.0)*3.0;
    float fine   = pow(noise(sp*30.0 - uTime*0.05), 12.0)*2.2;
    col += mix(hot, vec3(1.0,0.72,0.42), 0.5)*(grains+fine)*0.5*uInt;

    col *= uInt;
    float vig = smoothstep(1.65,0.12,length(p));
    col *= mix(0.5,1.05,vig);

    col = col/(col+0.82);
    col = pow(col, vec3(0.85));

    float a = 1.0;
    if(uFade > 0.5){ a = smoothstep(0.0,0.34,uv.y); }
    gl_FragColor = vec4(col*a, a);
  }`;

  function createFlowShader(canvas, opts) {
    opts = Object.assign({ intensity: 1.0, speed: 1.0, fade: 0 }, opts || {});
    const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl) return null;
    const prog = build(gl, FLOW_FRAG);
    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');
    const uInt = gl.getUniformLocation(prog, 'uInt');
    const uFade = gl.getUniformLocation(prog, 'uFade');
    const sz = sizer(gl, canvas);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let raf;
    function frame(now) {
      const tt = reduce ? 9.0 : ((now - start) / 1000) * opts.speed;
      gl.uniform2f(uRes, sz.W, sz.H);
      gl.uniform1f(uTime, tt);
      gl.uniform1f(uInt, opts.intensity);
      gl.uniform1f(uFade, opts.fade);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return { setParams: o => Object.assign(opts, o), destroy() { cancelAnimationFrame(raf); sz.stop(); } };
  }
  window.createFlowShader = createFlowShader;

  function attachAll() {
    document.querySelectorAll('canvas.spray-fx').forEach(c => {
      if (c.dataset.sprayBound) return;
      c.dataset.sprayBound = '1';
      createSprayShader(c, {
        intensity: parseFloat(c.dataset.intensity) || 1.1,
        speed: parseFloat(c.dataset.speed) || 1.0,
        fade: parseFloat(c.dataset.fade) || 0,
        variant: parseFloat(c.dataset.variant) || 0,
      });
    });
    document.querySelectorAll('canvas.flow-fx').forEach(c => {
      if (c.dataset.flowBound) return;
      c.dataset.flowBound = '1';
      createFlowShader(c, {
        intensity: parseFloat(c.dataset.intensity) || 1.0,
        speed: parseFloat(c.dataset.speed) || 1.0,
        fade: parseFloat(c.dataset.fade) || 0,
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachAll);
  else attachAll();
})();
