/* أدوات مشتركة بين الصفحات: تحميل البيانات، التنسيق، المفضلة، المقارنة، المشاركة. بلا أي مكتبة خارجية. */
(function () {
  var App = {};

  App.DATA_URL = "data/cars.json";
  App.FAV_KEY = "carShowcase.favorites.v1";
  App.CMP_KEY = "carShowcase.compare.v1";
  App.SITE_NAME = "معرض السيارات";

  /* ===== تخزين محلي آمن (localStorage ممكن يكون مسدود) ===== */
  function safeRead(key) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return [];
      var value = JSON.parse(raw);
      if (!Array.isArray(value)) return [];
      return value.filter(function (item) {
        return typeof item === "string";
      });
    } catch (e) {
      return [];
    }
  }

  function safeWrite(key, list) {
    try {
      window.localStorage.setItem(key, JSON.stringify(list));
    } catch (e) {
      /* الوضع الخاص ولا تخزين مسدود: الموقع كيبقى خدام بلا حفظ */
    }
  }

  function announce() {
    try {
      document.dispatchEvent(new CustomEvent("app:change"));
    } catch (e) {
      /* متصفحات قديمة */
    }
  }

  /* ===== تحميل البيانات ===== */
  App.load = function () {
    if (App._promise) return App._promise;
    App._promise = fetch(App.DATA_URL, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    }).then(function (data) {
      App.site = (data && data.site) || {};
      return data;
    });
    return App._promise;
  };

  /* ===== تنسيق ===== */
  App.escape = function (value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  App.number = function (value) {
    var n = Number(value) || 0;
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  App.price = function (value) {
    return App.number(value) + " درهم";
  };

  App.km = function (value) {
    return App.number(value) + " كم";
  };

  App.count = function (n) {
    if (n === 0) return "ما كاين حتى سيارة";
    if (n === 1) return "سيارة واحدة";
    if (n === 2) return "سيارتان";
    if (n >= 3 && n <= 10) return n + " سيارات";
    return n + " سيارة";
  };

  App.title = function (car) {
    return car.brand + " " + car.model + " " + car.year;
  };

  App.carUrl = function (id) {
    return "car.html?id=" + encodeURIComponent(id);
  };

  App.whatsappLink = function (number, car, siteUrl) {
    var digits = String(number || "").replace(/[^\d]/g, "");
    var text =
      "سلام، بغيت معلومات على " +
      App.title(car) +
      " (" +
      App.price(car.price) +
      ") فمعرض السيارات: " +
      siteUrl +
      App.carUrl(car.id);
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(text);
  };

  /* ===== المفضلة ===== */
  App.favorites = function () {
    return safeRead(App.FAV_KEY);
  };

  App.isFavorite = function (id) {
    return App.favorites().indexOf(id) !== -1;
  };

  App.toggleFavorite = function (id) {
    var list = App.favorites();
    var index = list.indexOf(id);
    var added = index === -1;
    if (added) list.push(id);
    else list.splice(index, 1);
    safeWrite(App.FAV_KEY, list);
    announce();
    return added;
  };

  /* ===== المقارنة (جوج سيارات بالكثر) ===== */
  App.compareList = function () {
    return safeRead(App.CMP_KEY);
  };

  App.inCompare = function (id) {
    return App.compareList().indexOf(id) !== -1;
  };

  App.toggleCompare = function (id) {
    var list = App.compareList();
    var index = list.indexOf(id);
    if (index === -1) {
      if (list.length >= 2) return { ok: false, added: false };
      list.push(id);
      safeWrite(App.CMP_KEY, list);
      announce();
      return { ok: true, added: true };
    }
    list.splice(index, 1);
    safeWrite(App.CMP_KEY, list);
    announce();
    return { ok: true, added: false };
  };

  App.setCompare = function (list) {
    safeWrite(App.CMP_KEY, list.slice(0, 2));
    announce();
  };

  App.clearCompare = function () {
    safeWrite(App.CMP_KEY, []);
    announce();
  };

  /* ===== تنبيهات قصيرة ===== */
  App.toast = function (message) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-on");
    clearTimeout(App._toastTimer);
    App._toastTimer = setTimeout(function () {
      el.classList.remove("is-on");
    }, 2800);
  };

  /* ===== المشاركة ===== */
  App.absoluteCarUrl = function (id, siteUrl) {
    var base = siteUrl || location.origin + location.pathname.replace(/[^/]*$/, "");
    return String(base).replace(/\/+$/, "") + "/" + App.carUrl(id);
  };

  App.copyText = function (text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return App._legacyCopy(text);
      });
    }
    return App._legacyCopy(text);
  };

  App._legacyCopy = function (text) {
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "readonly");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error("copy failed"));
    });
  };

  App.shareCar = function (car, siteUrl) {
    var url = App.absoluteCarUrl(car.id, siteUrl);
    var payload = {
      title: App.title(car) + " · " + App.price(car.price),
      text: App.title(car) + " — " + App.price(car.price) + " فمعرض السيارات",
      url: url
    };
    if (navigator.share) {
      return navigator
        .share(payload)
        .then(function () {
          return "shared";
        })
        .catch(function (err) {
          if (err && err.name === "AbortError") return "aborted";
          return App.copyText(url).then(function () {
            return "copied";
          });
        });
    }
    return App.copyText(url).then(function () {
      return "copied";
    });
  };

  /* ===== البطاقة ===== */
  var WA =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.04 2.5a9.4 9.4 0 0 0-8 14.3L2.5 21.5l4.83-1.5a9.4 9.4 0 1 0 4.71-17.5zm0 1.7a7.7 7.7 0 0 1 0 15.4 7.6 7.6 0 0 1-3.9-1.07l-.34-.2-2.87.89.9-2.8-.2-.34a7.7 7.7 0 0 1 6.4-11.88zm-3.2 3.6c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.42 1.02 2.59.13.17 1.74 2.78 4.28 3.79 2.1.83 2.53.67 2.99.63.46-.05 1.48-.6 1.69-1.19.2-.58.2-1.08.14-1.19-.06-.1-.23-.16-.48-.29-.25-.12-1.48-.73-1.71-.81-.23-.09-.4-.13-.56.12-.17.25-.65.82-.8.99-.14.16-.29.18-.54.06-.25-.13-1.06-.4-2.02-1.25-.75-.67-1.25-1.49-1.4-1.74-.14-.25-.01-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.44-.06-.12-.55-1.35-.76-1.84-.2-.48-.4-.42-.55-.42h-.4z"/></svg>';

  var HEART =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20.7 4.9 13.6a4.9 4.9 0 0 1 0-6.9 4.9 4.9 0 0 1 6.9 0l.2.2.2-.2a4.9 4.9 0 0 1 6.9 0 4.9 4.9 0 0 1 0 6.9z"/></svg>';

  App.card = function (car) {
    var url = App.carUrl(car.id);
    var name = App.title(car);
    var alt = "صورة " + name;
    var fav = App.isFavorite(car.id);
    var cmp = App.inCompare(car.id);
    return (
      '<article class="card" data-card="' + App.escape(car.id) + '">' +
      '<div class="card-media">' +
      '<a class="card-media-link" href="' + url + '" tabindex="-1" aria-hidden="true">' +
      '<img src="' + App.escape(car.images[0].src) + '" alt="' + App.escape(alt) +
      '" width="800" height="533" loading="lazy" decoding="async">' +
      "</a>" +
      '<span class="badge">' + App.escape(car.year) + "</span>" +
      '<button class="fav-btn" type="button" data-fav="' + App.escape(car.id) + '" aria-pressed="' +
      (fav ? "true" : "false") + '" aria-label="' + App.escape((fav ? "حيّد من المفضلة: " : "زيد للمفضلة: ") + name) +
      '" title="' + App.escape(fav ? "حيّد من المفضلة" : "زيد للمفضلة") + '">' + HEART + "</button>" +
      "</div>" +
      '<div class="card-body">' +
      '<h2 class="card-title"><a href="' + url + '">' + App.escape(name) + "</a></h2>" +
      '<ul class="meta">' +
      "<li>" + App.escape(car.fuel) + "</li>" +
      "<li>" + App.escape(car.gearbox) + "</li>" +
      "<li>" + App.km(car.km) + "</li>" +
      "<li>" + App.escape(car.city) + "</li>" +
      "</ul>" +
      '<p class="price">' + App.price(car.price) + "</p>" +
      '<div class="card-actions">' +
      '<a class="btn" href="' + url + '">التفاصيل</a>' +
      (App.site && App.site.whatsapp
        ? '<a class="btn btn-wa btn-icon" href="' +
          App.escape(App.whatsappLink(App.site.whatsapp, car, App.site.url)) +
          '" target="_blank" rel="noopener" aria-label="' +
          App.escape("تواصل على واتساب بخصوص " + name) + '" title="واتساب">' + WA + "</a>"
        : "") +
      '<button class="btn btn-ghost cmp-btn" type="button" data-cmp="' + App.escape(car.id) +
      '" aria-pressed="' + (cmp ? "true" : "false") + '" aria-label="' +
      App.escape((cmp ? "حيّد من المقارنة: " : "زيد للمقارنة: ") + name) + '">' +
      (cmp ? "✓ فالمقارنة" : "قارن") +
      "</button>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  };

  App.skeleton = function (n) {
    var out = "";
    for (var i = 0; i < n; i += 1) {
      out +=
        '<div class="card skeleton" aria-hidden="true">' +
        '<div class="card-media"></div>' +
        '<div class="card-body">' +
        '<p class="sk-line sk-title"></p>' +
        '<p class="sk-line"></p>' +
        '<p class="sk-line sk-short"></p>' +
        "</div>" +
        "</div>";
    }
    return out;
  };

  /* ===== ربط أزرار المفضلة والمقارنة داخل حاوية ===== */
  App.syncCardStates = function (root) {
    var scope = root || document;
    Array.prototype.forEach.call(scope.querySelectorAll("[data-fav]"), function (btn) {
      var id = btn.getAttribute("data-fav");
      var on = App.isFavorite(id);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      var card = btn.closest("[data-card]");
      var link = card ? card.querySelector(".card-title a") : null;
      var name = link ? link.textContent : "";
      if (name) btn.setAttribute("aria-label", (on ? "حيّد من المفضلة: " : "زيد للمفضلة: ") + name);
      btn.setAttribute("title", on ? "حيّد من المفضلة" : "زيد للمفضلة");
    });
    Array.prototype.forEach.call(scope.querySelectorAll("[data-cmp]"), function (btn) {
      var id = btn.getAttribute("data-cmp");
      var on = App.inCompare(id);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      if (btn.classList.contains("cmp-btn")) btn.textContent = on ? "✓ فالمقارنة" : "قارن";
    });
  };

  App.bindCardButtons = function () {
    if (App._bound) return;
    App._bound = true;
    document.addEventListener("click", function (event) {
      var fav = event.target.closest ? event.target.closest("[data-fav]") : null;
      if (fav) {
        event.preventDefault();
        var addedFav = App.toggleFavorite(fav.getAttribute("data-fav"));
        App.toast(addedFav ? "تزادت للمفضلة ❤" : "تحيّدات من المفضلة");
        return;
      }
      var cmp = event.target.closest ? event.target.closest("[data-cmp]") : null;
      if (cmp) {
        event.preventDefault();
        var result = App.toggleCompare(cmp.getAttribute("data-cmp"));
        if (!result.ok) {
          App.toast("المقارنة بين جوج سيارات فقط. حيّد واحدة قبل ما تزيد أخرى.");
          return;
        }
        App.toast(result.added ? "تزادت للمقارنة" : "تحيّدات من المقارنة");
        return;
      }
      var clear = event.target.closest ? event.target.closest("[data-compare-clear]") : null;
      if (clear) {
        event.preventDefault();
        App.clearCompare();
      }
    });
  };

  /* ===== شريط المقارنة فأسفل الشاشة ===== */
  App.mountCompareBar = function () {
    var bar = document.getElementById("compare-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "compare-bar";
      bar.className = "compare-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "المقارنة");
      document.body.appendChild(bar);
    }
    function paint() {
      var ids = App.compareList();
      if (!ids.length) {
        bar.hidden = true;
        bar.innerHTML = "";
        document.body.classList.remove("has-compare");
        return;
      }
      bar.hidden = false;
      document.body.classList.add("has-compare");
      var href = "compare.html?ids=" + ids.map(encodeURIComponent).join(",");
      bar.innerHTML =
        '<div class="wrap compare-inner">' +
        '<p class="compare-text">' + App.count(ids.length) + " فالمقارنة" +
        (ids.length < 2 ? " — زيد سيارة أخرى باش تقارن" : "") + "</p>" +
        '<div class="compare-actions">' +
        (ids.length === 2
          ? '<a class="btn" href="' + href + '">قارن دابا</a>'
          : '<a class="btn btn-ghost" href="' + href + '">شوف المقارنة</a>') +
        '<button class="btn btn-ghost" type="button" data-compare-clear>مسح</button>' +
        "</div>" +
        "</div>";
    }
    paint();
    if (!App._barBound) {
      App._barBound = true;
      document.addEventListener("app:change", paint);
    }
  };

  window.App = App;
})();
