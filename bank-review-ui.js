// 填词背诵·交互层（配合 bank-counselor.js 使用）
// 负责：填空点击显示/收起、「全部显示」、首页入口卡片位置
(function () {
  function injectCss() {
    if (document.getElementById('hkr-ui-css')) return;
    var st = document.createElement('style');
    st.id = 'hkr-ui-css';
    st.textContent = [
      '#hkr-overlay .hkrw{display:inline-block;min-width:80px;height:1.02em;vertical-align:-0.1em;margin:0 3px;padding:0;color:transparent !important;background:#f4f7fc !important;border-bottom:2px solid #c7d2e6 !important;border-radius:4px;cursor:pointer;}',
      '#hkr-overlay .hkrw:not(:empty){display:inline;min-width:0;height:auto;vertical-align:baseline;white-space:nowrap;color:#0f766e !important;background:#ccfbf1 !important;border-bottom:1px solid #5eead4 !important;padding:1px 6px;border-radius:6px;font-weight:600;}',
      '#hkr-overlay .hkrw:active{filter:brightness(.97);}',
      '#hkr-fab{position:static !important;width:100%;display:flex;align-items:center;gap:11px;text-align:left;background:#fff !important;color:#1f2937 !important;border:1px solid #eef0f7 !important;border-left:4px solid #a855f7 !important;border-radius:16px !important;padding:15px 16px !important;font-weight:600;font-size:15px;box-shadow:0 3px 14px rgba(15,23,42,.05);margin-top:10px;right:auto;bottom:auto;}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function moveEntry() {
    var fab = document.getElementById('hkr-fab');
    var home = document.getElementById('home-page');
    if (!fab || !home) return false;
    if (fab.parentNode !== home) {
      fab.innerHTML = '<span style="font-size:19px">🎴</span><span style="flex:1">辅导员·填词背诵（30 条 · 可标重点）</span><span style="color:#a855f7;font-size:13px;font-weight:500">进入</span>';
      var anchor = home.querySelector('.mt-8');
      if (anchor) home.insertBefore(fab, anchor); else home.appendChild(fab);
    }
    return true;
  }

  function fill(el, on) {
    if (on) { el.textContent = el.getAttribute('data-w') || ''; el.classList.add('on'); }
    else { el.textContent = ''; el.classList.remove('on'); }
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var w = t.closest('#hkr-overlay .hkrw');
    if (w) { fill(w, !w.textContent); return; }
    if (t.id === 'hkr-all') {
      var all = document.querySelectorAll('#hkr-overlay .hkrw');
      var empty = document.querySelectorAll('#hkr-overlay .hkrw:empty').length;
      var show = empty > 0;
      for (var i = 0; i < all.length; i++) fill(all[i], show);
    }
  }, true);

  function boot() {
    injectCss();
    var n = 0;
    var timer = setInterval(function () {
      n++;
      if (moveEntry() || n > 40) clearInterval(timer);
    }, 250);
  }

  if (document.readyState === 'complete') boot(); else window.addEventListener('load', boot);
  window.addEventListener('hashchange', function () { setTimeout(moveEntry, 300); });
})();
