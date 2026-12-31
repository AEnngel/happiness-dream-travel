/* 여행 노트 — chapter router, TOC, checklists, search */
(function () {
  "use strict";

  var STORE_CHECK = "travelnote.checks.v1";
  var STORE_THEME = "travelnote.theme";
  var STORE_LAST = "travelnote.last";

  var chapters = [].slice.call(document.querySelectorAll(".chapter"));
  var chips = [].slice.call(document.querySelectorAll(".chip"));
  var root = document.documentElement;

  /* ── theme ─────────────────────────────────────────── */
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    var b = document.getElementById("themeBtn");
    if (b) {
      b.textContent = t === "dark" ? "☀" : "☾";
      b.setAttribute("aria-label", t === "dark" ? "밝게 보기" : "어둡게 보기");
    }
  }
  var savedTheme = null;
  try { savedTheme = localStorage.getItem(STORE_THEME); } catch (e) {}
  if (!savedTheme) {
    savedTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  applyTheme(savedTheme);

  var themeBtn = document.getElementById("themeBtn");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(STORE_THEME, next); } catch (e) {}
  });

  /* ── routing ───────────────────────────────────────── */
  function ids() { return chapters.map(function (c) { return c.id; }); }

  function show(id, push) {
    if (ids().indexOf(id) === -1) id = "home";
    chapters.forEach(function (c) {
      c.classList.toggle("is-on", c.id === id);
    });
    chips.forEach(function (ch) {
      var on = ch.getAttribute("data-target") === id;
      ch.setAttribute("aria-selected", on ? "true" : "false");
      if (on && ch.parentElement && ch.parentElement.scrollTo) {
        try {
          var wr = ch.parentElement.getBoundingClientRect(), cr = ch.getBoundingClientRect();
          var left = ch.parentElement.scrollLeft + (cr.left - wr.left) - (wr.width - cr.width) / 2;
          ch.parentElement.scrollTo({ left: left, behavior: "smooth" });
        } catch (e) {}
      }
    });
    var active = document.getElementById(id);
    var title = active ? active.getAttribute("data-title") : null;
    document.title = (id === "home" || !title) ? "김몽’s 여행기" : title + " · 김몽’s 여행기";
    if (push !== false) {
      var h = id === "home" ? "" : "#" + id;
      if (location.hash !== h) history.replaceState(null, "", h || location.pathname + location.search);
    }
    try { localStorage.setItem(STORE_LAST, id); } catch (e) {}
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    closeSearch();
    document.dispatchEvent(new CustomEvent("travel:chapter", {
      detail: { id: id, title: title || "", emoji: active ? active.getAttribute("data-emoji") || "" : "" }
    }));
  }

  chips.forEach(function (ch) {
    ch.addEventListener("click", function () { show(ch.getAttribute("data-target")); });
  });

  var brand = document.querySelector(".brand[data-home]");
  if (brand) brand.addEventListener("click", function (ev) {
    ev.preventDefault();
    show("home");
  });

  function anchorChapter(h) {
    if (!h || ids().indexOf(h) > -1) return null;
    var t = document.getElementById(h);
    var ch = t && t.closest ? t.closest(".chapter") : null;
    return ch && ids().indexOf(ch.id) > -1 ? ch.id : null;
  }

  function fromHash() {
    var h = (location.hash || "").replace(/^#/, "");
    if (!h) {
      var last = null;
      try { last = localStorage.getItem(STORE_LAST); } catch (e) {}
      return last && ids().indexOf(last) > -1 ? last : "home";
    }
    if (ids().indexOf(h) > -1) return h;
    return anchorChapter(h) || "home";
  }

  window.addEventListener("hashchange", function () {
    var h = (location.hash || "").replace(/^#/, "");
    var t = h && ids().indexOf(h) === -1 ? document.getElementById(h) : null;
    var on = t && t.closest ? t.closest(".chapter.is-on") : null;
    if (on) {
      /* 같은 챕터 안의 카드·섹션 앵커(#c1-5-...)는 홈으로 보내지 않고 그 자리로 스크롤 */
      var y = t.getBoundingClientRect().top + window.pageYOffset - 104;
      window.scrollTo({ top: y, behavior: "smooth" });
      history.replaceState(null, "", "#" + on.id);
      return;
    }
    show(fromHash(), false);
  });

  /* ── build TOC ─────────────────────────────────────── */
  function slug(s) {
    return s.toLowerCase()
      .replace(/[^\w\uac00-\ud7a3\s-]/g, "")
      .trim().replace(/\s+/g, "-").slice(0, 48);
  }

  chapters.forEach(function (ch) {
    var toc = ch.querySelector(".toc ol");
    if (!toc) return;
    var secs = [].slice.call(ch.querySelectorAll(".sec"));
    secs.forEach(function (s, i) {
      var h2 = s.querySelector("h2");
      if (!h2) return;
      if (!s.id) s.id = ch.id + "-s" + (i + 1) + (slug(h2.textContent) ? "-" + slug(h2.textContent) : "");
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + s.id;
      a.textContent = h2.textContent.replace(/^\s*\d+\s*/, "").trim();
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var y = s.getBoundingClientRect().top + window.pageYOffset - 104;
        window.scrollTo({ top: y, behavior: "smooth" });
        var d = ch.querySelector(".toc");
        if (d) d.removeAttribute("open");
      });
      li.appendChild(a);
      toc.appendChild(li);
    });
  });

  /* ── checklists ────────────────────────────────────── */
  var state = {};
  try { state = JSON.parse(localStorage.getItem(STORE_CHECK) || "{}") || {}; } catch (e) { state = {}; }

  /* 국내 맛집 체크리스트가 챕터 7 → 챕터 9로 옮겨 갈 때 체크 상태를 따라 옮긴다. */
  (function migrateFood() {
    var map = ["q", "r", "s", "t", "u"];
    var moved = false;
    map.forEach(function (k, i) {
      if (state["ch7:" + k]) { state["ch9:" + "abcde".charAt(i)] = true; moved = true; }
      delete state["ch7:" + k];
    });
    if (moved) save();
  })();

  function save() {
    try { localStorage.setItem(STORE_CHECK, JSON.stringify(state)); } catch (e) {}
  }

  var boxes = [].slice.call(document.querySelectorAll('.checklist input[type="checkbox"]'));

  function paintProgress() {
    var groups = {};
    boxes.forEach(function (b) {
      var key = b.getAttribute("data-k") || "";
      var chId = key.split(":")[0] || "x";
      groups[chId] = groups[chId] || { n: 0, d: 0 };
      groups[chId].n++;
      if (b.checked) groups[chId].d++;
    });
    document.querySelectorAll("[data-prog]").forEach(function (el) {
      var id = el.getAttribute("data-prog");
      var g = groups[id] || { n: 0, d: 0 };
      var pct = g.n ? Math.round((g.d / g.n) * 100) : 0;
      var bar = el.querySelector(".bar > i");
      var lab = el.querySelector(".lab");
      if (bar) bar.style.width = pct + "%";
      if (lab) lab.textContent = g.n ? g.d + " / " + g.n + " 완료" : "";
    });
  }

  boxes.forEach(function (b) {
    var key = b.getAttribute("data-k");
    if (!key) return;
    b.checked = !!state[key];
    b.addEventListener("change", function () {
      if (b.checked) state[key] = true; else delete state[key];
      save();
      paintProgress();
    });
  });
  paintProgress();

  /* ── search ────────────────────────────────────────── */
  var overlay = document.getElementById("search");
  var input = document.getElementById("searchInput");
  var res = document.getElementById("searchRes");
  var index = [];

  chapters.forEach(function (ch) {
    var chTitle = ch.getAttribute("data-title") || "";
    var emoji = ch.getAttribute("data-emoji") || "";
    [].slice.call(ch.querySelectorAll(".sec")).forEach(function (s) {
      var h2 = s.querySelector("h2");
      if (!h2) return;
      var text = s.textContent.replace(/\s+/g, " ").slice(0, 4000);
      index.push({
        ch: ch.id, chTitle: emoji + " " + chTitle.replace(/^챕터 \d+ · /, ""),
        sec: s.id, title: h2.textContent.trim(), text: text.toLowerCase()
      });
    });
  });

  function renderSearch(q) {
    q = (q || "").trim().toLowerCase();
    if (!res) return;
    if (!q) {
      res.innerHTML = '<div class="none">챕터·장소·표현을 검색해 보세요. 예: 알마티, 도쿠멘타, 알리페이</div>';
      return;
    }
    var hits = index.filter(function (x) { return x.title.toLowerCase().indexOf(q) > -1 || x.text.indexOf(q) > -1; }).slice(0, 24);
    if (!hits.length) {
      res.innerHTML = '<div class="none">검색 결과가 없어요. 다른 단어로 찾아보세요.</div>';
      return;
    }
    res.innerHTML = "";
    hits.forEach(function (x) {
      var b = document.createElement("button");
      b.type = "button";
      var c = document.createElement("span");
      c.className = "c";
      c.textContent = x.chTitle;
      var t = document.createElement("span");
      t.textContent = x.title;
      b.appendChild(c);
      b.appendChild(t);
      b.addEventListener("click", function () {
        show(x.ch);
        var el = document.getElementById(x.sec);
        if (el) {
          setTimeout(function () {
            var y = el.getBoundingClientRect().top + window.pageYOffset - 104;
            window.scrollTo({ top: y, behavior: "smooth" });
          }, 40);
        }
      });
      res.appendChild(b);
    });
  }

  function openSearch() {
    if (!overlay) return;
    overlay.classList.add("on");
    if (input) { input.value = ""; renderSearch(""); input.focus(); }
  }
  function closeSearch() {
    if (overlay) overlay.classList.remove("on");
  }

  var searchBtn = document.getElementById("searchBtn");
  if (searchBtn) searchBtn.addEventListener("click", openSearch);
  if (input) input.addEventListener("input", function () { renderSearch(input.value); });
  if (overlay) overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSearch(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSearch();
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); openSearch(); }
  });

  /* ── back to top ───────────────────────────────────── */
  var top = document.getElementById("toTop");
  if (top) {
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    window.addEventListener("scroll", function () {
      top.classList.toggle("on", window.pageYOffset > 900);
    }, { passive: true });
  }

  /* ── boot ──────────────────────────────────────────── */
  show(fromHash(), false);

  /* A chapter hash makes the browser jump to the section after load;
     pull the page back to the top so the chapter hero is not cut off. */
  if (ids().indexOf((location.hash || "").slice(1)) > -1) {
    window.addEventListener("load", function () { window.scrollTo(0, 0); });
    setTimeout(function () { window.scrollTo(0, 0); }, 120);
  }

  /* 카드·섹션 앵커로 바로 열렸을 때도 그 챕터에서 그 자리로 (늦게 자리 잡는 이미지·목차 높이까지 맞추려고 몇 번 더) */
  var bootAnchor = (location.hash || "").slice(1);
  var bootChap = anchorChapter(bootAnchor);
  if (bootChap) {
    var jumpToBoot = function () {
      var t = document.getElementById(bootAnchor);
      if (!t) return;
      var y = t.getBoundingClientRect().top + window.pageYOffset - 104;
      window.scrollTo({ top: y, behavior: "auto" });
    };
    setTimeout(function () {
      jumpToBoot();
      history.replaceState(null, "", "#" + bootChap);
    }, 160);
    setTimeout(jumpToBoot, 650);
    setTimeout(jumpToBoot, 1300);
    setTimeout(jumpToBoot, 2200);
    window.addEventListener("load", jumpToBoot);
  }
})();
