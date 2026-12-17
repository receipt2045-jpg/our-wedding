// 광고 자리. 비어 있으면 흐린 「[AD] CONTACT」 한 줄만 보여요(partner.html로).
// 광고가 들어오면 아래 LIST에 한 줄 넣기: {slot:"halls-1", img:"ads/업체.jpg", url:"https://...", title:"업체 이름 · 혜택 한 줄"}
// 자리 이름: home-1(첫 화면) · halls-1, halls-2 …(웨딩홀 카드 6개마다) · guide-1(가이드 목록)
(function(){
  const LIST = [];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const st = document.createElement("style");
  st.textContent = `.adslot:empty{display:none}.adslot a.adempty{border:1px dashed #E3E4E6;background:transparent;text-align:center;padding:11px 0;font-size:12px;color:#C2C5CC;letter-spacing:.12em}.adslot a.adempty:hover{color:#8B909B;border-color:#C2C5CC}.adslot{margin:0 0 14px;grid-column:1/-1;align-self:start}.adslot a{display:block;border:1px solid var(--line,#E6E6E3);background:#fff;color:inherit;text-decoration:none}.adslot img{display:block;width:100%;height:auto}.adslot .adt{display:flex;gap:6px;align-items:center;padding:10px 12px;font-size:14px}.adslot .adt small{font-size:11px;color:#8B909B;border:1px solid #E6E6E3;padding:0 5px}`;
  document.head.appendChild(st);
  window.OWADS = { list: LIST, slot(name){
    const a = LIST.find(x => x.slot === name);
    if(!a) return `<div class="adslot" data-ad="${esc(name)}"><a class="adempty" href="partner.html" aria-label="광고 문의">[AD] CONTACT</a></div>`;
    return `<div class="adslot" data-ad="${esc(name)}"><a href="${esc(a.url)}" target="_blank" rel="noopener sponsored">${a.img?`<img src="${esc(a.img)}" alt="${esc(a.title||"광고")}" loading="lazy">`:""}<div class="adt"><small>광고</small><span>${esc(a.title||"")}</span></div></a></div>`;
  }};
})();
