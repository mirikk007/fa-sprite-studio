'use strict';
const chosen = new Set(['house', 'heart', 'bell', 'gear']),
  limit = 24;
let page = 0;
function item(n, remove = false) {
  const b = el('button', n, 'soft'),
    { w, h, d } = ICONS[n];
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'),
    path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', d);
  svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
  svg.append(path);
  b.prepend(svg);
  if (remove) b.setAttribute('aria-label', 'Удалить ' + n);
  else b.setAttribute('aria-pressed', chosen.has(n));
  b.onclick = () => {
    warn('');
    if (chosen.has(n)) chosen.delete(n);
    else if (chosen.size < 100) chosen.add(n);
    else return warn('Можно выбрать до 100 иконок');
    render();
  };
  return b;
}
function render() {
  const matches = SpriteKit.search(byId('search').value),
    items = [...chosen];
  byId('count').textContent = 'Найдено · ' + matches.length;
  byId('icons').replaceChildren(
    ...matches.slice(page * limit, (page + 1) * limit).map((n) => item(n)),
  );
  byId('chosen').replaceChildren(...items.map((n) => item(n, true)));
  byId('prev').disabled = !page;
  byId('next').disabled = (page + 1) * limit >= matches.length;
  byId('num').textContent = matches.length
    ? page + 1 + ' / ' + Math.ceil(matches.length / limit)
    : 'Нет совпадений';
  byId('amount').textContent = 'В наборе · ' + chosen.size;
  byId('save').disabled = !items.length;
  byId('html').value = items.map(SpriteKit.usage).join('\n');
  byId('size').textContent = items.length
    ? (new Blob([SpriteKit.sprite(items)]).size / 1024).toFixed(1) + ' КБ'
    : '';
}
byId('save').onclick = () =>
  download(new Blob([SpriteKit.sprite(chosen)], { type: 'image/svg+xml' }), 'icons.svg');
byId('reset').onclick = () => {
  chosen.clear();
  warn('');
  render();
};
byId('prev').onclick = () => {
  page--;
  render();
};
byId('next').onclick = () => {
  page++;
  render();
};
byId('search').oninput = () => {
  page = 0;
  render();
};
render();
