(function initBrainBitesSharedHelp() {
  var CSS = ".bb-help-guide {\n  display: none;\n  margin-top: 12px;\n  padding: 16px 18px;\n  background: #FFFDF8;\n  border: 1px solid #DFD3BC;\n  border-left: 4px solid #355447;\n  border-radius: 10px;\n  font-size: 13.5px;\n  color: #262421;\n  line-height: 1.65;\n  text-align: left;\n}\n.bb-help-guide.open {\n  display: block;\n}\n.bb-help-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n.bb-help-head strong {\n  font-size: 15px;\n  color: #355447;\n}\n.bb-help-close {\n  background: transparent;\n  border: 1px solid #E4DDD0;\n  border-radius: 6px;\n  padding: 3px 10px;\n  font-size: 12.5px;\n  color: #5C574F;\n  cursor: pointer;\n  font-family: inherit;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n.bb-help-close:hover {\n  border-color: #355447;\n  color: #355447;\n}\n.bb-help-sec {\n  padding-top: 12px;\n  margin-top: 12px;\n  border-top: 1px dashed #E4DDD0;\n}\n.bb-help-sec:first-of-type {\n  padding-top: 0;\n  margin-top: 0;\n  border-top: none;\n}\n.bb-help-sec-title {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin: 0 0 8px;\n  font-size: 14px;\n  font-weight: 700;\n  color: #355447;\n}\n.bb-help-num {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 21px;\n  height: 21px;\n  border-radius: 50%;\n  background: #B86F35;\n  color: #FFFFFF;\n  font-size: 12px;\n  font-weight: 700;\n  margin-right: 6px;\n  flex-shrink: 0;\n}\n.bb-help-links {\n  display: inline-flex;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n.bb-help-qlink {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #B86F35;\n  background: #FDF3E4;\n  border: 1px solid #E5C89E;\n  border-radius: 999px;\n  padding: 3px 11px;\n  text-decoration: none;\n  cursor: pointer;\n  font-family: inherit;\n  white-space: nowrap;\n}\n.bb-help-qlink:hover {\n  background: #B86F35;\n  border-color: #B86F35;\n  color: #FFFFFF;\n}\n.bb-help-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n}\n.bb-help-card {\n  background: #FFFFFF;\n  border: 1px solid #E4DDD0;\n  border-radius: 8px;\n  padding: 11px 13px;\n}\n.bb-help-card h4 {\n  margin: 0 0 5px;\n  font-size: 13.5px;\n  color: #355447;\n}\n.bb-help-card p, .bb-help-card ol {\n  margin: 0;\n  font-size: 13px;\n  color: #262421;\n  line-height: 1.65;\n}\n.bb-help-card ol {\n  padding-left: 18px;\n}\n.bb-help-note {\n  margin: 8px 0 0;\n  font-size: 12.5px;\n  color: #8F4F1E;\n  background: #FDF3E4;\n  padding: 7px 10px;\n  border-radius: 6px;\n}\n@media (max-width: 640px) {\n  .bb-help-grid {\n    grid-template-columns: 1fr;\n  }\n}";
  var HTML = "<div class=\"bb-help-head\">\n  <strong>1 分鐘看懂全站用法：本機免帳號保存、放上手機桌面與備份還原</strong>\n  <button type=\"button\" class=\"bb-help-close\" onclick=\"toggleBrainBitesHelp(false)\">收合</button>\n</div>\n\n<div class=\"bb-help-sec\">\n  <div class=\"bb-help-sec-title\">\n    <span><span class=\"bb-help-num\">1</span>把備料櫃放上手機桌面（像 App 一樣用，也防止 Safari 7 天未開清空資料）</span>\n  </div>\n  <div class=\"bb-help-grid\">\n    <div class=\"bb-help-card\">\n      <h4>iPhone / iPad（使用 Safari）</h4>\n      <ol>\n        <li>點螢幕下方正中央「分享」圖示（方框＋向上箭頭）。</li>\n        <li>往下滑點選「加入主畫面」→ 右上角「新增」，桌面就會出現阿嚼圖示！</li>\n      </ol>\n    </div>\n    <div class=\"bb-help-card\">\n      <h4>Android 手機（使用 Chrome）</h4>\n      <ol>\n        <li>點瀏覽器右上角「⋮」選單 → 點選「加到主畫面」或「安裝應用程式」。</li>\n        <li>確認「新增」，下次共讀直接從桌面一鍵開啟！</li>\n      </ol>\n    </div>\n  </div>\n  <p class=\"bb-help-note\">小提醒：若是從 LINE 或 IG 裡點開連結，請先點右下角「使用預設瀏覽器開啟（Safari / Chrome）」，所有本機紀錄才能穩定保留，也能順利加到手機桌面喔！</p>\n</div>\n\n<div class=\"bb-help-sec\">\n  <div class=\"bb-help-sec-title\">\n    <span><span class=\"bb-help-num\">2</span>&#9733; 我的書架（5 秒網址備份與分享，免下載檔案）</span>\n    <span class=\"bb-help-links\">\n      <button type=\"button\" class=\"bb-help-qlink\" onclick=\"openBrainBitesShelf()\">打開 &#9733; 我的書架 &rarr;</button>\n    </span>\n  </div>\n  <div class=\"bb-help-grid\">\n    <div class=\"bb-help-card\">\n      <h4>存在哪裡？會被別人看到嗎？</h4>\n      <p>收藏的書單、單字與打卡足跡<strong>全數只存在您目前裝置的瀏覽器裡</strong>，免註冊帳號、不上傳雲端，網站作者與其他人都看不到；日後上架新書也不會蓋掉您的舊資料。</p>\n    </div>\n    <div class=\"bb-help-card\">\n      <h4>5 秒備份、換手機還原與分享</h4>\n      <ol>\n        <li>在首頁點「<strong>&#9733; 我的書架</strong>」→ 按「<strong>LINE 分享書單</strong>」或「<strong>複製連結</strong>」，傳到自己的 LINE 一人群組存著（整份書單就藏在網址裡！）。</li>\n        <li>換手機時點開那串連結 → 按「<strong>全部存入我的書架</strong>」瞬間復原，也能直接分享給親友或老師。</li>\n      </ol>\n    </div>\n  </div>\n</div>\n\n<div class=\"bb-help-sec\">\n  <div class=\"bb-help-sec-title\">\n    <span><span class=\"bb-help-num\">3</span>&#129530; 單字野餐籃 ＆ 共讀足跡日記（UTF-8 BOM CSV 備份與跨專案流通）</span>\n    <span class=\"bb-help-links\">\n      <a class=\"bb-help-qlink\" href=\"./vocab.html\">&#129530; 單字野餐籃 &rarr;</a>\n      <a class=\"bb-help-qlink\" href=\"./ladder.html#footprint\">共讀足跡 &rarr;</a>\n    </span>\n  </div>\n  <div class=\"bb-help-grid\">\n    <div class=\"bb-help-card\">\n      <h4>&#129530; 我的單字野餐籃（家長與國小以上進修用）</h4>\n      <p>在任一本備料單最下方詞彙總表點 <strong>&#129473; 收藏</strong>（變 <strong>&#129530; 已進籃</strong>）就會自動收進來，支援自然人聲發音、清單遮罩與翻卡複習。點「<strong>↓ 匯出 CSV</strong>」自動附 <strong>UTF-8 BOM</strong>（Excel／Numbers 不亂碼），可備份、匯入 Anki 或跨專案流通，重新匯回會自動去重合併！</p>\n    </div>\n    <div class=\"bb-help-card\">\n      <h4>共讀足跡日記（JSON 完整備份 ＋ 足跡 CSV 紀念冊）</h4>\n      <ol>\n        <li>點「<strong>下載備份(JSON)</strong>」可備份全部階梯設定與歷年足跡；換手機時點「<strong>還原JSON</strong>」選回檔案即可全數恢復。</li>\n        <li>點「<strong>匯出足跡CSV</strong>」自動附 UTF-8 BOM（含日期、書名、模式、心得），用試算表打開就是親子成長紀念冊；「<strong>匯入CSV</strong>」則會自動去重合併進既有足跡！</li>\n      </ol>\n    </div>\n  </div>\n</div>";
  if (!document.getElementById('bb-shared-help-style')) {
    var st = document.createElement('style');
    st.id = 'bb-shared-help-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }
  function ensureMounted() {
    var box = document.getElementById('shared-help-guide');
    if (!box) return null;
    if (!box.classList.contains('bb-help-guide')) box.classList.add('bb-help-guide');
    if (!box.getAttribute('data-mounted')) {
      box.innerHTML = HTML;
      box.setAttribute('data-mounted', '1');
    }
    return box;
  }
  window.toggleBrainBitesHelp = function(forceOpen) {
    var box = ensureMounted();
    if (!box) return;
    var willOpen = (typeof forceOpen === 'boolean') ? forceOpen : !box.classList.contains('open');
    box.classList.toggle('open', willOpen);
    document.querySelectorAll('[data-help-toggle]').forEach(function(btn) {
      btn.classList.toggle('active', willOpen);
      var openTxt = btn.getAttribute('data-open-label');
      var closedTxt = btn.getAttribute('data-closed-label');
      if (openTxt && closedTxt) btn.textContent = willOpen ? openTxt : closedTxt;
    });
    if (willOpen) {
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };
  window.openBrainBitesShelf = function() {
    if (typeof window.openShelfFromGuide === 'function') {
      window.openShelfFromGuide();
    } else {
      window.location.href = './index.html#my-shelf';
    }
  };
  function boot() {
    ensureMounted();
    try {
      var params = new URLSearchParams(window.location.search || '');
      if (params.get('help') || window.location.hash === '#shared-help-guide' || window.location.hash === '#help-guide') {
        window.toggleBrainBitesHelp(true);
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
