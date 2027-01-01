/* 청소년부 주보 2027 공통 함수 */
(function (w) {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function todayStr() {
    var t = new Date();
    return t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
  }
  // publishAt(YYYY-MM-DD)이 오늘보다 미래면 숨긴다. ?preview=1 이면 모두 보인다.
  function visible(list) {
    var prev = new URLSearchParams(w.location.search).get('preview') === '1';
    return (list || []).filter(function (p) { return prev || !p.publishAt || todayStr() >= p.publishAt; })
      .sort(function (a, b) { return b.id.localeCompare(a.id); });
  }
  function sermonOf(p) {
    var s = (p.order || []).filter(function (o) { return o.sermon; })[0] || {};
    var v = (p.order || []).filter(function (o) { return o.role === '성경봉독'; })[0] || {};
    return { title: s.title || p.week || '주일예배', who: s.who || '', series: s.series || p.series || '', ref: v.who || '' };
  }
  function parts(p) { // id "20270103" → {y, m, d}
    return { y: +p.id.slice(0, 4), m: +p.id.slice(4, 6), d: +p.id.slice(6, 8) };
  }
  function load(path) {
    return fetch(path + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); })
      .then(function (d) { return visible(d.posts); });
  }
  function rowHtml(p, href, isNew) {
    var s = sermonOf(p), d = parts(p);
    return '<a class="row' + (isNew ? ' is-new' : '') + '" href="' + href + '">' +
      '<span class="d"><b>' + d.d + '</b><small>' + d.m + '월</small></span>' +
      '<span class="t"><strong>' + esc(s.title) + '</strong><em>' + esc(s.ref || p.week || '') + '</em></span>' +
      (isNew ? '<span class="badge">이번 주</span>' : '<span class="chev" aria-hidden="true">›</span>') +
    '</a>';
  }
  w.YB = { esc: esc, visible: visible, sermonOf: sermonOf, parts: parts, load: load, rowHtml: rowHtml };
})(window);
