// Runs in <head>, before the page shows:
// 1) the visitor's accessibility settings (dark mode, text size, contrast...) are applied right away,
//    so the page never flashes in the wrong look; main.js runs the menu and calls abA11y.set();
// 2) intro animations start when the page is actually shown (not while it is prerendered in the background),
//    and Acasă ⇄ Despre (Home ⇄ About) navigations get their own "scroll" transitions.
(function (d) {
  var html = d.documentElement;
  window.abA11y = (function () {
    var KEY = 'ab-a11y';
    var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    var s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { s = {}; }
    var flag = function (name, on) {
      if (on) html.setAttribute('data-' + name, '');
      else html.removeAttribute('data-' + name);
    };
    var apply = function () {
      flag('dark', s.theme === 'dark' || (s.theme === 'auto' && !!mq && mq.matches));
      if (s.text === '2' || s.text === '3') html.setAttribute('data-text', s.text);
      else html.removeAttribute('data-text');
      flag('contrast', !!s.contrast);
      flag('motion', !!s.motion); // "stop animations"
      flag('links', !!s.links);
      flag('spacing', !!s.spacing);
    };
    apply();
    if (mq && mq.addEventListener) mq.addEventListener('change', apply);
    return {
      get: function () { return s; },
      set: function (key, value) {
        s[key] = value;
        try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
        apply();
      },
      reset: function () {
        s = {};
        try { localStorage.removeItem(KEY); } catch (e) {}
        apply();
      },
      // the visitor asked for no motion, here or in the device settings
      still: function () {
        return !!s.motion || (!!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      },
    };
  })();

  var show = function () { html.classList.add('revealed'); };
  if (d.prerendering) d.addEventListener('prerenderingchange', show, { once: true });
  else show();
  addEventListener('pagereveal', function (e) {
    var a = window.navigation && navigation.activation;
    var from = a && a.from && a.from.url ? new URL(a.from.url).pathname : '';
    // clean addresses (/despre) on the live site, /despre.html in a local preview
    var clean = function (p) { return p.replace(/\.html$/, '').replace(/\/index$/, '/'); };
    var home = function (p) { var c = clean(p); return c === '/' || c === '/en'; };
    var about = function (p) { var c = clean(p); return c === '/despre' || c === '/en/about'; };
    if (!e.viewTransition) return;
    if (home(from) && about(location.pathname)) e.viewTransition.types.add('to-about');
    if (about(from) && home(location.pathname)) {
      e.viewTransition.types.add('to-landing');
      html.classList.add('no-intro');
    }
  });
})(document);
