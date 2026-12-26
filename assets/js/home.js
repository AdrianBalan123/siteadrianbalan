// Prima pagină: citatul lui Adrian se umple cuvânt cu cuvânt, pe măsură ce derulezi.
// Cu animațiile oprite e plin de la început. Creierul și firele sunt în brain.js.
(function () {
  var still = window.abA11y ? window.abA11y.still() : window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
