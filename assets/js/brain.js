// Prima pagină, desenul din spatele cuvintelor: firele încurcate dinspre „simptom” intră în creier, iar din el
// pleacă firele liniștite spre „soluție”. Un singur desen pe două pânze (.thread în spate, .brain în față):
// ~900 de puncte (pe telefon ~500) pe suprafața unui creier (două emisfere, lob temporal, cerebel, trunchi cerebral), legate de vecinii
// lor, iar fiecare fir e prins de un punct și îl urmează când creierul se rotește.
// Semnale: vin pe un fir încurcat, trec prin creier din punct în punct și ies pe un fir liniștit.
// Tragere = rotire, click / atingere = rafală de semnale, lupă sub mouse. Static dacă vizitatorul a cerut mișcare redusă.
(function () {
  var canvas = document.querySelector('.brain');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  // still: no motion asked for, in the device settings or in the site's accessibility menu (early.js)
  var still = window.abA11y ? window.abA11y.still() : window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // the colours come from the stylesheet (home.css), so they follow the light / dark setting
  var SAGE, ROSE, ROSE_DEEP, THREAD_FROM, THREAD_TO;
  var paint = function () {
    var css = getComputedStyle(canvas);
    SAGE = css.getPropertyValue('--brain').trim();
    ROSE = css.getPropertyValue('--brain-rose').trim();
    ROSE_DEEP = css.getPropertyValue('--brain-hot').trim();
    css = getComputedStyle(document.querySelector('.thread'));
    THREAD_FROM = css.getPropertyValue('--thread-from').trim();
    THREAD_TO = css.getPropertyValue('--thread-to').trim();
  };
  paint();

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
  var back = document.querySelector('.thread');
  var bctx = back.getContext('2d');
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

  // ---------- view ----------
  var W = 0, H = 0, scale = 1, cx = 0, cy = 0;
  var fine = 1; // a small brain is drawn with thinner lines and smaller points
  var BW = 0, BH = 0, ox = 0, oy = 0, tall = false, room = 1;
  var end = null;
  var small = window.matchMedia('(pointer: coarse)').matches;
  var fit = function (c, g, max) {
    var dpr = Math.min(window.devicePixelRatio || 1, max), w = c.clientWidth, h = c.clientHeight;
    c.width = w * dpr;
    c.height = h * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  var size = function () {
    fit(canvas, ctx, small ? 2 : 1.5);
    fit(back, bctx, small ? 1.75 : 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    BW = back.clientWidth;
    BH = back.clientHeight;
    scale = Math.min(W / 2.8, H / 2.45); // whole brain fits from every angle, perspective included
    if (W < 600) scale = Math.min(W / 2.85, H / 2.35); // phones: as large as the screen allows
    fine = Math.max(0.62, Math.min(1, scale / 150));
    cx = W / 2;
    cy = H * 0.52;
    // where the brain's canvas sits on the threads' canvas ("bigger text" zooms the page, hence z)
    var b = back.getBoundingClientRect(), k = canvas.getBoundingClientRect(), z = b.width / BW || 1;
    ox = (k.left - b.left) / z;
    oy = (k.top - b.top) / z;
    // home.css decides whether the words are stacked (phones) or side by side
    tall = getComputedStyle(wordFrom.parentNode).flexDirection === 'column';
    // phones: where the calm threads end, the contact button (measured without its entrance animation)
    var down = -back.offsetTop;
    end = { x: goal.offsetLeft + goal.offsetWidth / 2, w: goal.offsetWidth, top: goal.offsetTop + down, bottom: goal.offsetTop + goal.offsetHeight + down, tx: words.offsetLeft + words.offsetWidth / 2, ty: words.offsetTop + down };
    room = tall ? wordTo.offsetTop - wordFrom.offsetTop - wordFrom.offsetHeight : wordTo.offsetLeft - wordFrom.offsetLeft - wordFrom.offsetWidth;
    shade();
  };
  // the links take the colour of the threads they continue: rose where the tangle comes in, sage from there on
  var links = [];
  var shade = function () {
    var half = scale * 1.15;
    links = [0.24, 0.42, 0.66].map(function (alpha) {
      var g = tall ? ctx.createLinearGradient(0, cy - half * 0.75, 0, cy + half * 0.75) : ctx.createLinearGradient(cx - half, 0, cx + half, 0);
      g.addColorStop(0, 'rgba(' + ROSE_DEEP + ',' + alpha + ')');
      g.addColorStop(0.42, 'rgba(' + SAGE + ',' + alpha + ')');
      return g;
    });
  };

  // gentle sway around a three-quarter side view, where the shape reads best
  var BASE_Y = 1.15, BASE_X = 0.18;
  var rotX = BASE_X, rotY = BASE_Y, offX = 0, offY = 0, dragX = 0, dragY = 0, sway = 0;
  var followX = 0, followY = 0; // turn toward the mouse
  var t = 0, dragging = false, lastX = 0, lastY = 0, raf = 0, visible = true, last = 0, touched = 0;
  var mouse = { x: -9999, y: -9999, on: false };
  var hand = { x: 0, y: 0, k: 0, on: false }; // the pointer over the threads: it untangles them as it passes
  var LENS = 70; // reach of the pointer effect, px
  var HOLE = 22; // clear circle around the pointer, px
  var intro = !still && !document.documentElement.classList.contains('no-intro');
  var began = 0, grow = 1, calm = 1; // the intro: the brain unfolds, then the calm spreads from it
  var smooth = function (x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); };

  // impulses travelling along links
  var pulses = [];
  var fire = function (from, hops) {
    var nb = neighbours[from];
    if (!nb.length) return;
    pulses.push({ a: from, b: nb[Math.floor(rand() * nb.length)], k: 0, hops: hops, speed: 0.035 + rand() * 0.03 });
  };
  // signals: in on a tangled thread, across the brain link by link, out on a calm one
  var signals = [], nextSignal = 1.6, rang = 0;
  var send = function (from, lane) {
    var out = threads[LINES + Math.floor(rand() * LINES)];
    signals.push(lane ? { at: 0, k: 0, lane: lane, out: out } : { at: 1, k: 0, way: route(from, out.node), out: out });
  };
  var glow = function (g, x, y, rgb, strength) {
    g.fillStyle = 'rgba(' + rgb + ',' + 0.24 * strength + ')';
    g.beginPath();
    g.arc(x, y, 7.5, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(' + rgb + ',' + 0.95 * strength + ')';
    g.beginPath();
    g.arc(x, y, 2.9, 0, Math.PI * 2);
    g.fill();
  };

  var proj = nodes.map(function (_, i) { return { x: 0, y: 0, fx: 0, fy: 0, z: 0, lens: 0, i: i }; });
  var project = function () {
    var breathe = still ? 1 : 1 + Math.sin(t * 1.4) * 0.018;
    var cY = Math.cos(rotY), sY = Math.sin(rotY), cX = Math.cos(rotX), sX = Math.sin(rotX);
    var k = scale * breathe;
    // folded into a line between the words, the brain unfolds as they move apart
    var gx = tall ? 0.6 + 0.4 * grow : grow, gy = tall ? grow : 0.5 + 0.5 * grow;
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      var x1 = n.x * cY - n.z * sY;
      var z1 = n.x * sY + n.z * cY;
      var y2 = n.y * cX - z1 * sX;
      var z2 = n.y * sX + z1 * cX;
      var persp = 3 / (3 + z2);
      var p = proj[i];
      p.fx = x1 * k * persp;
      p.fy = -y2 * k * persp;
      var px = cx + p.fx * gx, py = cy + p.fy * gy;
      // magnifier: points near the mouse grow and lean outward
      var lens = 0;
      if (mouse.on) {
        var mdx = px - mouse.x, mdy = py - mouse.y, md = Math.sqrt(mdx * mdx + mdy * mdy);
        if (md < LENS) {
          lens = 1 - md / LENS;
          lens *= lens;
          // push points out of a small clear circle, squeezing them softly toward its rim
          var nd = HOLE + md * (LENS - HOLE) / LENS;
          var f = md > 0.01 ? nd / md : 0;
          px = mouse.x + mdx * f;
          py = mouse.y + mdy * f;
        }
      }
      p.x = px; p.y = py; p.z = z2; p.lens = lens;
    }
  };

  // which point a thread holds: the outermost one in its direction. When the brain is turned so far that
  // the point leaves that side, the thread lets go and takes a new one.
  var reach = function (th, i) {
    var dx = tall ? th.c : th.m, dy = tall ? th.m : th.c, p = proj[i];
    return p.fx * dx + p.fy * dy - Math.abs(p.fx * dy - p.fy * dx) * 0.9;
  };
  var hold = function (th, slack) {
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

  var sn = [0, 0, 0, 0], cs = [0, 0, 0, 0], ds = [0, 0, 0, 0], dc = [0, 0, 0, 0];
  var wave = function (i, from, by) { sn[i] = Math.sin(from); cs[i] = Math.cos(from); ds[i] = Math.sin(by); dc[i] = Math.cos(by); };
  var step = function (i) { var s = sn[i]; sn[i] = s * dc[i] + cs[i] * ds[i]; cs[i] = cs[i] * dc[i] - s * ds[i]; };
  var trace = function (th, f) {
    var L = tall ? BH : BW, S = tall ? BW : BH;
    var A = proj[th.node], ex = A.x, ey = A.y;
    if (th.move < 1) {
      th.move = Math.min(1, th.move + 0.035 * f);
      var B = proj[th.old], e = smooth(th.move);
      ex = B.x + (A.x - B.x) * e;
      ey = B.y + (A.y - B.y) * e;
    }
    ex += ox; ey += oy;
    var em = tall ? ey : ex, ec = tall ? ex : ey;
    // the far end: gathered in a bundle on the side of "simptom", evenly spread on the side of "soluție"
    var fm = th.dir < 0 ? -40 : tall ? end.top + 8 : L + 40;
    var fc = th.dir < 0 ? S * (0.45 + (th.q - 0.5) * 0.62) : tall ? end.x + (th.q - 0.5) * end.w * 0.72 : S * (0.1 + 0.74 * th.q);
    var D = Math.abs(em - fm);
    // a curve that meets the brain head-on
    var nm = em + th.m * D * 0.26, nc = ec + th.c * D * 0.26, hm = fm - th.dir * D * 0.5;
    var N = small ? (th.dir > 0 && calm === 1 ? 18 : 44) : Math.max(56, Math.min(90, Math.round(D / 6)));
    // (calm threads are plain curves: a few points are enough)
    var drift = t * th.speed, pts = th.pts, turns = tall ? 2.1 : 3.3; // a short way has room for fewer turns
    var tangled = th.dir < 0 || calm < 1, d = -turns / N;
    pts.length = 0;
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
          var hx = (tall ? c : m) - hand.x, hy = ((tall ? m : c) - hand.y) * 0.6;
          mess *= 1 - hand.k * 0.9 * Math.exp(-(hx * hx + hy * hy) / 26000);
        }
        // pushing the points along the way as well is what makes the loops; the cosine keeps their turns round
        var loops = Math.min(62, D * 0.2) * th.reach * mess;
        c += (sn[0] * 0.17 + sn[1] * 0.1) * S * th.reach * mess + cs[2] * loops * 0.55;
        m += sn[2] * loops;
        step(0); step(1); step(2);
      }
      if (th.dir > 0) { c += sn[3] * S * 0.022 * smooth(u / 0.4) * (tall ? smooth(v / 0.4) : 1); step(3); }
      pts.push(tall ? c : m, tall ? m : c);
    }
  };

  var drawThreads = function (f) {
    bctx.clearRect(0, 0, BW, BH);
    bctx.lineWidth = 1.25;
    bctx.lineJoin = 'round';
    for (var s = 0; s < 2; s++) {
      bctx.strokeStyle = s ? THREAD_TO : THREAD_FROM;
      for (var i = 0; i < LINES; i++) {
        var th = threads[s * LINES + i], p = th.pts;
        trace(th, f);
        bctx.beginPath();
        bctx.moveTo(p[0], p[1]);
        for (var j = 2; j < p.length - 2; j += 2) bctx.quadraticCurveTo(p[j], p[j + 1], (p[j] + p[j + 2]) / 2, (p[j + 1] + p[j + 3]) / 2);
        bctx.lineTo(p[p.length - 2], p[p.length - 1]);
        bctx.stroke();
      }
    }
    if (tall && calm > 0) { // one thread leaves the button and leads to the text below
      var ty = end.ty - 14, half = (ty - end.bottom) * 0.6;
      bctx.globalAlpha = calm;
      bctx.beginPath();
      bctx.moveTo(end.x, end.bottom - 4);
      bctx.bezierCurveTo(end.x, end.bottom + half, end.tx, ty - half, end.tx, ty);
      bctx.stroke();
      bctx.fillStyle = 'rgb(' + SAGE + ')';
      bctx.beginPath();
      bctx.arc(end.tx, ty, 3.2, 0, Math.PI * 2);
      bctx.fill();
      bctx.globalAlpha = 1;
    }
  };
  var onThread = function (th, u, rgb, strength) {
    var p = th.pts, at = Math.max(0, Math.min(p.length / 2 - 1.001, u * (p.length / 2 - 1))), i = Math.floor(at), r = at - i;
    glow(bctx, p[i * 2] + (p[i * 2 + 2] - p[i * 2]) * r, p[i * 2 + 1] + (p[i * 2 + 3] - p[i * 2 + 1]) * r, rgb, strength);
  };

  var drawBrain = function () {
    ctx.clearRect(0, 0, W, H);
    // links, batched by strength (front links stronger), lens links in rose
    var near = new Path2D(), mid = new Path2D(), far = new Path2D(), hot = new Path2D();
    for (var e = 0; e < edges.length; e++) {
      var A = proj[edges[e][0]], B = proj[edges[e][1]];
      // keep the clear circle clear: skip links that would cross it
      if (mouse.on && (A.lens > 0 || B.lens > 0)) {
        var sx = B.x - A.x, sy = B.y - A.y, sl = sx * sx + sy * sy || 1;
        var u = Math.max(0, Math.min(1, ((mouse.x - A.x) * sx + (mouse.y - A.y) * sy) / sl));
        var qx = A.x + sx * u - mouse.x, qy = A.y + sy * u - mouse.y;
        if (qx * qx + qy * qy < (HOLE - 3) * (HOLE - 3)) continue;
      }
      var path = A.lens > 0.3 && B.lens > 0.3 ? hot : (A.z + B.z) / 2 < -0.3 ? near : (A.z + B.z) / 2 < 0.3 ? mid : far;
      path.moveTo(A.x, A.y);
      path.lineTo(B.x, B.y);
    }
    ctx.lineCap = 'round';
    ctx.lineWidth = 0.9 * fine;
    ctx.strokeStyle = links[0]; ctx.stroke(far);
    ctx.lineWidth = 1.2 * fine;
    ctx.strokeStyle = links[1]; ctx.stroke(mid);
    ctx.lineWidth = 1.5 * fine;
    ctx.strokeStyle = links[2]; ctx.stroke(near);
    ctx.lineWidth = 1.8 * fine;
    ctx.strokeStyle = 'rgba(' + ROSE_DEEP + ', 0.45)'; ctx.stroke(hot);

    // points, batched by colour and depth (4 levels, far first); lens points drawn on top
    var buckets = [[], [], [], [], [], [], [], []]; // [sage x4 depths, rose x4 depths]
    var lensPts = [];
    for (var o = 0; o < proj.length; o++) {
      var P = proj[o];
      if (P.lens > 0.05) { lensPts.push(P); continue; }
      var lv = Math.max(0, Math.min(3, Math.floor((1.2 - P.z) / 0.6)));
      buckets[(nodes[P.i].blush ? 4 : 0) + lv].push(P);
    }
    for (var bk = 0; bk < 8; bk++) {
      var level = bk % 4, rose = bk >= 4;
      var rad = (rose ? 1.9 : 1.5) * (0.65 + level * 0.25) * fine;
      var dots = new Path2D();
      buckets[bk].forEach(function (P) {
        if (rad < 1.3) { dots.rect(P.x - rad * 0.88, P.y - rad * 0.88, rad * 1.76, rad * 1.76); return; } // too small to tell from a circle
        dots.moveTo(P.x + rad, P.y);
        dots.arc(P.x, P.y, rad, 0, Math.PI * 2);
      });
      ctx.fillStyle = 'rgba(' + (rose ? ROSE : SAGE) + ',' + (0.3 + level * 0.18).toFixed(2) + ')';
      ctx.fill(dots);
    }
    // the points where the threads are tied
    for (var s = 0; s < 2; s++) {
      var ties = new Path2D();
      for (var h = 0; h < LINES; h++) {
        var th = threads[s * LINES + h], T = proj[th.node], r = 3.2 * Math.sqrt(fine) * smooth(th.move);
        ties.moveTo(T.x + r, T.y);
        ties.arc(T.x, T.y, r, 0, Math.PI * 2);
      }
      ctx.fillStyle = 'rgb(' + (s ? SAGE : ROSE_DEEP) + ')';
      ctx.fill(ties);
    }
    // faint ring marking the clear circle
    if (mouse.on) {
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(' + SAGE + ', 0.28)';
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, HOLE - 4, 0, Math.PI * 2);
      ctx.stroke();
    }
    lensPts.forEach(function (P) {
      var r = (nodes[P.i].blush ? 1.9 : 1.5) * (1 + P.lens * 0.8) * fine;
      ctx.fillStyle = 'rgba(' + (nodes[P.i].blush || P.lens > 0.4 ? ROSE_DEEP : SAGE) + ',' + (0.6 + P.lens * 0.4).toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(P.x, P.y, r, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  var drawSignals = function (f) {
    if (t > nextSignal && signals.length < 6) {
      send(0, threads[Math.floor(rand() * LINES)]);
      nextSignal = t + 0.7 + rand() * 0.9;
    }
    for (var i = signals.length - 1; i >= 0; i--) {
      var g = signals[i];
      if (g.at === 0) { // coming in
        g.k += 0.013 * f;
        onThread(g.lane, 1 - g.k, ROSE_DEEP, Math.min(1, g.k * 5));
        if (g.k >= 1) { g.at = 1; g.k = 0; g.way = route(g.lane.node, g.out.node); }
      } else if (g.at === 1) { // across the brain, turning from rose to sage
        g.k += 0.17 * f;
        var hops = g.way.length - 1, j = Math.min(Math.floor(g.k), hops), r = Math.min(1, g.k - j);
        var A = proj[g.way[j]], B = proj[g.way[Math.min(j + 1, hops)]], x = A.x + (B.x - A.x) * r, y = A.y + (B.y - A.y) * r;
        var rgb = g.k < hops * 0.55 ? ROSE_DEEP : SAGE;
        // the way just travelled stays lit for a moment
        ctx.strokeStyle = 'rgba(' + rgb + ', 0.75)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (var b = j; b >= Math.max(0, j - 3); b--) ctx.lineTo(proj[g.way[b]].x, proj[g.way[b]].y);
        ctx.stroke();
        glow(ctx, x, y, rgb, 1);
        if (g.k >= hops) { g.at = 2; g.k = 0; }
      } else { // going out, calm
        g.k += 0.0085 * f;
        onThread(g.out, g.k, SAGE, Math.min(1, (1 - g.k) * 3));
        if (g.k >= 1) {
          signals.splice(i, 1);
          // phones: the button answers with a soft ring when a signal reaches it
          if (tall && goal.animate && t - rang > 1.2) {
            rang = t;
            goal.animate([{ boxShadow: '0 0 0 0 rgba(' + SAGE + ', 0.45)' }, { boxShadow: '0 0 0 13px rgba(' + SAGE + ', 0)' }], { duration: 900, easing: 'ease-out' });
          }
        }
      }
    }
    // small sparks that wander on their own
    if (rand() < 0.05 * f && pulses.length < 24) fire(Math.floor(rand() * nodes.length), 3 + Math.floor(rand() * 4));
    for (var q = pulses.length - 1; q >= 0; q--) {
      var pu = pulses[q];
      pu.k += pu.speed * f;
      var PA = proj[pu.a], PB = proj[pu.b], pk = Math.min(pu.k, 1);
      glow(ctx, PA.x + (PB.x - PA.x) * pk, PA.y + (PB.y - PA.y) * pk, ROSE, 0.9);
      if (pu.k >= 1) {
        pulses.splice(q, 1);
        if (pu.hops > 0) fire(pu.b, pu.hops - 1);
      }
    }
  };

  var turn = 0;
  var draw = function (now) {
    // f: how many sixtieths of a second have passed, so the speed is the same on every screen
    var f = still || !last ? 1 : Math.min(4, (now - last) / 16.7);
    last = now;
    if (!still) t += 0.016 * f;
    if (intro) {
      began = began || now;
      // the free space between the two words, as they move (home.css), is the space the brain takes
      var a = wordFrom.getBoundingClientRect(), b = wordTo.getBoundingClientRect(), z = wordTo.offsetWidth ? b.width / wordTo.offsetWidth : 1;
      grow = Math.max(0.02, Math.min(1, (tall ? b.top - a.bottom : b.left - a.right) / z / room));
      calm = smooth((now - began - 500) / 1700);
      if (now - began > 2400) { intro = false; grow = calm = 1; }
    }
    if (!dragging && !still) sway = Math.sin(t * 0.25) * 0.55;
    var ease = 1 - Math.pow(0.94, f);
    offX += (dragX + followX - offX) * ease;
    offY += (dragY + sway + followY - offY) * ease;
    rotX = BASE_X + offX;
    rotY = BASE_Y + offY;
    hand.k += ((hand.on ? 1 : 0) - hand.k) * ease;
    project();
    // one thread per frame checks whether its point is still on its side
    if (threads[0].node < 0 || still) threads.forEach(function (th) { hold(th, 0); });
    else hold(threads[turn = (turn + 1) % threads.length], scale * 0.2);
    drawThreads(f);
    drawBrain();
    if (!still) drawSignals(f);
  };
  var loop = function (now) {
    raf = requestAnimationFrame(loop);
    // the slow drift looks the same at 30 frames a second and spares the battery; the intro and the hand get them all
    if (!intro && !dragging && !mouse.on && now - touched > 900 && now - last < 30) return;
    draw(now);
  };
  var start = function () {
    cancelAnimationFrame(raf);
    last = 0;
    if (still) draw(0);
    else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };

  size();
  start();
  new MutationObserver(function () { paint(); shade(); if (still) draw(0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-dark', 'data-contrast'] });
  // measure again once the window has settled, not on every frame of the drag; also when the font arrives.
  // On phones the address bar changes only the height as you scroll: nothing moves then, so nothing is redrawn.
  var resizeTimer, wide = window.innerWidth;
  var again = function () { size(); if (still) draw(0); };
  window.addEventListener('resize', function () {
    if (small && window.innerWidth === wide) return;
    wide = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(again, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(again);
  document.addEventListener('visibilitychange', start);
  var opening = back.parentNode;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      start();
    }).observe(opening);
  }
  if (still) return;

  var local = function (e) {
    var rect = canvas.getBoundingClientRect(), z = rect.width / W || 1;
    return { x: (e.clientX - rect.left) / z, y: (e.clientY - rect.top) / z };
  };
  opening.addEventListener('pointerleave', function () { hand.on = false; });
  window.addEventListener('pointermove', function (e) {
    var m = local(e);
    mouse.x = m.x;
    mouse.y = m.y;
    mouse.on = e.pointerType === 'mouse' && m.x > -LENS && m.y > -LENS && m.x < W + LENS && m.y < H + LENS;
    if (e.pointerType === 'mouse') {
      hand.x = m.x + ox;
      hand.y = m.y + oy;
      hand.on = hand.y > 0 && hand.y < BH;
    }
    if (e.pointerType === 'mouse' && !dragging) {
      // -1..1 from the brain's centre; a little anywhere on the page, more when over the brain
      var nx = Math.max(-1, Math.min(1, (m.x - W / 2) / (W / 2)));
      var ny = Math.max(-1, Math.min(1, (m.y - H / 2) / (H / 2)));
      var gain = mouse.on ? 1 : 0.45;
      followY = nx * 0.55 * gain;
      followX = ny * 0.3 * gain;
    }
    if (dragging) {
      dragY += (e.clientX - lastX) * 0.008;
      dragX = Math.max(-0.9, Math.min(0.9, dragX - (e.clientY - lastY) * 0.006));
      moved += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
    }
  });
  canvas.addEventListener('pointerleave', function () { mouse.on = false; });

  // click / tap: signals leave from the nearest point and go out on the calm threads (not after a drag)
  var moved = 0;
  canvas.addEventListener('click', function (e) {
    if (moved > 6) return;
    var m = local(e), best = 0, bd = Infinity;
    proj.forEach(function (p, i) {
      var d = (p.x - m.x) * (p.x - m.x) + (p.y - m.y) * (p.y - m.y);
      if (d < bd) { bd = d; best = i; }
    });
    touched = last;
    for (var b = 0; b < 4 && signals.length < 16; b++) send(best);
    for (var c = 0; c < 4; c++) fire(best, 4 + Math.floor(rand() * 4));
  });

  // drag to turn it, with a mouse or a finger, right away
  var endDrag = function () {
    if (dragging) touched = last;
    dragging = false;
    canvas.classList.remove('is-dragging');
  };
  canvas.addEventListener('pointerdown', function (e) {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.classList.add('is-dragging');
    if (canvas.setPointerCapture) try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    e.preventDefault();
  });
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
})();
