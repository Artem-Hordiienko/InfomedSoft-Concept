/* ==========================================================================
   Cinematic 3-act scroll story (Three.js + GSAP ScrollTrigger)
   Act 1: chaotic desk of paper forms (warm, jittery)
   Act 2: papers dissolve into flowing data streams (blue-teal glow)
   Act 3: particles snap into a clean dashboard grid (calm pull-back)
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canvas = document.getElementById("storyCanvas");
  var section = document.getElementById("story");
  if (!canvas || !section || !window.THREE || !window.gsap) return;
  if (reduceMotion) { section.classList.add("story-static"); return; }

  var isMobile = window.innerWidth < 768;
  var COUNT = isMobile ? 4200 : 9000;

  /* ---------- renderer / scene ---------- */
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);
  camera.position.set(0, 17, 42);

  function resize() {
    var w = section.clientWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener("resize", resize);
  resize();

  /* ---------- helpers ---------- */
  function rnd(a, b) { return a + Math.random() * (b - a); }

  /* Round-sprite texture */
  var spr = document.createElement("canvas");
  spr.width = spr.height = 64;
  var g = spr.getContext("2d");
  var grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.4, "rgba(255,255,255,.85)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  var sprite = new THREE.CanvasTexture(spr);

  /* ---------- ACT 1: scattered papers on a desk ---------- */
  /* particles fill ~34 randomly rotated paper rectangles lying near y=0 */
  var actA = new Float32Array(COUNT * 3);
  var colA = new Float32Array(COUNT * 3);
  var warm = [new THREE.Color("#f6e7c8"), new THREE.Color("#f2d9a6"), new THREE.Color("#e8c07d"), new THREE.Color("#fdf3dd")];
  (function () {
    var papers = [];
    for (var p = 0; p < 34; p++) {
      papers.push({
        x: rnd(-24, 24), z: rnd(-14, 14), y: rnd(0, 2.2),
        rot: rnd(0, Math.PI * 2), w: rnd(3.4, 5.2), h: rnd(4.6, 7)
      });
    }
    for (var i = 0; i < COUNT; i++) {
      var pp = papers[(Math.random() * papers.length) | 0];
      var lx = rnd(-pp.w / 2, pp.w / 2), lz = rnd(-pp.h / 2, pp.h / 2);
      var c = Math.cos(pp.rot), s = Math.sin(pp.rot);
      actA[i * 3] = pp.x + lx * c - lz * s;
      actA[i * 3 + 1] = pp.y + rnd(-0.12, 0.12);
      actA[i * 3 + 2] = pp.z + lx * s + lz * c;
      var wc = warm[(Math.random() * warm.length) | 0];
      colA[i * 3] = wc.r; colA[i * 3 + 1] = wc.g; colA[i * 3 + 2] = wc.b;
    }
  })();

  /* ---------- ACT 2: flowing data streams ---------- */
  /* particles along 26 sweeping bezier-ish streams rising through the air */
  var actB = new Float32Array(COUNT * 3);
  var colB = new Float32Array(COUNT * 3);
  var cool = [new THREE.Color("#34cdd3"), new THREE.Color("#4aa3f0"), new THREE.Color("#1e88e5"), new THREE.Color("#b8f1f4")];
  (function () {
    var streams = [];
    for (var sIdx = 0; sIdx < 26; sIdx++) {
      streams.push({
        x0: rnd(-26, 26), y0: rnd(-6, 2), z0: rnd(-10, 10),
        x1: rnd(-18, 18), y1: rnd(16, 30), z1: rnd(-6, 6),
        cx: rnd(-30, 30), cy: rnd(4, 18), cz: rnd(-16, 16),
        thick: rnd(0.3, 1.1)
      });
    }
    for (var i = 0; i < COUNT; i++) {
      var st = streams[(Math.random() * streams.length) | 0];
      var t = Math.random();
      var it = 1 - t;
      /* quadratic bezier */
      var bx = it * it * st.x0 + 2 * it * t * st.cx + t * t * st.x1;
      var by = it * it * st.y0 + 2 * it * t * st.cy + t * t * st.y1;
      var bz = it * it * st.z0 + 2 * it * t * st.cz + t * t * st.z1;
      actB[i * 3] = bx + rnd(-st.thick, st.thick);
      actB[i * 3 + 1] = by + rnd(-st.thick, st.thick);
      actB[i * 3 + 2] = bz + rnd(-st.thick, st.thick);
      var cc = cool[(Math.random() * cool.length) | 0];
      colB[i * 3] = cc.r; colB[i * 3 + 1] = cc.g; colB[i * 3 + 2] = cc.b;
    }
  })();

  /* ---------- ACT 3: clean dashboard grid ---------- */
  /* particles outline + fill a dashboard: sidebar, header, stat cards,
     calendar grid, patient-list rows — facing the camera */
  var actC = new Float32Array(COUNT * 3);
  var colC = new Float32Array(COUNT * 3);
  (function () {
    var ui = [new THREE.Color("#eaf3fc"), new THREE.Color("#b8f1f4"), new THREE.Color("#4aa3f0")];
    var accent = new THREE.Color("#12b6bd");
    var blocks = [
      /* x, y, w, h, density-weight, accent? */
      [-14, 4, 6, 22, 2, 0],                 /* sidebar */
      [0.5, 13, 21, 3.4, 2, 0],              /* header bar */
      [-6.5, 7.2, 6.4, 5.2, 2, 1],           /* stat card 1 */
      [0.5, 7.2, 6.4, 5.2, 2, 0],            /* stat card 2 */
      [7.5, 7.2, 6.4, 5.2, 2, 1],            /* stat card 3 */
      [-3, -0.6, 13.4, 8.6, 3, 0],           /* calendar */
      [7.2, -6.4, 20.8, 3, 1.4, 0],          /* patient row */
      [7.2, -2.6, 20.8, 3, 1.4, 0],          /* patient row */
      [14.4, 1.4, 6.4, 4.6, 2, 1],           /* chart card */
      [-3, -8.2, 13.4, 4.6, 1.6, 0]          /* footer widget */
    ];
    var totalW = 0;
    blocks.forEach(function (b) { totalW += b[2] * b[3] * b[4]; });
    var i = 0;
    blocks.forEach(function (b) {
      var n = Math.floor(COUNT * (b[2] * b[3] * b[4]) / totalW);
      for (var k = 0; k < n && i < COUNT; k++, i++) {
        var edge = Math.random() < 0.42; /* denser edges = crisp outlines */
        var x, y;
        if (edge) {
          if (Math.random() < 0.5) { x = Math.random() < 0.5 ? -b[2] / 2 : b[2] / 2; y = rnd(-b[3] / 2, b[3] / 2); }
          else { y = Math.random() < 0.5 ? -b[3] / 2 : b[3] / 2; x = rnd(-b[2] / 2, b[2] / 2); }
        } else { x = rnd(-b[2] / 2, b[2] / 2); y = rnd(-b[3] / 2, b[3] / 2); }
        actC[i * 3] = b[0] + x;
        actC[i * 3 + 1] = b[1] + y;
        actC[i * 3 + 2] = rnd(-0.3, 0.3);
        var uc = b[5] && !edge ? accent : ui[(Math.random() * ui.length) | 0];
        colC[i * 3] = uc.r; colC[i * 3 + 1] = uc.g; colC[i * 3 + 2] = uc.b;
      }
    });
    /* leftovers → sprinkle into calendar */
    for (; i < COUNT; i++) {
      actC[i * 3] = rnd(-9.7, 3.7);
      actC[i * 3 + 1] = rnd(-4.9, 3.7);
      actC[i * 3 + 2] = rnd(-0.3, 0.3);
      var lc = ui[(Math.random() * ui.length) | 0];
      colC[i * 3] = lc.r; colC[i * 3 + 1] = lc.g; colC[i * 3 + 2] = lc.b;
    }
  })();

  /* ---------- geometry / material ---------- */
  var positions = new Float32Array(actA);
  var colors = new Float32Array(colA);
  var seeds = new Float32Array(COUNT);
  for (var i = 0; i < COUNT; i++) seeds[i] = Math.random() * Math.PI * 2;

  var geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  var mat = new THREE.PointsMaterial({
    size: isMobile ? 0.34 : 0.28,
    map: sprite,
    vertexColors: true,
    transparent: true,
    opacity: 0.95,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  var points = new THREE.Points(geo, mat);
  scene.add(points);

  /* ---------- scroll-driven state ---------- */
  var state = { p: 0 }; /* 0..2 : A→B is 0..1, B→C is 1..2 */
  var camState = { x: 0, y: 17, z: 42, shake: 1 };

  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  var pos = geo.attributes.position.array;
  var col = geo.attributes.color.array;
  var clock = new THREE.Clock();
  var running = false;

  function render() {
    if (!running) return;
    var t = clock.getElapsedTime();
    var p = state.p;
    var m1 = ease(Math.min(Math.max(p, 0), 1));        /* A → B */
    var m2 = ease(Math.min(Math.max(p - 1, 0), 1));    /* B → C */

    for (var i = 0; i < COUNT; i++) {
      var i3 = i * 3;
      var sd = seeds[i];
      /* blend A→B→C */
      var x = actA[i3] + (actB[i3] - actA[i3]) * m1 + (actC[i3] - actB[i3]) * m2;
      var y = actA[i3 + 1] + (actB[i3 + 1] - actA[i3 + 1]) * m1 + (actC[i3 + 1] - actB[i3 + 1]) * m2;
      var z = actA[i3 + 2] + (actB[i3 + 2] - actA[i3 + 2]) * m1 + (actC[i3 + 2] - actB[i3 + 2]) * m2;

      /* act-dependent life: jitter in A, drift in B, near-still in C */
      var jitter = (1 - m1) * 0.06;
      var drift = m1 * (1 - m2);
      x += Math.sin(t * 2.1 + sd) * jitter + Math.sin(t * 0.7 + sd) * drift * 0.7;
      y += Math.cos(t * 1.7 + sd * 1.3) * jitter + (Math.sin(t * 0.9 + sd * 2) * 0.5 + t * 0.0) * drift;
      z += Math.sin(t * 1.3 + sd * 0.7) * jitter + Math.cos(t * 0.8 + sd) * drift * 0.5;

      pos[i3] = x; pos[i3 + 1] = y; pos[i3 + 2] = z;

      col[i3]     = colA[i3]     + (colB[i3]     - colA[i3])     * m1 + (colC[i3]     - colB[i3])     * m2;
      col[i3 + 1] = colA[i3 + 1] + (colB[i3 + 1] - colA[i3 + 1]) * m1 + (colC[i3 + 1] - colB[i3 + 1]) * m2;
      col[i3 + 2] = colA[i3 + 2] + (colB[i3 + 2] - colA[i3 + 2]) * m1 + (colC[i3 + 2] - colB[i3 + 2]) * m2;
    }
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;

    /* camera: shaky low angle → sweeping rise → calm pull-back */
    var shake = (1 - m1) * 0.35;
    camera.position.x = camState.x + Math.sin(t * 9.5) * shake;
    camera.position.y = camState.y + Math.cos(t * 8.2) * shake * 0.6;
    camera.position.z = camState.z;
    camera.lookAt(0, m1 * 10 - m2 * 8, 0);
    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }

  /* ---------- GSAP timeline ---------- */
  gsap.registerPlugin(ScrollTrigger);

  var acts = section.querySelectorAll(".story-act");

  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=320%",
      scrub: 0.7,
      pin: section.querySelector(".story-stage"),
      onToggle: function (self) {
        running = self.isActive;
        if (running) { clock.start(); requestAnimationFrame(render); }
      },
      onUpdate: function (self) {
        var p = self.progress;
        /* caption switching */
        acts.forEach(function (el, idx) {
          var lo = idx / 3, hi = (idx + 1) / 3;
          el.classList.toggle("active", p >= lo && p < (idx === 2 ? 1.01 : hi));
        });
      }
    }
  });

  /* morph A→B over first half, B→C over second half; camera keyframes */
  tl.to(state, { p: 1, duration: 1, ease: "none" }, 0)
    .to(state, { p: 2, duration: 1, ease: "none" }, 1)
    .to(camState, { y: 15, z: 38, duration: 1, ease: "none" }, 0)
    .to(camState, { y: 2, z: 54, duration: 1, ease: "none" }, 1);

  /* warm→cool page glow behind the canvas */
  tl.to("#storyGlow", { "--glow-a": 0, duration: 1, ease: "none" }, 0);
})();
