/* عدسة زجاجية (Liquid Glass) لشريط التنقل: كتزلق بـtransform وكتوقف على الرابط النشيط. بلا أي مكتبة خارجية. */
(function () {
  var nav = document.querySelector(".site-nav");
  if (!nav) return;

  var links = Array.prototype.slice.call(nav.querySelectorAll("a[href]"));
  if (!links.length) return;

  var lens = nav.querySelector(".nav-lens");
  if (!lens) {
    lens = document.createElement("span");
    lens.className = "nav-lens";
    lens.setAttribute("aria-hidden", "true");
    nav.insertBefore(lens, nav.firstChild);
  }

  var active = nav.querySelector('a[aria-current="page"]') || links[0];
  var target = active;
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function rowCount() {
    var seen = {};
    for (var i = 0; i < links.length; i++) {
      seen[Math.round(links[i].getBoundingClientRect().top)] = 1;
    }
    return Object.keys(seen).length;
  }

  function moveTo(link, animate) {
    if (!link) return;
    var navBox = nav.getBoundingClientRect();
    var box = link.getBoundingClientRect();
    if (!box.width) return;
    lens.style.width = box.width + "px";
    lens.style.height = box.height + "px";
    lens.style.transform =
      "translate3d(" + (box.left - navBox.left) + "px," + (box.top - navBox.top) + "px,0)";
    if (animate && !(reduce && reduce.matches)) {
      lens.classList.remove("is-moving");
      void lens.offsetWidth;
      lens.classList.add("is-moving");
    }
  }

  /* الصفوف: إلا تقسم الشريط على أكثر من صف (موبايل ضيق) كنبدلو العدسة بتعبئة ذهبية خفيفة. */
  function layout(animate) {
    var multi = rowCount() > 1;
    nav.classList.toggle("nav-multi", multi);
    if (multi) {
      nav.classList.remove("has-lens");
      return;
    }
    nav.classList.add("has-lens");
    moveTo(target, !!animate);
    lens.classList.add("is-ready");
  }

  links.forEach(function (link) {
    link.addEventListener("pointerenter", function () {
      if (nav.classList.contains("nav-multi")) return;
      target = link;
      moveTo(link, true);
    });
    link.addEventListener("focus", function () {
      if (nav.classList.contains("nav-multi")) return;
      target = link;
      moveTo(link, true);
    });
  });

  nav.addEventListener("pointerleave", function () {
    target = active;
    if (!nav.classList.contains("nav-multi")) moveTo(active, true);
  });

  nav.addEventListener("focusout", function (event) {
    if (nav.contains(event.relatedTarget)) return;
    target = active;
    if (!nav.classList.contains("nav-multi")) moveTo(active, true);
  });

  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      layout(false);
    }).observe(nav);
  }

  window.addEventListener("resize", function () {
    layout(false);
  });

  window.addEventListener("load", function () {
    layout(false);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      layout(false);
    });
  }

  layout(false);
})();
