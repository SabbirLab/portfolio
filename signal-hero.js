/*
  Signal hero intro, with portrait.
  Dots flow like waveforms, then settle into the name AND your photo.
  Then the real photo and real name fade in, and the animation stops.

  - Plays once per tab session. "Replay intro" runs it again. "Skip intro" and Escape end it.
  - Under about 3 seconds. Off for reduced-motion, data saver, low-end phones, hidden tab.
  - Real <h1> text and the real <img> are always in the page. The canvas is only decoration.
  - If the photo is missing, slow, or blocked, the name forms alone. If anything breaks, content just appears.
  - Photo needs to be on the same site (assets/portrait.jpg). That is true on GitHub Pages.
  - No libraries.
*/
(function () {
  "use strict";

  /* ------- tuning knobs ------- */
  var CFG = {
    PORTRAIT_GAP_DESKTOP: 4,   // smaller = more dots = more detail
    PORTRAIT_GAP_MOBILE: 3,
    PORTRAIT_DENSITY: 0.95,    // 0 to 1, how many candidate points are kept
    PORTRAIT_GAMMA: 1.1,       // above 1 = more contrast
    VIGNETTE: true,            // soft fade toward the edge of the circle
    MAX_DESKTOP: 6500,         // max dots on desktop
    MAX_MOBILE: 3800           // max dots on phones
  };

  var root = document.documentElement;
  var hero = document.querySelector("[data-signal-hero]");
  if (!hero) { root.classList.remove("hero-pending"); return; }

  var canvas = hero.querySelector(".hero-canvas");
  var nameEl = hero.querySelector(".hero-name");
  var skipBtn = hero.querySelector(".hero-skip");
  var replayBtn = hero.querySelector(".hero-replay");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var T1 = 700;    // ms when dots start moving to targets
  var D2 = 1300;   // ms the move takes
  var FADE = 500;  // ms dots fade out after arriving
  var LANES = 7;

  var running = false, raf = 0, timer = 0;

  function markSeen() { try { sessionStorage.setItem("introSeen", "1"); } catch (e) {} }

  function reveal() {
    root.classList.remove("hero-pending");
    skipBtn.hidden = true;
    replayBtn.hidden = reduce.matches;
  }

  function finish() {
    if (!running) return;
    running = false;
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    window.removeEventListener("resize", finish);
    document.removeEventListener("keydown", onKey);
    document.removeEventListener("visibilitychange", onVis);
    var ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    reveal();
    markSeen();
  }

  function onKey(e) { if (e.key === "Escape") finish(); }
  function onVis() { if (document.hidden) finish(); }

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function capList(list, max) {
    if (list.length <= max) return list;
    for (var s = list.length - 1; s > 0; s--) {
      var j = Math.floor(Math.random() * (s + 1));
      var tmp = list[s]; list[s] = list[j]; list[j] = tmp;
    }
    list.length = max;
    return list;
  }

  /* Points that spell the name (drawn on a hidden canvas, same place as the real <h1>) */
  function sampleName(W, H, hr, gap) {
    var cs = getComputedStyle(nameEl);
    var off = document.createElement("canvas");
    off.width = W; off.height = H;
    var o = off.getContext("2d", { willReadFrequently: true });
    o.fillStyle = "#000";
    o.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    if ("letterSpacing" in o) o.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    o.textBaseline = "middle";
    o.textAlign = "left";
    var upper = cs.textTransform === "uppercase";
    var cySum = 0, cyN = 0;
    [].forEach.call(nameEl.children, function (sp) {
      var r = sp.getBoundingClientRect();
      var cy = r.top - hr.top + r.height / 2;
      cySum += cy; cyN++;
      var txt = sp.textContent;
      o.fillText(upper ? txt.toUpperCase() : txt, r.left - hr.left, cy);
    });
    var data = o.getImageData(0, 0, W, H).data;
    var pts = [];
    for (var y = 0; y < H; y += gap) {
      for (var x = 0; x < W; x += gap) {
        if (data[(y * W + x) * 4 + 3] > 128) pts.push([x + (Math.random() - 0.5) * gap * 0.5, y + (Math.random() - 0.5) * gap * 0.5, 0]);
      }
    }
    return { pts: pts, centerY: cyN ? cySum / cyN : H / 2 };
  }

  /* Points that draw the photo as a dot portrait. Throws if the photo is blocked (then we skip it). */
  function samplePortrait(hr, gap, light) {
    var fig = hero.querySelector(".hero-portrait");
    var img = fig && fig.querySelector("img");
    if (!img || !img.complete || !img.naturalWidth) return [];
    var fr = fig.getBoundingClientRect();
    if (fr.width < 60 || fr.top > window.innerHeight * 0.92 || fr.bottom < 0) return [];

    var fx = fr.left - hr.left, fy = fr.top - hr.top, fw = fr.width, fh = fr.height;
    var pc = document.createElement("canvas");
    pc.width = Math.ceil(fw); pc.height = Math.ceil(fh);
    var pg = pc.getContext("2d", { willReadFrequently: true });
    var iw = img.naturalWidth, ih = img.naturalHeight;
    var sc = Math.max(fw / iw, fh / ih), dw = iw * sc, dh = ih * sc;
    pg.drawImage(img, (fw - dw) / 2, (fh - dh) * 0.22, dw, dh);   // same as CSS: object-fit cover, position center 22%
    var d = pg.getImageData(0, 0, pc.width, pc.height).data;      // throws on tainted canvas

    var R = fw / 2, cx = R, cy = fh / 2;
    var samples = [], lums = [];
    for (var y = 0; y < pc.height; y += gap) {
      for (var x = 0; x < pc.width; x += gap) {
        var dist = Math.sqrt((x - cx) * (x - cx) + (y - cy) * (y - cy)) / R;
        if (dist > 1) continue;
        var i = (y * pc.width + x) * 4;
        var lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        samples.push([x, y, lum, dist]);
        lums.push(lum);
      }
    }
    if (!samples.length) return [];
    lums.sort(function (a, b) { return a - b; });
    var p5 = lums[Math.floor(lums.length * 0.05)], p95 = lums[Math.floor(lums.length * 0.95)];
    var span = (p95 - p5) || 1;

    var out = [];
    for (var k = 0; k < samples.length; k++) {
      var s = samples[k];
      var n = Math.pow(clamp01((s[2] - p5) / span), CFG.PORTRAIT_GAMMA);
      var prob = light ? 1 - n : n;                       // dark theme: dots = light. light theme: dots = ink.
      if (CFG.VIGNETTE) { var v = 1 - clamp01((s[3] - 0.62) / 0.38); prob *= 0.1 + 0.9 * v * v; }
      if (prob < 0.08) continue;
      if (Math.random() < prob * CFG.PORTRAIT_DENSITY) {
        out.push([fx + s[0] + (Math.random() - 0.5) * gap * 0.6, fy + s[1] + (Math.random() - 0.5) * gap * 0.6, s[2]]);
      }
    }
    return out;
  }

  function start() {
    var hr = hero.getBoundingClientRect();
    if (hr.bottom < 80 || hr.top > window.innerHeight) { reveal(); markSeen(); return; }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = Math.round(hr.width), H = Math.round(hr.height);
    var small = W < 600;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var rs = getComputedStyle(root);
    var accent = rs.getPropertyValue("--accent").trim() || "#c9f24d";
    var ink = rs.getPropertyValue("--text").trim() || "#e8e8e4";
    var light = root.getAttribute("data-theme") === "light";

    var nm = sampleName(W, H, hr, small ? 3 : 4);
    var namePts = nm.pts;
    var centerY = nm.centerY;
    if (!namePts.length) { reveal(); markSeen(); return; }

    var portPts = [];
    try { portPts = samplePortrait(hr, small ? CFG.PORTRAIT_GAP_MOBILE : CFG.PORTRAIT_GAP_DESKTOP, light); }
    catch (e) { portPts = []; }

    var MAX = small ? CFG.MAX_MOBILE : CFG.MAX_DESKTOP;
    var total = namePts.length + portPts.length;
    if (total > MAX) {
      var ratio = MAX / total;
      capList(namePts, Math.floor(namePts.length * ratio));
      capList(portPts, Math.floor(portPts.length * ratio));
    }
    var pts = namePts.concat(portPts);
    var nName = namePts.length;
    var ambient = Math.floor(pts.length * 0.12);
    var n = pts.length + ambient;

    var x0 = new Float32Array(n), jy = new Float32Array(n), dl = new Float32Array(n);
    var tx = new Float32Array(n), ty = new Float32Array(n), lane = new Uint8Array(n);
    var hasT = new Uint8Array(n), col = new Uint8Array(n), big = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      x0[i] = Math.random() * W;
      jy[i] = (Math.random() - 0.5) * 12;
      lane[i] = i % LANES;
      big[i] = 1;
      if (i < pts.length) {
        tx[i] = pts[i][0]; ty[i] = pts[i][1]; hasT[i] = 1;
        if (i < nName) { dl[i] = Math.random() * 0.3; col[i] = i % 4 === 0 ? 1 : 0; }
        else {
          dl[i] = 0.12 + Math.random() * 0.3;
          var lum = pts[i][2];
          col[i] = light ? (lum < 110 ? 1 : 0) : (lum > 150 ? 1 : 0);
          big[i] = 0.85;
        }
      } else { dl[i] = Math.random() * 0.3; }
    }

    var mid = (LANES - 1) / 2;
    var gapY = Math.max(20, H * 0.06);
    var amp = [], kk = [];
    for (var L = 0; L < LANES; L++) {
      amp.push(H * 0.09 * (0.6 + 0.4 * ((L % 3) / 2)));
      kk.push((2 * Math.PI) / (W * 0.5) * (1 + L * 0.07));
    }
    var speed = W * 0.55;
    var size = small ? 1.5 : 1.8;
    var px = new Float32Array(n), py = new Float32Array(n), sz = new Float32Array(n);
    var revealed = false;

    running = true;
    skipBtn.hidden = false;
    replayBtn.hidden = true;
    window.addEventListener("resize", finish);
    document.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onVis);
    timer = setTimeout(finish, 6000);

    var t0 = performance.now();
    function frame(now) {
      if (!running) return;
      var t = now - t0, ts = t / 1000;
      var u0 = (t - T1) / D2;
      var alpha = t > T1 + D2 ? Math.max(0, 1 - (t - T1 - D2) / FADE) : 1;

      if (!revealed && t >= T1 + D2 * 0.8) { revealed = true; root.classList.remove("hero-pending"); }

      for (var i = 0; i < n; i++) {
        var Ln = lane[i];
        var x = (x0[i] + speed * ts) % W;
        var y = centerY + (Ln - mid) * gapY + amp[Ln] * Math.sin(kk[Ln] * x - ts * 3.2 + Ln * 0.9) + jy[i];
        var s2 = size * big[i];
        if (u0 > 0) {
          var u = (u0 - dl[i]) / 0.55;
          u = u < 0 ? 0 : u > 1 ? 1 : u;
          var e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
          if (hasT[i]) { x = x + (tx[i] - x) * e; y = y + (ty[i] - y) * e; }
          else { s2 = s2 * (1 - e); }
        }
        px[i] = x; py[i] = y; sz[i] = s2;
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = alpha * 0.95;
      for (var c = 0; c < 2; c++) {
        ctx.fillStyle = c ? ink : accent;
        for (var k = 0; k < n; k++) {
          if (col[k] === c && sz[k] > 0.15) ctx.fillRect(px[k], py[k], sz[k], sz[k]);
        }
      }
      ctx.globalAlpha = 1;

      if (t >= T1 + D2 + FADE) { finish(); return; }
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
  }

  function play() {
    if (running) return;
    if (reduce.matches || !canvas.getContext) { reveal(); return; }

    var done = false;
    function go() {
      if (done) return;
      done = true;
      try { start(); } catch (err) { running = true; finish(); }
    }

    var waits = [];
    var cs = getComputedStyle(nameEl);
    if (document.fonts && document.fonts.load) {
      waits.push(document.fonts.load(cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily, nameEl.textContent).catch(function () {}));
    }
    var pimg = hero.querySelector(".hero-portrait img");
    if (pimg && !pimg.complete) {
      waits.push(new Promise(function (res) { pimg.addEventListener("load", res, { once: true }); pimg.addEventListener("error", res, { once: true }); }));
    }
    if (waits.length) { Promise.all(waits).then(go); setTimeout(go, 1500); } else go();
  }

  skipBtn.addEventListener("click", finish);
  replayBtn.addEventListener("click", function () {
    root.classList.add("hero-pending");
    replayBtn.hidden = true;
    window.scrollTo(0, 0);
    play();
  });

  if (root.classList.contains("hero-pending")) play(); else reveal();
})();
