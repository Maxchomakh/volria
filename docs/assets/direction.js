// The courier walks between the offices. Nothing moves off screen or with reduced motion.
(function () {
  var zone = document.querySelector(".office"), man = document.querySelector(".courier");
  if (!zone || !man || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var tag = man.querySelector("span"), body = man.querySelector("i");
  // each branch team -> head of operations -> management -> director -> branch
  var route = ["partners", "ops", "ceo", "director", "partners", "shop", "ops", "ceo", "director", "shop"];
  var label = { partners: "volria-partners.com", shop: "volria.net" };
  var step = 0, from = [0, 0], to = [0, 0], start = 0, length = 1, pause = 0, seen = false, last = 0, clock = 0;

  function spot(name) {
    var r = zone.querySelector('[data-stop="' + name + '"]').getBoundingClientRect(), z = zone.getBoundingClientRect();
    return [r.left - z.left + r.width * 0.72, r.top - z.top + r.height - 2];
  }
  function place(p) { man.style.transform = "translate(" + p[0] + "px," + p[1] + "px)"; }
  function next() {
    from = spot(route[step]);
    step = (step + 1) % route.length;
    to = spot(route[step]);
    length = Math.max(1200, Math.hypot(to[0] - from[0], to[1] - from[1]) * 8);
    start = clock;
    tag.textContent = step < 5 ? label.partners : label.shop;
    man.classList.toggle("left", to[0] < from[0]);
  }
  function frame(now) {
    var d = Math.min(now - last, 60);
    last = now;
    if (seen) {
      clock += d;
      if (pause > 0) { pause -= d; if (pause <= 0) next(); }
      else {
        var p = Math.min((clock - start) / length, 1), e = p * p * (3 - 2 * p);
        place([from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e]);
        body.style.backgroundPositionX = (Math.floor(clock / 110) % 8) * 100 / 7 + "%";
        if (p === 1) { pause = 1400; body.style.backgroundPositionX = "28.571%"; }
      }
    }
    requestAnimationFrame(frame);
  }
  new ResizeObserver(function () { if (!seen) return; next(); }).observe(zone);
  new IntersectionObserver(function (e) { var was = seen; seen = e[0].isIntersecting; if (seen && !was && !clock) { man.hidden = false; next(); } }).observe(zone);
  requestAnimationFrame(function (n) { last = n; frame(n); });
})();
