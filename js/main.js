/* =========================================================
   Nir Hermelin — main.js
   Vanilla JS. No libraries. The nervous system of the site.
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Page loader ---------- */
  var loader = document.querySelector(".loader");
  function hideLoader() {
    if (loader) loader.classList.add("done");
    document.body.classList.add("loaded");
  }
  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader);
    // Safety net: never trap the visitor behind a loader
    setTimeout(hideLoader, 2500);
  }

  /* ---------- Nav: solid on scroll ---------- */
  var nav = document.querySelector(".nav");
  function onScrollNav() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- Subtle hero parallax ---------- */
  var heroInner = document.querySelector("[data-parallax]");
  if (heroInner && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight) {
          heroInner.style.transform = "translateY(" + y * 0.16 + "px)";
          heroInner.style.opacity = Math.max(1 - y / (window.innerHeight * 0.9), 0);
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Nervous system diagram ---------- */
  var diagram = document.querySelector(".diagram-wrap");
  if (diagram && "IntersectionObserver" in window) {
    var dObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            diagram.classList.add("animate");
            dObserver.unobserve(diagram);
          }
        });
      },
      { threshold: 0.35 }
    );
    dObserver.observe(diagram);
  } else if (diagram) {
    diagram.classList.add("animate");
  }

  /* State data — straight from how Nir teaches it */
  var STATES = {
    regulated: {
      name: "Regulated",
      color: "#7a9e7e",
      tagline: "Calm, clear, and connected. The animal is just chilling.",
      reward: [
        "Clear priorities",
        "Strategic thinking, wide perspective",
        "Deep listening — actually hearing people",
        "The whole world is your oyster"
      ],
      cost: [
        "Not much action happens here",
        "Lots of strategy, board meetings, big plans",
        "You still need activation to do things in the world"
      ],
      rewardLabel: "What it gives you",
      costLabel: "The catch"
    },
    fight: {
      name: "Fight",
      color: "#d4a853",
      tagline: "Ready to make it happen. Ready for the debate.",
      reward: [
        "Closing sales, driving decisions",
        "Protecting boundaries",
        "Making the next meeting happen"
      ],
      cost: [
        "Micromanaging, bad delegation",
        "Always ready for a debate — even at dinner",
        "Controlling, pressurizing yourself for the next thing"
      ],
      rewardLabel: "Why business rewards it",
      costLabel: "When it runs too hot"
    },
    flight: {
      name: "Flight",
      color: "#e8b94a",
      tagline: "Moving fast. Always one more Slack to check.",
      reward: [
        "Moving faster, spotting opportunities",
        "Solving problems before they land",
        "High output, always on"
      ],
      cost: [
        "Restless — planning tomorrow while on holiday",
        "Emotionally absent, chasing the next thing",
        "Busy as a way of not feeling"
      ],
      rewardLabel: "Why business rewards it",
      costLabel: "When it runs too hot"
    },
    freeze: {
      name: "Freeze",
      color: "#c44d3f",
      tagline: "The body's 'I've had enough.' Complete shutdown.",
      reward: [
        "It protects you — in the wild, playing dead works",
        "It forces the rest your body has been begging for"
      ],
      cost: [
        "Avoiding decisions, mental blankness",
        "Fatigue, fog, the proposal open in a tab for weeks",
        "Nobody rewards you for it — everyone notices"
      ],
      rewardLabel: "What it's trying to do",
      costLabel: "What it looks like in business"
    },
    fawn: {
      name: "Fawn",
      color: "#c17f59",
      tagline: "Numb inside, smiling outside. The hardest one to spot.",
      reward: [
        "You can scan a room — high emotional intelligence",
        "Everyone likes you; clients feel taken care of",
        "You get rewarded for pleasing everybody"
      ],
      cost: [
        "Quite dead inside while performing warmth",
        "Underpricing, over-delivering, no boundaries",
        "Saying yes with your mouth and no with your body"
      ],
      rewardLabel: "Why it works (for a while)",
      costLabel: "What it costs"
    }
  };

  var stateBtns = document.querySelectorAll(".state-btn");
  var panel = document.getElementById("statePanel");
  var svgBands = document.querySelectorAll(".ns-band");

  function renderState(key) {
    var s = STATES[key];
    if (!s || !panel) return;
    panel.innerHTML =
      '<h4><span class="state-dot" style="background:' + s.color + '"></span>' + s.name + "</h4>" +
      '<p class="state-tagline">' + s.tagline + "</p>" +
      '<div class="state-cols">' +
      '<div class="col-reward"><h5>' + s.rewardLabel + "</h5><ul>" +
      s.reward.map(function (i) { return "<li>" + i + "</li>"; }).join("") +
      "</ul></div>" +
      '<div class="col-cost"><h5>' + s.costLabel + "</h5><ul>" +
      s.cost.map(function (i) { return "<li>" + i + "</li>"; }).join("") +
      "</ul></div></div>";

    stateBtns.forEach(function (b) {
      var active = b.dataset.state === key;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (svgBands.length) {
      var bandKey = key === "fight" || key === "flight" || key === "fawn" ? "fightflight" : key;
      if (key === "fawn") bandKey = "fightflight"; // fawn masks as productive activation
      diagram.classList.add("dimmed");
      svgBands.forEach(function (band) {
        band.classList.toggle("active", band.dataset.band === bandKey);
      });
    }
  }

  if (stateBtns.length && panel) {
    stateBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { renderState(btn.dataset.state); });
    });
    renderState("fight"); // where most of Nir's people live
    diagram && diagram.classList.remove("dimmed"); // start undimmed until first click
    stateBtns.forEach(function (btn) {
      btn.addEventListener("click", function once() {
        diagram && diagram.classList.add("dimmed");
      });
    });
  }

  /* ---------- Email capture forms ----------
     No backend here yet. Swap the handler for your email
     provider (ConvertKit / MailerLite / Buttondown) action URL. */
  document.querySelectorAll("[data-capture]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = form.querySelector('input[type="email"]');
      if (!email || !email.value) return;
      var success = form.parentElement.querySelector(".form-success");
      form.style.display = "none";
      if (success) success.classList.add("show");
    });
  });

  /* ---------- Contact form ---------- */
  var contactForm = document.querySelector("[data-contact-form]");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var success = document.querySelector(".form-success");
      contactForm.style.display = "none";
      if (success) success.classList.add("show");
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    if (!q || !a) return;
    q.setAttribute("aria-expanded", "false");
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      // close others
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("open");
          other.querySelector(".faq-a").style.maxHeight = null;
          other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("open", !isOpen);
      q.setAttribute("aria-expanded", String(!isOpen));
      a.style.maxHeight = isOpen ? null : a.scrollHeight + "px";
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
