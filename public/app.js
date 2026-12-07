/* Renders the site from window.CONFERENCE (content.js). No need to edit this file for content changes. */
(function () {
  "use strict";
  var C = window.CONFERENCE || {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    return /^(https?:|mailto:|tel:|assets\/|#|\/)/i.test(u) ? u : "";
  }
  function initials(name) {
    return String(name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  function header(title, intro) {
    return '<div class="section-head"><h2>' + esc(title) + "</h2>" + (intro ? "<p>" + esc(intro) + "</p>" : "") + "</div>";
  }
  function on(sec) { return sec && sec.enabled !== false; }

  /* ---------- Simple bindings ---------- */
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    el.textContent = C[el.getAttribute("data-bind")] || "";
  });
  document.title = C.name || document.title;
  document.getElementById("year").textContent = new Date().getFullYear();

  var hero = document.getElementById("hero-bg");
  if (C.heroImage) hero.style.backgroundImage = "url('" + safeUrl(C.heroImage).replace(/'/g, "%27") + "')";

  /* ---------- Registration links ---------- */
  var reg = C.registration || {};
  var regUrl = safeUrl(reg.url);
  document.querySelectorAll("[data-register]").forEach(function (a) {
    if (regUrl) { a.href = regUrl; a.target = "_blank"; a.rel = "noopener"; }
    else { a.href = "#registration"; }
  });

  /* ---------- Sections ---------- */
  var renderers = {
    about: function (s) {
      var stats = (s.highlights || []).map(function (h) {
        return '<div class="stat"><strong>' + esc(h.number) + "</strong><span>" + esc(h.label) + "</span></div>";
      }).join("");
      var topics = (s.topics || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
      return '<div class="container">' + header(s.title) +
        '<div class="about-grid"><div class="about-text">' +
        '<p class="theme-label">Conference theme</p><h3 class="theme-title">' + esc(C.theme) + "</h3>" +
        (s.paragraphs || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        "</div><aside>" + (stats ? '<div class="stats">' + stats + "</div>" : "") +
        (topics ? '<div class="topics"><h4>Key topics</h4><ul>' + topics + "</ul></div>" : "") +
        "</aside></div></div>";
    },

    speakers: function (s) {
      var cards = (s.list || []).map(function (p) {
        var photo = safeUrl(p.photo);
        var img = photo ? '<img src="' + esc(photo) + '" alt="' + esc(p.name) + '" loading="lazy">' : '<span class="avatar-initials" aria-hidden="true">' + esc(initials(p.name)) + "</span>";
        return '<article class="speaker"><div class="avatar">' + img + "</div><h3>" + esc(p.name) + "</h3>" +
          '<p class="speaker-role">' + esc(p.role) + "</p>" + '<p class="speaker-org">' + esc(p.organisation) + "</p>" +
          (p.bio ? '<details><summary>Biography</summary><p>' + esc(p.bio) + "</p></details>" : "") + "</article>";
      }).join("");
      return '<div class="container">' + header(s.title, s.intro) + '<div class="speakers-grid">' + cards + "</div></div>";
    },

    agenda: function (s) {
      var days = s.days || [];
      var tabs = days.map(function (d, i) {
        return '<button role="tab" id="tab-' + i + '" aria-controls="day-' + i + '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' +
          "<strong>" + esc(d.label) + "</strong><small>" + esc(d.date) + "</small></button>";
      }).join("");
      var panels = days.map(function (d, i) {
        var rows = (d.sessions || []).map(function (x) {
          return '<li class="session ' + esc(x.type || "") + '"><time>' + esc(x.time) + "</time><div><h4>" + esc(x.title) + "</h4>" +
            (x.speakers ? "<p>" + esc(x.speakers) + "</p>" : "") + "</div></li>";
        }).join("");
        return '<div role="tabpanel" id="day-' + i + '" aria-labelledby="tab-' + i + '"' + (i === 0 ? "" : " hidden") + '><ol class="sessions">' + rows + "</ol></div>";
      }).join("");
      return '<div class="container narrow">' + header(s.title, s.intro) +
        (days.length > 1 ? '<div class="tabs" role="tablist" aria-label="Conference days">' + tabs + "</div>" : "") + panels + "</div>";
    },

    registration: function (s) {
      var fees = (s.fees || []).map(function (f) {
        return '<div class="fee"><h3>' + esc(f.label) + '</h3><p class="fee-price">' + esc(f.price) + "</p><p>" + esc(f.note) + "</p></div>";
      }).join("");
      var btn = regUrl
        ? '<a class="btn btn-yellow btn-lg" href="' + esc(regUrl) + '" target="_blank" rel="noopener">' + esc(s.openLabel || "Register now") + "</a>"
        : '<span class="btn btn-disabled btn-lg" aria-disabled="true">' + esc(s.closedLabel || "Registration opens soon") + "</span>" +
          (C.contactEmail ? '<p class="reg-note">Want to be notified? <a href="mailto:' + esc(C.contactEmail) + '?subject=' + encodeURIComponent((C.shortName || "Conference") + " registration") + '">Email us</a></p>' : "");
      return '<div class="container">' + header("Registration", s.intro) +
        (fees ? '<div class="fees">' + fees + "</div>" : "") + '<div class="reg-cta">' + btn + "</div></div>";
    },

    sponsorship: function (s) {
      var pk = (s.packages || []).map(function (p) {
        return '<article class="package' + (p.featured ? " featured" : "") + '">' + (p.featured ? '<span class="badge">Premium</span>' : "") +
          "<h3>" + esc(p.name) + '</h3><p class="package-price">' + esc(p.price) + "</p><ul>" +
          (p.benefits || []).map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul></article>";
      }).join("");
      var sponsors = (s.sponsors || []).map(function (x) {
        var url = safeUrl(x.url), logo = safeUrl(x.logo);
        var inner = logo ? '<img src="' + esc(logo) + '" alt="' + esc(x.name) + '" loading="lazy">' : "<span>" + esc(x.name) + "</span>";
        return '<li title="' + esc(x.tier || "") + '">' + (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + inner + "</a>" : inner) + "</li>";
      }).join("");
      var brochure = safeUrl(s.brochureUrl);
      var mail = C.contactEmail ? "mailto:" + C.contactEmail + "?subject=" + encodeURIComponent((C.shortName || "Conference") + " sponsorship") : "";
      return '<div class="container">' + header(s.title, s.intro) + '<div class="packages">' + pk + "</div>" +
        '<div class="sponsor-cta">' +
        (brochure ? '<a class="btn btn-blue" href="' + esc(brochure) + '" target="_blank" rel="noopener">Download the sponsorship brochure</a>' : "") +
        (mail ? '<a class="btn btn-outline" href="' + esc(mail) + '">Contact us about sponsoring</a>' : "") + "</div>" +
        (sponsors ? '<h3 class="sponsors-title">Our sponsors</h3><ul class="sponsor-logos">' + sponsors + "</ul>" : "") + "</div>";
    },

    venue: function (s) {
      var map = safeUrl(s.mapUrl);
      var hotels = (s.hotels || []).map(function (h) {
        var u = safeUrl(h.url);
        return "<li><strong>" + (u ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(h.name) + "</a>" : esc(h.name)) + "</strong>" + (h.note ? " — " + esc(h.note) : "") + "</li>";
      }).join("");
      return '<div class="container narrow">' + header(s.title) + '<div class="venue-card"><h3>' + esc(s.name) + "</h3>" +
        (s.address ? '<p class="venue-address">' + esc(s.address) + "</p>" : "") + "<p>" + esc(s.description) + "</p>" +
        (map ? '<a class="btn btn-outline btn-sm" href="' + esc(map) + '" target="_blank" rel="noopener">Open in maps</a>' : "") +
        (hotels ? '<h4>Recommended hotels</h4><ul class="hotels">' + hotels + "</ul>" : "") + "</div></div>";
    },

    faq: function (s) {
      var items = (s.list || []).map(function (f) {
        return "<details><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>";
      }).join("");
      return '<div class="container narrow">' + header(s.title) + '<div class="faq">' + items + "</div></div>";
    }
  };

  var navLabels = { about: "About", speakers: "Speakers", agenda: "Agenda", registration: "Registration", sponsorship: "Sponsorship", venue: "Venue", faq: "FAQ" };
  var nav = document.getElementById("nav-list");

  document.querySelectorAll("[data-section]").forEach(function (el) {
    var key = el.getAttribute("data-section");
    var data = C[key];
    if (!on(data) || !renderers[key]) { el.remove(); return; }
    el.innerHTML = renderers[key](data);
    var li = document.createElement("li");
    li.innerHTML = '<a href="#' + key + '">' + navLabels[key] + "</a>";
    nav.appendChild(li);
  });
  var contactLi = document.createElement("li");
  contactLi.innerHTML = '<a href="#contact">Contact</a>';
  nav.appendChild(contactLi);

  /* ---------- Agenda tabs ---------- */
  var tablist = document.querySelector(".tabs");
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll("[role=tab]"));
    function select(i) {
      tabs.forEach(function (t, j) {
        t.setAttribute("aria-selected", i === j);
        t.tabIndex = i === j ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = i !== j;
      });
      tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") select((i + 1) % tabs.length);
        if (e.key === "ArrowLeft") select((i - 1 + tabs.length) % tabs.length);
      });
    });
  }

  /* ---------- Footer ---------- */
  var mailEl = document.getElementById("footer-email");
  if (C.contactEmail) { mailEl.href = "mailto:" + C.contactEmail; mailEl.textContent = C.contactEmail; } else { mailEl.parentNode.remove(); }
  var web = document.getElementById("footer-web");
  if (safeUrl(C.organiserUrl)) web.href = safeUrl(C.organiserUrl); else web.parentNode.remove();
  var socialNames = { linkedin: "LinkedIn", x: "X (Twitter)", youtube: "YouTube" };
  var social = document.getElementById("social");
  Object.keys(C.social || {}).forEach(function (k) {
    var u = safeUrl(C.social[k]);
    if (!u) return;
    var li = document.createElement("li");
    li.innerHTML = '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(socialNames[k] || k) + "</a>";
    social.appendChild(li);
  });
  if (!social.children.length) social.parentNode.remove();

  /* ---------- Countdown ---------- */
  var cd = document.getElementById("countdown");
  var target = Date.parse(C.startDate);
  function tick() {
    var ms = target - Date.now();
    if (isNaN(target) || ms <= 0) { cd.hidden = true; return false; }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    cd.innerHTML = [[d, "days"], [h, "hours"], [m, "minutes"]].map(function (p) {
      return '<div><strong>' + p[0] + "</strong><span>" + p[1] + "</span></div>";
    }).join("");
    return true;
  }
  if (tick()) setInterval(tick, 30000);

  /* ---------- Mobile menu & header ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  function closeNav() { siteNav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", function () {
    var open = siteNav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  siteNav.addEventListener("click", function (e) { if (e.target.tagName === "A") closeNav(); });

  var headerEl = document.querySelector(".site-header");
  function onScroll() { headerEl.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
