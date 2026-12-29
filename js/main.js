// 謝松霖教學網站 — 導覽互動
(function () {
  // 手機版選單開關
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
    // 點選連結後收起選單
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  // 依網址自動標示目前頁面
  var path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (!href) return;
    var target = href.split("/").pop();
    if (target === path || (path === "" && target === "index.html")) {
      a.classList.add("active");
    }
  });
})();
