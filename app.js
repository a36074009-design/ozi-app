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
  const pic = n => h('img', { class: 'pic', src: 'img/' + n + '.png?v=10', alt: '' });
  function empty(icon, text, sub) { return h('div', { class: 'empty' }, /^[a-z-]+$/.test(icon) ? pic(icon) : h('b', {}, icon), text, sub ? h('div', { class: 'mut' }, sub) : null); }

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
    if (d.error) return view.replaceChildren(empty('crown', 'Открой приложение через бота в Telegram'));
    state.user = d.user; $('#who').textContent = d.user && d.user.name ? d.user.name : '';
    if (!d.items || !d.items.length) return view.replaceChildren(empty('receipt', 'Корзины пока нет', 'Попроси бота собрать её в чате'));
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
      'Положить всё в корзину магазина одной кнопкой'),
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
  const qtyFmt = n => String(Math.round(n * 100) / 100).replace('.', ',');

  async function screenFridge() {
    loading();
    const d = await api('fridge');
    if (d.error) return view.replaceChildren(empty('crown', 'Открой приложение через бота в Telegram'));
    state.user = d.user; $('#who').textContent = d.user && d.user.name ? d.user.name : '';
    const all = d.fridge || [];
    if (!all.length) return view.replaceChildren(h('h2', { class: 'plain' }, 'Холодильник'), empty('fridge-open', 'Пока пусто', 'Расскажи боту, что у тебя дома, и оно появится здесь'));
    const have = all.filter(i => i.qty > 0), out = all.filter(i => !(i.qty > 0));
    const list = a => h('div', { class: 'card' }, a.map(i => h('div', { class: 'row' }, h('span', { class: 'n' }, i.name), h('span', { class: 'qty' }, i.qty > 0 ? qtyFmt(i.qty) : '0'))));
    const res = [h('h2', { class: 'plain' }, 'Холодильник')];
    res.push(h('section', { class: 'store c1' }, h('h2', {}, 'Дома · ' + have.length), have.length ? list(have) : h('div', { class: 'mut' }, 'Ничего нет')));
    if (out.length) res.push(h('section', { class: 'store miss' }, h('h2', {}, 'Закончилось · ' + out.length), list(out)));
    view.replaceChildren(...res);
  }

  const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const dateFmt = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || ''); return m ? Number(m[3]) + ' ' + MONTHS[Number(m[2]) - 1] : s; };
  async function screenSpend() {
    loading();
    const d = await api('spend');
    if (d.error) return view.replaceChildren(empty('crown', 'Открой приложение через бота в Telegram'));
    state.user = d.user; $('#who').textContent = d.user && d.user.name ? d.user.name : '';
    const o = d.orders || [];
    if (!o.length) return view.replaceChildren(h('h2', { class: 'plain' }, 'Траты'), empty('piggy', 'Покупок пока нет', 'Здесь будут твои заказы и суммы'));
    const total = o.reduce((a, x) => a + x.sum, 0);
    const res = [h('h2', { class: 'plain' }, 'Траты'),
      h('section', { class: 'store c2' }, h('h2', {}, 'Всего'), h('div', { class: 'big' }, fmt(total)), h('div', { class: 'mut w' }, o.length + ' заказ(ов), суммы в валюте магазина'))];
    res.push(h('section', { class: 'store c0' }, h('h2', {}, 'Заказы'), h('div', { class: 'card' }, o.map(x =>
      h('div', { class: 'row' }, h('span', { class: 'n' }, x.store || 'Заказ', h('i', {}, ' ' + dateFmt(x.date))), h('span', { class: 'qty' }, fmt(x.sum)))))));
    view.replaceChildren(...res);
  }

  function screenMore() {
    view.replaceChildren(h('h2', { class: 'plain' }, 'Ещё'),
      h('section', { class: 'store c3' }, h('h2', {}, 'Расширение для браузера'), h('div', { class: 'mut dk' }, 'Кладёт корзину в магазин одной кнопкой. Ставится с компьютера или Mac.'),
        h('a', { class: 'btn big', href: window.OZI_EXT + '?l=ru', onclick: e => { e.preventDefault(); openLink(window.OZI_EXT + '?l=ru'); } }, 'Открыть инструкцию')),
      empty('sparkle', 'Предпочтения, язык и помощь', 'Скоро здесь'));
  }
  // ---- chat
  let chatLog = [];
  try { chatLog = JSON.parse(localStorage.getItem('ozi:chat') || '[]'); } catch (e) {}
  const saveChat = () => { try { localStorage.setItem('ozi:chat', JSON.stringify(chatLog.slice(-30))); } catch (e) {} };
  const CHIPS = ['Новый рецепт', 'Что приготовить из того, что дома?', 'Список покупок на неделю', 'Что у меня закончилось?'];
  function screenChat() {
    const list = h('div', { class: 'msgs' });
    const chips = h('div', { class: 'chips' });
    const input = h('input', { type: 'text', placeholder: 'Напиши сообщение', enterkeyhint: 'send' });
    let busy = false;
    const toBottom = () => { const l = list.lastElementChild; if (l && l.scrollIntoView) l.scrollIntoView({ block: 'end', behavior: 'smooth' }); };
    const draw = () => {
      list.replaceChildren(...chatLog.map(m => h('div', { class: 'msg ' + m.r }, m.t)));
      empt.hidden = chatLog.length > 0;
      chips.hidden = chatLog.length > 0 ? !chipsOpen : false;
      more.hidden = chatLog.length === 0;
    };
    let chipsOpen = false;
    const empt = empty('heart', 'Спрашивай что угодно', 'Рецепты, что приготовить, что купить. Я знаю, что у тебя дома');
    const send = async text => {
      text = (text || '').trim(); if (!text || busy) return;
      busy = true; input.value = ''; chipsOpen = false;
      const hist = chatLog.slice(-8);
      chatLog.push({ r: 'user', t: text }); draw();
      const typing = h('div', { class: 'msg bot typing' }, '···'); list.append(typing); toBottom();
      try {
        const d = await api('chat', { text, history: hist });
        chatLog.push({ r: 'bot', t: d.error ? 'Открой приложение через бота в Telegram' : (d.reply || 'Не получилось ответить, попробуй ещё раз') });
      } catch (e) { chatLog.push({ r: 'bot', t: 'Не получилось ответить, попробуй ещё раз' }); }
      busy = false; saveChat(); draw(); toBottom();
    };
    chips.append(...CHIPS.map(c => h('button', { onclick: () => send(c) }, c)));
    const more = h('button', { class: 'more', 'aria-label': 'Подсказки', onclick: () => { chipsOpen = !chipsOpen; chips.hidden = !chipsOpen; } }, '✦');
    input.addEventListener('keydown', e => { if (e.key === 'Enter') send(input.value); });
    view.replaceChildren(h('h2', { class: 'plain' }, 'Спросить'), empt, list,
      h('div', { class: 'dock' }, chips, h('div', { class: 'bar' }, more, input, h('button', { class: 'go', onclick: () => send(input.value) }, '↑'))));
    draw();
    if (chatLog.length) setTimeout(toBottom, 50);
  }

  const screens = {
    chat: screenChat,
    cart: screenCart,
    fridge: screenFridge,
    spend: screenSpend,
    more: screenMore
  };

  function route() {
    const t = (location.hash || '#cart').slice(1);
    const name = screens[t] ? t : 'cart';
    document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === name));
    Promise.resolve(screens[name]()).catch(() => view.replaceChildren(empty('sparkle', 'Не получилось загрузить', 'Проверь интернет и попробуй ещё раз')));
  }
  window.addEventListener('hashchange', route);
  route();
})();
