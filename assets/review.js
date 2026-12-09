/* Режим правок демо-сайта: кнопка «Оставить правку», выбор места на странице, список правок. Весь текст выводится как текст. */
(() => {
'use strict';
const API = 'https://svv-review-ip5cbn.valeraslim86.workers.dev/c';
const q = new URLSearchParams(location.search);
if (q.get('k')) { try { localStorage.setItem('svv_k', q.get('k')); } catch (e) {} }
let K = ''; try { K = localStorage.getItem('svv_k') || ''; } catch (e) {}
if (!K) return;                                     // без кода ссылки кнопки нет
const el = (t, c, x) => { const n = document.createElement(t); if (c) n.className = c; if (x !== undefined) n.textContent = x; return n; };
const css = el('style'); css.textContent = `
.rv-btn{position:fixed;right:16px;bottom:84px;z-index:100001;background:#c99d5c;color:#1f1a12;border:0;border-radius:999px;padding:13px 20px;font:700 15px Inter,Arial,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}
.rv-panel{position:fixed;right:0;top:0;bottom:0;width:min(380px,100vw);z-index:100002;background:#1f1d1a;color:#f3ede3;font:14px/1.4 Inter,Arial,sans-serif;display:flex;flex-direction:column;box-shadow:-8px 0 30px rgba(0,0,0,.4)}
.rv-panel[hidden]{display:none}.rv-h{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border-bottom:1px solid #3a3630}.rv-h b{font-size:17px}
.rv-x{background:none;border:0;color:#e2c08a;font-size:22px;cursor:pointer}.rv-body{padding:14px 16px;overflow:auto;flex:1}
.rv-body textarea,.rv-body input{width:100%;box-sizing:border-box;background:#2a2723;color:#fff;border:1px solid #4a443b;border-radius:10px;padding:10px;font:inherit;margin:6px 0}
.rv-b{background:#c99d5c;color:#1f1a12;border:0;border-radius:10px;padding:10px 14px;font:700 14px Inter,Arial,sans-serif;cursor:pointer;margin:4px 6px 4px 0}.rv-b.l{background:#3a3630;color:#f3ede3}
.rv-m{color:#a99f90;font-size:13px}.rv-c{background:#2a2723;border:1px solid #3a3630;border-radius:10px;padding:10px;margin:8px 0}.rv-c .s{float:right;font-size:12px;color:#e2c08a}
.rv-c.done{opacity:.7}.rv-rep{margin-top:6px;padding:6px 8px;background:#332e27;border-radius:8px;color:#e7c993}
body.rv-pick *{cursor:crosshair!important}.rv-hl{outline:3px solid #e2c08a!important;outline-offset:2px}`;
document.head.append(css);
const st = { anchor: '', picking: false, items: [] };
const btn = el('button', 'rv-btn', 'Оставить правку'); btn.type = 'button';
const panel = el('aside', 'rv-panel'); panel.hidden = true;
const head = el('div', 'rv-h'); const hx = el('button', 'rv-x', '×'); hx.type = 'button'; head.append(el('b', '', 'Правки к сайту'), hx);
const body = el('div', 'rv-body');
const msg = el('p', 'rv-m', 'Нажмите «Указать место», кликните на блок и опишите, что изменить. Правки сохраняются и видны исполнителю.');
const ta = el('textarea'); ta.rows = 4; ta.maxLength = 2000; ta.placeholder = 'Например: здесь другое фото, цену написать 65 000, убрать этот блок';
const nm = el('input'); nm.placeholder = 'Ваше имя (необязательно)'; nm.maxLength = 60; try { nm.value = localStorage.getItem('svv_n') || ''; } catch (e) {}
const where = el('p', 'rv-m');
const pick = el('button', 'rv-b l', 'Указать место на странице'); pick.type = 'button';
const clr = el('button', 'rv-b l', 'Без привязки'); clr.type = 'button';
const send = el('button', 'rv-b', 'Отправить правку'); send.type = 'button';
const status = el('p', 'rv-m');
const list = el('div');
body.append(msg, ta, nm, where, pick, clr, send, status, el('b', '', 'Ваши правки'), list);
panel.append(head, body); document.body.append(btn, panel);
const pageName = () => (document.querySelector('h1')?.textContent || document.title).replace(/\s+/g, ' ').trim().slice(0, 80) + ' [' + (location.pathname.split('/').pop() || 'index') + ']';
const showWhere = () => { where.textContent = st.anchor ? 'Место: ' + st.anchor : 'Без привязки к месту'; };
const open = v => { panel.hidden = !v; btn.hidden = v; if (v) load(); };
btn.onclick = () => open(true); hx.onclick = () => open(false);
clr.onclick = () => { st.anchor = ''; showWhere(); };
let last = null;
function over(e) { if (panel.contains(e.target) || btn.contains(e.target)) return; last?.classList.remove('rv-hl'); last = e.target; last.classList.add('rv-hl'); }
function cap(e) {
  if (panel.contains(e.target) || btn.contains(e.target)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const n = e.target.closest('h1,h2,h3,section,article,button,a,p,img,li,div') || e.target;
  const sec = n.closest('section[id],[id]');
  const t = n.tagName === 'IMG' ? (n.getAttribute('alt') || n.getAttribute('src') || '') : (n.textContent || '');
  st.anchor = (n.tagName.toLowerCase() + (sec && sec.id ? ' в #' + sec.id : '') + ' - ' + t.replace(/\s+/g, ' ').trim().slice(0, 120)).slice(0, 380);
  stop(); showWhere(); open(true); ta.focus();
}
function stop() { st.picking = false; document.body.classList.remove('rv-pick'); document.removeEventListener('click', cap, true); document.removeEventListener('mouseover', over, true); last?.classList.remove('rv-hl'); }
pick.onclick = () => { open(false); st.picking = true; document.body.classList.add('rv-pick'); document.addEventListener('click', cap, true); document.addEventListener('mouseover', over, true); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (st.picking) { stop(); open(true); } else open(false); } });
async function load() {
  try {
    const r = await fetch(API + '?k=' + encodeURIComponent(K), { cache: 'no-store' });
    if (!r.ok) throw 0;
    const srv = await r.json(); const now = Date.now(); st.pend = (st.pend || []).filter(x => now - x.at < 120000 && !srv.some(i => i.text === x.text && (i.anchor || '') === x.anchor));
    st.items = srv.concat(st.pend.map(x => x.item)); render();
  } catch (e) { status.textContent = 'Не удалось загрузить список. Попробуйте обновить страницу.'; }
}
const lab = { open: 'принято', progress: 'в работе', done: 'исправлено' };
function render() {
  list.replaceChildren();
  if (!st.items.length) { list.append(el('p', 'rv-m', 'Пока правок нет.')); return; }
  for (const i of st.items) {
    const c = el('div', 'rv-c' + (i.status === 'done' ? ' done' : ''));
    c.append(el('span', 's', lab[i.status] || i.status), el('div', 'rv-m', (i.page || '') + ' · ' + new Date(i.ts).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })));
    if (i.anchor) c.append(el('div', 'rv-m', 'Место: ' + i.anchor));
    c.append(el('div', '', i.text));
    if (i.reply) c.append(el('div', 'rv-rep', 'Ответ: ' + i.reply));
    list.append(c);
  }
}
send.onclick = async () => {
  const text = ta.value.trim(); if (text.length < 2) { status.textContent = 'Напишите, что изменить.'; return; }
  send.disabled = true; status.textContent = 'Сохраняем...';
  try { localStorage.setItem('svv_n', nm.value); } catch (e) {}
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ k: K, page: pageName(), anchor: st.anchor, text, name: nm.value }) });
    if (r.status !== 204) throw new Error(r.status);
    (st.pend = st.pend || []).push({ at: Date.now(), text, anchor: st.anchor || '', item: { status: 'open', page: pageName(), ts: new Date().toISOString(), anchor: st.anchor, text, reply: '' } }); st.items = st.items.concat(st.pend[st.pend.length - 1].item); render();
    ta.value = ''; st.anchor = ''; showWhere(); status.textContent = 'Сохранено. Правка передана исполнителю.';
    setTimeout(load, 1500);
  } catch (e) { status.textContent = 'Не удалось сохранить, повторите через минуту.'; }
  send.disabled = false;
};
showWhere();
})();
