/* Kaam Saathi - app logic (vanilla JS, localStorage) */
(function () {
  "use strict";

  var LS_MINE = "kaamsaathi.providers.v1";
  var LS_SAVED = "kaamsaathi.saved.v1";
  var LS_AREA = "kaamsaathi.area.v1";

  var state = {
    q: "",
    service: "all",
    area: "all",
    sort: "rating",
    savedOnly: false,
    saved: {},
    mine: []
  };

  var ICON_PHONE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M6.6 10.9a15 15 0 0 0 6.5 6.5l2.1-2.1c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .5 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1l-2.2 2.3z"></path></svg>';
  var ICON_WA = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20z"></path></svg>';
  var ICON_HEART = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.4-4.6-9.2-8.9A5.3 5.3 0 0 1 12 6.6a5.3 5.3 0 0 1 9.2 5.5C19.4 16.4 12 21 12 21z"></path></svg>';

  var $ = function (id) { return document.getElementById(id); };
  var el = {};

  /* ---------- storage ---------- */
  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }

  function loadState() {
    var mine = readJSON(LS_MINE, []);
    if (Array.isArray(mine)) state.mine = mine;
    var saved = readJSON(LS_SAVED, {});
    if (saved && typeof saved === "object") state.saved = saved;
    var area = readJSON(LS_AREA, "all");
    if (typeof area === "string") state.area = area;
  }
  function saveMine() { writeJSON(LS_MINE, state.mine); }
  function saveSaved() { writeJSON(LS_SAVED, state.saved); }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function initials(name) {
    var parts = String(name).trim().split(/\s+/);
    var a = parts[0] ? parts[0][0] : "?";
    var b = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return esc((a + b).toUpperCase());
  }
  function serviceOf(id) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i];
    return { id: id, name: [id, id], icon: "\u{1F527}", about: ["", ""] };
  }
  function serviceName(id) { return L(serviceOf(id).name); }
  function areaLabel(id) {
    for (var i = 0; i < AREAS.length; i++) if (AREAS[i].id === id) return L(AREAS[i].name);
    return id;
  }
  function rateText(rate) {
    var n = Number(rate);
    if (!n) return t("card.rate.ask");
    return t("card.rate.from", { n: n });
  }
  function hourWord(h) {
    if (h === 12) return t("hours.noon");
    if (h < 12) return t("hours.morning", { h: h });
    if (h < 17) return t("hours.afternoon", { h: h - 12 });
    if (h < 20) return t("hours.evening", { h: h - 12 });
    return t("hours.night", { h: h - 12 });
  }
  function hoursText(hours) {
    if (hours == null || hours === "") return "";
    if (typeof hours === "string") return hours;
    if (hours.length !== 2) return "";
    if (hours[1] >= 24) return t("hours.24");
    return t("hours.range", { a: hourWord(hours[0]), b: hourWord(hours[1]) });
  }
  function phoneText(p) {
    var d = String(p || "").replace(/\D/g, "").slice(-10);
    if (d.length !== 10) return String(p || "");
    return d.slice(0, 5) + " " + d.slice(5);
  }
  function telHref(p) { return "tel:" + String(p.phone || "").replace(/\D/g, ""); }
  function waHref(p) {
    var digits = String(p.phone || "").replace(/\D/g, "");
    if (digits.length === 10) digits = "91" + digits;
    var msg = t("wa.greeting", { name: p.name, service: serviceName(p.service), area: areaLabel(p.area) });
    return "https://wa.me/" + digits + "?text=" + encodeURIComponent(msg);
  }
  function allProviders() { return SEED_PROVIDERS.concat(state.mine); }
  function areaOptions() {
    var set = {};
    AREAS.forEach(function (a) { set[a.id] = 1; });
    state.mine.forEach(function (p) { if (p.area) set[p.area] = 1; });
    return Object.keys(set).sort(function (a, b) { return a.localeCompare(b); });
  }
  function isSaved(id) { return !!state.saved[id]; }

  /* ---------- filtering ---------- */
  function filtered() {
    var q = state.q.trim().toLowerCase();
    var list = allProviders().filter(function (p) {
      if (state.service !== "all" && p.service !== state.service) return false;
      if (state.area !== "all" && p.area !== state.area) return false;
      if (state.savedOnly && !isSaved(p.id)) return false;
      if (!q) return true;
      var svc = serviceOf(p.service);
      var hay = [p.name, p.area, areaLabel(p.area), svc.name.join(" "),
        Array.isArray(p.about) ? p.about.join(" ") : p.about, hoursText(p.hours)]
        .join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    var sorters = {
      rating: function (a, b) { return (b.rating - a.rating) || (b.reviews - a.reviews); },
      reviews: function (a, b) { return (b.reviews - a.reviews) || (b.rating - a.rating); },
      exp: function (a, b) { return (b.exp - a.exp) || (b.rating - a.rating); },
      name: function (a, b) { return String(a.name).localeCompare(String(b.name)); }
    };
    return list.sort(sorters[state.sort] || sorters.rating);
  }

  /* ---------- render ---------- */
  function renderChips() {
    var all = allProviders();
    var counts = {};
    all.forEach(function (p) { counts[p.service] = (counts[p.service] || 0) + 1; });

    var html = '<button type="button" class="chip" data-service="all" aria-pressed="' +
      (state.service === "all") + '">' + esc(t("chips.all")) + ' <span class="chip-count">' + all.length + "</span></button>";
    SERVICES.forEach(function (s) {
      if (!counts[s.id]) return;
      html += '<button type="button" class="chip" data-service="' + esc(s.id) + '" aria-pressed="' +
        (state.service === s.id) + '">' + esc(L(s.name)) +
        ' <span class="chip-count">' + counts[s.id] + "</span></button>";
    });
    el.chips.innerHTML = html;
  }

  function renderStats() {
    var all = allProviders();
    var svc = {};
    all.forEach(function (p) { svc[p.service] = 1; });
    el.stats.innerHTML =
      '<div class="stat"><b>' + all.length + "</b><span>" + esc(t("stats.providers")) + "</span></div>" +
      '<div class="stat"><b>' + Object.keys(svc).length + "</b><span>" + esc(t("stats.types")) + "</span></div>" +
      '<div class="stat"><b>' + areaOptions().length + "</b><span>" + esc(t("stats.areas")) + "</span></div>";
  }

  function cardHTML(p) {
    var s = serviceOf(p.service);
    var mine = p.mine ? '<span class="mine-tag">' + esc(t("card.yours")) + '</span>' : "";
    var tick = p.verified ? '<span class="tick" title="' + esc(t("card.verified")) + '" aria-label="' + esc(t("card.verified")) + '">\u2713</span>' : "";
    var saveLabel = isSaved(p.id) ? t("card.unsave") : t("card.save");
    return '<article class="card" data-id="' + esc(p.id) + '">' +
      '<div class="card-top">' +
        '<div class="avatar" aria-hidden="true">' + initials(p.name) + "</div>" +
        '<div class="card-id">' +
          '<h3 class="card-name">' + esc(p.name) + tick + mine + "</h3>" +
          '<p class="card-sub">' + esc(L(s.name)) + " \u00B7 " + esc(areaLabel(p.area)) + "</p>" +
        "</div>" +
        '<button type="button" class="save" data-save="' + esc(p.id) + '" aria-pressed="' + isSaved(p.id) +
          '" aria-label="' + saveLabel + '" title="' + saveLabel + '">' + ICON_HEART + '</button>' +
      "</div>" +
      '<p class="card-about">' + esc(L(p.about)) + "</p>" +
      '<ul class="meta">' +
        '<li class="rating"><span class="star" aria-hidden="true">\u2605</span> ' + Number(p.rating).toFixed(1) +
          " <span>(" + p.reviews + ")</span></li>" +
        (p.exp ? "<li>" + esc(t("card.years", { n: p.exp })) + "</li>" : "") +
        "<li>" + esc(rateText(p.rate)) + "</li>" +
        (hoursText(p.hours) ? "<li>" + esc(hoursText(p.hours)) + "</li>" : "") +
      "</ul>" +
      '<div class="card-actions">' +
        '<a class="btn btn-call" href="' + esc(telHref(p)) + '">' + ICON_PHONE + " " + esc(t("card.call")) + "</a>" +
        '<a class="btn btn-wa" href="' + esc(waHref(p)) + '" target="_blank" rel="noopener">' + ICON_WA + ' WhatsApp</a>' +
        '<button type="button" class="btn btn-detail" data-detail="' + esc(p.id) + '">' + esc(t("card.detail")) + "</button>" +
      "</div>" +
    "</article>";
  }

  function countLine(list) {
    var bits = [];
    if (state.service !== "all") bits.push(serviceName(state.service));
    if (state.area !== "all") bits.push(areaLabel(state.area));
    if (state.savedOnly) bits.push(t("count.savedonly"));
    if (state.q.trim()) bits.push('"' + state.q.trim() + '"');
    var tail = bits.length ? " \u00B7 " + bits.join(" \u00B7 ") : "";
    if (!list.length) return t("count.none") + tail;
    return t(list.length === 1 ? "count.one" : "count.many", { n: list.length }) + tail;
  }

  function render() {
    var list = filtered();
    el.grid.innerHTML = list.map(cardHTML).join("");
    el.countLine.textContent = countLine(list);
    el.empty.hidden = list.length > 0;
    el.grid.hidden = list.length === 0;
    el.savedBtn.setAttribute("aria-pressed", state.savedOnly ? "true" : "false");
    el.resultsTitle.textContent = state.savedOnly ? t("results.saved") : t("results.title");
  }

  function renderAll() { renderChips(); renderStats(); render(); }

  /* ---------- modals ---------- */
  function openModal(node) {
    node.hidden = false;
    document.body.style.overflow = "hidden";
    var focusable = node.querySelector("input, select, textarea, button");
    if (focusable) setTimeout(function () { focusable.focus(); }, 30);
  }
  function closeModal(node) {
    node.hidden = true;
    document.body.style.overflow = "";
  }
  function closeAll() {
    closeModal(el.detailModal);
    closeModal(el.addModal);
  }

  function openDetail(id) {
    var p = null;
    allProviders().forEach(function (x) { if (x.id === id) p = x; });
    if (!p) return;
    var s = serviceOf(p.service);
    var tick = p.verified ? ' <span class="tick" title="' + esc(t("card.verified")) + '">\u2713</span>' : "";
    var deleteBtn = p.mine ? '<button type="button" class="btn btn-danger" data-delete="' + esc(p.id) +
      '">' + esc(t("detail.remove")) + "</button>" : "";
    el.detailBody.innerHTML =
      '<div class="detail-head">' +
        '<div class="avatar" aria-hidden="true">' + initials(p.name) + "</div>" +
        "<div><h2>" + esc(p.name) + tick + "</h2>" +
        '<p class="detail-sub">' + esc(L(s.name)) + " \u00B7 " + esc(areaLabel(p.area)) + "</p></div>" +
      "</div>" +
      '<div class="detail-grid">' +
        '<div class="detail-item"><span>' + esc(t("detail.rating")) + '</span><b>\u2605 ' + Number(p.rating).toFixed(1) +
          " (" + p.reviews + ")</b></div>" +
        '<div class="detail-item"><span>' + esc(t("detail.exp")) + "</span><b>" +
          (p.exp ? esc(t("card.years", { n: p.exp })) : esc(t("detail.exp.new"))) + "</b></div>" +
        '<div class="detail-item"><span>' + esc(t("detail.rate")) + "</span><b>" + esc(rateText(p.rate)) + "</b></div>" +
        '<div class="detail-item"><span>' + esc(t("detail.hours")) + "</span><b>" +
          esc(hoursText(p.hours) || t("detail.hours.ask")) + "</b></div>" +
        '<div class="detail-item"><span>' + esc(t("detail.mobile")) + "</span><b>" + esc(phoneText(p.phone)) + "</b></div>" +
        '<div class="detail-item"><span>' + esc(t("detail.area")) + "</span><b>" + esc(areaLabel(p.area)) + "</b></div>" +
      "</div>" +
      '<p class="detail-about">' + esc(L(p.about)) + "</p>" +
      '<div class="detail-actions">' +
        '<a class="btn btn-call" href="' + esc(telHref(p)) + '">' + ICON_PHONE + " " + esc(t("detail.call")) + "</a>" +
        '<a class="btn btn-wa" href="' + esc(waHref(p)) + '" target="_blank" rel="noopener">' + ICON_WA + ' WhatsApp</a>' +
        deleteBtn +
      "</div>" +
      (p.mine ? '<p class="detail-note">' + esc(t("detail.note.mine")) + "</p>"
              : '<p class="detail-note">' + esc(t("detail.note.demo")) + "</p>");
    openModal(el.detailModal);
  }

  function openAdd() {
    closeModal(el.detailModal);
    el.formError.hidden = true;
    el.addForm.reset();
    el.newAreaRow.hidden = true;
    fillAddSelects();
    openModal(el.addModal);
  }

  function fillAddSelects() {
    el.fService.innerHTML = SERVICES.map(function (s) {
      return '<option value="' + esc(s.id) + '">' + esc(L(s.name)) + "</option>";
    }).join("");
    var areas = areaOptions();
    el.fArea.innerHTML = areas.map(function (a) {
      return '<option value="' + esc(a) + '">' + esc(areaLabel(a)) + "</option>";
    }).join("") + '<option value="__new">' + esc(t("add.newarea.opt")) + "</option>";
    if (state.area !== "all" && areas.indexOf(state.area) !== -1) el.fArea.value = state.area;
    if (state.service !== "all") el.fService.value = state.service;
  }

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.toast.hidden = true; }, 2600);
  }

  /* ---------- events ---------- */
  function bind() {
    el.q.addEventListener("input", function () {
      state.q = el.q.value;
      el.clearQ.hidden = !el.q.value;
      render();
    });
    el.clearQ.addEventListener("click", function () {
      el.q.value = ""; state.q = ""; el.clearQ.hidden = true; render(); el.q.focus();
    });
    el.area.addEventListener("change", function () {
      state.area = el.area.value;
      writeJSON(LS_AREA, state.area);
      render();
    });
    el.sort.addEventListener("change", function () {
      state.sort = el.sort.value;
      render();
    });
    el.chips.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-service]");
      if (!btn) return;
      state.service = btn.getAttribute("data-service");
      renderChips(); render();
    });
    el.savedBtn.addEventListener("click", function () {
      state.savedOnly = !state.savedOnly;
      render();
    });
    el.grid.addEventListener("click", function (e) {
      var saveBtn = e.target.closest("[data-save]");
      if (saveBtn) {
        var id = saveBtn.getAttribute("data-save");
        if (isSaved(id)) delete state.saved[id]; else state.saved[id] = 1;
        saveSaved(); render();
        toast(isSaved(id) ? t("toast.saved") : t("toast.unsaved"));
        return;
      }
      var detailBtn = e.target.closest("[data-detail]");
      if (detailBtn) { openDetail(detailBtn.getAttribute("data-detail")); return; }
      var card = e.target.closest(".card");
      if (card && !e.target.closest("a,button")) openDetail(card.getAttribute("data-id"));
    });
    el.detailBody.addEventListener("click", function (e) {
      var del = e.target.closest("[data-delete]");
      if (!del) return;
      var id = del.getAttribute("data-delete");
      state.mine = state.mine.filter(function (p) { return p.id !== id; });
      saveMine(); closeAll(); renderAll(); toast(t("toast.removed"));
    });
    [el.addBtn, el.addBtnTop, el.addBtn2].forEach(function (b) {
      if (b) b.addEventListener("click", openAdd);
    });
    el.resetBtn.addEventListener("click", function () {
      state.q = ""; state.service = "all"; state.area = "all"; state.savedOnly = false;
      el.q.value = ""; el.clearQ.hidden = true; el.area.value = "all";
      writeJSON(LS_AREA, "all");
      renderAll();
    });
    document.querySelectorAll("[data-close]").forEach(function (n) {
      n.addEventListener("click", closeAll);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll();
    });

    el.fArea.addEventListener("change", function () {
      el.newAreaRow.hidden = el.fArea.value !== "__new";
      if (el.fArea.value === "__new") el.fNewArea.focus();
    });

    el.addForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = el.fName.value.trim();
      var phone = el.fPhone.value.replace(/\D/g, "");
      var area = el.fArea.value === "__new" ? el.fNewArea.value.trim() : el.fArea.value;
      var err = "";
      if (name.length < 2) err = t("add.err.name");
      else if (!area) err = t("add.err.area");
      else if (!/^[6-9]\d{9}$/.test(phone)) err = t("add.err.phone");
      if (err) { el.formError.textContent = err; el.formError.hidden = false; return; }

      var provider = {
        id: "m" + Date.now(),
        name: name,
        service: el.fService.value,
        area: area,
        phone: phone,
        rating: 5,
        reviews: 1,
        exp: Number(el.fExp.value) || 0,
        rate: Number(el.fRate.value) || 0,
        hours: el.fHours.value.trim(),
        about: el.fAbout.value.trim() || (serviceName(el.fService.value) + " - " + areaLabel(area) + "."),
        verified: false,
        mine: true
      };
      state.mine.push(provider);
      saveMine();
      state.area = area;
      writeJSON(LS_AREA, area);
      state.service = "all";
      state.q = ""; el.q.value = ""; el.clearQ.hidden = true;
      state.savedOnly = false;
      el.area.value = area;
      closeAll();
      renderAll();
      toast(t("toast.added", { name: name }));
      var card = el.grid.querySelector('[data-id="' + provider.id + '"]');
      if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- area select ---------- */
  function fillAreaSelect() {
    el.area.innerHTML = '<option value="all">' + esc(t("area.all")) + "</option>" +
      areaOptions().map(function (a) {
        return '<option value="' + esc(a) + '">' + esc(areaLabel(a)) + "</option>";
      }).join("");
  }

  /* ---------- init ---------- */
  function init() {
    el = {
      q: $("q"), clearQ: $("clear-q"), area: $("area"), sort: $("sort"),
      chips: $("service-chips"), stats: $("stats"),
      savedBtn: $("btn-saved"), addBtn: $("btn-add"), addBtnTop: $("btn-add-top"),
      addBtn2: $("btn-add-2"), resetBtn: $("btn-reset"),
      grid: $("grid"), empty: $("empty"), countLine: $("count-line"),
      resultsTitle: $("results-title"),
      detailModal: $("detail-modal"), detailBody: $("detail-body"),
      addModal: $("add-modal"), addForm: $("add-form"),
      fName: $("f-name"), fService: $("f-service"), fArea: $("f-area"),
      fNewArea: $("f-new-area"), newAreaRow: $("new-area-row"),
      fPhone: $("f-phone"), fExp: $("f-exp"), fRate: $("f-rate"),
      fHours: $("f-hours"), fAbout: $("f-about"), formError: $("form-error"),
      toast: $("toast")
    };

    loadState();

    fillAreaSelect();
    if (state.area !== "all" && areaOptions().indexOf(state.area) === -1) state.area = "all";
    el.area.value = state.area;
    el.sort.value = state.sort;

    bind();
    renderAll();

    document.addEventListener("langchange", function () {
      fillAreaSelect();
      el.area.value = state.area;
      closeAll();
      renderAll();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
