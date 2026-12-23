(function(){
  var css = [
    ':root{--ink:#0f172a;--muted:#64748b;--brand:#4f46e5;}',
    'body{background:radial-gradient(900px 480px at 50% -12%,#e5eaff 0%,#f3f6ff 42%,#faf7ff 100%) !important;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Helvetica Neue","Microsoft YaHei",sans-serif;-webkit-font-smoothing:antialiased;}',
    '#app{max-width:560px !important;margin:0 auto;box-shadow:0 14px 50px rgba(79,70,229,.10);}',
    '.hk-hero{position:relative;margin:-20px -20px 18px !important;padding:30px 22px 24px !important;background:linear-gradient(135deg,#4f46e5 0%,#6d28d9 55%,#9333ea 100%);color:#fff !important;border-radius:0 0 26px 26px;text-align:left !important;border:0 !important;overflow:hidden;}',
    '.hk-hero:before{content:"";position:absolute;width:220px;height:220px;right:-70px;top:-110px;background:rgba(255,255,255,.18);border-radius:50%;}',
    '.hk-hero h1{color:#fff !important;font-size:21px !important;font-weight:700;letter-spacing:.4px;}',
    '.hk-hero p{color:rgba(255,255,255,.78) !important;font-size:12.5px !important;margin-top:8px !important;line-height:1.6;}',
    '.hk-stats{display:flex;gap:10px;margin-top:16px;position:relative;z-index:2;}',
    '.hk-stat{flex:1;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:9px 11px;}',
    '.hk-stat b{display:block;font-size:18px;line-height:1.2;color:#fff;}',
    '.hk-stat span{font-size:11px;color:rgba(255,255,255,.72);}',
    '#home-page button,#extra-types button{width:100%;display:flex !important;align-items:center;gap:11px;text-align:left;background:#fff !important;color:#1f2937 !important;border:1px solid #eef0f7 !important;border-radius:16px !important;padding:15px 16px !important;font-weight:600;font-size:15px;box-shadow:0 3px 14px rgba(15,23,42,.05);transition:transform .16s,box-shadow .16s,border-color .16s;}',
    '#home-page button:hover,#extra-types button:hover{border-color:#dcdffb !important;box-shadow:0 8px 22px rgba(79,70,229,.12);}',
    '#home-page button:active,#extra-types button:active{transform:scale(.975);}',
    '#home-page .mt-8{color:#b6bdd0 !important;}',
    '#quiz-page{padding-top:18px !important;}',
    '#page-info{background:#eef2ff;color:#4f46e5 !important;font-weight:600;padding:4px 11px;border-radius:999px;font-size:12px !important;}',
    '#quiz-page > .flex.justify-between{margin-bottom:14px !important;}',
    '#quiz-page > .flex.justify-between button{background:transparent !important;border:0 !important;box-shadow:none !important;padding:0 !important;color:#4f46e5 !important;font-weight:600;font-size:14px;}',
    '#q-type-label{display:inline-block;background:#f1f5ff;color:#6366f1 !important;font-size:11.5px !important;padding:3px 9px;border-radius:7px;font-weight:600;}',
    '#question-title{font-size:17px !important;line-height:1.85 !important;color:#111827;font-weight:600;margin-top:12px !important;}',
    '.option-item{background:#f9faff !important;border:1.4px solid #e7ecf9 !important;border-radius:14px !important;padding:14px 15px !important;font-size:15px;line-height:1.65;color:#1f2937;transition:.15s;}',
    '.option-item:hover{border-color:#c7d2fe !important;background:#f4f6ff !important;}',
    '.option-item.right{background:#f0fdf5 !important;border-color:#34d399 !important;color:#065f46;}',
    '.option-item.wrong{background:#fff5f5 !important;border-color:#fb7185 !important;color:#7f1d1d;}',
    '#option-wrap .option-item > span:first-child{display:inline-flex;align-items:center;justify-content:center;min-width:23px;height:23px;background:#eef2ff;color:#4f46e5;border-radius:8px;font-size:12.5px;font-weight:700;margin-right:2px;}',
    '#answer-block > div{background:linear-gradient(180deg,#f7fffa,#f2fdf7) !important;border:1px solid #d7f5e6;border-left:4px solid #34d399;border-radius:14px;padding:16px !important;}',
    '#ans-text{color:#047857;font-weight:700;letter-spacing:1px;}',
    '#ans-desc{color:#475569;line-height:1.75;}',
    '#show-ans-btn{background:linear-gradient(135deg,#4f46e5,#7c3aed) !important;color:#fff !important;border:0 !important;border-radius:13px !important;padding:12px 0 !important;font-weight:600;box-shadow:0 8px 20px rgba(79,70,229,.25);}',
    '#quiz-page .flex button:not(#show-ans-btn){border-radius:13px !important;border:1.3px solid #e5e9f4 !important;background:#fff !important;color:#334155 !important;padding:11px 16px !important;font-weight:600;font-size:14px;}',
    '#quiz-page .flex button:not(#show-ans-btn):hover{border-color:#c7d2fe !important;color:#4f46e5 !important;}'
  ].join('\n');
  var st=document.createElement('style'); st.id='hk-theme'; st.textContent=css;
  (document.head||document.documentElement).appendChild(st);

  var MAP={'bg-blue-600':'#3b82f6','bg-teal-600':'#14b8a6','bg-amber-600':'#f59e0b','bg-indigo-600':'#6366f1','bg-rose-600':'#f43f5e','bg-purple-600':'#a855f7','bg-cyan-600':'#06b6d4','bg-emerald-600':'#10b981','bg-sky-600':'#0ea5e9'};
  function accent(btn){
    var cls=(btn.className||'').split(/\s+/);
    for(var i=0;i<cls.length;i++){ if(MAP[cls[i]]) return MAP[cls[i]]; }
    return '#818cf8';
  }
  function total(){ var t=0;
    try{ t=(typeof singleList!=='undefined'?singleList.length:0)+(typeof multiList!=='undefined'?multiList.length:0)+(typeof caseList!=='undefined'?caseList.length:0)+(typeof chainList!=='undefined'?chainList.length:0); }catch(e){}
    try{ (window.BANKS||[]).forEach(function(b){t+=b.items.length;}); }catch(e){}
    return t;
  }
  function chips(){ var e=document.getElementById('extra-types'); return e?e.querySelectorAll('button').length:0; }
  function updateStats(){
    var b=document.querySelectorAll('.hk-stat b');
    if(b[0]) b[0].textContent=total();
    if(b[1]) b[1].textContent=5+chips();
  }
  window.__hkUpdateStats=updateStats;

  function paint(){
    var home=document.getElementById('home-page'); if(!home) return;
    Array.prototype.forEach.call(home.querySelectorAll('button'),function(b){
      b.style.setProperty('border-left','4px solid '+accent(b),'important');
      b.style.setProperty('border-radius','16px','important');
    });
    var header=home.firstElementChild;
    if(header && !header.classList.contains('hk-hero')){
      header.classList.add('hk-hero');
      var h1=header.querySelector('h1'); if(h1) h1.textContent='业务经理岗 · 刷题室';
      var p=header.querySelector('p'); if(p) p.textContent='网盘原题提炼 ｜ 板块化刷题 ｜ 错题本自动记录';
      var box=document.createElement('div'); box.className='hk-stats';
      box.innerHTML='<div class="hk-stat"><b>'+total()+'</b><span>总题量</span></div><div class="hk-stat"><b>'+(5+chips())+'</b><span>个板块</span></div><div class="hk-stat"><b id="hk-wrong-stat">-</b><span>错题本</span></div>';
      header.appendChild(box);
    }
    try{
      var w=JSON.parse(localStorage.getItem('wrongList')||'[]');
      var el=document.getElementById('hk-wrong-stat'); if(el) el.textContent=w.length;
    }catch(e){}
  }

  function normalize(){
    (window.BANKS||[]).forEach(function(b){
      if(b && typeof b.title==='string'){
        b.title=b.title.replace(/[（(]?[\s]*\d+[\s]*题[）)]?$/,'').replace(/[（(]?[\s]*\d+[\s]*道[）)]?$/,'').trim();
        if(b.title.indexOf('共')>-1){ b.title=b.title.replace(/（共[^）]*）/,'').trim(); }
      }
    });
  }
  window.__hkNormalize=normalize;

  function loadSeq(list,i){
    i=i||0;
    if(i>=list.length){ try{ normalize(); if(window.renderExtraBanks) window.renderExtraBanks(); paint(); updateStats(); }catch(e){} return; }
    var s=document.createElement('script');
    s.src=list[i];
    s.onload=function(){ loadSeq(list,i+1); };
    s.onerror=function(){ loadSeq(list,i+1); };
    (document.body||document.documentElement).appendChild(s);
  }

  window.addEventListener('load',function(){
    paint(); setTimeout(paint,300);
    if(window.__hkLoadedAdmin) return;
    window.__hkLoadedAdmin=true;
    setTimeout(function(){ loadSeq(['bank-admin.js','bank-admin2.js','bank-misxingce.js','bank-wrong-add.js','bank-wrong-add2.js','bank-wrong-add3.js','bank-wrong-add4.js','bank-wrong-add5.js','bank-changshi.js','bank-counselor.js','bank-review-ui.js']); },120);
  });
  try{ if(document.readyState!=='loading') setTimeout(paint,120); }catch(e){}
})();
