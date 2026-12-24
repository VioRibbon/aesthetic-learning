// 知美学习 · 极简应用逻辑:卡片网格 / 详情 / 间隔复习队列(localStorage)
(function () {
  "use strict";
  var KEY = "aesthetic-learning-v1";
  var DAY = 86400000;
  var INTERVALS = [1, 3, 7, 30]; // 间隔重复:天
  var state = load();
  var subject = "全部", status = "all";

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; }
    catch (e) { return {}; }
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function $(s) { return document.querySelector(s); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // 状态: new 未学 / due 待复习(到期或标记还需复习) / known 已掌握未到期
  function statusOf(card) {
    var r = state[card.id];
    if (!r) return "new";
    if (r.due <= Date.now()) return "due";
    return r.mark === "known" ? "known" : "due";
  }
  function badge(card) {
    var s = statusOf(card);
    if (s === "due") return '<span class="badge due">待复习</span>';
    if (s === "known") return '<span class="badge known">已掌握</span>';
    return "";
  }

  function renderFilters() {
    var subjects = ["全部"];
    CARDS.forEach(function (c) {
      if (subjects.indexOf(c.subject) < 0) subjects.push(c.subject);
    });
    $("#subject-filter").innerHTML = subjects.map(function (s) {
      return '<button data-subject="' + esc(s) + '"' +
        (s === subject ? ' class="on"' : "") + ">" + esc(s) + "</button>";
    }).join("");
  }

  function renderGrid() {
    var list = CARDS.filter(function (c) {
      return (subject === "全部" || c.subject === subject) &&
        (status === "all" || statusOf(c) === status);
    });
    $("#grid").innerHTML = list.map(function (c) {
      return '<article class="card" data-id="' + c.id + '" style="--accent:' + c.accent + '">' +
        badge(c) +
        '<div class="art">' + c.svg + "</div>" +
        '<p class="tag">' + esc(c.subject) + "</p>" +
        "<h2>" + esc(c.title) + "</h2>" +
        '<p class="essence">' + esc(c.essence) + "</p></article>";
    }).join("");
    $("#empty").hidden = list.length > 0;
    var due = CARDS.filter(function (c) { return statusOf(c) === "due"; }).length;
    var known = CARDS.filter(function (c) { return statusOf(c) === "known"; }).length;
    $("#stats").textContent = "共 " + CARDS.length + " 张卡 · 待复习 " + due +
      " · 已掌握 " + known + " · 进度保存在本机浏览器";
  }

  function renderDetail(card) {
    var r = state[card.id];
    var step = r ? Math.min(r.step || 0, INTERVALS.length - 1) : 0;
    $("#list-view").hidden = true;
    var view = $("#detail-view");
    view.hidden = false;
    view.innerHTML =
      '<button class="back">← 返回全部卡片</button>' +
      '<article class="detail" style="--accent:' + card.accent + '">' +
      '<p class="tag">' + esc(card.subject) + "</p>" +
      "<h2>" + esc(card.title) + "</h2>" +
      '<p class="essence">' + esc(card.essence) + "</p>" +
      '<div class="art">' + card.svg + "</div>" +
      '<section class="block"><h3>讲解</h3><p>' + esc(card.explain) + "</p></section>" +
      '<section class="block"><h3>提取练习</h3><p>' + esc(card.question) + "</p>" +
      '<button class="reveal">先想一想，再看答案</button>' +
      '<p class="answer" hidden>' + esc(card.answer) + "</p></section>" +
      '<section class="block"><h3>审美观察</h3><p>' + esc(card.aesthetic) + "</p></section>" +
      '<section class="block"><h3>间隔复习</h3>' +
      "<p>按 1 天 → 3 天 → 7 天 → 30 天的间隔回看这张卡。每次标记「已掌握」，下一次间隔自动拉长；标记「还需复习」，明天再见。</p>" +
      '<div class="timeline">' + INTERVALS.map(function (d) {
        return "<span>" + d + " 天后</span>";
      }).join("") + "</div></section>" +
      '<div class="mark">' +
      '<button class="known-btn' + (r && r.mark === "known" ? " picked" : "") + '">已掌握</button>' +
      '<button class="review-btn' + (r && r.mark === "review" ? " picked" : "") + '">还需复习</button>' +
      "</div>" +
      '<p class="mark-note">' + (r
        ? "上次标记：" + (r.mark === "known" ? "已掌握" : "还需复习") +
          " · 下次复习：" + new Date(r.due).toLocaleDateString("zh-CN")
        : "尚未学习这张卡。读完、答完题，再标记。") + "</p>" +
      "</article>";
    window.scrollTo(0, 0);

    view.querySelector(".back").onclick = function () {
      view.hidden = true;
      $("#list-view").hidden = false;
      renderGrid();
    };
    view.querySelector(".reveal").onclick = function () {
      view.querySelector(".answer").hidden = false;
      this.hidden = true;
    };
    view.querySelector(".known-btn").onclick = function () {
      var next = Math.min(step + (r && r.mark === "known" ? 1 : 0), INTERVALS.length - 1);
      state[card.id] = { mark: "known", step: next, due: Date.now() + INTERVALS[next] * DAY };
      save(); renderDetail(card);
    };
    view.querySelector(".review-btn").onclick = function () {
      state[card.id] = { mark: "review", step: 0, due: Date.now() + DAY };
      save(); renderDetail(card);
    };
  }

  $("#subject-filter").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    subject = b.dataset.subject; renderFilters(); renderGrid();
  });
  $("#status-filter").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    status = b.dataset.status;
    this.querySelectorAll("button").forEach(function (x) {
      x.classList.toggle("on", x === b);
    });
    renderGrid();
  });
  $("#grid").addEventListener("click", function (e) {
    var el = e.target.closest(".card"); if (!el) return;
    var card = CARDS.filter(function (c) { return c.id === el.dataset.id; })[0];
    if (card) renderDetail(card);
  });

  renderFilters();
  renderGrid();
})();
