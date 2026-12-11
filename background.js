// Animated background: slowly drifting gold dust over
// the navy theme. Decorative only — it sits behind the
// content, ignores the mouse, and does not run for
// visitors who prefer reduced motion.
(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  var canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var dots = [];
  var width = 0;
  var height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    var count = Math.min(80, Math.floor((width * height) / 22000));
    dots = [];
    for (var i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -(0.05 + Math.random() * 0.18),
        alpha: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      d.x += d.vx;
      d.y += d.vy;
      if (d.y < -6) { d.y = height + 6; d.x = Math.random() * width; }
      if (d.x < -6) d.x = width + 6;
      if (d.x > width + 6) d.x = -6;

      var twinkle = 0.65 + 0.35 * Math.sin(time / 900 + d.phase);
      var a = d.alpha * twinkle;

      // Soft halo
      var glow = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 4);
      glow.addColorStop(0, "rgba(212, 175, 55, " + (a * 0.35).toFixed(3) + ")");
      glow.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 4, 0, Math.PI * 2);
      ctx.fill();

      // Core
      ctx.fillStyle = "rgba(232, 201, 106, " + a.toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  requestAnimationFrame(draw);
})();
