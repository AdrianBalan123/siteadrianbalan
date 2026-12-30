// Prima pagină, desenul din spatele cuvintelor: firele încurcate dinspre „simptom” intră în creier, iar din el
// pleacă firele liniștite spre „soluție”. Un singur desen, în spatele cuvintelor (.thread):
// ~900 de puncte (pe telefon ~500) pe suprafața unui creier (două emisfere, lob temporal, cerebel, trunchi cerebral), legate de vecinii
// lor, iar fiecare fir e prins de un punct și îl urmează când creierul se rotește.
// Semnale: vin pe un fir încurcat, trec prin creier din punct în punct și ies pe un fir liniștit.
// Tragere = rotire, click / atingere = rafală de semnale, lupă sub mouse. Static dacă vizitatorul a cerut mișcare redusă.
(function () {
  var box = document.querySelector('.brain'); // the place of the brain between the words; the drawing itself is on .thread
  var back = document.querySelector('.thread');
  if (!box || !back || !back.getContext) return;
  // still: no motion asked for, in the device settings or in the site's accessibility menu (early.js)
  var still = window.abA11y ? window.abA11y.still() : window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- shape ----------
  // x: left/right, y: up/down, z: front(+)/back(-)
  var nodes = [];
  var rand = Math.random;
  // a phone shows the brain about 200px wide: fewer points read better there and cost half the work
  var few = Math.min(window.innerWidth, window.innerHeight) < 600;
  var CORTEX = few ? 420 : 760, CEREBELLUM = few ? 70 : 110, STEM = few ? 26 : 40, NEAR = few ? 0.1 : 0.06;
  var push = function (x, y, z, kind) {
    nodes.push({ x: x, y: y, z: z, blush: rand() > 0.78, kind: kind });
  };
  var sphere = function () {
    var t = rand() * 2 * Math.PI, p = Math.acos(2 * rand() - 1);
    return { x: Math.sin(p) * Math.cos(t), y: Math.cos(p), z: Math.sin(p) * Math.sin(t), t: t, p: p };
  };

  // cerebrum: two hemispheres with a flat inner side, flatter underside, temporal lobe, folds
  for (var i = 0; i < CORTEX; i++) {
    var side = i % 2 ? 1 : -1;
    var d = sphere();
    if (d.x * side < -0.15 && rand() < 0.75) { i--; continue; } // few points on the hidden inner face
    var fold = 1 + 0.055 * Math.sin(d.t * 9 + d.p * 5) + 0.035 * Math.sin(d.p * 14 + d.t * 3);
    var x = d.x * 0.6 * fold, y = d.y * 0.68 * fold, z = d.z * 1.08 * fold;
    if (x * side < 0) x *= 0.25; // flat inner side along the midline
    if (y < -0.15) y *= 0.72; // flatter base
    // temporal lobe: low, toward the front-middle, bulging outward
    if (y < -0.05 && z > -0.35 && z < 0.55) {
      x *= 1.12;
      y -= 0.1;
    }
    // frontal lobe slightly taller than the back
    if (z > 0.4) y *= 1.06;
    push(x + side * 0.33, y + 0.12, z, 'cortex');
  }
  // cerebellum: under the back, with fine horizontal ridges
  for (var c = 0; c < CEREBELLUM; c++) {
    var e = sphere();
    var ridge = 1 + 0.06 * Math.sin(e.p * 22);
    push(e.x * 0.5 * ridge, -0.5 + e.y * 0.24 * ridge, -0.72 + e.z * 0.3 * ridge, 'cerebellum');
  }
  // brain stem: short tilted cylinder
  for (var s = 0; s < STEM; s++) {
    var a = rand() * 2 * Math.PI, h = rand();
    push(Math.cos(a) * 0.12, -0.42 - h * 0.5, -0.32 - h * 0.12 + Math.sin(a) * 0.12, 'stem');
  }

  // links: each point to its 3 nearest neighbours in 3D (stable while it turns)
  var edges = [];
  var neighbours = nodes.map(function () { return []; });
  var seen = {};
  nodes.forEach(function (n, i) {
    var best = [];
    for (var j = 0; j < nodes.length; j++) {
      if (j === i) continue;
      var dx = n.x - nodes[j].x, dy = n.y - nodes[j].y, dz = n.z - nodes[j].z;
      var d2 = dx * dx + dy * dy + dz * dz;
      if (best.length < 3 || d2 < best[best.length - 1].d) {
        if (best.length === 3) best.pop();
        var at = best.length;
        while (at && best[at - 1].d > d2) at--;
        best.splice(at, 0, { j: j, d: d2 });
      }
    }
    best.forEach(function (b) {
      var key = i < b.j ? i + '-' + b.j : b.j + '-' + i;
      if (seen[key] || b.d > NEAR) return;
      seen[key] = 1;
      edges.push([i, b.j]);
      neighbours[i].push(b.j);
      neighbours[b.j].push(i);
    });
  });

  // every piece is tied to the rest, so a signal can cross the whole brain
  (function () {
    var group = new Array(nodes.length), groups = [];
    nodes.forEach(function (_, i) {
      if (group[i] !== undefined) return;
      var id = groups.length, list = [i];
      group[i] = id;
      for (var q = 0; q < list.length; q++) neighbours[list[q]].forEach(function (j) { if (group[j] === undefined) { group[j] = id; list.push(j); } });
      groups.push(list);
    });
    groups.sort(function (a, b) { return b.length - a.length; });
    var joined = groups.shift() || [];
    groups.forEach(function (list) {
      var bd = Infinity, a = 0, b = 0;
      list.forEach(function (i) {
        joined.forEach(function (j) {
          var dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y, dz = nodes[i].z - nodes[j].z, d = dx * dx + dy * dy + dz * dz;
          if (d < bd) { bd = d; a = i; b = j; }
        });
      });
      edges.push([a, b]);
      neighbours[a].push(b);
      neighbours[b].push(a);
      joined = joined.concat(list);
    });
  })();
  // the shortest way from one point to another, along the links
  var route = function (from, to) {
    var prev = new Array(nodes.length), list = [from];
    prev[from] = from;
    for (var q = 0; q < list.length && prev[to] === undefined; q++) {
      neighbours[list[q]].forEach(function (j) { if (prev[j] === undefined) { prev[j] = list[q]; list.push(j); } });
    }
    var path = [to];
    while (path[path.length - 1] !== from) path.push(prev[path[path.length - 1]]);
    return path.reverse();
  };

  // ---------- the threads ----------
  // Tangled threads come from "simptom" and end in points of the brain; calm ones start from its other side and
  // go on past "soluție". Their ends are the points themselves, so they follow the brain however it turns.
  // Everything here is measured along the way (main: left to right, or top to bottom on phones) and across it.
  var wordFrom = document.querySelector('.stage-from'), wordTo = document.querySelector('.stage-to');
  var goal = document.querySelector('.opening-actions .btn-primary'), words = document.querySelector('.opening-text');
  var LINES = 13, SPREAD = 1.15; // threads on each side; how far round the brain they reach (radians)
  var seed = 11; // a small seeded random, so the tangle is the same drawing at every visit
  var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  var threads = [];
  [-1, 1].forEach(function (dir) {
    for (var i = 0; i < LINES; i++) {
      var q = i / (LINES - 1), a = (q - 0.5) * 2 * SPREAD;
      threads.push({
        dir: dir, q: q, m: dir * Math.cos(a), c: Math.sin(a), // the direction it meets the brain from
        fa: 2.2 + rnd() * 2.4, fb: 5 + rnd() * 5, fc: 7 + rnd() * 6, // how often it turns
        pa: rnd() * 6.3, pb: rnd() * 6.3, pc: rnd() * 6.3,
        speed: 0.12 + rnd() * 0.16, reach: 0.55 + rnd() * 0.45,
        node: -1, old: -1, move: 1, pts: [],
      });
    }
  });

  // ---------- drawing ----------
  // Everything is drawn by the graphics card (WebGL): the script only works out where the points are, and the card
  // makes the curves, so the movement keeps up with the screen, phones included. Three kinds of shapes:
  // threads (a smooth curve led by a row of points), links (straight) and round dots.
  var INK = { rose: 2, from: 3, to: 4 }; // 0..1 goes from deep rose to sage; the rest are colours of their own
  var gl = back.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  var many = gl && gl.getExtension('ANGLE_instanced_arrays');
  if (!many) still = true; // no graphics card at hand: a fixed drawing (see plain, below)
  var TMAX = 2400, LMAX = 2400, DMAX = 1600; // room for points of threads (4 numbers each), links (9) and dots (5)
  var tv = new Float32Array(TMAX * 4), lv = new Float32Array(LMAX * 9), dv = new Float32Array(DMAX * 5), tn = 0, ln = 0, dn = 0;
  var THIN = 0.65; // half the width of a thread
  var pen = null, dpr = 1;
  var program = function (names, vs, fs) {
    var p = gl.createProgram();
    var head = 'uniform vec2 size;uniform float dpr;uniform vec4 inks[5];varying vec4 col;' +
      'vec4 place(vec2 p){return vec4(p.x/size.x*2.-1.,1.-p.y/size.y*2.,0.,1.);}' +
      'vec4 ink(float c){return c<1.5?mix(inks[0],inks[1],clamp(c,0.,1.)):c<2.5?inks[2]:c<3.5?inks[3]:inks[4];}';
    [[gl.VERTEX_SHADER, head + vs], [gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 col;' + fs]].forEach(function (s) {
      var o = gl.createShader(s[0]);
      gl.shaderSource(o, s[1]);
      gl.compileShader(o);
      gl.attachShader(p, o);
    });
    Object.keys(names).forEach(function (n) { gl.bindAttribLocation(p, names[n], n); });
    gl.linkProgram(p);
    return { p: p, size: gl.getUniformLocation(p, 'size'), dpr: gl.getUniformLocation(p, 'dpr'), inks: gl.getUniformLocation(p, 'inks') };
  };
  var setup = function () {
    var soft = 'varying vec2 edge;void main(){gl_FragColor=col*clamp(edge.y-abs(edge.x)+.5,0.,1.);}';
    pen = {
      // corner: how far along the piece (0..1) and on which side; p0..p3: four points in a row, the curve (a cubic
      // B-spline) is drawn between the middle two. x, y, strength (below 0: not drawn), colour
      thread: program({ corner: 0, p0: 1, p1: 2, p2: 3, p3: 4 }, 'attribute vec2 corner;attribute vec4 p0,p1,p2,p3;varying vec2 edge;void main(){' +
        'float t=corner.x,s=1.-t,w=' + THIN + '+1./dpr;' +
        'vec2 q=(p0.xy*s*s*s+p1.xy*(3.*t*t*t-6.*t*t+4.)+p2.xy*(3.*s*s*s-6.*s*s+4.)+p3.xy*t*t*t)/6.;' +
        'vec2 d=-p0.xy*s*s+p1.xy*(3.*t*t-4.*t)+p2.xy*(4.*s-3.*s*s)+p3.xy*t*t;' +
        'vec2 n=vec2(-d.y,d.x)/max(length(d),.0001);' +
        'gl_Position=p1.z<0.||p2.z<0.?vec4(2.,2.,0.,1.):place(q+n*w*corner.y);' +
        'col=ink(p1.w)*mix(p1.z,p2.z,t);edge=vec2(w*corner.y,' + THIN + ')*dpr;}', soft),
      // ends: x, y of both; look: colour at each, strength at each; h: half the width
      link: program({ corner: 0, ends: 1, look: 2, h: 3 }, 'attribute vec2 corner;attribute vec4 ends,look;attribute float h;varying vec2 edge;void main(){' +
        'vec2 d=ends.zw-ends.xy;vec2 n=vec2(-d.y,d.x)/max(length(d),.0001);float w=h+1./dpr;' +
        'gl_Position=place(mix(ends.xy,ends.zw,corner.x)+n*w*corner.y);' +
        'col=mix(ink(look.x)*look.z,ink(look.y)*look.w,corner.x);edge=vec2(w*corner.y,h)*dpr;}', soft),
      // look: radius, colour, strength
      dot: program({ at: 0, dab: 5 }, 'attribute vec2 at;attribute vec3 dab;varying float r;void main(){gl_Position=place(at);r=dab.x*dpr;gl_PointSize=2.*r+2.;col=ink(dab.y)*dab.z;}',
        'varying float r;void main(){float d=length(gl_PointCoord-.5)*(2.*r+2.);gl_FragColor=col*clamp(r-d+.5,0.,1.);}'),
      corners: gl.createBuffer(), tb: gl.createBuffer(), lb: gl.createBuffer(), db: gl.createBuffer(),
    };
    gl.bindBuffer(gl.ARRAY_BUFFER, pen.corners);
    // a piece of a thread bends in four steps; a link is one step (the last four)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, -1, 0, 1, 0.25, -1, 0.25, 1, 0.5, -1, 0.5, 1, 0.75, -1, 0.75, 1, 1, -1, 1, 1, 0, -1, 0, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (var i = 0; i < 6; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 2, gl.FLOAT, false, 0, 0); // none may be left without a buffer
      many.vertexAttribDivisorANGLE(i, i > 0 && i < 5 ? 1 : 0);
    }
  };
  var line = function (ax, ay, bx, by, h, ca, cb, aa, ab) {
    if (ln >= LMAX || (aa < 0.004 && ab < 0.004)) return;
    var o = ln++ * 9;
    lv[o] = ax; lv[o + 1] = ay; lv[o + 2] = bx; lv[o + 3] = by; lv[o + 4] = ca; lv[o + 5] = cb; lv[o + 6] = aa; lv[o + 7] = ab; lv[o + 8] = h;
  };
  var dot = function (x, y, r, c, a) {
    if (dn >= DMAX || a < 0.004) return;
    var o = dn++ * 5;
    dv[o] = x; dv[o + 1] = y; dv[o + 2] = r; dv[o + 3] = c; dv[o + 4] = a;
  };
  // a smooth line led by a row of points; one more point is added beyond each end, so it starts and stops exactly there
  var ribbon = function (p, n, c, alpha) {
    if (tn + n + 2 > TMAX) return;
    var o = tn * 4, e = n * 2 - 2;
    tn += n + 2;
    tv[o] = 2 * p[0] - p[2]; tv[o + 1] = 2 * p[1] - p[3]; tv[o + 2] = -1; tv[o + 3] = c;
    for (var i = 0; i <= e; i += 2) {
      o += 4;
      tv[o] = p[i]; tv[o + 1] = p[i + 1]; tv[o + 2] = alpha * fade(p[i + 1]); tv[o + 3] = c;
    }
    tv[o + 4] = 2 * p[e] - p[e - 2]; tv[o + 5] = 2 * p[e + 1] - p[e - 1]; tv[o + 6] = -1; tv[o + 7] = c;
  };
  var use = function (P) {
    gl.useProgram(P.p);
    gl.uniform2f(P.size, BW, BH);
    gl.uniform1f(P.dpr, dpr);
    gl.uniform4fv(P.inks, inks);
  };
  var corners = function (from) {
    gl.bindBuffer(gl.ARRAY_BUFFER, pen.corners);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, from * 8);
  };
  var showLinks = function (from, to) {
    if (to <= from) return;
    use(pen.link);
    corners(10);
    gl.bindBuffer(gl.ARRAY_BUFFER, pen.lb);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 36, from * 36);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 36, from * 36 + 16);
    gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 36, from * 36 + 32);
    many.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 4, to - from);
  };
  var showDots = function (from, to) {
    if (to <= from) return;
    use(pen.dot);
    gl.bindBuffer(gl.ARRAY_BUFFER, pen.db);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 20, 0);
    gl.vertexAttribPointer(5, 3, gl.FLOAT, false, 20, 8);
    gl.drawArrays(gl.POINTS, from, to - from);
  };
  // l, d: where the signals begin; they go over everything else
  var flush = function (l, d) {
    if (!many) return plain();
    if (!pen) return;
    gl.viewport(0, 0, back.width, back.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, pen.lb);
    gl.bufferData(gl.ARRAY_BUFFER, lv.subarray(0, ln * 9), gl.STREAM_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, pen.db);
    gl.bufferData(gl.ARRAY_BUFFER, dv.subarray(0, dn * 5), gl.STREAM_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, pen.tb);
    gl.bufferData(gl.ARRAY_BUFFER, tv.subarray(0, tn * 4), gl.STREAM_DRAW);
    if (tn > 3) {
      use(pen.thread);
      for (var i = 0; i < 4; i++) gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 16, i * 16);
      corners(0);
      many.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP, 0, 10, tn - 3);
    }
    showLinks(0, l);
    showDots(0, d);
    showLinks(l, ln);
    showDots(d, dn);
  };
  // the same shapes without WebGL, once
  var plain = function () {
    var g = back.getContext('2d');
    if (!g) return;
    var css = function (c, a) {
      var k = c < 1.5 ? 0 : c * 4, q = c < 1.5 ? Math.min(1, c) : 0, m = [0, 1, 2, 3].map(function (i) { return c < 1.5 ? inks[i] + (inks[i + 4] - inks[i]) * q : inks[k + i]; });
      return 'rgba(' + [0, 1, 2].map(function (i) { return Math.round(m[i] / (m[3] || 1) * 255); }) + ',' + m[3] * a + ')';
    };
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, BW, BH);
    g.lineWidth = THIN * 2;
    var o, mid = function (o) { return [(tv[o] + 4 * tv[o + 4] + tv[o + 8]) / 6, (tv[o + 1] + 4 * tv[o + 5] + tv[o + 9]) / 6]; };
    for (var i = 0; i < tn - 3; i++) {
      o = i * 4;
      if (tv[o + 6] < 0 || tv[o + 10] < 0) continue;
      var a = mid(o), b = mid(o + 4);
      g.strokeStyle = css(tv[o + 7], (tv[o + 6] + tv[o + 10]) / 2);
      g.beginPath();
      g.moveTo(a[0], a[1]);
      g.bezierCurveTo((2 * tv[o + 4] + tv[o + 8]) / 3, (2 * tv[o + 5] + tv[o + 9]) / 3, (tv[o + 4] + 2 * tv[o + 8]) / 3, (tv[o + 5] + 2 * tv[o + 9]) / 3, b[0], b[1]);
      g.stroke();
    }
    for (i = 0; i < ln; i++) {
      o = i * 9;
      g.strokeStyle = css((lv[o + 4] + lv[o + 5]) / 2, (lv[o + 6] + lv[o + 7]) / 2);
      g.lineWidth = lv[o + 8] * 2;
      g.beginPath();
      g.moveTo(lv[o], lv[o + 1]);
      g.lineTo(lv[o + 2], lv[o + 3]);
      g.stroke();
    }
    for (i = 0; i < dn; i++) {
      o = i * 5;
      g.fillStyle = css(dv[o + 3], dv[o + 4]);
      g.beginPath();
      g.arc(dv[o], dv[o + 1], dv[o + 2], 0, Math.PI * 2);
      g.fill();
    }
  };

  // the colours come from the stylesheet (home.css), so they follow the light / dark setting
  var inks = new Float32Array(20), fades = [0, 1, 1, 1];
  var paint = function () {
    var a = getComputedStyle(box), b = getComputedStyle(back);
    [[a, '--brain-hot'], [a, '--brain'], [a, '--brain-rose'], [b, '--thread-from'], [b, '--thread-to']].forEach(function (x, i) {
      var n = (x[0].getPropertyValue(x[1]).match(/[\d.]+/g) || [0, 0, 0]).map(Number), al = n.length > 3 ? n[3] : 1;
      inks.set([n[0] / 255 * al, n[1] / 255 * al, n[2] / 255 * al, al], i * 4);
    });
    var sage = inks.subarray(4, 8);
    sageCss = [0, 1, 2].map(function (i) { return Math.round(sage[i] * 255); }).join(',');
    fades = b.getPropertyValue('--fades').trim().split(/\s+/).map(Number);
  };
  var sageCss = '';
  // the threads fade out under the menu and, on wide screens, before the small text at the bottom
  var fade = function (y) {
    var a = smooth((y - fades[0]) / (fades[1] - fades[0]));
    return fades[2] < 1 ? a * (1 - smooth((y / BH - fades[2]) / (fades[3] - fades[2]))) : a;
  };

  // ---------- view ----------
  var W = 0, H = 0, scale = 1, cx = 0, cy = 0;
  var fine = 1; // a small brain is drawn with thinner lines and smaller points
  var BW = 0, BH = 0, ox = 0, oy = 0, tall = false, room = 1, shut = 0;
  var end = null;
  var smooth = function (x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };
  var size = function () {
    BW = back.clientWidth;
    BH = back.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(BW * dpr), h = Math.round(BH * dpr);
    if (back.width !== w || back.height !== h) { back.width = w; back.height = h; }
    W = box.clientWidth;
    H = box.clientHeight;
    scale = Math.min(W / 2.8, H / 2.45); // whole brain fits from every angle, perspective included
    if (W < 600) scale = Math.min(W / 2.85, H / 2.35); // phones: as large as the screen allows
    fine = Math.max(0.62, Math.min(1, scale / 150));
    // where the brain sits on the drawing ("bigger text" zooms the page, hence z)
    var b = back.getBoundingClientRect(), k = box.getBoundingClientRect(), z = b.width / BW || 1;
    ox = (k.left - b.left) / z;
    oy = (k.top - b.top) / z;
    cx = ox + W / 2;
    cy = oy + H * 0.52;
    // home.css decides whether the words are stacked (phones) or side by side
    tall = getComputedStyle(wordFrom.parentNode).flexDirection === 'column';
    // phones: where the calm threads end, the contact button (measured without its entrance animation)
    var down = -back.offsetTop, em = parseFloat(getComputedStyle(wordFrom).fontSize);
    end = { x: goal.offsetLeft + goal.offsetWidth / 2, w: goal.offsetWidth, top: goal.offsetTop + down, bottom: goal.offsetTop + goal.offsetHeight + down, tx: words.offsetLeft + words.offsetWidth / 2, ty: words.offsetTop + down };
    // the space between the two words, and how much of it they cover when the intro starts (word-apart, home.css)
    room = tall ? wordTo.offsetTop - wordFrom.offsetTop - wordFrom.offsetHeight : wordTo.offsetLeft - wordFrom.offsetLeft - wordFrom.offsetWidth;
    shut = 2 * (tall ? H / 2 - 0.34 * em : 2.6 * em);
  };

  // gentle sway around a three-quarter side view, where the shape reads best
  var BASE_Y = 1.15, BASE_X = 0.18;
  var rotX = BASE_X, rotY = BASE_Y, offX = 0, offY = 0, dragX = 0, dragY = 0, spin = 0, sway = 0;
  var followX = 0, followY = 0; // turn toward the mouse
  var t = 0, dragging = false, lastX = 0, lastY = 0, raf = 0, visible = true, last = 0;
  // the pointer: x, y where it is drawn (a little behind the real one, so it glides), k how strongly it is felt
  var mouse = { x: 0, y: 0, tx: 0, ty: 0, k: 0, on: false }; // over the brain: a magnifier
  var hand = { k: 0, on: false }; // over the threads: it untangles them as it passes
  var LENS = 70; // reach of the pointer effect, px
  var HOLE = 22; // clear circle around the pointer, px
  var grow = 1, calm = 1; // the intro: the brain unfolds, then the calm spreads from it
  var intro = null; // the animation of the words, while it runs: the brain takes its time from it
  // the curve of word-apart in home.css: cubic-bezier(0.66, 0, 0.16, 1)
  var curve = function (x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var lo = 0, hi = 1, s = x;
    for (var i = 0; i < 18; i++) {
      s = (lo + hi) / 2;
      if (3 * (1 - s) * (1 - s) * s * 0.66 + 3 * (1 - s) * s * s * 0.16 + s * s * s < x) lo = s; else hi = s;
    }
    return 3 * (1 - s) * s * s + s * s * s;
  };

  var proj = nodes.map(function () { return { x: 0, y: 0, fx: 0, fy: 0, z: 0, lens: 0 }; });
  var project = function () {
    var breathe = still ? 1 : 1 + Math.sin(t * 1.4) * 0.018;
    var cY = Math.cos(rotY), sY = Math.sin(rotY), cX = Math.cos(rotX), sX = Math.sin(rotX);
    var k = scale * breathe;
    // folded into a line between the words, the brain unfolds as they move apart
    var gx = tall ? 0.6 + 0.4 * grow : grow, gy = tall ? grow : 0.5 + 0.5 * grow;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i], p = proj[i];
      var x1 = n.x * cY - n.z * sY;
      var z1 = n.x * sY + n.z * cY;
      var y2 = n.y * cX - z1 * sX;
      var z2 = n.y * sX + z1 * cX;
      var persp = 3 / (3 + z2);
      p.fx = x1 * k * persp;
      p.fy = -y2 * k * persp;
      p.x = cx + p.fx * gx;
      p.y = cy + p.fy * gy;
      p.z = z2;
      p.lens = 0;
      // magnifier: points near the mouse grow and lean outward, out of a small clear circle
      if (mouse.k > 0.01) {
        var mdx = p.x - mouse.x, mdy = p.y - mouse.y, md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < LENS && md > 0.01) {
          var l = 1 - md / LENS, f = 1 + ((HOLE + md * (LENS - HOLE) / LENS) / md - 1) * mouse.k;
          p.lens = l * l * mouse.k;
          p.x = mouse.x + mdx * f;
          p.y = mouse.y + mdy * f;
        }
      }
    }
  };

  // which point a thread holds: the outermost one in its direction. When the brain is turned so far that
  // the point leaves that side, the thread lets go and glides to a new one.
  var reach = function (th, i) {
    var dx = tall ? th.c : th.m, dy = tall ? th.m : th.c, p = proj[i];
    return p.fx * dx + p.fy * dy - Math.abs(p.fx * dy - p.fy * dx) * 0.9;
  };
  var hold = function (th, slack) {
    if (th.move < 1) return;
    var best = -1, bs = -Infinity;
    for (var i = 0; i < nodes.length; i++) {
      var s = reach(th, i);
      if (s > bs && !threads.some(function (o) { return o !== th && o.node === i; })) { bs = s; best = i; }
    }
    if (th.node >= 0 && bs - reach(th, th.node) < slack) return;
    th.old = th.node;
    th.node = best;
    th.move = th.old < 0 || still ? 1 : 0;
  };

  var wn = [0, 0, 0, 0], wc = [0, 0, 0, 0], ds = [0, 0, 0, 0], dc = [0, 0, 0, 0];
  var wave = function (i, from, by) { wn[i] = Math.sin(from); wc[i] = Math.cos(from); ds[i] = Math.sin(by); dc[i] = Math.cos(by); };
  var step = function (i) { var s = wn[i]; wn[i] = s * dc[i] + wc[i] * ds[i]; wc[i] = wc[i] * dc[i] - s * ds[i]; };
  var trace = function (th, f) {
    var L = tall ? BH : BW, S = tall ? BW : BH;
    var A = proj[th.node], ex = A.x, ey = A.y;
    if (th.move < 1) {
      th.move = Math.min(1, th.move + 0.018 * f);
      var B = proj[th.old], e = smooth(th.move);
      ex = B.x + (A.x - B.x) * e;
      ey = B.y + (A.y - B.y) * e;
    }
    th.ex = ex; th.ey = ey;
    var em = tall ? ey : ex, ec = tall ? ex : ey;
    // the far end: gathered in a bundle on the side of "simptom"; on the side of "soluție" evenly spread, or into the button
    var fm = th.dir < 0 ? -40 : tall ? end.top + 8 : L + 40;
    var fc = th.dir < 0 ? S * (0.45 + (th.q - 0.5) * 0.62) : tall ? end.x + (th.q - 0.5) * end.w * 0.72 : S * (0.1 + 0.74 * th.q);
    var D = Math.abs(em - fm);
    // a curve that meets the brain head-on
    var nm = em + th.m * D * 0.26, nc = ec + th.c * D * 0.26, hm = fm - th.dir * D * 0.5;
    var N = th.pts.length / 2 - 1;
    var drift = t * th.speed, pts = th.pts, turns = tall ? 2.1 : 3.3; // a short way has room for fewer turns
    var tangled = th.dir < 0 || calm < 1, d = -turns / N;
    // each wave is a turning arrow: one small rotation per point, instead of a sine per point
    if (tangled) {
      wave(0, turns * th.fa + th.pa + drift, d * th.fa);
      wave(1, turns * th.fb + th.pb - drift * 1.4, d * th.fb);
      wave(2, turns * th.fc + th.pc + drift, d * th.fc);
    }
    if (th.dir > 0) wave(3, th.q * 1.1 - t * 0.3, 3.4 / N);
    for (var i = 0; i <= N; i++) {
      var u = i / N, v = 1 - u; // u: 0 at the brain, 1 at the far end
      var k0 = v * v * v, k1 = 3 * v * v * u, k2 = 3 * v * u * u, k3 = u * u * u;
      var m = k0 * em + k1 * nm + k2 * hm + k3 * fm;
      var c = k0 * ec + k1 * nc + (k2 + k3) * fc;
      if (tangled) {
        var mess = th.dir < 0 ? smooth((u - 0.04) / 0.5) : (1 - smooth((calm * 1.5 - u) / 0.5)) * smooth(u / 0.3);
        if (hand.k > 0.01) {
          var hx = (tall ? c : m) - mouse.x, hy = ((tall ? m : c) - mouse.y) * 0.6;
          mess *= 1 - hand.k * 0.9 * Math.exp(-(hx * hx + hy * hy) / 26000);
        }
        // pushing the points along the way as well is what makes the loops; the cosine keeps their turns round
        var loops = Math.min(62, D * 0.2) * th.reach * mess;
        c += (wn[0] * 0.17 + wn[1] * 0.1) * S * th.reach * mess + wc[2] * loops * 0.55;
        m += wn[2] * loops;
        step(0); step(1); step(2);
      }
      if (th.dir > 0) { c += wn[3] * S * 0.022 * smooth(u / 0.4) * (tall ? smooth(v / 0.4) : 1); step(3); }
      pts[i * 2] = tall ? c : m;
      pts[i * 2 + 1] = tall ? m : c;
    }
  };

  var tail = new Float32Array(42);
  var drawThreads = function (f) {
    for (var i = 0; i < threads.length; i++) {
      var th = threads[i];
      trace(th, f);
      ribbon(th.pts, th.pts.length / 2, th.dir < 0 ? INK.from : INK.to, 1);
    }
    if (tall && calm > 0) { // one thread leaves the button and leads to the text below
      var y0 = end.bottom - 4, y1 = end.ty - 14;
      for (i = 0; i <= 20; i++) {
        var u = i / 20, e = smooth(u);
        tail[i * 2] = end.x + (end.tx - end.x) * e;
        tail[i * 2 + 1] = y0 + (y1 - y0) * u;
      }
      ribbon(tail, 21, INK.to, calm);
      dot(end.tx, y1, 3.2, 1, calm);
    }
  };

  var drawBrain = function () {
    var half = scale * 1.15, from = tall ? cy - half * 0.75 : cx - half, len = (tall ? 1.5 : 2) * half * 0.42;
    for (var e = 0; e < edges.length; e++) {
      var A = proj[edges[e][0]], B = proj[edges[e][1]], z = (A.z + B.z) / 2;
      // front links are stronger
      var a = Math.max(0.17, Math.min(0.72, 0.43 - z * 0.34)), h = Math.max(0.42, Math.min(0.82, 0.6 - z * 0.24)) * fine;
      // the links take the colour of the threads they continue: rose where the tangle comes in, sage from there on
      var ca = ((tall ? A.y : A.x) - from) / len, cb = ((tall ? B.y : B.x) - from) / len;
      ca = ca < 0 ? 0 : ca > 1 ? 1 : ca;
      cb = cb < 0 ? 0 : cb > 1 ? 1 : cb;
      if (A.lens > 0 || B.lens > 0) {
        // a link that would cross the clear circle fades out
        var sx = B.x - A.x, sy = B.y - A.y, sl = sx * sx + sy * sy || 1;
        var u = Math.max(0, Math.min(1, ((mouse.x - A.x) * sx + (mouse.y - A.y) * sy) / sl));
        var qx = A.x + sx * u - mouse.x, qy = A.y + sy * u - mouse.y;
        a *= 1 - mouse.k * (1 - smooth((Math.sqrt(qx * qx + qy * qy) - HOLE + 9) / 9));
        var hot = smooth((Math.min(A.lens, B.lens) - 0.15) / 0.3);
        ca *= 1 - hot;
        cb *= 1 - hot;
        h += 0.25 * hot;
      }
      line(A.x, A.y, B.x, B.y, h, ca, cb, a, a);
    }
    for (var o = 0; o < proj.length; o++) {
      var P = proj[o], near = Math.max(0, Math.min(3, (1.2 - P.z) / 0.6 - 0.5)), blush = nodes[o].blush;
      var r = (blush ? 1.9 : 1.5) * (0.65 + near * 0.25) * fine, al = 0.3 + near * 0.18;
      dot(P.x, P.y, r * (1 + P.lens * 0.8), blush ? (P.lens > 0.4 ? 0 : INK.rose) : 1 - smooth(P.lens / 0.6), al + (1 - al) * P.lens);
    }
    // the points where the threads are tied
    for (var i = 0; i < threads.length; i++) dot(threads[i].ex, threads[i].ey, 3.2 * Math.sqrt(fine), threads[i].dir < 0 ? 0 : 1, 1);
    // faint ring marking the clear circle
    if (mouse.k > 0.01) {
      for (var g = 0; g < 40; g++) {
        var g0 = g / 40 * 2 * Math.PI, g1 = (g + 1) / 40 * 2 * Math.PI, R = HOLE - 4, c0 = Math.cos(g0), s0 = Math.sin(g0), c1 = Math.cos(g1), s1 = Math.sin(g1);
        line(mouse.x + c0 * R, mouse.y + s0 * R, mouse.x + c1 * R, mouse.y + s1 * R, 0.5, 1, 1, 0.28 * mouse.k, 0.28 * mouse.k);
      }
    }
  };

  // ---------- signals ----------
  // They travel at an even speed, in pixels, whatever the length of the links; nothing appears or goes out at once.
  var glow = function (x, y, c, a) {
    dot(x, y, 7.5, c, 0.22 * a);
    dot(x, y, 2.9, c, 0.95 * a);
  };
  var spot = { x: 0, y: 0 };
  var far = function (x, y) { return Math.sqrt(x * x + y * y); };
  // the point at a share u of a thread's length, on the same curve the graphics card draws; returns the length
  var onThread = function (th, u) {
    var p = th.pts, n = p.length, total = 0, i;
    for (i = 2; i < n; i += 2) total += far(p[i] - p[i - 2], p[i + 1] - p[i - 1]);
    var left = Math.max(0, Math.min(1, u)) * total, l = 0;
    for (i = 2; i < n; i += 2) {
      l = far(p[i] - p[i - 2], p[i + 1] - p[i - 1]);
      if (left <= l || i === n - 2) break;
      left -= l;
    }
    var r = l ? Math.min(1, left / l) : 0, s = 1 - r;
    var k0 = s * s * s, k1 = 3 * r * r * r - 6 * r * r + 4, k2 = 3 * k0 - 6 * s * s + 4, k3 = r * r * r;
    for (var c = 0; c < 2; c++) {
      var b = p[i - 2 + c], d = p[i + c], a = i > 2 ? p[i - 4 + c] : 2 * b - d, e = i < n - 2 ? p[i + 2 + c] : 2 * d - b;
      spot[c ? 'y' : 'x'] = (a * k0 + b * k1 + d * k2 + e * k3) / 6;
    }
    return total;
  };
  // moves along a way through the brain; returns false at its end
  var walk = function (g, px) {
    while (px > 0) {
      if (g.j >= g.way.length - 1) return false;
      var A = proj[g.way[g.j]], B = proj[g.way[g.j + 1]], l = Math.max(1, far(B.x - A.x, B.y - A.y)), left = (1 - g.r) * l;
      if (px < left) { g.r += px / l; px = 0; } else { px -= left; g.j++; g.r = 0; }
    }
    return g.j < g.way.length - 1;
  };
  var stand = function (g) {
    var A = proj[g.way[g.j]], B = proj[g.way[Math.min(g.j + 1, g.way.length - 1)]];
    spot.x = A.x + (B.x - A.x) * g.r;
    spot.y = A.y + (B.y - A.y) * g.r;
  };
  var signals = [], sparks = [], nextSignal = 1.2, rang = 0;
  var send = function (from, lane) {
    var out = threads[LINES + Math.floor(rand() * LINES)];
    signals.push(lane ? { at: 0, k: 0, lane: lane, out: out } : { at: 1, k: 0, j: 0, r: 0, way: route(from, out.node), out: out });
  };
  // small sparks that wander on their own
  var fire = function (from) {
    var way = [from], hops = 5 + Math.floor(rand() * 5);
    while (way.length <= hops) {
      var nb = neighbours[way[way.length - 1]], next = nb[Math.floor(rand() * nb.length)];
      if (nb.length > 1 && next === way[way.length - 2]) next = nb[(nb.indexOf(next) + 1) % nb.length];
      way.push(next);
    }
    sparks.push({ way: way, j: 0, r: 0 });
  };
  var drawSignals = function (f) {
    if (calm === 1 && t > nextSignal && signals.length < 6) {
      send(0, threads[Math.floor(rand() * LINES)]);
      nextSignal = t + 0.7 + rand() * 0.9;
    }
    var pace = Math.max(3.2, scale * 0.03) * f, total;
    for (var i = signals.length - 1; i >= 0; i--) {
      var g = signals[i];
      if (g.at === 0) { // coming in
        total = onThread(g.lane, 1 - g.k);
        glow(spot.x, spot.y, 0, smooth(g.k * 4) * fade(spot.y));
        g.k += pace * 1.5 / total;
        if (g.k >= 1) { g.at = 1; g.j = g.r = 0; g.way = route(g.lane.node, g.out.node); }
      } else if (g.at === 1) { // across the brain, turning from rose to sage
        stand(g);
        var c = smooth(((g.j + g.r) / (g.way.length - 1 || 1) - 0.25) / 0.5), x = spot.x, y = spot.y, a = 0.8, left = scale * 0.42, all = left;
        glow(x, y, c, 1);
        // the way just travelled stays lit and fades behind it
        for (var b = g.j; b >= 0 && left > 0; b--) {
          var B = proj[g.way[b]], l = far(B.x - x, B.y - y), part = l > left ? left / l : 1, nx = x + (B.x - x) * part, ny = y + (B.y - y) * part;
          left -= l;
          var a2 = 0.8 * Math.max(0, left) / all;
          line(x, y, nx, ny, 1.1, c, c, a, a2);
          x = nx; y = ny; a = a2;
        }
        if (!walk(g, pace)) { g.at = 2; g.k = 0; }
      } else { // going out, calm
        total = onThread(g.out, g.k);
        glow(spot.x, spot.y, 1, smooth((1 - g.k) * (tall ? 12 : 4)) * fade(spot.y));
        g.k += pace / total;
        if (g.k >= 1) {
          signals.splice(i, 1);
          // phones: the button answers with a soft ring when a signal reaches it
          if (tall && goal.animate && t - rang > 1.2) {
            rang = t;
            goal.animate([{ boxShadow: '0 0 0 0 rgba(' + sageCss + ', 0.45)' }, { boxShadow: '0 0 0 13px rgba(' + sageCss + ', 0)' }], { duration: 900, easing: 'ease-out' });
          }
        }
      }
    }
    if (rand() < 0.04 * f && sparks.length < 12) fire(Math.floor(rand() * nodes.length));
    for (var q = sparks.length - 1; q >= 0; q--) {
      var s = sparks[q], p = (s.j + s.r) / (s.way.length - 1);
      stand(s);
      glow(spot.x, spot.y, INK.rose, smooth(p * 4) * smooth((1 - p) * 4) * 0.9);
      if (!walk(s, pace * 0.45)) sparks.splice(q, 1);
    }
  };

  var turn = 0;
  var draw = function (now) {
    // f: how many sixtieths of a second have passed, so the speed is the same on every screen
    var f = still || !last ? 1 : Math.max(0.1, Math.min(3, (now - last) / 16.667));
    last = now;
    if (!still) t += f / 60;
    if (intro) {
      var ms = intro.currentTime;
      if (ms === null || intro.playState === 'finished') ms = 1e4;
      grow = Math.max(0.02, Math.min(1, (room - shut * (1 - curve((ms - 100) / 1600))) / room));
      calm = smooth((ms - 700) / 1500);
      if (ms > 2300) { intro = null; grow = calm = 1; }
    }
    if (!still) sway = Math.sin(t * 0.25) * 0.55;
    if (!dragging) { dragY += spin * f; spin *= Math.pow(0.95, f); } // let go while turning, it slows down on its own
    var ease = 1 - Math.pow(dragging ? 0.8 : 0.94, f), glide = 1 - Math.pow(0.72, f);
    offX += (dragX + followX - offX) * ease;
    offY += (dragY + sway + followY - offY) * ease;
    rotX = BASE_X + offX;
    rotY = BASE_Y + offY;
    mouse.x += (mouse.tx - mouse.x) * glide;
    mouse.y += (mouse.ty - mouse.y) * glide;
    mouse.k += ((mouse.on ? 1 : 0) - mouse.k) * (1 - Math.pow(0.88, f));
    hand.k += ((hand.on ? 1 : 0) - hand.k) * (1 - Math.pow(0.94, f));
    project();
    // one thread per frame checks whether its point is still on its side
    if (threads[0].node < 0 || still) threads.forEach(function (th) { th.move = 1; hold(th, 0); });
    else hold(threads[turn = (turn + 1) % threads.length], scale * 0.2);
    tn = ln = dn = 0;
    drawThreads(f);
    drawBrain();
    var l = ln, d = dn;
    if (!still) drawSignals(f);
    flush(l, d);
  };
  var loop = function (now) {
    raf = requestAnimationFrame(loop);
    draw(now);
  };
  var start = function () {
    cancelAnimationFrame(raf);
    last = 0;
    if (still) draw(0);
    else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };

  if (many) {
    setup();
    back.addEventListener('webglcontextlost', function (e) { e.preventDefault(); pen = null; });
    back.addEventListener('webglcontextrestored', function () { setup(); start(); });
  }
  paint();
  size();
  threads.forEach(function (th) { th.pts = new Float32Array(2 * ((th.dir > 0 ? 40 : tall ? 72 : 96) + 1)); });
  if (!still && !document.documentElement.classList.contains('no-intro') && wordFrom.getAnimations) intro = wordFrom.getAnimations()[0] || null;
  start();
  new MutationObserver(function () { paint(); if (still) draw(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-dark', 'data-contrast'] });
  // measure again once the window has settled, not on every frame of the drag; also when the font arrives.
  // On phones the address bar changes only the height as you scroll: nothing moves then, so nothing is redrawn.
  var resizeTimer, wide = window.innerWidth, touch = window.matchMedia('(pointer: coarse)').matches;
  var again = function () { size(); if (still) draw(0); else if (visible && !document.hidden) draw(performance.now()); };
  window.addEventListener('resize', function () {
    if (touch && window.innerWidth === wide) return;
    wide = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(again, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
  document.addEventListener('visibilitychange', start);
  var opening = back.parentNode;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var now = en[en.length - 1].isIntersecting;
      if (now === visible) return;
      visible = now;
      start();
    }).observe(back);
  }
  if (still) return;

  var local = function (e) {
    var rect = back.getBoundingClientRect(), z = rect.width / BW || 1;
    return { x: (e.clientX - rect.left) / z, y: (e.clientY - rect.top) / z };
  };
  opening.addEventListener('pointerleave', function () { hand.on = mouse.on = false; });
  window.addEventListener('pointermove', function (e) {
    if (dragging) {
      var by = (e.clientX - lastX) * 0.008;
      dragY += by;
      spin = spin * 0.6 + by * 0.4;
      dragX = Math.max(-0.9, Math.min(0.9, dragX - (e.clientY - lastY) * 0.006));
      moved += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
      movedAt = e.timeStamp;
      lastX = e.clientX;
      lastY = e.clientY;
    }
    if (e.pointerType !== 'mouse' || !visible) return;
    var m = local(e);
    mouse.tx = m.x;
    mouse.ty = m.y;
    if (mouse.k < 0.02 && hand.k < 0.02) { mouse.x = m.x; mouse.y = m.y; }
    mouse.on = m.x > ox && m.y > oy && m.x < ox + W && m.y < oy + H;
    hand.on = m.y > 0 && m.y < BH;
    if (!dragging) {
      // -1..1 from the brain's centre; a little anywhere on the page, more when over the brain
      var nx = Math.max(-1, Math.min(1, (m.x - ox - W / 2) / (W / 2)));
      var ny = Math.max(-1, Math.min(1, (m.y - oy - H / 2) / (H / 2)));
      var gain = mouse.on ? 1 : 0.45;
      followY = nx * 0.55 * gain;
      followX = ny * 0.3 * gain;
    }
  }, { passive: true });

  // click / tap: signals leave from the nearest point and go out on the calm threads (not after a drag)
  var moved = 0, movedAt = 0;
  box.addEventListener('click', function (e) {
    if (moved > 6) return;
    var m = local(e), best = 0, bd = Infinity;
    proj.forEach(function (p, i) {
      var d = (p.x - m.x) * (p.x - m.x) + (p.y - m.y) * (p.y - m.y);
      if (d < bd) { bd = d; best = i; }
    });
    for (var b = 0; b < 4 && signals.length < 16; b++) send(best);
    for (var c = 0; c < 4; c++) fire(best);
  });

  // drag to turn it, with a mouse or a finger, right away
  var endDrag = function (e) {
    if (dragging && e.timeStamp - movedAt > 80) spin = 0; // held still before letting go
    dragging = false;
    box.classList.remove('is-dragging');
  };
  box.addEventListener('pointerdown', function (e) {
    dragging = true;
    moved = spin = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    box.classList.add('is-dragging');
    if (box.setPointerCapture) try { box.setPointerCapture(e.pointerId); } catch (_) {}
    e.preventDefault();
  });
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  box.addEventListener('contextmenu', function (e) { e.preventDefault(); });
})();
