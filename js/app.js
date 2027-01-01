/* أدوات مشتركة بين صفحة اللائحة وصفحة التفاصيل. بلا أي مكتبة خارجية. */
(function () {
  var App = {};

  App.DATA_URL = "data/cars.json";

  App.load = function () {
    if (App._promise) return App._promise;
    App._promise = fetch(App.DATA_URL, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    });
    return App._promise;
  };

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

  App.card = function (car) {
    var url = App.carUrl(car.id);
    var alt = "صورة " + App.title(car);
    return (
      '<article class="card">' +
      '<a class="card-media" href="' + url + '" tabindex="-1" aria-hidden="true">' +
      '<img src="' + App.escape(car.images[0].src) + '" alt="' + App.escape(alt) + '" width="800" height="533" loading="lazy" decoding="async">' +
      '<span class="badge">' + App.escape(car.year) + "</span>" +
      "</a>" +
      '<div class="card-body">' +
      '<h2 class="card-title"><a href="' + url + '">' + App.escape(App.title(car)) + "</a></h2>" +
      '<ul class="meta">' +
      "<li>" + App.escape(car.fuel) + "</li>" +
      "<li>" + App.escape(car.gearbox) + "</li>" +
      "<li>" + App.km(car.km) + "</li>" +
      "<li>" + App.escape(car.city) + "</li>" +
      "</ul>" +
      '<p class="price">' + App.price(car.price) + "</p>" +
      '<a class="btn" href="' + url + '">التفاصيل</a>' +
      "</div>" +
      "</article>"
    );
  };

  window.App = App;
})();
