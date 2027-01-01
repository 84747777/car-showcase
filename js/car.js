/* صفحة التفاصيل: سيارة واحدة حسب ?id= */
(function () {
  var App = window.App;

  function byId(id) {
    return document.getElementById(id);
  }

  function specRows(car) {
    var rows = [
      ["الماركة", car.brand],
      ["الموديل", car.model],
      ["السنة", car.year],
      ["المحرك", car.engine],
      ["القوة", car.power + " حصان"],
      ["ناقل الحركة", car.gearbox],
      ["الوقود", car.fuel],
      ["الكيلومتراج", App.km(car.km)],
      ["المدينة", car.city],
      ["اللون", car.color],
      ["الأبواب", car.doors],
      ["المقاعد", car.seats]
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

  function gallery(car) {
    var images = car.images || [];
    var slides = images
      .map(function (img, i) {
        return (
          '<figure class="slide">' +
          '<img src="' + App.escape(img.src) + '" alt="' + App.escape(App.title(car) + " — " + img.view) +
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
      '<div class="gallery-track" id="track" tabindex="0" aria-label="صور السيارة">' + slides + "</div>" +
      (images.length > 1 ? '<div class="gallery-dots" role="tablist" aria-label="تنقل بين الصور">' + dots + "</div>" : "") +
      '<p class="credit" id="credit">' + creditLine(images[0] && images[0].credit) + "</p>" +
      "</div>"
    );
  }

  function wireGallery(car) {
    var track = byId("track");
    var credit = byId("credit");
    var dots = Array.prototype.slice.call(document.querySelectorAll(".gallery-dots .dot"));
    if (!track) return;

    var rtl = getComputedStyle(track).direction === "rtl";
    var current = 0;

    function show(index) {
      var img = car.images[index];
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
  }

  function render(car, data) {
    var site = data.site || {};
    var wa = App.whatsappLink(site.whatsapp, car, site.url);
    var html =
      gallery(car) +
      '<div class="info">' +
      "<h1>" + App.escape(App.title(car)) + "</h1>" +
      '<p class="price">' + App.price(car.price) + "</p>" +
      '<p class="lead">' + App.escape(car.description) + "</p>" +
      '<dl class="specs">' + specRows(car) + "</dl>" +
      (car.features && car.features.length
        ? '<ul class="features">' +
          car.features.map(function (f) { return "<li>" + App.escape(f) + "</li>"; }).join("") +
          "</ul>"
        : "") +
      '<div class="cta">' +
      '<a class="btn btn-wa" href="' + App.escape(wa) + '" target="_blank" rel="noopener">تواصل على واتساب</a>' +
      '<a class="btn btn-ghost" href="index.html">شوف سيارات أخرى</a>' +
      "</div>" +
      '<p class="note">الصور توضيحية للموديل، ماشي بالضرورة نفس السيارة المعروضة. الثمن والمواصفات حسب ما هو مكتوب فوق.</p>' +
      "</div>";

    var detail = byId("detail");
    detail.innerHTML = html;
    detail.hidden = false;
    wireGallery(car);
  }

  function renderSimilar(car, data) {
    var others = (data.cars || []).filter(function (c) { return c.id !== car.id; });
    var near = others
      .sort(function (a, b) {
        var da = Math.abs(a.price - car.price) + (a.brand === car.brand ? 0 : 25000);
        var db = Math.abs(b.price - car.price) + (b.brand === car.brand ? 0 : 25000);
        return da - db;
      })
      .slice(0, 3);
    if (!near.length) return;
    byId("similar").innerHTML = near.map(App.card).join("");
    byId("similar-wrap").hidden = false;
  }

  function init() {
    var id = new URLSearchParams(location.search).get("id");

    App.load()
      .then(function (data) {
        var car = (data.cars || []).filter(function (c) { return c.id === id; })[0];
        if (!car) {
          byId("missing").hidden = false;
          document.title = "السيارة غير موجودة | معرض السيارات";
          return;
        }
        document.title = App.title(car) + " · " + App.price(car.price) + " | معرض السيارات";
        render(car, data);
        renderSimilar(car, data);
      })
      .catch(function (err) {
        console.error(err);
        byId("missing").hidden = false;
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
