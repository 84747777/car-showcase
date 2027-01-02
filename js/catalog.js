/* صفحة الكتالوغ: تحميل data/catalog.json، عرض حسب الماركة ثم النوع، بحث وفلترة. بلا مكتبات. */
(function () {
  "use strict";

  var DATA_URL = "data/catalog.json";
  var state = { brand: "all", type: "all", q: "" };
  var data = null;

  var resultsEl = document.getElementById("catResults");
  var countEl = document.getElementById("catCount");
  var emptyEl = document.getElementById("catEmpty");
  var searchEl = document.getElementById("catSearch");
  var brandEl = document.getElementById("brandChips");
  var typeEl = document.getElementById("typeChips");
  var resetEl = document.getElementById("catReset");

  var SPECS = [
    ["engine", "المحرك"],
    ["power", "القوة"],
    ["torque", "العزم"],
    ["accel", "0 – 100 كم/س"],
    ["top", "السرعة القصوى"],
    ["gearbox", "ناقل الحركة"],
    ["drive", "نوع الدفع"],
    ["seats", "المقاعد"],
    ["screen", "الشاشة / الترفيه"],
    ["boot", "سعة الصندوق"],
    ["fuel", "الوقود"],
    ["years", "سنوات الإنتاج"]
  ];

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function allTypes() {
    var seen = [];
    data.brands.forEach(function (brand) {
      brand.types.forEach(function (group) {
        if (seen.indexOf(group.name) === -1) seen.push(group.name);
      });
    });
    return seen;
  }

  function chip(label, value, active, onPick) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cat-chip" + (active ? " is-active" : "");
    b.textContent = label;
    b.setAttribute("aria-pressed", active ? "true" : "false");
    b.addEventListener("click", onPick);
    return b;
  }

  function renderChips() {
    brandEl.innerHTML = "";
    brandEl.appendChild(chip("كل الماركات", "all", state.brand === "all", function () {
      state.brand = "all"; renderChips(); render();
    }));
    data.brands.forEach(function (brand) {
      brandEl.appendChild(chip(brand.name, brand.id, state.brand === brand.id, function () {
        state.brand = brand.id; renderChips(); render();
      }));
    });

    typeEl.innerHTML = "";
    typeEl.appendChild(chip("كل الأنواع", "all", state.type === "all", function () {
      state.type = "all"; renderChips(); render();
    }));
    allTypes().forEach(function (name) {
      typeEl.appendChild(chip(name, name, state.type === name, function () {
        state.type = name; renderChips(); render();
      }));
    });
  }

  function matches(model, brand) {
    if (state.brand !== "all" && brand.id !== state.brand) return false;
    if (state.type !== "all" && model.type !== state.type) return false;
    if (!state.q) return true;
    var hay = [model.name, model.engine, model.fuel, model.type, brand.name, model.years]
      .join(" ").toLowerCase();
    return hay.indexOf(state.q) !== -1;
  }

  function specRows(model) {
    var html = "";
    SPECS.forEach(function (pair) {
      var value = model[pair[0]];
      if (!value || value === "—") return;
      html += '<div class="cat-spec"><dt>' + esc(pair[1]) + "</dt><dd>" + esc(value) + "</dd></div>";
    });
    return html;
  }

  function photo(model) {
    if (!model.img) {
      return '<span class="cat-photo is-empty" aria-hidden="true"><span>بلا صورة</span></span>';
    }
    return '<span class="cat-photo">' +
      '<img src="' + esc(model.img) + '" alt="' + esc(model.name) + '" loading="lazy" decoding="async" width="480" height="320">' +
      "</span>";
  }

  function credit(model) {
    if (!model.img) {
      return '<p class="cat-credit">ما لقيناش صورة برخصة حرة لهاد الموديل، عوضناها ببلاصة أنيقة بلا صورة غالطة.</p>';
    }
    var license = model.imgLicense ? ' · ' + esc(model.imgLicense) : '';
    return '<p class="cat-credit">الصورة: ' +
      '<a href="' + esc(model.imgPage) + '" target="_blank" rel="noopener noreferrer">ويكيميديا كومنز</a>' +
      license + '</p>';
  }

  function card(model) {
    var quick = [model.power, model.accel, model.seats ? model.seats + " مقاعد" : ""]
      .filter(Boolean).join(" · ");
    return '<details class="cat-card">' +
      "<summary>" +
        photo(model) +
        '<span class="cat-body">' +
          '<span class="cat-name">' + esc(model.name) + "</span>" +
          '<span class="cat-years">' + esc(model.years) + "</span>" +
          '<span class="cat-quick">' + esc(quick) + "</span>" +
        "</span>" +
        '<span class="cat-toggle" aria-hidden="true"></span>' +
      "</summary>" +
      '<dl class="cat-specs">' + specRows(model) + "</dl>" +
      credit(model) +
    "</details>";
  }

  function render() {
    var html = "";
    var shown = 0;
    var brandsShown = 0;

    data.brands.forEach(function (brand) {
      var brandHtml = "";
      var brandCount = 0;
      brand.types.forEach(function (group) {
        var list = group.models.filter(function (model) { return matches(model, brand); });
        if (!list.length) return;
        brandCount += list.length;
        brandHtml += '<h3 class="cat-type">' + esc(group.name) +
          ' <span class="cat-type-count">' + list.length + "</span></h3>" +
          '<div class="cat-grid">' + list.map(card).join("") + "</div>";
      });
      if (!brandCount) return;
      brandsShown += 1;
      shown += brandCount;
      html += '<section class="cat-brand" id="brand-' + esc(brand.id) + '">' +
        '<div class="cat-brand-head">' +
          "<h2>" + esc(brand.name) + "</h2>" +
          '<span class="cat-country">' + esc(brand.country) + "</span>" +
          '<span class="cat-brand-count">' + brandCount + " موديل</span>" +
        "</div>" + brandHtml + "</section>";
    });

    resultsEl.innerHTML = html;
    emptyEl.hidden = shown !== 0;
    countEl.textContent = shown
      ? shown + " موديل فـ" + brandsShown + " ماركة"
      : "0 موديل";
  }

  searchEl.addEventListener("input", function () {
    state.q = searchEl.value.trim().toLowerCase();
    render();
  });

  resetEl.addEventListener("click", function () {
    state.brand = "all"; state.type = "all"; state.q = "";
    searchEl.value = "";
    renderChips(); render();
  });


  /* ضوء خفيف كيتبع الفأرة فبطاقات الكتالوغ */
  (function magicCards() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var pending = false;
    var lastCard = null;
    var lastX = 0;
    var lastY = 0;
    function move(event) {
      if (event.pointerType === "touch") return;
      var node = event.target;
      var card = node && node.closest ? node.closest(".cat-card") : null;
      if (!card) return;
      lastCard = card;
      lastX = event.clientX;
      lastY = event.clientY;
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(function () {
        pending = false;
        if (!lastCard) return;
        var box = lastCard.getBoundingClientRect();
        lastCard.style.setProperty("--mx", (lastX - box.left) + "px");
        lastCard.style.setProperty("--my", (lastY - box.top) + "px");
      });
    }
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mousemove", move, { passive: true });
  })();

  fetch(DATA_URL)
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (json) {
      data = json;
      renderChips();
      render();
    })
    .catch(function () {
      countEl.textContent = "تعذر تحميل الكتالوغ";
      resultsEl.innerHTML = '<p class="cat-empty">ما قدرناش نحملو الكتالوغ. عاود تحميل الصفحة.</p>';
    });
})();
