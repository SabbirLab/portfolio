/*
  Signal hero intro.
  Dots flow like waveforms, then settle into the visitor-facing name, then stop.
  - Plays once per browser tab session. "Replay intro" button runs it again.
  - Under 3 seconds. "Skip intro" button and Escape key end it at once.
  - Off for: reduced-motion users, data saver, low-end devices, hidden tab, hero not on screen.
  - The real <h1> text is always in the page. Canvas is only decoration.
  - No libraries. If anything fails, the name just appears.
*/
(function () {
  "use strict";

  var root = document.documentElement;
  var hero = document.querySelector("[data-signal-hero]");
  if (!hero) { root.classList.remove("hero-pending"); return; }

  var canvas = hero.querySelector(".hero-canvas");
  var nameEl = hero.querySelector(".hero-name");
  var skipBtn = hero.querySelector(".hero-skip");
  var replayBtn = hero.querySelector(".hero-replay");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var T1 = 800;    // ms when dots start moving to the name
  var D2 = 1200;   // ms the move takes
  var FADE = 450;  // ms dots fade out after arriving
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

  function start() {
    var hr = hero.getBoundingClientRect();
    if (hr.bottom < 80 || hr.top > window.innerHeight) { reveal(); markSeen(); return; }

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = Math.round(hr.width), H = Math.round(hr.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var rs = getComputedStyle(root);
    var accent = rs.getPropertyValue("--accent").trim() || "#c9f24d";
    var ink = rs.getPropertyValue("--text").trim() || "#e8e8e4";

    /* 1. Draw the name on a hidden canvas, same size and place as the real <h1> */
    var cs = getComputedStyle(nameEl);
    var off = document.createElement("canvas");
    off.width = W; off.height = H;
    var o = off.getContext("2d");
    o.fillStyle = "#000";
    o.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    if ("letterSpacing" in o) o.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
    o.textBaseline = "middle";
    o.textAlign = "left";
    var cySum = 0, cyN = 0;
    [].forEach.call(nameEl.children, function (sp) {
      var r = sp.getBoundingClientRect();
      var cy = r.top - hr.top + r.height / 2;
      cySum += cy; cyN++;
      o.fillText(sp.textContent.toUpperCase(), r.left - hr.left, cy);
    });
    var centerY = cyN ? cySum / cyN : H / 2;

    /* 2. Pick target points from the drawn pixels */
    var gap = W < 600 ? 3 : 5;
    var data = o.getImageData(0, 0, W, H).data;
    var pts = [];
    for (var y = 0; y < H; y += gap) {
      for (var x = 0; x < W; x += gap) {
        if (data[(y * W + x) * 4 + 3] > 128) pts.push([x + (Math.random() - 0.5) * gap * 0.5, y + (Math.random() - 0.5) * gap * 0.5]);
      }
    }
    if (!pts.length) { reveal(); markSeen(); return; }
    var MAX = W < 600 ? 1800 : 3400;
    if (pts.length > MAX) {
      for (var s = pts.length - 1; s > 0; s--) {
        var j = Math.floor(Math.random() * (s + 1));
        var tmp = pts[s]; pts[s] = pts[j]; pts[j] = tmp;
      }
      pts.length = MAX;
    }
    var ambient = Math.floor(pts.length * 0.15);
    var n = pts.length + ambient;

    /* 3. Particle state */
    var x0 = new Float32Array(n), jy = new Float32Array(n), dl = new Float32Array(n);
    var tx = new Float32Array(n), ty = new Float32Array(n), lane = new Uint8Array(n);
    var hasT = new Uint8Array(n), col = new Uint8Array(n);
    for (var i = 0; i < n; i++) {
      x0[i] = Math.random() * W;
      jy[i] = (Math.random() - 0.5) * 12;
      dl[i] = Math.random() * 0.3;
      lane[i] = i % LANES;
      col[i] = i % 4 === 0 ? 1 : 0;
      if (i < pts.length) { tx[i] = pts[i][0]; ty[i] = pts[i][1]; hasT[i] = 1; }
    }
    var mid = (LANES - 1) / 2;
    var gapY = Math.max(20, H * 0.06);
    var amp = [], kk = [];
    for (var L = 0; L < LANES; L++) {
      amp.push(H * 0.09 * (0.6 + 0.4 * ((L % 3) / 2)));
      kk.push((2 * Math.PI) / (W * 0.5) * (1 + L * 0.07));
    }
    var speed = W * 0.55;
    var size = W < 600 ? 1.5 : 1.8;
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
        var s2 = size;
        if (u0 > 0) {
          var u = (u0 - dl[i]) / 0.7;
          u = u < 0 ? 0 : u > 1 ? 1 : u;
          var e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
          if (hasT[i]) { x = x + (tx[i] - x) * e; y = y + (ty[i] - y) * e; }
          else { s2 = size * (1 - e); }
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
    var go = (function () {
      var done = false;
      return function () {
        if (done) return;
        done = true;
        try { start(); } catch (err) { running = true; finish(); }
      };
    })();
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(go); setTimeout(go, 1200); }
    else go();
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
