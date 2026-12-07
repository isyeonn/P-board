/*
 * 햄버거 메뉴 + 오른쪽 절반 슬라이드 패널 (페이지를 가리지 않음, 바깥 클릭 시 닫힘).
 * - 왼쪽: 현재 페이지에서 data-menu="이름" 이 붙은 요소를 자동으로 모아 섹션 메뉴를 만듭니다.
 * - 오른쪽: assets/boards.js 의 MOODBOARDS 목록으로 무드보드(Vol) 메뉴를 만듭니다.
 * 새 페이지에서는 <head> 에 menu.css, </body> 앞에 boards.js → menu.js 만 넣으면 됩니다.
 */
(function () {
  var script = document.currentScript;
  var root = script.src.replace(/assets\/menu\.js.*$/, "");
  var here = location.href.split("#")[0];

  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function isCurrent(href){
    var abs = new URL(href, root).href;
    return abs === here || (/index\.html$/.test(abs) && here === abs.replace(/index\.html$/, ""));
  }

  var sections = Array.prototype.slice.call(document.querySelectorAll("[data-menu]"));
  sections.forEach(function (el, i) { if (!el.id) el.id = "sec-" + (i + 1); });

  var secHtml = sections.map(function (el, i) {
    return '<li><a href="#' + el.id + '" style="transition-delay:' + (0.15 + i * 0.06) + 's"><small>' +
      String(i + 1).padStart(2, "0") + "</small>" + esc(el.getAttribute("data-menu")) + "</a></li>";
  }).join("");

  var boards = window.MOODBOARDS || [];
  var boardHtml = boards.map(function (b, i) {
    var inner = '<span class="v">VOL.' + esc(b.vol) + '</span><span><span class="t">' + esc(b.title) +
      '</span><span class="g">' + esc(b.tagline || "") + '</span></span><span class="arrow">→</span>';
    var delay = ' style="transition-delay:' + (0.25 + i * 0.07) + 's"';
    if (b.soon) return "<li" + delay + '><span class="soon">' + inner + "</span></li>";
    var cur = isCurrent(b.href) ? ' class="current" aria-current="page"' : "";
    return "<li" + delay + '><a href="' + esc(new URL(b.href, root).href) + '"' + cur + ">" + inner + "</a></li>";
  }).join("");

  var btn = document.createElement("button");
  btn.className = "mb-menu-btn";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "mb-overlay");
  btn.innerHTML = '<span class="bars" aria-hidden="true"></span><span class="txt">Menu</span>';

  var nav = document.createElement("nav");
  nav.className = "mb-overlay";
  nav.id = "mb-overlay";
  nav.setAttribute("aria-label", "메뉴");
  nav.innerHTML =
    (sections.length ? '<div><h4>On this board</h4><ol class="mb-sections">' + secHtml + "</ol></div>" : "") +
    '<div><h4>Mood Boards</h4><ol class="mb-boards">' + boardHtml + "</ol></div>" +
    '<div class="mb-foot">P-BOARD · MOOD BOARD ARCHIVE</div>';

  document.body.appendChild(nav);
  document.body.appendChild(btn);

  function setOpen(open) {
    document.documentElement.classList.toggle("mb-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.querySelector(".txt").textContent = open ? "Close" : "Menu";
  }
  btn.addEventListener("click", function () {
    setOpen(!document.documentElement.classList.contains("mb-open"));
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  // 패널 바깥(페이지)을 클릭하면 닫힘 — 페이지는 가리지 않고 그대로 보이고 스크롤됩니다
  document.addEventListener("click", function (e) {
    if (document.documentElement.classList.contains("mb-open") && !nav.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
})();
