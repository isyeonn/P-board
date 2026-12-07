// #price 요소의 data-price-src(JSON)에서 가격을 읽어 스펙 표에 표시합니다.
(function () {
  var el = document.getElementById("price");
  if (!el || !el.dataset.priceSrc) return;
  fetch(el.dataset.priceSrc, {cache: "no-store"}).then(function (r) { return r.json(); }).then(function (d) {
    if (!d.display) return;
    el.innerHTML = '<b style="font-weight:500">' + d.display + '</b> <small style="opacity:.6">· ' +
      String(d.checked_at || "").split(" ")[0] + ' 기준</small>';
  }).catch(function () {});
})();
