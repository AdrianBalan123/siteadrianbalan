// Prima pagină:
// 1) firul din fundal: încurcat în dreptul cuvântului „simptom”, liniștit după „soluție”.
//    Când se deschide linia dintre ele, liniștea înaintează spre stânga; mouse-ul descurcă firele pe unde trece;
// 2) citatul lui Adrian se umple cuvânt cu cuvânt, pe măsură ce derulezi.
// Cu animațiile oprite: firul e un desen fix, iar citatul e plin de la început.
(function () {
  var root = document.documentElement;
  var still = window.abA11y ? window.abA11y.still() : window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the thread ---------- */
  var canvas = document.querySelector('.thread');
  var ctx = canvas && canvas.getContext && canvas.getContext('2d');
  if (ctx) {
    var W, H, tall, colors, raf = 0, visible = true, last = 0;
    var t0 = performance.now();
    var intro = !still && !root.classList.contains('no-intro');
    var mouse = { x: 0, y: 0, k: 0, on: false };

    // a small seeded random, so the tangle is the same drawing at every visit
    var seed = 11;
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    var LINES = 15;
    var lines = [];
    for (var i = 0; i < LINES; i++) {
      lines.push({
        a: 2.2 + rnd() * 2.4, b: 5 + rnd() * 5, c: 7 + rnd() * 6, // how often it turns
        pa: rnd() * 6.3, pb: rnd() * 6.3, pc: rnd() * 6.3,
        speed: 0.12 + rnd() * 0.16, reach: 0.55 + rnd() * 0.45,
      });
    }

    var core = document.querySelector('.core');
    var hole = { x: 0, y: 0, r: 0 };
    var paint = function () {
      var css = getComputedStyle(canvas);
      colors = [css.getPropertyValue('--thread-from').trim(), css.getPropertyValue('--thread-to').trim()];
    };
    var size = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // phones and upright tablets (same condition as in home.css): the words are stacked, so the thread runs from top to bottom
      // the threads fade out as they reach the brain, so the two drawings never tangle
      var c = canvas.getBoundingClientRect(), k = core.getBoundingClientRect(), z = c.width / W || 1;
      hole = { x: (k.left + k.width / 2 - c.left) / z, y: (k.top + k.height / 2 - c.top) / z, r: Math.min(k.width, k.height * 1.2) / z / 2 };
      tall = window.matchMedia('(max-width: 760px), (max-width: 900px) and (orientation: portrait)').matches;
    };
    var smooth = function (x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };

    var draw = function (now) {
      var t = (now - t0) / 1000;
      var open = intro ? smooth((t - 0.3) / 1.7) : 1;
      var from = 1.05 + (0.24 - 1.05) * open; // where the calm starts, along the thread
      var L = tall ? H : W, S = tall ? W : H;
      var step = tall ? 7 : 9;
      ctx.clearRect(0, 0, W, H);
      var g = tall ? ctx.createLinearGradient(0, 0, 0, H) : ctx.createLinearGradient(0, 0, W, 0);
      g.addColorStop(0, colors[0]);
      g.addColorStop(0.3, colors[0]);
      g.addColorStop(0.62, colors[1]);
      g.addColorStop(1, colors[1]);
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.25;
      ctx.lineJoin = 'round';
      mouse.k += ((mouse.on ? 1 : 0) - mouse.k) * 0.06;
      for (var i = 0; i < LINES; i++) {
        var n = lines[i], q = i / (LINES - 1);
        ctx.beginPath();
        for (var p = -40; p <= L + 40; p += step) {
          var u = p / L;
          var mess = 1 - smooth((u - from) / 0.36);
          var calmY = S * (0.1 + 0.74 * q) + Math.sin(u * 4.2 + q * 1.1 + t * 0.25) * S * 0.035;
          var x = p, y = calmY;
          if (mess > 0.001) {
            if (mouse.k > 0.01) {
              var d = tall ? Math.abs(p - mouse.y) : Math.hypot(p - mouse.x, (S * 0.45 - mouse.y) * 0.5);
              mess *= 1 - mouse.k * 0.9 * Math.exp(-(d * d) / 42000);
            }
            var drift = t * n.speed;
            var wild = S * 0.45 + (calmY - S * 0.45) * 0.5
              + Math.sin(u * n.a * 6.3 + n.pa + drift) * S * 0.17 * n.reach
              + Math.sin(u * n.b * 6.3 + n.pb - drift * 1.4) * S * 0.1 * n.reach;
            y = calmY + (wild - calmY) * mess;
            // pushing the points sideways as well is what makes the loops
            x = p + Math.sin(u * n.c * 6.3 + n.pc + drift) * 62 * n.reach * mess;
          }
          if (tall) ctx.lineTo(y, x);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      var h = ctx.createRadialGradient(hole.x, hole.y, hole.r * 0.55, hole.x, hole.y, hole.r);
      h.addColorStop(0, 'rgba(0, 0, 0, ' + 0.94 * open + ')');
      h.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = h;
      ctx.fillRect(hole.x - hole.r, hole.y - hole.r, hole.r * 2, hole.r * 2);
      ctx.globalCompositeOperation = 'source-over';
    };
    var loop = function (now) {
      raf = requestAnimationFrame(loop);
      // the intro runs at full speed; after it the slow drift is fine at 30 frames a second
      if (now - t0 > 2200 && !mouse.on && mouse.k < 0.02 && now - last < 32) return;
      last = now;
      draw(now);
    };
    var start = function () {
      cancelAnimationFrame(raf);
      if (still) draw(t0);
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    paint();
    size();
    start();
    var timer;
    window.addEventListener('resize', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { size(); start(); }, 120);
    });
    // light / dark, contrast: the colours come from the stylesheet
    new MutationObserver(function () { paint(); if (still) draw(t0); }).observe(root, { attributes: true, attributeFilter: ['data-dark', 'data-contrast'] });
    document.addEventListener('visibilitychange', start);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; start(); }).observe(canvas);
    }
    if (!still) {
      canvas.parentNode.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        var r = canvas.getBoundingClientRect();
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
        mouse.on = true;
      });
      canvas.parentNode.addEventListener('pointerleave', function () { mouse.on = false; });
    }
  }

  /* ---------- the belief ---------- */
  var text = document.querySelector('.belief-text');
  if (text && !still) {
    var ticking = false;
    var fill = function () {
      ticking = false;
      var r = text.getBoundingClientRect(), vh = window.innerHeight;
      // starts when the text enters from below, ends when its middle passes the middle of the screen
      var p = (vh * 0.88 - r.top) / (vh * 0.42 + r.height * 0.5);
      text.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(3));
    };
    fill();
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(fill); }
    }, { passive: true });
    window.addEventListener('resize', fill);
  }
})();
