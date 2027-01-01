/* صفحة التفاصيل: سيارة واحدة حسب ?id= — مع المفضلة، المقارنة، المشاركة وSEO. */
(function () {
  var App = window.App;
  var car = null;
  var site = {};

  function byId(id) {
    return document.getElementById(id);
  }

  function specRows(c) {
    var rows = [
      ["الماركة", c.brand],
      ["الموديل", c.model],
      ["السنة", c.year],
      ["المحرك", c.engine],
      ["القوة", c.power + " حصان"],
      ["ناقل الحركة", c.gearbox],
      ["الوقود", c.fuel],
      ["الكيلومتراج", App.km(c.km)],
      ["المدينة", c.city],
      ["اللون", c.color],
      ["الأبواب", c.doors],
      ["المقاعد", c.seats]
    ];
    return rows
      .map(function (row) {
        return "<div><dt>" + App.escape(row[0]) + "</dt><dd>" + App.escape(row[1]) + "</dd></div>";
      })
      .join("");
  }

  function creditLine(credit) {
    if (!credit) return "";
    return (
      "صورة: " + App.escape(credit.author) + " · " +
      '<a href="' + App.escape(credit.licenseUrl) + '" rel="license noopener" target="_blank">' + App.escape(credit.license) + "</a> · " +
      '<a href="' + App.escape(credit.page) + '" rel="noopener" target="_blank">Wikimedia Commons</a>'
    );
  }

  function gallery(c) {
    var images = c.images || [];
    var slides = images
      .map(function (img) {
        return (
          '<figure class="slide">' +
          '<img src="' + App.escape(img.src) + '" alt="' + App.escape(App.title(c) + " — " + img.view) +
          '" width="800" height="533" decoding="async">' +
          "<figcaption>" + App.escape(img.view) + "</figcaption>" +
          "</figure>"
        );
      })
      .join("");

    var dots = images
      .map(function (img, i) {
        return (
          '<button type="button" class="dot" role="tab" aria-selected="' + (i === 0 ? "true" : "false") +
          '" aria-label="' + App.escape("صورة " + (i + 1) + ": " + img.view) + '"></button>'
        );
      })
      .join("");

    return (
      '<div class="gallery">' +
      '<div class="gallery-track" id="track" tabindex="0" aria-label="صور السيارة — استعمل الأسهم للتنقل">' + slides + "</div>" +
      (images.length > 1 ? '<div class="gallery-dots" role="tablist" aria-label="تنقل بين الصور">' + dots + "</div>" : "") +
      '<p class="credit" id="credit">' + creditLine(images[0] && images[0].credit) + "</p>" +
      "</div>"
    );
  }

  function wireGallery(c) {
    var track = byId("track");
    var credit = byId("credit");
    var dots = Array.prototype.slice.call(document.querySelectorAll(".gallery-dots .dot"));
    if (!track) return;

    var rtl = getComputedStyle(track).direction === "rtl";
    var current = 0;

    function show(index) {
      var img = c.images[index];
      if (!img) return;
      current = index;
      dots.forEach(function (dot, i) {
        dot.setAttribute("aria-selected", i === index ? "true" : "false");
      });
      if (credit) credit.innerHTML = creditLine(img.credit);
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () {
        var width = track.clientWidth;
        track.scrollLeft = (rtl ? -1 : 1) * i * width;
        show(i);
      });
    });

    track.addEventListener(
      "scroll",
      function () {
        var width = track.clientWidth || 1;
        var index = Math.round(Math.abs(track.scrollLeft) / width);
        if (index !== current) show(index);
      },
      { passive: true }
    );

    track.addEventListener("keydown", function (event) {
      var step = 0;
      if (event.key === "ArrowLeft") step = rtl ? 1 : -1;
      else if (event.key === "ArrowRight") step = rtl ? -1 : 1;
      if (!step) return;
      event.preventDefault();
      var next = Math.min(c.images.length - 1, Math.max(0, current + step));
      var width = track.clientWidth;
      track.scrollLeft = (rtl ? -1 : 1) * next * width;
      show(next);
    });
  }

  function render(c, data) {
    site = data.site || {};
    var wa = App.whatsappLink(site.whatsapp, c, site.url);
    var fav = App.isFavorite(c.id);
    var cmp = App.inCompare(c.id);
    var html =
      gallery(c) +
      '<div class="info">' +
      "<h1>" + App.escape(App.title(c)) + "</h1>" +
      '<p class="price">' + App.price(c.price) + "</p>" +
      '<p class="lead">' + App.escape(c.description) + "</p>" +
      '<dl class="specs">' + specRows(c) + "</dl>" +
      (c.features && c.features.length
        ? '<ul class="features">' +
          c.features.map(function (f) { return "<li>" + App.escape(f) + "</li>"; }).join("") +
          "</ul>"
        : "") +
      '<div class="cta">' +
      '<a class="btn btn-wa" href="' + App.escape(wa) + '" target="_blank" rel="noopener">تواصل على واتساب</a>' +
      '<button class="btn btn-ghost" type="button" id="fav-toggle" data-fav="' + App.escape(c.id) +
      '" aria-pressed="' + (fav ? "true" : "false") + '">' + (fav ? "❤ فالمفضلة" : "♡ زيد للمفضلة") + "</button>" +
      '<button class="btn btn-ghost" type="button" id="cmp-toggle" data-cmp="' + App.escape(c.id) +
      '" aria-pressed="' + (cmp ? "true" : "false") + '">' + (cmp ? "✓ فالمقارنة" : "قارن") + "</button>" +
      '<button class="btn btn-ghost" type="button" id="share-btn">شارك</button>' +
      "</div>" +
      '<p class="note">الصور توضيحية للموديل، ماشي بالضرورة نفس السيارة المعروضة. الثمن والمواصفات حسب ما هو مكتوب فوق.</p>' +
      "</div>";

    var detail = byId("detail");
    detail.innerHTML = html;
    detail.hidden = false;
    wireGallery(c);
    App.syncCardStates(detail);
    wireActions(c);
  }

  function wireActions(c) {
    var favBtn = byId("fav-toggle");
    if (favBtn) {
      favBtn.addEventListener("click", function () {
        var on = App.isFavorite(c.id);
        favBtn.textContent = on ? "♡ زيد للمفضلة" : "❤ فالمفضلة";
      });
    }
    var share = byId("share-btn");
    if (share) {
      share.addEventListener("click", function () {
        share.disabled = true;
        App.shareCar(c, site.url)
          .then(function (result) {
            if (result === "copied") App.toast("تنسخ رابط السيارة. دابا تقدر تلصقو فين بغيت.");
            else if (result === "shared") App.toast("تصيفط الرابط");
            else App.toast("ما تصيفطش الرابط، عاود جرّب.");
          })
          .catch(function () {
            App.toast("ما قدرناش ننسخو الرابط. انسخو من شريط العنوان.");
          })
          .then(function () {
            share.disabled = false;
          });
      });
    }
    document.addEventListener("app:change", function () {
      var on = App.isFavorite(c.id);
      if (favBtn) {
        favBtn.textContent = on ? "❤ فالمفضلة" : "♡ زيد للمفضلة";
        favBtn.setAttribute("aria-pressed", on ? "true" : "false");
      }
      var cmpBtn = byId("cmp-toggle");
      if (cmpBtn) {
        var inCmp = App.inCompare(c.id);
        cmpBtn.setAttribute("aria-pressed", inCmp ? "true" : "false");
        cmpBtn.textContent = inCmp ? "✓ فالمقارنة" : "قارن";
      }
    });
  }

  function absoluteUrl(path) {
    var base = (site.url || location.origin + "/").replace(/\/+$/, "");
    return base + "/" + path;
  }

  function setMeta(selector, attr, value) {
    var el = document.head.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function applySeo(c) {
    var name = App.title(c);
    var desc =
      name + " للبيع ف" + c.city + " ب" + App.price(c.price) + " — " + c.engine + "، " + c.power +
      " حصان، " + c.gearbox + "، " + App.km(c.km) + ". شوف الصور والمواصفات كاملة.";
    var url = absoluteUrl(App.carUrl(c.id));
    var image = absoluteUrl(c.images[0].src);

    document.title = name + " · " + App.price(c.price) + " | " + App.SITE_NAME;
    setMeta('meta[name="description"]', "content", desc);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", name + " · " + App.price(c.price));
    setMeta('meta[property="og:description"]', "content", desc);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:image"]', "content", image);
    setMeta('meta[name="twitter:title"]', "content", name + " · " + App.price(c.price));
    setMeta('meta[name="twitter:description"]', "content", desc);
    setMeta('meta[name="twitter:image"]', "content", image);

    var ld = {
      "@context": "https://schema.org",
      "@type": "Car",
      name: name,
      brand: { "@type": "Brand", name: c.brand },
      model: c.model,
      vehicleModelDate: String(c.year),
      vehicleEngine: { "@type": "EngineSpecification", engineDisplacement: c.engine, enginePower: { "@type": "QuantitativeValue", value: c.power, unitCode: "N12" } },
      vehicleTransmission: c.gearbox,
      fuelType: c.fuel,
      mileageFromOdometer: { "@type": "QuantitativeValue", value: c.km, unitCode: "KMT" },
      color: c.color,
      numberOfDoors: c.doors,
      seatingCapacity: c.seats,
      image: image,
      url: url,
      offers: { "@type": "Offer", price: c.price, priceCurrency: "MAD", availability: "https://schema.org/InStock", url: url }
    };
    var script = document.getElementById("ld-car");
    if (script) script.remove();
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "ld-car";
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }

  function renderSimilar(c, data) {
    var others = (data.cars || []).filter(function (x) { return x.id !== c.id; });
    var near = others
      .sort(function (a, b) {
        var da = Math.abs(a.price - c.price) + (a.brand === c.brand ? 0 : 25000);
        var db = Math.abs(b.price - c.price) + (b.brand === c.brand ? 0 : 25000);
        return da - db;
      })
      .slice(0, 3);
    if (!near.length) return;
    byId("similar").innerHTML = near.map(App.card).join("");
    byId("similar-wrap").hidden = false;
    App.syncCardStates(byId("similar"));
  }

  function init() {
    var id = new URLSearchParams(location.search).get("id");
    App.bindCardButtons();
    App.mountCompareBar();

    App.load()
      .then(function (data) {
        site = data.site || {};
        car = (data.cars || []).filter(function (c) { return c.id === id; })[0];
        if (!car) {
          byId("missing").hidden = false;
          document.title = "السيارة غير موجودة | " + App.SITE_NAME;
          setMeta('meta[name="robots"]', "content", "noindex");
          return;
        }
        render(car, data);
        renderSimilar(car, data);
        applySeo(car);
      })
      .catch(function (err) {
        console.error(err);
        byId("missing").hidden = false;
        byId("load-error").hidden = false;
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
