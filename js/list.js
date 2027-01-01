/* صفحة اللائحة: بحث + فلترة + ترتيب + مفضلة + مقارنة. */
(function () {
  var App = window.App;
  var els = {};
  var cars = [];
  var site = {};
  var favOnly = false;

  function byId(id) {
    return document.getElementById(id);
  }

  function num(value) {
    var n = parseInt(String(value).replace(/[^\d]/g, ""), 10);
    return isNaN(n) ? null : n;
  }

  function readFilters() {
    return {
      q: els.q.value.trim().toLowerCase(),
      brand: els.brand.value,
      city: els.city.value,
      priceMin: num(els.priceMin.value),
      priceMax: num(els.priceMax.value),
      yearMin: num(els.yearMin.value),
      yearMax: num(els.yearMax.value),
      sort: els.sort.value,
      favOnly: favOnly
    };
  }

  function matches(car, f) {
    if (f.favOnly && !App.isFavorite(car.id)) return false;
    if (f.brand && car.brand !== f.brand) return false;
    if (f.city && car.city !== f.city) return false;
    if (f.priceMin !== null && car.price < f.priceMin) return false;
    if (f.priceMax !== null && car.price > f.priceMax) return false;
    if (f.yearMin !== null && car.year < f.yearMin) return false;
    if (f.yearMax !== null && car.year > f.yearMax) return false;
    if (f.q) {
      var hay = [car.brand, car.model, car.city, car.year, car.fuel, car.gearbox, car.brandKey, car.modelKey]
        .join(" ")
        .toLowerCase();
      if (hay.indexOf(f.q) === -1) return false;
    }
    return true;
  }

  function sortCars(list, mode) {
    var copy = list.slice();
    if (mode === "price-asc") {
      copy.sort(function (a, b) { return a.price - b.price; });
    } else if (mode === "price-desc") {
      copy.sort(function (a, b) { return b.price - a.price; });
    } else if (mode === "km-asc") {
      copy.sort(function (a, b) { return a.km - b.km; });
    } else {
      copy.sort(function (a, b) {
        return b.year - a.year || a.km - b.km;
      });
    }
    return copy;
  }

  function syncUrl(f) {
    if (!window.history || !window.history.replaceState) return;
    var params = new URLSearchParams();
    if (f.q) params.set("q", f.q);
    if (f.brand) params.set("brand", f.brand);
    if (f.city) params.set("city", f.city);
    if (f.priceMin !== null) params.set("pmin", f.priceMin);
    if (f.priceMax !== null) params.set("pmax", f.priceMax);
    if (f.yearMin !== null) params.set("ymin", f.yearMin);
    if (f.yearMax !== null) params.set("ymax", f.yearMax);
    if (f.sort !== "newest") params.set("sort", f.sort);
    if (f.favOnly) params.set("fav", "1");
    var query = params.toString();
    history.replaceState(null, "", query ? "?" + query : location.pathname);
  }

  function renderEmpty(list, f) {
    var hasFilters = !!(f.q || f.brand || f.city || f.priceMin !== null || f.priceMax !== null || f.yearMin !== null || f.yearMax !== null || f.favOnly);
    els.empty.hidden = list.length !== 0;
    if (list.length) return;
    if (f.favOnly && !App.favorites().length) {
      els.emptyMsg.textContent = "ما عندك حتى سيارة فالمفضلة. دوس على القلب فالبطاقة باش تحفظها هنا.";
      els.emptyAction.textContent = "شوف كل السيارات";
    } else if (f.favOnly) {
      els.emptyMsg.textContent = "المفضلة اللي عندك ما كايناش مع هاد الفلاتر.";
      els.emptyAction.textContent = "مسح الفلاتر";
    } else if (hasFilters) {
      els.emptyMsg.textContent = "ما لقيناش سيارة بهاد المواصفات. جرّب توسّع البحث ولا مسح الفلاتر.";
      els.emptyAction.textContent = "مسح الفلاتر";
    } else {
      els.emptyMsg.textContent = "ما كايناش سيارات فالمعرض دابا.";
      els.emptyAction.textContent = "عاود حمّل الصفحة";
    }
  }

  function render() {
    var f = readFilters();
    var list = sortCars(cars.filter(function (car) { return matches(car, f); }), f.sort);
    els.results.innerHTML = list.map(App.card).join("");
    els.results.removeAttribute("aria-busy");
    els.count.textContent = App.count(list.length) + (f.favOnly ? " فالمفضلة" : "");
    renderEmpty(list, f);
    syncUrl(f);
    App.syncCardStates(els.results);
  }

  function reset() {
    els.q.value = "";
    els.brand.value = "";
    els.city.value = "";
    els.priceMin.value = "";
    els.priceMax.value = "";
    els.yearMin.value = "";
    els.yearMax.value = "";
    els.sort.value = "newest";
    setFavOnly(false);
    render();
  }

  function setFavOnly(on) {
    favOnly = !!on;
    els.favOnly.setAttribute("aria-pressed", favOnly ? "true" : "false");
    els.favOnly.classList.toggle("is-on", favOnly);
  }

  function fillSelects() {
    var brands = Array.from(new Set(cars.map(function (c) { return c.brand; })));
    var cities = Array.from(new Set(cars.map(function (c) { return c.city; }))).sort();
    brands.forEach(function (brand) {
      var opt = document.createElement("option");
      opt.value = brand;
      opt.textContent = brand;
      els.brand.appendChild(opt);
    });
    cities.forEach(function (city) {
      var opt = document.createElement("option");
      opt.value = city;
      opt.textContent = city;
      els.city.appendChild(opt);
    });
  }

  function applyUrlFilters() {
    var params = new URLSearchParams(location.search);
    if (params.get("q")) els.q.value = params.get("q");
    if (params.get("brand")) els.brand.value = params.get("brand");
    if (params.get("city")) els.city.value = params.get("city");
    if (params.get("pmin")) els.priceMin.value = params.get("pmin");
    if (params.get("pmax")) els.priceMax.value = params.get("pmax");
    if (params.get("ymin")) els.yearMin.value = params.get("ymin");
    if (params.get("ymax")) els.yearMax.value = params.get("ymax");
    if (params.get("sort")) els.sort.value = params.get("sort");
    if (params.get("fav") === "1") setFavOnly(true);
  }

  function bind() {
    ["q", "brand", "city", "priceMin", "priceMax", "yearMin", "yearMax", "sort"].forEach(function (key) {
      els[key].addEventListener("input", render);
      els[key].addEventListener("change", render);
    });
    els.reset.addEventListener("click", reset);
    els.favOnly.addEventListener("click", function () {
      setFavOnly(!favOnly);
      render();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-reset]"), function (btn) {
      btn.addEventListener("click", reset);
    });
    document.addEventListener("app:change", function () {
      App.syncCardStates(els.results);
      if (favOnly) render();
    });
  }

  function init() {
    ["q", "brand", "city", "priceMin", "priceMax", "yearMin", "yearMax", "sort", "reset", "count",
      "results", "empty", "emptyMsg", "emptyAction", "favOnly"].forEach(function (key) {
      els[key] = byId(key);
    });

    els.results.innerHTML = App.skeleton(6);
    els.results.setAttribute("aria-busy", "true");
    App.bindCardButtons();
    App.mountCompareBar();

    App.load()
      .then(function (data) {
        cars = data.cars || [];
        site = data.site || {};
        document.title = (site.name || App.SITE_NAME) + " | " + App.count(cars.length) + " للبيع بالمغرب";
        fillSelects();
        applyUrlFilters();
        bind();
        render();
      })
      .catch(function (err) {
        console.error(err);
        els.results.innerHTML = "";
        els.results.removeAttribute("aria-busy");
        byId("load-error").hidden = false;
        els.count.textContent = "";
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
