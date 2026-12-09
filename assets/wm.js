/* Водяной знак демо до оплаты: плитка поверх страницы, клики проходят сквозь неё; при удалении возвращается. */
(() => {
'use strict';
const T = 'ДЕМО до оплаты · только для просмотра';
const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='560' height='280'><text x='10' y='160' transform='rotate(-22 280 140)' font-family='Arial' font-size='24' font-weight='700' fill='rgba(200,60,40,0.26)' stroke='rgba(255,255,255,0.30)' stroke-width='0.8'>" + T + "</text></svg>";
function put() {
  if (document.getElementById('svv-wm')) return;
  const d = document.createElement('div'); d.id = 'svv-wm';
  d.style.cssText = 'position:fixed;inset:0;z-index:999999;pointer-events:none;background-image:url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  document.body.appendChild(d);
}
put();
new MutationObserver(put).observe(document.documentElement, { childList: true, subtree: true });
})();
