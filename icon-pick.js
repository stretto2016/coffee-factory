/* 12/8 회장님: 자주 묻는 질문 카테고리 아이콘 고르기용 임시 후보판.
   리뷰 화면(?review)에서만 FAQ 카테고리 칸 바로 위에 보인다. 고르신 뒤 이 파일과 index.html의 불러오는 줄을 지운다. */
(function () {
  if (!/review/.test(location.search)) return;
  var bean = function (cx, cy, s, r) {
    return '<g transform="translate(' + cx + ' ' + cy + ') rotate(' + r + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="6" ry="8.5"/><path d="M0 -8.5c-2 3-2 5.5 0 8.5s2 5.5 0 8.5"/></g>';
  };
  var cup = '<path d="M5 9h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/>';
  var bubble = '<path d="M4 5h16v11H9l-5 4z"/>';
  var CATS = [
    ['원두 납품', [
      bean(12, 12, 1, 35),
      bean(8.5, 12, .62, 30) + bean(15.5, 12, .62, -25),
      '<path d="M7 3h10l1 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7z"/><path d="M6 7h12"/>' + bean(12, 14, .38, 30),
      '<path d="M2 6h11v10H2z"/><path d="M13 9h4l3 3.5V16h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
      '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
      '<rect x="4" y="10" width="16" height="10" rx="2"/><circle cx="12" cy="15" r="2.5"/><path d="M12 15l1.2-1.4M6 7h12M12 7v3"/>',
      '<path d="M12 21v-9"/><path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z"/><path d="M12 14c0-3.5 2.5-5.5 6-5.5 0 3.5-2.5 5.5-6 5.5z"/>',
      '<path d="M3 11h10c0 3.3-2.2 6-5 6s-5-2.7-5-6z"/><path d="M13 12l8-4"/>',
      '<rect x="6" y="7" width="12" height="14" rx="2"/><path d="M5 4h14v3H5z"/>' + bean(12, 14, .38, 30),
      '<path d="M20 12a8 8 0 0 1-14 5.3"/><path d="M4 12a8 8 0 0 1 14-5.3"/><path d="M18 3v4h-4"/><path d="M6 21v-4h4"/>'
    ]],
    ['바리스타 교육', [
      '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v5"/>',
      '<path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2z"/><path d="M12 6v14"/>',
      '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M12 16v3M8 21l4-2 4 2"/><path d="M7 12l3-3 2 2 4-4"/>',
      '<rect x="3" y="4" width="18" height="13" rx="1.5"/><path d="M7 8h10M7 11h6"/><circle cx="16" cy="15" r="2.5"/><path d="M15 17.3V21l1-1 1 1v-3.7"/>',
      '<path d="M5 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H5z"/><path d="M8 3v18"/><path d="M11 8h3M11 11h3"/>',
      '<circle cx="12" cy="5" r="2.5"/><path d="M11 7.5h2v6h-2z"/><path d="M5 14h14v3a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/>',
      '<circle cx="12" cy="9" r="5"/><path d="M9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/>',
      '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
      '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c3 .2 5 2.6 5 5.8"/>',
      '<circle cx="12" cy="13" r="7.5"/><path d="M12 13V9.5M10 2.5h4M12 2.5v3M18 6.5l1.5-1.5"/>'
    ]],
    ['에스프레소 추출', [
      cup + '<path d="M3 20h16"/>',
      cup + '<path d="M8.5 3.5c-.8 1 .8 2 0 3M12 3.5c-.8 1 .8 2 0 3"/>',
      '<path d="M3 8h12v2a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M15 9h6"/><path d="M7.5 17v1.5M10.5 17v3"/>',
      '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 8h16"/><path d="M9 8v2h6V8"/><path d="M10 14h4v2.5a2 2 0 0 1-4 0z"/><path d="M7 19h10"/>',
      '<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/>',
      '<path d="M7 4h10l-1.5 15a2 2 0 0 1-2 1.8h-3a2 2 0 0 1-2-1.8z"/><path d="M7.6 10h8.8"/>',
      '<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-4"/><circle cx="12" cy="17" r="1.2"/><path d="M4 17h2M18 17h2M12 9v2M6.3 11.3l1.4 1.4M17.7 11.3l-1.4 1.4"/>',
      '<path d="M8 3h8l-1 5H9z"/><rect x="6" y="8" width="12" height="8" rx="1"/><path d="M10 16v3h4v-3M6 21h12"/>',
      '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v7"/>',
      '<circle cx="11" cy="12" r="7"/><circle cx="11" cy="12" r="4.5"/><path d="M18 12h3"/>'
    ]],
    ['우유 스티밍', [
      '<path d="M7 5h10l3-1.5-2.5 3.5 1 12a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6.5 19L7.5 6z"/><path d="M7 9H5.5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h.8"/>',
      '<path d="M7 8l2-4h6l2 4v12a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/><path d="M7 8h10M10 13h4"/>',
      '<path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3z"/><path d="M7 12h10"/>',
      '<circle cx="12" cy="12" r="8"/><path d="M12 15.5s-3.5-2-3.5-4.2a1.8 1.8 0 0 1 3.5-.6 1.8 1.8 0 0 1 3.5.6c0 2.2-3.5 4.2-3.5 4.2z"/>',
      '<circle cx="12" cy="12" r="8"/><path d="M12 17V8M9 10c1 .8 5 .8 6 0M8.5 12.5c1.2 1 5.8 1 7 0M9 15c1 .8 5 .8 6 0"/>',
      '<path d="M7 3v9l4 6M11 18l1 1"/><path d="M15 6c-1 1.2 1 2.2 0 3.4M18 6c-1 1.2 1 2.2 0 3.4"/>',
      '<path d="M8 13V5a2 2 0 0 1 4 0v8a3.5 3.5 0 1 1-4 0z"/><path d="M15 6h4M15 9h4M15 12h3"/>',
      '<path d="M7 4h10l-1.5 16h-7z"/><path d="M7.5 9h9M8 13c1.5.8 6.5.8 8 0"/>',
      '<circle cx="8" cy="14" r="4"/><circle cx="15.5" cy="9" r="3"/><circle cx="16" cy="17" r="2"/><circle cx="9" cy="6" r="1.5"/>',
      '<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>'
    ]],
    ['사례로 보는 질문', [
      bubble,
      '<path d="M3 4h12v8H7l-4 3z"/><path d="M15 9h6v8l-3-2h-7v-3"/>',
      bubble + '<path d="M10 9a2 2 0 1 1 2.5 1.9c-.4.2-.5.5-.5.9v.4M12 14v.01"/>',
      '<rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 2.5h6v3H9z"/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
      '<path d="M18 13V7l-4-4H6v18h6"/><path d="M14 3v4h4"/><circle cx="16" cy="17" r="3"/><path d="M18.2 19.2 21 22"/>',
      bubble + '<path d="M9 10.5l2 2 4-4"/>',
      '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
      '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 15h6M9 18h3"/>',
      '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
      '<path d="M6 3h12v18l-6-4-6 4z"/>'
    ]],
    ['창업 컨설팅', [
      '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9c0 1.5 1.3 2.5 3 2.5S9 10.5 9 9c0 1.5 1.3 2.5 3 2.5s3-1 3-2.5c0 1.5 1.3 2.5 3 2.5s3-1 3-2.5"/><path d="M5 11.5V20h14v-8.5M10 20v-5h4v5"/>',
      '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2M14 9l1.5 1.5"/>',
      '<path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-6"/><path d="M15 8h4v4"/>',
      '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 12h7v9M14 3v6h7M14 13v8"/>',
      '<rect x="3" y="7" width="18" height="13" rx="1.5"/><path d="M9 7V5h6v2M3 12h18"/>',
      '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
      '<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>',
      '<path d="M12 21s-6.5-6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
      '<path d="M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17"/><path d="M11 6h9M11 12h9M11 18h9"/>',
      '<path d="M4 21V5l8-2v18M12 7h8v14M3 21h18"/><path d="M7 8h2M7 12h2M7 16h2M15 11h2M15 15h2"/>'
    ]],
    ['머신 케어', [
      '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.1-.4-.4-2.1z"/>',
      '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
      '<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
      '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9h16"/><circle cx="8" cy="6.5" r=".8"/><path d="M10 13h4v2a2 2 0 0 1-4 0z"/>',
      '<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 15l2 2 4-4"/>',
      '<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8z"/><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
      '<path d="M4 20l8-8"/><path d="M11 9l4 4 6-6-4-4z"/><path d="M14 6l4 4"/>',
      '<rect x="3" y="8" width="18" height="12" rx="1.5"/><path d="M9 8V5h6v3M3 13h18M10 13v2h4v-2"/>',
      '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/>'
    ]]
  ];
  function build() {
    var tabs = document.querySelector('#faq .faq-tabs');
    if (!tabs || document.getElementById('ip-board')) return;
    var css = '#ip-board{margin:0 0 36px;padding:24px;background:#fafafa;border-radius:8px}'
      + '#ip-board .ip-note{font-size:14px;color:#818080;margin:0 0 18px;line-height:1.6}'
      + '#ip-board h4{font-size:15px;font-weight:700;margin:22px 0 10px}'
      + '#ip-board .ip-row{display:grid;grid-template-columns:repeat(10,1fr);gap:8px}'
      + '#ip-board .ip-tile{background:#EDEDED;border-radius:6px;height:76px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;position:relative}'
      + '#ip-board .ip-tile svg{width:22px;height:22px;fill:none;stroke:#000;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}'
      + '#ip-board .ip-tile b{position:absolute;top:5px;left:7px;font-size:11px;font-weight:500;color:#818080}'
      + '#ip-board .ip-tile span{font-size:12px;color:#000;text-align:center;word-break:keep-all;line-height:1.2;padding:0 4px}'
      + '@media(max-width:768px){#ip-board{padding:16px}#ip-board .ip-row{grid-template-columns:repeat(5,1fr);gap:6px}#ip-board .ip-tile{height:68px}}';
    var h = '<style>' + css + '</style><p class="ip-note">아이콘 후보판 (리뷰 화면에서만 보여요) · 카테고리마다 마음에 드는 번호를 알려 주세요.</p>';
    CATS.forEach(function (c) {
      h += '<h4>' + c[0] + '</h4><div class="ip-row">';
      c[1].forEach(function (svg, i) {
        h += '<div class="ip-tile"><b>' + (i + 1) + '</b><svg viewBox="0 0 24 24" aria-hidden="true">' + svg + '</svg><span>' + c[0] + '</span></div>';
      });
      h += '</div>';
    });
    var box = document.createElement('div');
    box.id = 'ip-board';
    box.innerHTML = h;
    tabs.parentNode.insertBefore(box, tabs);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
