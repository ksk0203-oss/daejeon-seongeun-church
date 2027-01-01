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
    return (list || []).filter(function (p) { return prev || (!p.hidden && (!p.publishAt || todayStr() >= p.publishAt)); })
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
      '<span class="t"><strong>' + esc(s.title) + '</strong><em>' + esc(s.ref || p.week || '') + '</em>' +
        (s.series ? '<span class="sr">' + esc(s.series) + '</span>' : '') + '</span>' +
      (isNew ? '<span class="badge">이번 주</span>' : '<span class="chev" aria-hidden="true">›</span>') +
    '</a>';
  }
  // 글자 크게 보기 — 선택은 이 휴대폰에만 기억한다(저장이 막혀 있어도 동작)
  function initFontSize(btn) {
    var root = document.documentElement, on = false;
    try { on = localStorage.getItem('yb-fs') === 'lg'; } catch (e) {}
    function apply() { root.setAttribute('data-fs', on ? 'lg' : ''); if (btn) btn.setAttribute('aria-pressed', String(on)); }
    apply();
    if (btn) btn.addEventListener('click', function () {
      on = !on; apply();
      try { localStorage.setItem('yb-fs', on ? 'lg' : ''); } catch (e) {}
    });
  }
  // 홈 화면에 추가 — 안드로이드는 설치 버튼, 아이폰은 안내 문구
  function initInstall(box) {
    if (!box) return;
    var standalone = w.matchMedia && w.matchMedia('(display-mode: standalone)').matches || w.navigator.standalone;
    var dismissed = false;
    try { dismissed = localStorage.getItem('yb-install-x') === '1'; } catch (e) {}
    if (standalone || dismissed) return;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent), deferred = null;
    function show(html) { box.innerHTML = html + '<button type="button" class="x" aria-label="닫기">×</button>'; box.hidden = false;
      box.querySelector('.x').onclick = function () { box.hidden = true; try { localStorage.setItem('yb-install-x', '1'); } catch (e) {} }; }
    w.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault(); deferred = e;
      show('<span>청소년부 주보를 <b>홈 화면에 추가</b>하면 앱처럼 바로 열 수 있어요.</span><button type="button" class="add">추가</button>');
      box.querySelector('.add').onclick = function () { deferred.prompt(); box.hidden = true; };
    });
    if (ios) show('<span>아래 <b>공유 버튼</b> → <b>홈 화면에 추가</b>를 누르면 앱처럼 열 수 있어요.</span>');
  }
  w.YB = { esc: esc, visible: visible, sermonOf: sermonOf, parts: parts, load: load, rowHtml: rowHtml,
           initFontSize: initFontSize, initInstall: initInstall };
})(window);
