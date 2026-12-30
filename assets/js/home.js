// Prima pagină: citatul lui Adrian se umple cuvânt cu cuvânt, pe măsură ce derulezi.
// Cu animațiile oprite e plin de la început. Creierul și firele sunt în brain.js.
(function () {
  var still = window.abA11y ? window.abA11y.still() : window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var text = document.querySelector('.belief-text');
  if (text && !still) {
    // the words follow the scroll with a short glide, so the steps of a mouse wheel do not show
    var words = Array.prototype.slice.call(text.querySelectorAll('span')), at = -1, goal = 0, raf = 0, last = 0;
    var glide = function (now) {
      var f = last ? Math.min(3, (now - last) / 16.667) : 1;
      last = now;
      at = at < 0 || Math.abs(goal - at) < 0.0005 ? goal : at + (goal - at) * (1 - Math.pow(0.86, f));
      words.forEach(function (w, i) {
        var o = Math.max(0.2, Math.min(1, 0.2 + (at * (words.length + 4) - i) / 4)).toFixed(2);
        if (w.o !== o) { w.o = o; w.style.opacity = o; }
      });
      raf = at === goal ? 0 : requestAnimationFrame(glide);
      if (!raf) last = 0;
    };
    var fill = function () {
      var r = text.getBoundingClientRect(), vh = window.innerHeight;
      // starts when the text enters from below, ends when its middle passes the middle of the screen
      var p = (vh * 0.88 - r.top) / (vh * 0.42 + r.height * 0.5);
      goal = Math.max(0, Math.min(1, p));
      if (!raf && goal !== at) raf = requestAnimationFrame(glide);
    };
    fill();
    window.addEventListener('scroll', fill, { passive: true });
    window.addEventListener('resize', fill);
  }
})();
