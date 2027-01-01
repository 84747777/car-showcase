/* صفحة المفضلة: كتعرض السيارات المحفوظة فـ localStorage. */
(function () {
  var App = window.App;
  var cars = [];

  function byId(id) {
    return document.getElementById(id);
  }

  function render() {
    var ids = App.favorites();
    var list = ids
      .map(function (id) {
        return cars.filter(function (c) { return c.id === id; })[0];
      })
      .filter(Boolean);

    var results = byId("fav-results");
    results.innerHTML = list.map(App.card).join("");
    results.removeAttribute("aria-busy");
    byId("fav-count").textContent = list.length ? App.count(list.length) + " فالمفضلة" : "";
    byId("fav-empty").hidden = list.length !== 0;
    if (!list.length && ids.length) {
      byId("fav-empty-msg").textContent = "السيارات اللي كانت فالمفضلة ما بقاتش فالمعرض.";
    }
    App.syncCardStates(results);
  }

  function init() {
    var results = byId("fav-results");
    results.innerHTML = App.skeleton(3);
    results.setAttribute("aria-busy", "true");
    App.bindCardButtons();
    App.mountCompareBar();

    App.load()
      .then(function (data) {
        cars = data.cars || [];
        render();
        document.addEventListener("app:change", render);
      })
      .catch(function (err) {
        console.error(err);
        results.innerHTML = "";
        results.removeAttribute("aria-busy");
        byId("load-error").hidden = false;
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
