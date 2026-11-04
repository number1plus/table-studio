(function () {
  function baseSize() {
    var w = document.documentElement.clientWidth;
    var h = window.innerHeight;
    var portrait = window.matchMedia("(max-aspect-ratio: 4/5)").matches;
    var landscapePhone = window.matchMedia("(min-aspect-ratio: 2/3) and (max-height: 500px)").matches;
    var mobile = portrait || landscapePhone;
    var l = 0;
    if (h > w) {
      l = (h / w - 1) / 0.777777778;
      if (l > 1) l = 1;
    }
    var f = mobile && !portrait ? 18 : 9;
    var weight = f + 5 * l;
    var smaller = w < h ? w : h;
    var unit = (smaller * weight) / 100;
    if (unit < 20) unit = 20;
    var px = unit * 0.16;
    document.documentElement.style.setProperty("--base-size", px + "px");
    document.documentElement.style.fontSize = px + "px";
    document.documentElement.classList.toggle("is-mobile", mobile);
  }

  function setupMenu() {
    var overlay = document.querySelector(".menu-overlay");
    var openBtn = document.querySelector(".menu-btn");
    var closeBtn = document.querySelector(".menu-close");
    if (!overlay || !openBtn) return;
    function open() {
      overlay.classList.add("open");
      document.body.classList.add("menu-open");
    }
    function close() {
      overlay.classList.remove("open");
      document.body.classList.remove("menu-open");
    }
    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    overlay.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  function setupSlides() {
    document.querySelectorAll(".slideshow").forEach(function (root) {
      var slides = Array.prototype.slice.call(root.querySelectorAll(".slide"));
      if (slides.length < 2) return;
      var i = 0;
      function show(n) {
        i = (n + slides.length) % slides.length;
        slides.forEach(function (s, idx) {
          s.classList.toggle("is-active", idx === i);
        });
      }
      var prev = root.querySelector(".prev");
      var next = root.querySelector(".next");
      if (prev) prev.addEventListener("click", function () { show(i - 1); });
      if (next) next.addEventListener("click", function () { show(i + 1); });
    });
  }

  baseSize();
  setupMenu();
  setupSlides();
  window.addEventListener("resize", baseSize);
})();
