(function () {
  'use strict';
  const tg = window.Telegram && Telegram.WebApp;
  if (tg) { try { tg.ready(); tg.expand(); tg.setHeaderColor('#faf8f4'); tg.setBackgroundColor('#faf8f4'); } catch (e) {} }
  const view = document.getElementById('view');
  const $ = (s, r) => (r || document).querySelector(s);

  // ---- helpers
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    for (const k in (attrs || {})) {
      if (k === 'class') el.className = attrs[k];
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) el.setAttribute(k, attrs[k]);
    }
    for (const c of kids.flat()) if (c != null && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
    return el;
  }
  const fmt = v => v >= 1000 ? Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : Number(v).toFixed(2);
  const safeUrl = u => /^https:\/\//i.test(u || '') ? u : null;
  const openLink = u => { if (tg && tg.openLink) tg.openLink(u); else window.open(u, '_blank', 'noopener'); };

  async function api(action, payload) {
    const r = await fetch(window.OZI_API, {
      method: 'POST', headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(Object.assign({ action, initData: tg ? tg.initData : '' }, payload || {}))
    });
    if (!r.ok) throw new Error('api ' + r.status);
    return r.json();
  }
  const state = { user: null };

  // ---- screens
  function loading() { view.replaceChildren(h('div', { class: 'spin' }, 'Загружаю…')); }
  function empty(icon, text, sub) { return h('div', { class: 'empty' }, h('b', {}, icon), text, sub ? h('div', { class: 'mut' }, sub) : null); }

  function checkKey(cartId, i) { return 'ozi:' + cartId + ':' + i; }
  function itemRow(cartId, it, idx) {
    const key = checkKey(cartId, idx);
    let on = false; try { on = localStorage.getItem(key) === '1'; } catch (e) {}
    const cb = h('input', { type: 'checkbox', checked: on ? '' : null, onchange: e => { try { localStorage.setItem(key, e.target.checked ? '1' : '0'); } catch (x) {} } });
    if (on) cb.checked = true;
    const url = safeUrl(it.url);
    return h('div', { class: 'row' },
      h('label', {}, cb, h('span', { class: 'n' }, it.name, it.qty ? [' ', h('i', {}, it.qty)] : null)),
      it.price ? h('span', { class: 'p' }, fmt(it.price) + ' ' + (it.cur || '€')) : null,
      url ? h('a', { class: 'btn', href: url, onclick: e => { e.preventDefault(); openLink(url); } }, 'Открыть ↗') : null);
  }

  let lastCart = '', polls = 0;
  async function screenCart(silent) {
    if (!silent) { loading(); polls = 0; lastCart = ''; }
    const d = await api('cart');
    const sig = JSON.stringify(d);
    if (silent && sig === lastCart) return schedulePoll(d);
    lastCart = sig;
    if (d.error) return view.replaceChildren(empty('🔒', 'Открой приложение через бота в Telegram'));
    state.user = d.user; $('#who').textContent = d.user && d.user.name ? d.user.name : '';
    if (!d.items || !d.items.length) return view.replaceChildren(empty('🛒', 'Корзины пока нет', 'Попроси бота собрать её в чате'));
    const have = d.items.filter(i => i.status !== 'нет');
    const miss = d.items.filter(i => i.status === 'нет');
    const fresh = typeof d.ageSec === 'number' && d.ageSec < 240;
    const pending = fresh && have.some(i => !i.status && !i.url);
    const groups = {};
    have.forEach((it, idx) => { it._i = idx; (groups[it.store || '—'] = groups[it.store || '—'] || []).push(it); });
    const out = [h('div', { class: 'mut' }, 'Тапни на товар, чтобы вычеркнуть')];
    Object.keys(groups).forEach((s, k) => {
      let sum = 0, cur = '€';
      groups[s].forEach(i => { sum += Number(i.price) || 0; if (i.cur) cur = i.cur; });
      out.push(h('section', { class: 'store c' + (k % 4) },
        h('h2', {}, s), h('div', { class: 'card' }, groups[s].map(i => itemRow(d.cart, i, i._i))),
        h('div', { class: 'tot' }, h('span', {}, 'Итого, примерно'), h('b', {}, fmt(sum) + ' ' + cur))));
    });
    if (miss.length) {
      out.push(h('section', { class: 'store miss' }, h('h2', {}, 'Нет в наличии'),
        h('div', { class: 'card' }, miss.map(it => {
          const au = safeUrl(it.altUrl);
          return h('div', { class: 'row' }, h('div', { style: 'flex:1;min-width:0' },
            h('span', { class: 'x' }, it.name), ' ', h('span', { class: 'na' }, 'нет в наличии' + (it.store ? ' · ' + it.store : '')),
            it.alt && au ? h('div', { class: 'alt' }, 'Можно заменить на: ', h('b', {}, it.alt), it.altPrice ? ' · ' + fmt(it.altPrice) + ' ' + (it.cur || '€') : '')
                         : h('div', { class: 'alt' }, 'Замены не нашлось, лучше выбрать самому')),
            au ? h('a', { class: 'btn', href: au, onclick: e => { e.preventDefault(); openLink(au); } }, 'Открыть ↗') : null);
        }))));
    }
    out.push(h('a', { class: 'btn big ghost', href: window.OZI_EXT + '?l=ru', onclick: e => { e.preventDefault(); openLink(window.OZI_EXT + '?l=ru'); } },
      '🧩 Положить всё в корзину магазина одной кнопкой'),
      h('div', { class: 'mut' }, 'Цены примерные. Точную цену, наличие и слот доставки проверь в магазине. Оплата всегда у тебя.'));
    if (pending) out.unshift(h('div', { class: 'mut' }, '⏳ Ищу ссылки на товары, страница обновится сама'));
    view.replaceChildren(...out);
    schedulePoll(d, pending);
  }
  function schedulePoll(d, pending) {
    if (pending === undefined) pending = typeof d.ageSec === 'number' && d.ageSec < 240 && (d.items || []).some(i => i.status !== 'нет' && !i.status && !i.url);
    if (!pending || polls >= 12) return;
    polls++;
    setTimeout(() => { if (location.hash === '#cart' || !location.hash) screenCart(true).catch(() => {}); }, 8000);
  }

  const soon = (icon, title, text) => () => view.replaceChildren(h('h2', { class: 'plain' }, title), empty(icon, 'Скоро здесь', text));
  const screens = {
    cart: screenCart,
    fridge: soon('🧊', 'Холодильник', 'Остатки продуктов и сроки годности'),
    spend: soon('💸', 'Траты', 'Сколько и на что ушло за неделю и месяц'),
    more: soon('⚙️', 'Ещё', 'Предпочтения, язык, помощь')
  };

  function route() {
    const t = (location.hash || '#cart').slice(1);
    const name = screens[t] ? t : 'cart';
    document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === name));
    Promise.resolve(screens[name]()).catch(() => view.replaceChildren(empty('😕', 'Не получилось загрузить', 'Проверь интернет и попробуй ещё раз')));
  }
  window.addEventListener('hashchange', route);
  route();
})();
