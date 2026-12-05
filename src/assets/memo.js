/* ── 📝 메모 ────────────────────────────────────────────────────────
   어느 챕터를 보다가도 상단 📝 버튼으로 열립니다.
   - 지금 보던 챕터 이름(data-title)이 태그로 자동으로 붙습니다.
   - 쓰는 중인 글은 자동 저장되고(새로고침해도 남음), 추가·수정·삭제 모두 localStorage.
   - 📋 전체 복사: 챕터 태그·시각·내용을 한 번에 복사해 카톡·피클에 붙여 넣습니다.
   ─────────────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  var KEY = "travelnote.memos.v1";
  var DRAFT = "travelnote.memoDraft";
  var MAX = 300;

  var wrap = document.getElementById("memo");
  if (!wrap) return;

  var openBtn = document.getElementById("memoBtn");
  var closeBtn = document.getElementById("memoClose");
  var whereEl = document.getElementById("memoWhere");
  var input = document.getElementById("memoInput");
  var addBtn = document.getElementById("memoAdd");
  var cancelBtn = document.getElementById("memoCancel");
  var copyBtn = document.getElementById("memoCopy");
  var tipEl = document.getElementById("memoTip");
  var listEl = document.getElementById("memoList");
  var sumEl = document.getElementById("memoSum");
  var badge = document.getElementById("memoBadge");
  var fbEl = document.getElementById("memoFb");
  var fbText = document.getElementById("memoFbText");
  var clearBtn = document.getElementById("memoClear");

  var editingId = null;
  var tipTimer = 0;

  function clean(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function p2(n) { return (n < 10 ? "0" : "") + n; }
  function stamp(ms) {
    var d = new Date(Number(ms) || Date.now());
    return p2(d.getMonth() + 1) + "-" + p2(d.getDate()) + " " + p2(d.getHours()) + ":" + p2(d.getMinutes());
  }
  function stampFull(ms) {
    var d = new Date(Number(ms) || Date.now());
    return String(d.getFullYear()).slice(2) + "년" + (d.getMonth() + 1) + "월" + d.getDate() + "일 " +
      p2(d.getHours()) + ":" + p2(d.getMinutes());
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ── 지금 보고 있는 챕터 ─────────────────────────────── */
  function currentChapter() {
    var on = document.querySelector(".chapter.is-on");
    if (!on) return { emoji: "🏠", title: "김몽’s 여행기" };
    return {
      emoji: on.getAttribute("data-emoji") || "",
      title: on.getAttribute("data-title") || on.id
    };
  }
  function tagNow() {
    var c = currentChapter();
    return (c.emoji ? c.emoji + " " : "") + c.title;
  }

  /* ── 저장소 ───────────────────────────────────────────── */
  function readStore() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return [];
      var v = JSON.parse(raw);
      return Array.isArray(v) ? v.filter(function (m) { return m && clean(m.text); }).slice(0, MAX) : [];
    } catch (e) { return []; }
  }
  function writeStore(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch (e) {}
  }
  var memos = readStore();

  /* ── 화면 ─────────────────────────────────────────────── */
  function tip(msg, ms) {
    if (!tipEl) return;
    tipEl.textContent = msg || "";
    clearTimeout(tipTimer);
    if (msg) tipTimer = setTimeout(function () { tipEl.textContent = ""; }, ms || 2500);
  }

  function draw() {
    if (badge) { badge.textContent = String(memos.length); badge.hidden = !memos.length; }
    if (sumEl) sumEl.textContent = memos.length ? memos.length + "건" : "";
    if (!listEl) return;
    if (!memos.length) {
      listEl.innerHTML = '<div class="memo-empty">아직 적어 둔 메모가 없어요.<br>' +
        "위 칸에 고칠 점이나 더할 내용을 적고 <b>추가</b>를 누르면 여기에 쌓입니다.</div>";
      return;
    }
    listEl.innerHTML = memos.map(function (m) {
      return '<div class="memo-item" data-id="' + esc(m.id) + '">' +
        '<div class="memo-item-body">' +
          '<span class="memo-item-meta">' + esc(stamp(m.at)) + "</span>" +
          '<span class="memo-item-tag">' + esc(m.tag || "") + "</span>" +
          '<span class="memo-item-text">' + esc(m.text) + "</span>" +
          (m.up ? '<span class="memo-item-ed">수정 ' + esc(stamp(m.up)) + "</span>" : "") +
        "</div>" +
        '<button type="button" class="memo-ico" data-edit="' + esc(m.id) + '" aria-label="이 메모 고치기" title="고치기">✎</button>' +
        '<button type="button" class="memo-ico del" data-del="' + esc(m.id) + '" aria-label="이 메모 지우기" title="지우기">✕</button>' +
        "</div>";
    }).join("");

    [].slice.call(listEl.querySelectorAll("[data-del]")).forEach(function (b) {
      b.addEventListener("click", function () { remove(b.getAttribute("data-del")); });
    });
    [].slice.call(listEl.querySelectorAll("[data-edit]")).forEach(function (b) {
      b.addEventListener("click", function () { startEdit(b.getAttribute("data-edit")); });
    });
  }

  /* ── 쓰기 ─────────────────────────────────────────────── */
  function saveDraft() {
    try {
      if (input && input.value.trim()) localStorage.setItem(DRAFT, input.value);
      else localStorage.removeItem(DRAFT);
    } catch (e) {}
  }
  function restoreDraft() {
    try {
      var d = localStorage.getItem(DRAFT);
      if (d && input && !input.value) input.value = d;
    } catch (e) {}
  }

  function add() {
    var text = String(input && input.value || "").trim();
    if (!text) { tip("적을 내용을 먼저 넣어 주세요"); if (input) input.focus(); return; }
    if (editingId) { saveEdit(text); return; }
    memos.unshift({
      id: "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      text: text,
      tag: tagNow(),
      at: Date.now()
    });
    memos = memos.slice(0, MAX);
    writeStore(memos);
    if (input) input.value = "";
    saveDraft();
    if (fbEl) fbEl.hidden = true;
    draw();
    tip("1건 추가 · 모두 " + memos.length + "건");
    if (input) input.focus();
  }

  function startEdit(id) {
    var m = memos.filter(function (x) { return x.id === id; })[0];
    if (!m) return;
    editingId = id;
    if (input) { input.value = m.text; input.focus(); }
    if (addBtn) addBtn.textContent = "수정 저장";
    if (cancelBtn) cancelBtn.hidden = false;
    tip("고친 뒤 ‘수정 저장’을 누르세요");
  }
  function saveEdit(text) {
    memos = memos.map(function (m) {
      return m.id === editingId ? { id: m.id, text: text, tag: m.tag, at: m.at, up: Date.now() } : m;
    });
    writeStore(memos);
    stopEdit();
    draw();
    tip("고쳤어요");
  }
  function stopEdit() {
    editingId = null;
    if (input) input.value = "";
    saveDraft();
    if (addBtn) addBtn.textContent = "추가";
    if (cancelBtn) cancelBtn.hidden = true;
  }

  function remove(id) {
    var before = memos.length;
    memos = memos.filter(function (m) { return m.id !== id; });
    if (memos.length === before) return;
    if (editingId === id) stopEdit();
    writeStore(memos);
    draw();
    tip("1건 지웠어요");
  }
  function clearAll() {
    if (!memos.length) { tip("비울 메모가 없어요"); return; }
    if (!window.confirm("메모 " + memos.length + "건을 모두 지울까요? 되돌릴 수 없어요.")) return;
    memos = [];
    writeStore(memos);
    stopEdit();
    draw();
    tip("메모를 모두 지웠어요");
  }

  /* ── 복사 ─────────────────────────────────────────────── */
  function copyText() {
    if (!memos.length) return "";
    var out = ["📝 김몽’s 여행기 메모 " + memos.length + "건 · " + stampFull(Date.now()) + " 복사", ""];
    memos.forEach(function (m, i) {
      out.push((i + 1) + ") " + stamp(m.at) + (m.tag ? " · " + clean(m.tag) : ""));
      String(m.text || "").split("\n").forEach(function (line) { out.push("   " + line); });
    });
    return out.join("\n").replace(/\s+$/, "");
  }
  function copyLegacy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      if (ta.setSelectionRange) ta.setSelectionRange(0, text.length);
      var ok = document.execCommand ? document.execCommand("copy") : false;
      ta.remove();
      return !!ok;
    } catch (e) { return false; }
  }
  function copyAll() {
    var text = copyText();
    if (!text) { tip("복사할 메모가 없어요"); return; }
    var ok = function () { if (fbEl) fbEl.hidden = true; tip("복사했어요 · 카톡이나 피클에 붙여 넣기", 4000); };
    var fallback = function () {
      if (!fbEl || !fbText) { tip("복사하지 못했어요. 목록의 글을 길게 눌러 복사해 주세요", 4500); return; }
      fbText.value = text;
      fbEl.hidden = false;
      fbText.focus();
      fbText.select();
      tip("자동 복사가 막혀 있어요 — 아래 글을 길게 눌러 복사해 주세요", 5000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok, function () { if (copyLegacy(text)) ok(); else fallback(); });
      return;
    }
    if (copyLegacy(text)) ok(); else fallback();
  }

  /* ── 열기 / 닫기 ──────────────────────────────────────── */
  function open() {
    if (whereEl) whereEl.textContent = tagNow();
    if (fbEl) fbEl.hidden = true;
    tip("");
    restoreDraft();
    wrap.classList.add("on");
    wrap.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("memo-open");
    draw();
    setTimeout(function () { if (input) { try { input.focus(); } catch (e) {} } }, 60);
  }
  function close() {
    saveDraft();
    wrap.classList.remove("on");
    wrap.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("memo-open");
    if (openBtn) openBtn.focus();
  }

  if (openBtn) openBtn.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  wrap.addEventListener("click", function (e) { if (e.target === wrap) close(); });
  if (addBtn) addBtn.addEventListener("click", add);
  if (cancelBtn) cancelBtn.addEventListener("click", function () { stopEdit(); tip(""); });
  if (copyBtn) copyBtn.addEventListener("click", copyAll);
  if (clearBtn) clearBtn.addEventListener("click", clearAll);
  if (input) {
    input.addEventListener("input", saveDraft);
    input.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); add(); }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && wrap.classList.contains("on")) close();
  });
  window.addEventListener("storage", function (e) {
    if (!e || e.key === KEY) { memos = readStore(); draw(); }
  });
  document.addEventListener("travel:chapter", function () {
    if (whereEl && wrap.classList.contains("on")) whereEl.textContent = tagNow();
  });

  draw();
})();
