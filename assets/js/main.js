/* Thenga Singo Developers — site interactions */
(function () {
  "use strict";

  var CONTACT = {
    phone: "0814890252",
    phoneIntl: "27814890252", // WhatsApp / tel international format
    email: "mutshidzithenga001@gmail.com"
  };

  /* ---------- Loader ---------- */
  window.addEventListener("load", function () {
    var loader = document.getElementById("loader");
    if (loader) setTimeout(function () { loader.classList.add("hide"); }, 350);
  });

  document.addEventListener("DOMContentLoaded", function () {
    /* ---------- Year ---------- */
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });

    /* ---------- Theme ---------- */
    var root = document.documentElement;
    var saved = localStorage.getItem("tsd-theme");
    if (saved) root.setAttribute("data-theme", saved);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      syncThemeIcon(btn);
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("tsd-theme", next);
        document.querySelectorAll("[data-theme-toggle]").forEach(syncThemeIcon);
      });
    });
    function syncThemeIcon(btn) {
      var dark = root.getAttribute("data-theme") === "dark";
      btn.innerHTML = dark ? "&#9728;" : "&#9789;"; // sun / moon
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }

    /* ---------- Mobile nav ---------- */
    var burger = document.querySelector(".burger");
    var links = document.querySelector(".nav-links");
    if (burger && links) {
      burger.addEventListener("click", function () {
        burger.classList.toggle("open");
        links.classList.toggle("open");
      });
      links.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () {
          burger.classList.remove("open");
          links.classList.remove("open");
        });
      });
    }

    /* ---------- Header transparency ---------- */
    var header = document.querySelector(".header");
    var isTransparent = header && header.classList.contains("transparent");
    function onScroll() {
      if (header && isTransparent) {
        if (window.scrollY > 60) header.classList.remove("transparent");
        else header.classList.add("transparent");
      }
      var toTop = document.querySelector(".to-top");
      if (toTop) toTop.classList.toggle("show", window.scrollY > 500);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* ---------- Back to top ---------- */
    var toTop = document.querySelector(".to-top");
    if (toTop) toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* ---------- Reveal on scroll ---------- */
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- Counters ---------- */
    var counters = document.querySelectorAll("[data-count]");
    if (counters.length && "IntersectionObserver" in window) {
      var cio = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { runCount(e.target); obs.unobserve(e.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
    }
    function runCount(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var dur = 1600, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = target;
      }
      requestAnimationFrame(step);
    }

    /* ---------- Cookie banner ---------- */
    var cookie = document.getElementById("cookie");
    if (cookie && !localStorage.getItem("tsd-cookie")) {
      setTimeout(function () { cookie.classList.add("show"); }, 1200);
      var accept = cookie.querySelector("[data-cookie-accept]");
      if (accept) accept.addEventListener("click", function () {
        localStorage.setItem("tsd-cookie", "1");
        cookie.classList.remove("show");
      });
    }

    /* ---------- Forms (quote & contact) ---------- */
    document.querySelectorAll("form[data-mailform]").forEach(function (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var status = form.querySelector(".form-status");
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        var subject = encodeURIComponent(form.getAttribute("data-subject") || "Website enquiry");
        var lines = [];
        form.querySelectorAll("input, select, textarea").forEach(function (f) {
          if (!f.name || f.type === "file") return;
          var labelEl = form.querySelector('label[for="' + f.id + '"]');
          var label = labelEl ? labelEl.textContent.replace("*", "").trim() : f.name;
          lines.push(label + ": " + f.value);
        });
        var fileInput = form.querySelector('input[type="file"]');
        if (fileInput && fileInput.files.length) {
          lines.push("Attachment: " + fileInput.files[0].name + " (please attach manually)");
        }
        var body = encodeURIComponent(lines.join("\n"));
        if (status) {
          status.className = "form-status ok";
          status.textContent = "Opening your email app to send this enquiry to Thenga Singo Developers. If nothing happens, email us at " + CONTACT.email + ".";
        }
        window.location.href = "mailto:" + CONTACT.email + "?subject=" + subject + "&body=" + body;
        form.reset();
      });
    });
  });
})();
