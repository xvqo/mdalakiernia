/**
 * shaders.js — samodzielny silnik shaderów (hero + spray), ładowany `beforeInteractive`.
 * Skanuje `canvas[data-shader]` i odpala WebGL JESZCZE PRZED hydracją Reacta,
 * więc żar jest praktycznie od pierwszego malowania — bez tła-zapychacza i „wskakiwania".
 * React tylko dorysowuje canvasy przy nawigacji SPA i woła window.__bootShaders().
 */
(function () {
  "use strict";
  if (typeof window === "undefined") return;

  var VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}";
  var NOISE =
    "float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }" +
    "float noise(vec2 p){ vec2 i=floor(p), f=fract(p);" +
    "float a=hash(i), b=hash(i+vec2(1.0,0.0)), c=hash(i+vec2(0.0,1.0)), d=hash(i+vec2(1.0,1.0));" +
    "vec2 u=f*f*(3.0-2.0*f); return mix(mix(a,b,u.x),mix(c,d,u.x),u.y); }" +
    "float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<6;i++){ v+=a*noise(p); p=p*2.02+vec2(1.7,9.2); a*=0.5; } return v; }";

  var HERO_FRAG =
    "precision highp float;" +
    "uniform vec2 uRes; uniform float uTime; uniform float uInt; uniform int uMode;" +
    "uniform vec3 uAccent; uniform vec2 uCenter;" +
    NOISE +
    "float gMolten(vec2 p){ vec2 q=p*1.4; float t=uTime*0.08;" +
    "vec2 w1=vec2(fbm(q+vec2(0.0,t)), fbm(q+vec2(5.2,1.3)-t));" +
    "vec2 w2=vec2(fbm(q+2.4*w1+vec2(1.7,9.2)+t*0.6), fbm(q+2.4*w1+vec2(8.3,2.8)));" +
    "float f=fbm(q+2.4*w2); float smoke=smoothstep(0.08,0.74,f); float bloom=smoothstep(0.54,0.95,f);" +
    "return smoke + bloom*0.6; }" +
    "float gSparks(vec2 p){ float g=0.0;" +
    "for(int i=0;i<3;i++){ float fi=float(i); float sc=7.0+fi*5.0; vec2 q=p*sc; q.y+=uTime*(0.5+fi*0.3);" +
    "vec2 id=floor(q); vec2 f=fract(q)-0.5; float h=hash(id+fi*17.0);" +
    "float tw=0.5+0.5*sin(uTime*2.2*(0.4+h)+h*34.0); float r2=dot(f,f);" +
    "g+=smoothstep(0.22,0.0,r2)*step(0.86,h)*tw*1.4; } return g; }" +
    "float gPowder(vec2 p){ float d=fbm(p*6.0+vec2(uTime*0.05,uTime*0.02));" +
    "float motes=pow(fbm(p*9.0-vec2(0.0,uTime*0.1)),3.0)*2.2; return d*0.35+motes; }" +
    "float gMist(vec2 p){ float m=fbm(p*1.4+vec2(uTime*0.05,uTime*0.02)); return pow(m,1.6); }" +
    "void main(){ vec2 p=(gl_FragCoord.xy-0.5*uRes)/uRes.y;" +
    "p -= (uCenter-0.5)*vec2(uRes.x/uRes.y,1.0); float g;" +
    "if(uMode==1) g=gSparks(p); else if(uMode==2) g=gPowder(p); else if(uMode==3) g=gMist(p); else g=gMolten(p);" +
    "float vig=smoothstep(2.4,0.05,length(p)); g*=mix(0.45,1.02,vig);" +
    "float a=clamp(g*uInt*2.1,0.0,1.0);" +
    "vec3 col=mix(uAccent, vec3(1.0,0.42,0.14), smoothstep(0.85,1.45,g))*(0.5+0.5*g);" +
    "gl_FragColor=vec4(col*a, a); }";

  var SPRAY_FRAG =
    "precision highp float;" +
    "uniform vec2 uRes; uniform float uTime; uniform float uInt; uniform float uFade; uniform float uVar;" +
    NOISE +
    "const vec3 BG    = vec3(0.030,0.030,0.032);" +
    "const vec3 RED   = vec3(1.0,0.02,0.04);" +
    "const vec3 EMBER = vec3(1.0,0.20,0.05);" +
    "void main(){ vec2 p = (gl_FragCoord.xy-0.5*uRes)/uRes.y;" +
    "vec3 col = mix(BG, vec3(0.12,0.012,0.014), fbm(p*1.3+uTime*0.04));" +
    "if(uVar < 0.5){" +
    "float a1=-0.5; mat2 R1=mat2(cos(a1),-sin(a1),sin(a1),cos(a1)); vec2 q1=R1*p;" +
    "float f1=fbm(vec2(q1.x*0.6+uTime*0.05, q1.y*0.6));" +
    "float st1=pow(0.5+0.5*sin(q1.x*9.0+f1*7.0-uTime*0.9), 7.0);" +
    "float a2=-0.33; mat2 R2=mat2(cos(a2),-sin(a2),sin(a2),cos(a2)); vec2 q2=R2*p;" +
    "float f2=fbm(vec2(q2.x*0.95+uTime*0.04, q2.y*0.8+3.0));" +
    "float st2=pow(0.5+0.5*sin(q2.x*15.0+f2*6.0+uTime*0.6), 11.0)*0.42;" +
    "float mist=pow(fbm(p*5.5+vec2(uTime*0.07,uTime*0.02)), 3.0)*0.22;" +
    "float fade=smoothstep(1.2,-0.05,abs(q1.y));" +
    "col += mix(RED,EMBER,0.4)*(st1+st2+mist)*fade*uInt;" +
    "} else if(uVar < 1.5){" +
    "vec2 pd=p; pd.y+=uTime*0.05; float grains=pow(fbm(pd*7.0+1.7), 4.0)*2.2;" +
    "float fine=pow(noise(pd*23.0+uTime*0.12), 9.0)*1.8;" +
    "float dust=pow(fbm(p*3.0+vec2(0.0,uTime*0.05)), 2.5)*0.30;" +
    "float cone=smoothstep(1.15,-0.5, length(vec2(p.x*1.35, p.y+0.62)))*0.5;" +
    "col += mix(RED, vec3(1.0,0.5,0.25), 0.5)*(grains+fine+dust)*0.55*uInt;" +
    "col += vec3(1.0,0.82,0.62)*cone*0.16*uInt;" +
    "} else if(uVar < 2.5){" +
    "float w=fbm(vec2(p.x*1.6, p.y*2.2 - uTime*0.18));" +
    "float bands=pow(0.5+0.5*sin(p.y*7.0+w*5.0 - uTime*0.5), 4.0);" +
    "float flow=pow(fbm(vec2(p.x*1.2+uTime*0.05, p.y*1.4-uTime*0.12)), 2.0);" +
    "float heat=smoothstep(0.95,-0.35,p.y);" +
    "col += mix(EMBER,RED,0.3)*(bands*0.65+flow*0.5)*heat*uInt;" +
    "} else if(uVar < 3.5){" +
    "vec2 sp=p; sp.y+=uTime*0.22; float cells=0.0;" +
    "for(int i=0;i<3;i++){ float fi=float(i); vec2 g=sp*(6.0+fi*5.5)+fi*13.7;" +
    "vec2 id=floor(g); vec2 f=fract(g); float h=hash(id+fi*7.0);" +
    "float tw=0.5+0.5*sin(uTime*(3.0+h*6.0)+h*30.0); float d=length(f-0.5);" +
    "cells += smoothstep(0.34,0.0,d)*step(0.83,h)*tw*(1.0-fi*0.25); }" +
    "float emb=pow(fbm(p*4.0+vec2(0.0,uTime*0.1)), 3.0)*0.25;" +
    "col += mix(EMBER, vec3(1.0,0.8,0.3), 0.4)*(cells*1.5+emb)*uInt;" +
    "} else if(uVar < 4.5){" +
    "float m1=pow(fbm(p*1.8+vec2(uTime*0.04,uTime*0.02)), 2.2);" +
    "float m2=pow(fbm(p*3.2-vec2(uTime*0.03,0.0)), 3.0)*0.6;" +
    "float plume=smoothstep(1.35,-0.25, length(p*vec2(0.8,1.1)));" +
    "col += mix(RED,EMBER,0.35)*(m1+m2)*plume*0.95*uInt;" +
    "} else {" +
    "float colsx=fbm(vec2(p.x*9.0, p.x*2.0));" +
    "float drip=pow(0.5+0.5*sin(p.x*26.0+colsx*8.0), 9.0);" +
    "float flow=fract(p.y*0.6 - uTime*0.12 + fbm(vec2(p.x*8.0,0.0))*1.5);" +
    "float gloss=smoothstep(0.0,0.25,flow)*smoothstep(1.0,0.4,flow);" +
    "float sheen=pow(fbm(vec2(p.x*5.0, p.y*1.2+uTime*0.05)), 2.0)*0.3;" +
    "col += mix(RED, vec3(1.0,0.15,0.1), 0.4)*(drip*gloss*1.35+sheen)*uInt; }" +
    "float vig=smoothstep(1.45,0.2,length(p)); col *= mix(0.78,1.05,vig);" +
    "col = col/(col+0.8); col = pow(col, vec3(0.86)); float a = 1.0;" +
    "if(uFade > 0.5){ float yb = gl_FragCoord.y/uRes.y; a = smoothstep(0.0, 0.30, yb); }" +
    "gl_FragColor = vec4(col*a, a); }";

  function hexToRgb(hex) {
    var h = (hex || "#ff0000").replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(h, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(gl, frag) {
    var prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return prog;
  }
  function num(v, d) { var n = parseFloat(v); return isNaN(n) ? d : n; }

  function startHero(canvas) {
    var gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    if (!gl) return null;
    var prog = program(gl, HERO_FRAG);
    var U = {
      res: gl.getUniformLocation(prog, "uRes"), time: gl.getUniformLocation(prog, "uTime"),
      int: gl.getUniformLocation(prog, "uInt"), mode: gl.getUniformLocation(prog, "uMode"),
      accent: gl.getUniformLocation(prog, "uAccent"), center: gl.getUniformLocation(prog, "uCenter"),
    };
    var accentAttr = canvas.getAttribute("data-accent");
    var opts = {
      mode: num(canvas.getAttribute("data-mode"), 0) | 0,
      intensity: num(canvas.getAttribute("data-intensity"), 0.3),
      speed: num(canvas.getAttribute("data-speed"), 1.85),
      accent: accentAttr ? hexToRgb(accentAttr) : [1, 0, 0],
      center: [num(canvas.getAttribute("data-cx"), 0.5), num(canvas.getAttribute("data-cy"), 0.5)],
    };
    var W = 1, H = 1;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var r = canvas.getBoundingClientRect();
      W = Math.max(1, Math.floor((r.width || canvas.clientWidth || 1) * dpr));
      H = Math.max(1, Math.floor((r.height || canvas.clientHeight || 1) * dpr));
      canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H);
    }
    var ro = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(canvas); else window.addEventListener("resize", resize);
    resize();
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var start = performance.now(), raf = 0;
    function frame(now) {
      var t = reduce ? 8.0 : ((now - start) / 1000) * opts.speed;
      gl.uniform2f(U.res, W, H); gl.uniform1f(U.time, t); gl.uniform1f(U.int, opts.intensity);
      gl.uniform1i(U.mode, opts.mode | 0);
      gl.uniform3f(U.accent, opts.accent[0], opts.accent[1], opts.accent[2]);
      gl.uniform2f(U.center, opts.center[0], opts.center[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    frame(start);
    return { destroy: function () { cancelAnimationFrame(raf); if (ro) ro.disconnect(); else window.removeEventListener("resize", resize); } };
  }

  function startSpray(canvas) {
    var gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true });
    if (!gl) return null;
    var prog = program(gl, SPRAY_FRAG);
    var U = {
      res: gl.getUniformLocation(prog, "uRes"), time: gl.getUniformLocation(prog, "uTime"),
      int: gl.getUniformLocation(prog, "uInt"), fade: gl.getUniformLocation(prog, "uFade"),
      var: gl.getUniformLocation(prog, "uVar"),
    };
    var opts = {
      intensity: num(canvas.getAttribute("data-intensity"), 1.1),
      speed: num(canvas.getAttribute("data-speed"), 1.0),
      fade: num(canvas.getAttribute("data-fade"), 0),
      variant: num(canvas.getAttribute("data-variant"), 0),
    };
    var W = 1, H = 1;
    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var r = canvas.getBoundingClientRect();
      W = Math.max(1, Math.floor((r.width || 1) * dpr));
      H = Math.max(1, Math.floor((r.height || 1) * dpr));
      canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H);
    }
    var ro = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    if (ro) ro.observe(canvas); else window.addEventListener("resize", resize);
    resize();
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var start = performance.now(), raf = 0;
    function frame(now) {
      var t = reduce ? 6.0 : ((now - start) / 1000) * opts.speed;
      gl.uniform2f(U.res, W, H); gl.uniform1f(U.time, t); gl.uniform1f(U.int, opts.intensity);
      gl.uniform1f(U.fade, opts.fade); gl.uniform1f(U.var, opts.variant);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    frame(start);
    return { destroy: function () { cancelAnimationFrame(raf); if (ro) ro.disconnect(); else window.removeEventListener("resize", resize); } };
  }

  // Start pojedynczego canvasa. Rysujemy od razu na docelowej przezroczystości
  // (z CSS) — BEZ fade z opacity 0, żeby nie było „ciemne tło → później shader".
  function startOne(c) {
    if (!c || c.__shaderStarted) return;
    c.__shaderStarted = true;
    var type = c.getAttribute("data-shader");
    c.__shaderCtrl = type === "spray" ? startSpray(c) : startHero(c);
  }

  function boot() {
    var list = document.querySelectorAll("canvas[data-shader]");
    for (var i = 0; i < list.length; i++) startOne(list[i]);
  }

  window.__bootShaders = boot;

  // Kluczowe dla „shader od pierwszej klatki": inicjujemy canvas w momencie,
  // gdy parser HTML wstawia go do DOM — zanim przeglądarka odmaluje tę sekcję.
  // MutationObserver łapie też canvasy dorysowane przez React w nawigacji SPA.
  if (typeof MutationObserver !== "undefined") {
    var mo = new MutationObserver(function (muts) {
      for (var m = 0; m < muts.length; m++) {
        var nodes = muts[m].addedNodes;
        for (var n = 0; n < nodes.length; n++) {
          var el = nodes[n];
          if (!el || el.nodeType !== 1) continue;
          if (el.tagName === "CANVAS" && el.hasAttribute("data-shader")) startOne(el);
          else if (el.querySelectorAll) {
            var inner = el.querySelectorAll("canvas[data-shader]");
            for (var q = 0; q < inner.length; q++) startOne(inner[q]);
          }
        }
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  // Natychmiastowy skan tego, co już sparsowane, + fallback po DOMContentLoaded.
  boot();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
})();
