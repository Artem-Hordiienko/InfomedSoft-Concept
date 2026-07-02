/* ==========================================================================
   InterClinic — premium choreography
   preloader · lenis smooth scroll · custom cursor · split-text reveals ·
   marquee · horizontal pin · counters · magnetic buttons · ECG draw ·
   i18n (PL/EN)
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasHover = window.matchMedia("(hover: hover)").matches;
  if (reduceMotion) document.documentElement.classList.add("no-anim");

  /* ============================== i18n ============================== */
  var dict = window.I18N || {};

  function applyLang(lang) {
    var t = dict[lang];
    if (!t) return;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!(key in t)) return;
      if (key === "meta.title") { document.title = t[key]; return; }
      if (key === "meta.desc") {
        var m = document.querySelector('meta[name="description"]');
        if (m) m.setAttribute("content", t[key]);
        return;
      }
      el.textContent = t[key];
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
    try { localStorage.setItem("lang", lang); } catch (e) {}
    /* re-split headlines after text swap; show instantly */
    splitAll(true);
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  var savedLang = "pl";
  try { savedLang = localStorage.getItem("lang") || "pl"; } catch (e) {}

  document.querySelectorAll(".lang-switch button").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); });
  });

  /* ============================== split text ============================== */
  function splitEl(el, instant) {
    var target = el.classList.contains("split-chars") ? el : el.querySelector(".split-chars");
    if (!target) return;
    var text = target.textContent;
    target.textContent = "";
    text.split(/(\s+)/).forEach(function (word) {
      if (/^\s+$/.test(word)) { target.appendChild(document.createTextNode(" ")); return; }
      var wd = document.createElement("span");
      wd.className = "wd";
      for (var i = 0; i < word.length; i++) {
        var ch = document.createElement("span");
        ch.className = "ch";
        ch.textContent = word[i];
        wd.appendChild(ch);
      }
      target.appendChild(wd);
    });
    if (instant) target.classList.add("done");
  }

  function splitAll(instant) {
    document.querySelectorAll(".split-chars").forEach(function (el) {
      el.classList.remove("done");
      splitEl(el, instant);
    });
  }

  /* set initial language + first split (hidden chars, ready to animate) */
  applyLangText(savedLang);
  function applyLangText(lang) {
    /* text-only pass without resplit (used before GSAP boots) */
    var t = dict[lang];
    if (!t) return;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (!(key in t)) return;
      if (key === "meta.title") { document.title = t[key]; return; }
      if (key === "meta.desc") { return; }
      el.textContent = t[key];
    });
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });
  }
  splitAll(reduceMotion);

  /* ============================== mobile nav ============================== */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        links.classList.remove("open");
      });
    });
  }

  if (!window.gsap) { finishPreloaderInstant(); return; }
  gsap.registerPlugin(ScrollTrigger);

  /* ============================== lenis smooth scroll ============================== */
  var lenis = null;
  if (!reduceMotion && window.Lenis) {
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    /* anchor links через lenis */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        var target = id.length > 1 && document.querySelector(id);
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -70 }); }
      });
    });
  }

  /* ============================== preloader ============================== */
  var pre = document.getElementById("preloader");
  var preCount = document.getElementById("preCount");

  function heroIntro() {
    var heroChars = document.querySelectorAll(".hero-title .ch");
    var tl = gsap.timeline();
    tl.to(heroChars, { y: 0, opacity: 1, duration: 0.9, stagger: 0.022, ease: "power4.out" }, 0)
      .add(function () {
        document.querySelectorAll(".hero-title .split-chars").forEach(function (s) { s.classList.add("done"); });
      })
      .fromTo(".hero-eyebrow", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7 }, 0.15)
      .fromTo(".hero-lead, .hero-cta", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.4)
      .to("#ecgPath", { strokeDashoffset: 0, duration: 2.4, ease: "power2.inOut" }, 0.3)
      .fromTo(".hero-stats > *", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 0.8);
  }

  function finishPreloaderInstant() {
    if (pre) pre.classList.add("done");
    document.documentElement.classList.add("no-anim");
    document.querySelectorAll(".split-chars").forEach(function (s) { s.classList.add("done"); });
  }

  if (reduceMotion || !pre) {
    finishPreloaderInstant();
  } else {
    if (lenis) lenis.stop();
    var cnt = { v: 0 };
    gsap.to(cnt, {
      v: 100, duration: 1.15, ease: "power2.inOut",
      onUpdate: function () { preCount.textContent = Math.round(cnt.v); },
      onComplete: function () {
        pre.classList.add("done");
        if (lenis) lenis.start();
        heroIntro();
      }
    });
  }

  /* ============================== custom cursor ============================== */
  if (hasHover && !reduceMotion) {
    var cur = document.getElementById("cursor");
    var dot = document.getElementById("cursorDot");
    var xTo = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3.out" });
    var yTo = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3.out" });
    var xd = gsap.quickTo(dot, "x", { duration: 0.08 });
    var yd = gsap.quickTo(dot, "y", { duration: 0.08 });
    window.addEventListener("mousemove", function (e) {
      document.body.classList.add("has-cursor");
      xTo(e.clientX); yTo(e.clientY); xd(e.clientX); yd(e.clientY);
    }, { passive: true });
    document.addEventListener("mouseover", function (e) {
      if (e.target.closest("[data-hover], a, button")) cur.classList.add("is-hover");
    });
    document.addEventListener("mouseout", function (e) {
      if (e.target.closest("[data-hover], a, button")) cur.classList.remove("is-hover");
    });
  }

  /* ============================== header behavior ============================== */
  var header = document.getElementById("header");
  var lastY = 0;
  ScrollTrigger.create({
    onUpdate: function (self) {
      var y = self.scroll();
      header.classList.toggle("scrolled", y > 20);
      if (y > 400 && y > lastY + 4 && !links.classList.contains("open")) header.classList.add("hidden");
      else if (y < lastY - 4) header.classList.remove("hidden");
      lastY = y;
    }
  });

  /* scroll progress bar */
  gsap.to("#scrollBar", {
    scaleX: 1, ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 0.3 }
  });

  if (reduceMotion) return;

  /* ============================== hero particle field ============================== */
  var heroCanvas = document.getElementById("heroCanvas");
  if (heroCanvas) {
    var ctx = heroCanvas.getContext("2d");
    var W, H, parts = [];
    var PCOUNT = window.innerWidth < 768 ? 42 : 100;
    function sizeHero() {
      var r = heroCanvas.parentElement.getBoundingClientRect();
      W = heroCanvas.width = r.width; H = heroCanvas.height = r.height;
    }
    window.addEventListener("resize", sizeHero);
    sizeHero();
    for (var i = 0; i < PCOUNT; i++) {
      parts.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 1.8 + 0.5,
        vx: (Math.random() - 0.5) * 0.22, vy: -Math.random() * 0.3 - 0.06,
        o: Math.random() * 0.4 + 0.1, ph: Math.random() * 6.28
      });
    }
    var mx = -1e4, my = -1e4;
    window.addEventListener("mousemove", function (e) {
      var r = heroCanvas.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
    }, { passive: true });
    var heroVis = true;
    new IntersectionObserver(function (en) { heroVis = en[0].isIntersecting; }).observe(heroCanvas);
    (function loop(t) {
      requestAnimationFrame(loop);
      if (!heroVis) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
        var dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 24000) {
          ctx.strokeStyle = "rgba(52,205,211," + (0.3 * (1 - d2 / 24000)) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my); ctx.stroke();
        }
        var tw = 0.7 + 0.3 * Math.sin(t / 800 + p.ph);
        ctx.fillStyle = "rgba(140,220,230," + p.o * tw + ")";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    })(0);
  }

  /* ============================== split headings on scroll ============================== */
  document.querySelectorAll(".sec-title.split-chars, .bigcta-title.split-chars").forEach(function (el) {
    var chars = el.querySelectorAll(".ch");
    if (!chars.length) return;
    gsap.to(chars, {
      y: 0, opacity: 1, duration: 0.8, stagger: 0.014, ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
      onComplete: function () { el.classList.add("done"); }
    });
  });

  /* eyebrow indexes fade */
  gsap.utils.toArray(".sec-index").forEach(function (el) {
    gsap.fromTo(el, { opacity: 0, x: -18 }, {
      opacity: 1, x: 0, duration: 0.7,
      scrollTrigger: { trigger: el, start: "top 90%", once: true }
    });
  });

  /* ============================== generic reveals ============================== */
  ScrollTrigger.batch(".reveal-up", {
    start: "top 88%",
    once: true,
    onEnter: function (batch) {
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out" });
    }
  });

  gsap.utils.toArray(".reveal-clip").forEach(function (el) {
    gsap.to(el, {
      clipPath: "inset(0% 0% 0% 0% round 28px)", opacity: 1, duration: 1.1, ease: "power3.inOut",
      scrollTrigger: { trigger: el, start: "top 82%", once: true }
    });
  });

  /* ============================== marquee ============================== */
  document.querySelectorAll(".marquee").forEach(function (mq) {
    var track = mq.querySelector(".marquee-track");
    track.innerHTML += track.innerHTML; /* duplicate for seamless loop */
    var rev = mq.classList.contains("reverse");
    var tween = gsap.fromTo(track,
      { xPercent: rev ? -50 : 0 },
      { xPercent: rev ? 0 : -50, ease: "none", duration: 30, repeat: -1 });
    /* speed up slightly while scrolling */
    ScrollTrigger.create({
      trigger: mq, start: "top bottom", end: "bottom top",
      onUpdate: function (self) { tween.timeScale(1 + Math.abs(self.getVelocity()) / 3500); }
    });
  });

  /* ============================== horizontal pin (why) ============================== */
  var mm = gsap.matchMedia();
  mm.add("(min-width: 881px)", function () {
    var track = document.getElementById("htrack");
    var dist = track.scrollWidth - window.innerWidth + 56;
    gsap.to(track, {
      x: -dist, ease: "none",
      scrollTrigger: {
        trigger: "#why", start: "top top", end: "+=" + dist,
        scrub: 0.8, pin: true, anticipatePin: 1, invalidateOnRefresh: true
      }
    });
    return function () {};
  });

  /* ============================== counters ============================== */
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 2, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: function () { el.textContent = Math.round(obj.v) + suffix; }
    });
  });

  /* ============================== stats ECG scrub ============================== */
  var statsEcg = document.getElementById("statsEcgPath");
  if (statsEcg) {
    gsap.to(statsEcg, {
      strokeDashoffset: 0, ease: "none",
      scrollTrigger: { trigger: "#stats", start: "top 90%", end: "bottom 40%", scrub: 0.6 }
    });
  }

  /* ============================== stats numbers parallax pop ============================== */
  gsap.utils.toArray(".stats .sb").forEach(function (el, i) {
    gsap.fromTo(el, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
      scrollTrigger: { trigger: "#stats", start: "top 75%", once: true },
      delay: i * 0.1
    });
  });

  /* ============================== offer media parallax ============================== */
  gsap.utils.toArray(".om-frame").forEach(function (el) {
    gsap.fromTo(el, { y: 50 }, {
      y: -50, ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 }
    });
    var num = el.querySelector(".om-num");
    if (num) {
      gsap.fromTo(num, { y: -40 }, {
        y: 60, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 }
      });
    }
  });

  /* ============================== orbit scale-in ============================== */
  var orbit = document.querySelector(".orbit");
  if (orbit) {
    gsap.fromTo(orbit, { scale: 0.8, opacity: 0 }, {
      scale: 1, opacity: 1, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: orbit, start: "top 80%", once: true }
    });
  }

  /* ============================== big CTA orb pulse ============================== */
  gsap.to(".bigcta-orb", {
    scale: 1.15, repeat: -1, yoyo: true, duration: 4, ease: "sine.inOut"
  });

  /* ============================== magnetic buttons ============================== */
  if (hasHover) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      var sx = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3.out" });
      var sy = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3.out" });
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        sx((e.clientX - r.left - r.width / 2) * 0.3);
        sy((e.clientY - r.top - r.height / 2) * 0.35);
      });
      btn.addEventListener("mouseleave", function () { sx(0); sy(0); });
    });
  }

  /* ============================== news cards glow follow ============================== */
  if (hasHover) {
    document.querySelectorAll(".news-card, .hcard").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.background =
          "radial-gradient(340px circle at " + (e.clientX - r.left) + "px " + (e.clientY - r.top) +
          "px, rgba(18,182,189,.09), rgba(255,255,255,.04) 55%)";
      });
      card.addEventListener("mouseleave", function () { card.style.background = ""; });
    });
  }
})();
