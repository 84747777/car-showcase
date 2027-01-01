/* صفحة المقارنة: جوج سيارات جنب لجنب (?ids=a,b ولا من localStorage). */
(function () {
  var App = window.App;
  var cars = [];

  function byId(id) {
    return document.getElementById(id);
  }

  function parseUrlIds() {
    var raw = new URLSearchParams(location.search).get("ids");
    if (!raw) return [];
    return raw.split(",").map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 2);
  }

  function syncUrl(ids) {
    if (!window.history || !window.history.replaceState) return;
    var next = ids.length ? "?ids=" + ids.map(encodeURIComponent).join(",") : location.pathname;
    history.replaceState(null, "", next);
  }

  function rows(a, b) {
    var defs = [
      ["الثمن", function (c) { return App.price(c.price); }, function (c) { return c.price; }],
      ["السنة", function (c) { return String(c.year); }, function (c) { return c.year; }],
      ["المحرك", function (c) { return c.engine; }],
      ["القوة", function (c) { return c.power + " حصان"; }, function (c) { return c.power; }],
      ["ناقل الحركة", function (c) { return c.gearbox; }],
      ["الوقود", function (c) { return c.fuel; }],
      ["الكيلومتراج", function (c) { return App.km(c.km); }, function (c) { return c.km; }],
      ["المدينة", function (c) { return c.city; }],
      ["اللون", function (c) { return c.color; }],
      ["الأبواب", function (c) { return String(c.doors); }, function (c) { return c.doors; }],
      ["المقاعد", function (c) { return String(c.seats); }, function (c) { return c.seats; }]
    ];
    return defs.map(function (def) {
      var label = def[0];
      var text = def[1];
      var value = def[2];
      var differ = value ? value(a) !== value(b) : String(text(a)) !== String(text(b));
      return {
        label: label,
        a: text(a),
        b: text(b),
        differ: differ
      };
    });
  }

  function column(c) {
    return (
      '<th scope="col" class="cmp-col">' +
      '<a class="cmp-thumb" href="' + App.carUrl(c.id) + '">' +
      '<img src="' + App.escape(c.images[0].src) + '" alt="' + App.escape("صورة " + App.title(c)) +
      '" width="800" height="533" loading="eager" decoding="async">' +
      "</a>" +
      '<a class="cmp-name" href="' + App.carUrl(c.id) + '">' + App.escape(App.title(c)) + "</a>" +
      '<span class="cmp-city">' + App.escape(c.city) + "</span>" +
      '<button class="btn btn-ghost cmp-remove" type="button" data-cmp="' + App.escape(c.id) +
      '" aria-label="' + App.escape("حيّد من المقارنة: " + App.title(c)) + '">حيّد</button>' +
      "</th>"
    );
  }

  function render(list) {
    var body = byId("compare-body");
    if (list.length < 2) {
      body.innerHTML = "";
      var msg = byId("cmp-empty-msg");
      msg.textContent = list.length === 1
        ? "عندك سيارة واحدة فالمقارنة. زيد سيارة أخرى باش تقارن جنب لجنب."
        : "ما كايناش جوج سيارات مختارين. رجع للائحة ودوس على «قارن» فجوج بطاقات.";
      byId("cmp-empty").hidden = false;
      return;
    }
    byId("cmp-empty").hidden = true;
    var a = list[0];
    var b = list[1];
    var cheaper = a.price === b.price ? null : a.price < b.price ? "a" : "b";
    var table =
      '<div class="table-scroll">' +
      '<table class="cmp-table">' +
      "<caption class=\"sr-only\">مقارنة " + App.escape(App.title(a)) + " مع " + App.escape(App.title(b)) + "</caption>" +
      "<thead><tr><td class=\"cmp-label\"><span class=\"sr-only\">المواصفة</span></td>" + column(a) + column(b) + "</tr></thead>" +
      "<tbody>" +
      rows(a, b)
        .map(function (row) {
          var badge = "";
          if (row.label === "الثمن" && cheaper) {
            var side = cheaper === "a" ? "a" : "b";
            badge = side;
          }
          function cell(side, text) {
            var cls = "cmp-cell" + (row.differ ? " is-diff" : "");
            var tag = row.label === "الثمن" && badge === side ? '<span class="tag-best">أرخص</span>' : "";
            return '<td class="' + cls + '" data-label="' + App.escape(row.label) + '">' + App.escape(text) + tag + "</td>";
          }
          return (
            "<tr>" +
            '<th scope="row" class="cmp-label">' + App.escape(row.label) + "</th>" +
            cell("a", row.a) +
            cell("b", row.b) +
            "</tr>"
          );
        })
        .join("") +
      "<tr>" +
      '<th scope="row" class="cmp-label">التفاصيل</th>' +
      '<td class="cmp-cell"><a class="btn" href="' + App.carUrl(a.id) + '">صفحة السيارة</a></td>' +
      '<td class="cmp-cell"><a class="btn" href="' + App.carUrl(b.id) + '">صفحة السيارة</a></td>' +
      "</tr>" +
      "</tbody></table></div>" +
      '<p class="cmp-hint">الخانات الملوّنة هي المواصفات اللي كتختلف بين الجوج.</p>';

    body.innerHTML = table;
    App.syncCardStates(body);
    document.title = App.title(a) + " ضد " + App.title(b) + " | المقارنة";
    var can = document.querySelector('link[rel="canonical"]');
    if (can) can.setAttribute("href", location.origin + location.pathname + "?ids=" + a.id + "," + b.id);
  }

  function paint() {
    var ids = App.compareList();
    var list = ids
      .map(function (id) {
        return cars.filter(function (c) { return c.id === id; })[0];
      })
      .filter(Boolean);
    render(list);
  }

  function init() {
    App.bindCardButtons();
    App.mountCompareBar();
    App.load()
      .then(function (data) {
        cars = data.cars || [];
        var urlIds = parseUrlIds();
        if (urlIds.length && JSON.stringify(urlIds) !== JSON.stringify(App.compareList())) {
          App.setCompare(urlIds);
        }
        paint();
        document.addEventListener("app:change", function () {
          syncUrl(App.compareList());
          paint();
        });
      })
      .catch(function (err) {
        console.error(err);
        byId("load-error").hidden = false;
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
