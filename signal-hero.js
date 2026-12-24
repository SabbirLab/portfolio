// A finite oscilloscope sweep. The name and portrait stay visible throughout.
(() => {
  "use strict";
  const hero = document.querySelector("[data-signal-hero]");
  if (!hero) return;
  const dial = hero.querySelector(".dial");
  const caption = hero.querySelector(".caption");
  const control = hero.querySelector(".hero-replay");
  if (!dial || !caption || !control) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const ns = "http://www.w3.org/2000/svg";
  function svg(parent, tag, attrs) {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs))
      node.setAttribute(key, value);
    parent.appendChild(node);
    return node;
  }
  const base = {
    "aria-hidden": "true",
    fill: "none",
    stroke: "currentColor",
    "stroke-linecap": "round",
  };
  const ring = svg(dial, "svg", { ...base, viewBox: "0 0 400 400" });
  ring.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;color:var(--accent);pointer-events:none;z-index:1";
  const rotor = svg(ring, "g", {});
  rotor.style.transformOrigin = "200px 200px";
  const circle = { cx: 200, cy: 200, r: 177 };
  svg(ring, "circle", { ...circle, opacity: 0.19 });
  for (let i = 1; i <= 12; i++) {
    const opacity = (i / 12) ** 2;
    svg(rotor, "circle", {
      ...circle,
      "stroke-width": 2,
      "stroke-dasharray": "10 1110",
      opacity,
      transform: "rotate(" + (-42 - 4 * (12 - i)) + " 200 200)",
    });
  }
  svg(rotor, "circle", {
    cx: 377,
    cy: 200,
    r: 3.5,
    fill: "currentColor",
    transform: "rotate(-39 200 200)",
  });
  // A tapered sine burst, scaled independently of device pixel density.
  const scope = svg(caption, "svg", { ...base, viewBox: "0 0 140 38" });
  caption.insertBefore(scope, control);
  scope.style.cssText =
    "color:var(--accent);width:30%;min-width:0;flex:1;max-width:156px;height:38px";
  svg(scope, "path", {
    d: "M1 19H139 M35 16v6 M70 14v10 M105 16v6",
    opacity: 0.28,
  });
  const points = [];
  for (let i = 0; i <= 280; i++) {
    const x = i / 2,
      t = (x - 70) / 24;
    const y = 19 - 16 * Math.exp(-t * t) * Math.sin(0.42 * (x - 70));
    points.push(x + "," + y.toFixed(2));
  }
  const trace = {
    points: points.join(" "),
    "stroke-width": 1.5,
    pathLength: 100,
  };
  svg(scope, "polyline", { ...trace, opacity: 0.65 });
  const beam = svg(scope, "polyline", {
    ...trace,
    "stroke-width": 2.25,
    "stroke-dasharray": "22 100",
    opacity: 0,
  });
  control.style.cssText =
    "font:inherit;letter-spacing:.04em;min-height:44px;padding-inline:6px";
  const supported = typeof rotor.animate === "function";
  let animations = [];
  function stop() {
    for (const a of animations) a.cancel();
    animations = [];
    control.textContent = "↻ Replay";
    control.setAttribute("aria-label", "Replay signal animation");
  }
  function play() {
    if (!supported || reduce.matches || document.hidden || animations.length)
      return;
    const timing = { duration: 2200, easing: "cubic-bezier(.36,0,.2,1)" };
    const turn = rotor.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
      timing,
    );
    const sweep = beam.animate(
      [
        { strokeDashoffset: 22, opacity: 1 },
        { strokeDashoffset: -100, opacity: 1 },
      ],
      timing,
    );
    animations = [turn, sweep];
    control.textContent = "Stop";
    control.setAttribute("aria-label", "Stop signal animation");
    turn.onfinish = () => {
      if (animations[0] === turn) stop();
    };
  }
  function configure() {
    stop();
    control.hidden = reduce.matches || !supported;
  }
  configure();
  control.addEventListener("click", () =>
    animations.length ? stop() : play(),
  );
  reduce.addEventListener("change", configure);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && animations.length) stop();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    }).observe(dial);
  }
  try {
    if (!sessionStorage.getItem("sa-sweep-v1") && scrollY < 100) {
      play();
      if (animations.length) sessionStorage.setItem("sa-sweep-v1", "1");
    }
  } catch {
    /* Manual replay still works when storage is disabled. */
  }
})();
