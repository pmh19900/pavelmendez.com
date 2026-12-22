/* Site engine. Content lives in content/*.js — normally nothing here needs editing. */
(function () {
  "use strict";
  var S = window.SITE, WORKS = window.WORKS || [], CV = window.CV || [];
  var root = document.documentElement;
  var app = document.getElementById("app");

  /* ---------- small helpers ---------- */
  function store(key, value) {
    try {
      if (value === undefined) return window.localStorage.getItem(key);
      window.localStorage.setItem(key, value);
    } catch (e) { /* storage unavailable: carry on without it */ }
    return null;
  }

  // Pick the right language from { en, es, de }; plain strings and lists pass through.
  function t(v) {
    if (v == null) return "";
    if (typeof v === "string" || Array.isArray(v)) return v;
    if (v[lang] != null && v[lang].length) return v[lang];
    if (v[S.defaultLanguage] != null) return v[S.defaultLanguage];
    for (var k in v) return v[k];
    return "";
  }
  function ui(key) { return t(S.ui[key]); }
  function list(v) { return [].concat(t(v) || []); }

  // h("a", { href: "#x", class: "y" }, "text", childNode, ...)
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === "class") el.className = attrs[k];
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, child) {
    if (child == null || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { add(el, c); }); return; }
    el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  function paragraphs(v) { return list(v).map(function (p) { return h("p", null, p); }); }

  /* ---------- state ---------- */
  var lang = store("lang");
  if (S.languages.indexOf(lang) < 0) {
    var nav = (navigator.language || "").slice(0, 2).toLowerCase();
    lang = S.languages.indexOf(nav) >= 0 ? nav : S.defaultLanguage;
  }

  /* ---------- pieces ---------- */
  // An image at its own proportions; if the file is missing, a labelled box takes its place.
  // eager = above the fold; "high" = the main image of the page (gets fetchpriority=high).
  function picture(src, alt, eager) {
    var size = (window.IMAGE_SIZES || {})[src] || [];
    var img = h("img", { src: src, alt: alt || "", width: size[0], height: size[1],
      loading: eager ? null : "lazy", fetchpriority: eager === "high" ? "high" : null, decoding: "async" });
    img.addEventListener("error", function () {
      if (img.parentNode) img.parentNode.replaceChild(
        h("span", { class: "ph" }, ui("imageToAdd") + ": " + src), img);
    });
    return img;
  }

  function youtubeId(url) {
    var m = /youtu\.be\/([\w-]{6,})/.exec(url) || /[?&]v=([\w-]{6,})/.exec(url) || /youtube\.com\/embed\/([\w-]{6,})/.exec(url);
    return m ? m[1] : null;
  }

  function videoRow(v) {
    var id = youtubeId(v.url);
    var row = h("li", { class: "video" });
    var line = h("div", { class: "video-line" }, h("span", null, t(v.label) || ui("video")));
    if (id) {
      line.appendChild(h("button", {
        type: "button", class: "text-btn",
        onclick: function () {
          row.appendChild(h("div", { class: "video-frame" }, h("iframe", {
            src: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1",
            title: t(v.label) || ui("video"),
            allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
            allowfullscreen: ""
          })));
          this.disabled = true;
        }
      }, ui("play")));
    }
    line.appendChild(h("a", { href: v.url, target: "_blank", rel: "noopener noreferrer" }, ui("open") + " ↗"));
    row.appendChild(line);
    return row;
  }

  function plate(im) {
    var cap = t(im.caption);
    var body;
    if (im.set) {
      body = h("div", { class: "set set-" + (im.layout || "grid") + " set-n" + im.set.length },
        im.set.map(function (src) { return picture(src, cap); }));
    } else {
      body = picture(im.src, cap);
    }
    return h("figure", { class: "plate" + (im.blend ? " plate-blend" : "") }, body,
      cap ? h("figcaption", null, cap) : null);
  }

  // Consecutive images with the same ground share one band: black, or the light page.
  function bands(images) {
    var out = [], last = null;
    images.forEach(function (im) {
      var ground = im.ground === "light" ? "light" : "dark";
      if (!last || last.ground !== ground) { last = { ground: ground, items: [] }; out.push(last); }
      last.items.push(plate(im));
    });
    return out.map(function (b) { return h("div", { class: "plates on-" + b.ground }, b.items); });
  }

  function rows(items, cls) {
    return h("ul", { class: "rows " + (cls || "") }, items.map(function (it) {
      return h("li", null, h("span", { class: "rows-a" }, t(it[0])), h("span", { class: "rows-b" }, t(it[1])));
    }));
  }

  function block(title, body, cls) {
    return h("section", { class: "block " + (cls || "") }, h("h2", null, title), body);
  }

  /* ---------- pages ---------- */
  // Cover: one object in an empty first screen. Clicking it goes to the works.
  function cover() {
    var c = S.cover || {};
    if (!c.image) return null;
    return h("section", { class: "cover" },
      h("button", {
        type: "button", class: "cover-image", "aria-label": ui("works"),
        onclick: function () {
          var el = document.getElementById("works-list");
          if (el) el.scrollIntoView({ block: "start" });
        }
      }, picture(c.image, S.name, "high")));
  }

  function pageWorks(withCover) {
    return h("div", { class: "page page-works" },
      h("h1", { class: "sr-only" }, S.name + ", " + ui("works")),
      withCover ? cover() : null,
      h("ol", { class: "works on-dark", id: "works-list" }, WORKS.map(function (w, i) {
        return h("li", { class: "entry" },
          h("a", { class: "entry-link", href: "#work-" + w.id },
            h("span", { class: "entry-image" }, picture(w.cover, "", i === 0)),
            h("span", { class: "label entry-label" },
              h("span", { class: "label-title" }, t(w.title)),
              h("span", { class: "label-line" }, w.year + " · " + t(w.medium)))));
      })));
  }

  function pageWork(w) {
    var idx = WORKS.indexOf(w);
    var prev = WORKS[idx - 1], next = WORKS[idx + 1];
    var facts = list(w.facts), videos = w.videos || [], images = w.images || [];
    var shown = w.shown || [], downloads = w.downloads || [], credits = w.credits || [];
    var statement = list(w.statement), setup = list(w.setup);

    return h("article", { class: "page page-work" },
      w.cover ? h("div", { class: "lead on-" + (w.coverGround === "light" ? "light" : "dark") }, picture(w.cover, t(w.title), "high")) : null,
      h("div", { class: "split" },
        h("header", { class: "label label-work" },
          h("h1", { class: "label-title" }, t(w.title)),
          h("span", { class: "label-line" }, w.year),
          h("span", { class: "label-line" }, t(w.medium)),
          facts.map(function (f) { return h("span", { class: "label-line" }, f); })),
        h("div", { class: "prose" }, paragraphs(w.description))),
      statement.length ? h("div", { class: "split" },
        h("h2", { class: "split-head" }, ui("statement")),
        h("div", { class: "prose" }, paragraphs(w.statement))) : null,
      videos.length ? h("div", { class: "split" },
        h("h2", { class: "split-head" }, ui("video")),
        h("ul", { class: "videos" }, videos.map(videoRow))) : null,
      bands(images),
      setup.length ? h("div", { class: "split" },
        h("h2", { class: "split-head" }, ui("setup")),
        h("div", { class: "prose" }, paragraphs(w.setup))) : null,
      shown.length ? h("div", { class: "split" },
        h("h2", { class: "split-head" }, ui("shown")), rows(shown, "rows-year")) : null,
      downloads.length ? h("div", { class: "split" },
        h("h2", { class: "split-head" }, ui("downloads")),
        h("ul", { class: "videos" }, downloads.map(function (d) {
          return h("li", { class: "video" }, h("div", { class: "video-line" },
            h("a", { href: d.url, target: "_blank", rel: "noopener noreferrer" }, t(d.label) + " ↓")));
        }))) : null,
      credits.length ? h("div", { class: "split" },
        h("h2", { class: "split-head" }, ui("credits")), rows(credits)) : null,
      h("nav", { class: "pager", "aria-label": ui("works") },
        prev ? h("a", { href: "#work-" + prev.id }, h("span", { class: "pager-dir" }, "← " + ui("previous")), h("span", null, t(prev.title))) : h("span"),
        next ? h("a", { href: "#work-" + next.id, class: "pager-next" }, h("span", { class: "pager-dir" }, ui("next") + " →"), h("span", null, t(next.title))) : h("span")));
  }

  function aboutHead(current) {
    return h("div", { class: "label" },
      h("h1", { class: "label-title" }, S.name),
      h("nav", { class: "subnav", "aria-label": ui("about") },
        h("a", { href: "#about", "aria-current": current === "about" ? "page" : null }, ui("bio")),
        h("a", { href: "#cv", "aria-current": current === "cv" ? "page" : null }, ui("cv"))));
  }

  function pageAbout() {
    return h("div", { class: "page page-about" },
      h("div", { class: "split" },
        aboutHead("about"),
        h("div", { class: "bio" },
          S.portrait ? h("span", { class: "portrait" }, picture(S.portrait, S.name, true)) : null,
          h("div", { class: "prose" }, paragraphs(S.bio)))));
  }

  function pageCV() {
    return h("div", { class: "page page-about" },
      h("div", { class: "split" }, aboutHead("cv"), h("span")),
      CV.map(function (sec) {
        return h("div", { class: "split" },
          h("h2", { class: "split-head" }, t(sec.title)), rows(sec.items, "rows-year"));
      }));
  }

  function pageContact() {
    return h("div", { class: "page page-contact" },
      h("div", { class: "split" },
        h("h1", { class: "label-title" }, ui("contact")),
        h("div", { class: "contact" },
          h("p", null, ui("writeTo")),
          h("p", { class: "contact-mail" }, h("a", { href: "mailto:" + S.email }, S.email)),
          (S.links || []).map(function (l) {
            return h("p", null, h("a", { href: l.url, target: "_blank", rel: "noopener noreferrer" }, l.label + " ↗"));
          }))));
  }

  function pageText(key) {
    var body = list(S[key]);
    return h("div", { class: "page" },
      h("div", { class: "split" },
        h("h1", { class: "label-title" }, ui(key)),
        h("div", { class: "prose" }, body.length ? paragraphs(S[key]) : h("p", null, ui("pending")))));
  }

  /* ---------- frame ---------- */
  // Language: one small globe that opens the list of languages.
  var LANGUAGE_NAMES = { en: "English", es: "Spanish", de: "German", fr: "French", it: "Italian", pt: "Portuguese" };
  var langOpen = false;
  function globe() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 20 20"); svg.setAttribute("width", "18"); svg.setAttribute("height", "18");
    svg.setAttribute("fill", "none"); svg.setAttribute("stroke", "currentColor"); svg.setAttribute("stroke-width", "1.1");
    svg.setAttribute("aria-hidden", "true");
    [["circle", { cx: 10, cy: 10, r: 8.2 }], ["ellipse", { cx: 10, cy: 10, rx: 3.6, ry: 8.2 }],
     ["path", { d: "M1.8 10h16.4M3.2 5.6h13.6M3.2 14.4h13.6" }]].forEach(function (shape) {
      var el = document.createElementNS(ns, shape[0]);
      for (var k in shape[1]) el.setAttribute(k, shape[1][k]);
      svg.appendChild(el);
    });
    return svg;
  }
  function languageMenu() {
    return h("div", { class: "lang" },
      h("button", {
        type: "button", class: "lang-toggle", "aria-label": "Language: " + (LANGUAGE_NAMES[lang] || lang),
        "aria-haspopup": "true", "aria-expanded": langOpen ? "true" : "false",
        onclick: function (e) { e.stopPropagation(); langOpen = !langOpen; render(); }
      }, lang.toUpperCase(), h("span", { class: "lang-caret", "aria-hidden": "true" }, "▾")),
      langOpen ? h("ul", { class: "lang-list" }, S.languages.map(function (l) {
        return h("li", null, h("button", {
          type: "button", lang: l, "aria-current": l === lang ? "true" : null,
          onclick: function () { lang = l; store("lang", l); langOpen = false; render(); }
        }, LANGUAGE_NAMES[l] || l.toUpperCase()));
      })) : null);
  }
  document.addEventListener("click", function (e) {
    if (langOpen && !(e.target.closest && e.target.closest(".lang"))) { langOpen = false; render(); }
  });
  document.addEventListener("keydown", function (e) {
    if (langOpen && e.key === "Escape") { langOpen = false; render(); }
  });

  function header(route) {
    function link(name, key) {
      var current = route === name || (name === "works" && route.indexOf("work") === 0) || (name === "about" && route === "cv");
      return h("a", { href: "#" + name, "aria-current": current ? "page" : null }, ui(key));
    }
    var c = S.cover || {};
    return h("header", { class: "site-head" + (route === "home" && c.image && c.hideName ? " on-cover" : "") },
      h("a", { class: "site-name", href: "#home" }, S.name),
      h("nav", { class: "site-nav", "aria-label": "Main" },
        link("works", "works"), link("about", "about"), link("contact", "contact")),
      languageMenu());
  }

  function footer() {
    return h("footer", { class: "site-foot" },
      h("div", { class: "foot-col" },
        h("a", { href: "mailto:" + S.email }, S.email),
        (S.links || []).map(function (l) { return h("a", { href: l.url, target: "_blank", rel: "noopener noreferrer" }, l.label); })),
      h("div", { class: "foot-col" },
        h("a", { href: "#imprint" }, ui("imprint")),
        h("a", { href: "#privacy" }, ui("privacy"))),
      h("div", { class: "foot-col foot-end" },
        h("span", { class: "soft" }, "© " + new Date().getFullYear() + " " + S.name)));
  }

  function render() {
    var route = (location.hash || "").replace(/^#/, "") || "home";
    var page, title = S.name;
    if (route === "home") page = pageWorks(true);
    else if (route === "works") page = pageWorks(false);
    else if (route === "cv") { page = pageCV(); title = ui("cv") + ", " + S.name; }
    else if (route === "about") { page = pageAbout(); title = ui("about") + ", " + S.name; }
    else if (route === "contact") { page = pageContact(); title = ui("contact") + ", " + S.name; }
    else if (route === "imprint" || route === "privacy") { page = pageText(route); title = ui(route) + ", " + S.name; }
    else if (route.indexOf("work-") === 0) {
      var w = WORKS.filter(function (x) { return "work-" + x.id === route; })[0];
      if (w) { page = pageWork(w); title = t(w.title) + ", " + S.name; }
    }
    if (!page) page = h("div", { class: "page" }, h("div", { class: "split" }, h("span"),
      h("div", { class: "prose" }, h("p", null, ui("notFound")), h("p", null, h("a", { href: "#works" }, ui("works"))))));

    root.classList.toggle("on-dark", route === "works");
    root.classList.toggle("on-home", route === "home");
    root.setAttribute("lang", lang);
    document.title = title;
    app.textContent = "";
    var skip = h("a", { class: "skip-link", href: "#main",
      onclick: function (e) { e.preventDefault(); document.getElementById("main").focus(); } }, ui("skip"));
    add(app, [skip, header(route), h("main", { id: "main", tabindex: "-1" }, page), footer()]);
  }

  var lastRoute = location.hash;
  window.addEventListener("hashchange", function () {
    langOpen = false;
    render();
    if (location.hash !== lastRoute) {
      lastRoute = location.hash; window.scrollTo(0, 0);
      // Tell screen readers the page changed: move focus to the new content.
      var m = document.getElementById("main"); if (m) m.focus({ preventScroll: true });
    }
  });
  render();
})();
