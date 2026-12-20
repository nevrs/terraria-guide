/* テラリア はじめの一歩 — 進み具合の保存と、ページ内ナビ。
   通信はしない。記録先はこのブラウザの localStorage だけ。 */
(function () {
  'use strict';
  var STORE = 'terraria-guide-v2';
  var data = {};
  try { data = JSON.parse(localStorage.getItem(STORE) || '{}'); } catch (e) { data = {}; }
  data.done = data.done || {};
  data.total = data.total || {};

  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(data)); } catch (e) { /* 保存できなくても動く */ }
  }

  /* ---- 回のページ ---- */
  var page = document.body.dataset.session;
  if (page) {
    var steps = document.querySelectorAll('section.step');
    var navlist = document.getElementById('navlist');
    var fill = document.getElementById('barfill');
    var boxes = document.querySelectorAll('.check input[type=checkbox]');

    data.total[page] = boxes.length;
    save();

    steps.forEach(function (s) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + s.id;
      a.textContent = s.dataset.title;
      a.dataset.target = s.id;
      li.appendChild(a);
      navlist.appendChild(li);
    });

    var refresh = function () {
      var n = 0;
      boxes.forEach(function (b) { if (b.checked) n++; });
      fill.style.width = (boxes.length ? Math.round(n * 100 / boxes.length) : 0) + '%';
      steps.forEach(function (s) {
        var bs = s.querySelectorAll('.check input[type=checkbox]');
        var all = bs.length > 0;
        bs.forEach(function (b) { if (!b.checked) all = false; });
        var a = navlist.querySelector('a[data-target="' + s.id + '"]');
        if (a) a.classList.toggle('done', all);
      });
    };

    boxes.forEach(function (b) {
      b.checked = !!data.done[b.dataset.k];
      b.addEventListener('change', function () {
        if (b.checked) data.done[b.dataset.k] = 1; else delete data.done[b.dataset.k];
        save(); refresh();
      });
    });

    var reset = document.getElementById('reset');
    if (reset) {
      reset.addEventListener('click', function () {
        boxes.forEach(function (b) { b.checked = false; delete data.done[b.dataset.k]; });
        save(); refresh();
      });
    }
    refresh();
  }

  /* ---- 目次ページ ---- */
  document.querySelectorAll('a.card[data-session]').forEach(function (card) {
    var id = card.dataset.session;
    var total = data.total[id];
    var n = 0;
    Object.keys(data.done).forEach(function (k) { if (k.indexOf(id + '-') === 0) n++; });
    var p = card.querySelector('.p');
    if (!p) return;
    p.textContent = total ? (n + ' / ' + total + ' 完了') : (n ? n + ' 個 完了' : 'まだ始めていません');
  });
})();
