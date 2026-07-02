/* ==========================================================================
   Premium interactions: hero particle field, animated counters,
   3D tilt on cards, parallax accents (GSAP ScrollTrigger)
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- hero ambient particle field (2D canvas, cheap) ---------- */
  var heroCanvas = document.getElementById("heroCanvas");
  if (heroCanvas && !reduceMotion) {
    var ctx = heroCanvas.getContext("2d");
    var W, H, parts = [];
    var COUNT = window.innerWidth < 768 ? 40 : 90;

    function sizeHero() {
      var r = heroCanvas.parentElement.getBoundingClientRect();
      W = heroCanvas.width = r.width;
      H = heroCanvas.height = r.height;
    }
    window.addEventListener("resize", sizeHero);
    sizeHero();

    for (var i = 0; i < COUNT; i++) {
      parts.push({
        x: Math.random() * W, y: Math.random() * H,
        r: Math.random() * 2 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -Math.random() * 0.35 - 0.08,
        o: Math.random() * 0.5 + 0.15,
        pulse: Math.random() * Math.PI * 2
      });
    }
    var mouse = { x: -1e4, y: -1e4 };
    heroCanvas.parentElement.addEventListener("mousemove", function (e) {
      var r = heroCanvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    });

    var heroVisible = true;
    new IntersectionObserver(function (en) { heroVisible = en[0].isIntersecting; })
      .observe(heroCanvas);

    (function loop(t) {
      requestAnimationFrame(loop);
      if (!heroVisible) return;
      ctx.clearRect(0, 0, W, H);
      /* connective lines near mouse */
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
        if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
        var dx = p.x - mouse.x, dy = p.y - mouse.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < 22500) {
          ctx.strokeStyle = "rgba(184,241,244," + (0.35 * (1 - d2 / 22500)) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        var tw = 0.7 + 0.3 * Math.sin(t / 700 + p.pulse);
        ctx.fillStyle = "rgba(184,241,244," + p.o * tw + ")";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    })(0);
  }

  /* ---------- animated counters ---------- */
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var raw = el.getAttribute("data-count");
    var suffix = el.getAttribute("data-suffix") || "";
    var target = parseFloat(raw);
    if (reduceMotion) { el.textContent = raw + suffix; return; }
    var obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 1.8, ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: function () { el.textContent = Math.round(obj.v) + suffix; }
    });
  });

  /* ---------- 3D tilt on cards ---------- */
  if (!reduceMotion && window.matchMedia("(hover:hover)").matches) {
    document.querySelectorAll(".feature, .news-card, .int-chip").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 7;
        card.style.transform = "perspective(700px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  /* ---------- hero app-card parallax on mouse ---------- */
  var appCard = document.querySelector(".hero .app-card");
  var hero = document.querySelector(".hero");
  if (appCard && hero && !reduceMotion && window.matchMedia("(hover:hover)").matches) {
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - 0.5;
      var ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(appCard, { rotateY: -9 + nx * 7, rotateX: 3 - ny * 5, duration: 0.6, ease: "power2.out", transformPerspective: 1600 });
    });
  }

  /* ---------- section parallax accents ---------- */
  if (!reduceMotion) {
    gsap.utils.toArray(".p-media .media-frame").forEach(function (el) {
      gsap.fromTo(el, { y: 46 }, {
        y: -46, ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 }
      });
    });
  }
})();
