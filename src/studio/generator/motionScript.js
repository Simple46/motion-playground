// The only JavaScript in an exported site: reveal on scroll, counting numbers,
// the light and dark switch, and the mobile menu.
export const MOTION_JS = `(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var animated = document.querySelectorAll("[data-anim]");
  var counters = document.querySelectorAll("[data-count]");
  var hasObserver = "IntersectionObserver" in window;

  // Reveal on scroll. Without IntersectionObserver, everything is simply shown.
  if (!hasObserver) {
    animated.forEach(function (el) { el.classList.add("in"); });
  } else {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    animated.forEach(function (el) { reveal.observe(el); });
  }

  // Numbers that count up. People who prefer reduced motion see the final number straight away.
  function countUp(el) {
    var raw = el.getAttribute("data-count");
    var end = parseFloat(raw);
    if (isNaN(end)) return;

    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var decimals = (raw.split(".")[1] || "").length;
    var start = null;

    function show(value) {
      el.textContent = prefix + value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
    }

    function frame(time) {
      if (start === null) start = time;
      var progress = Math.min((time - start) / 1400, 1);
      show(end * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  if (hasObserver && !reduce) {
    var counting = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          countUp(entry.target);
          counting.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counting.observe(el); });
  }

  // Light and dark switch. The choice is remembered on this device.
  var themeButton = document.querySelector(".theme-btn");
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var root = document.documentElement;
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Mobile menu
  var button = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (button && nav) {
    button.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      }
    });
  }
})();`;
