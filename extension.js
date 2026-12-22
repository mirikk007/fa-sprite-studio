'use strict';
const SpriteKit = (() => {
  const names = Object.keys(ICONS).sort();
  function search(query) {
    const words = query.trim().toLowerCase().split(/\s+/);
    return names.filter((n) =>
      words.every((w) => [n, ...ICONS[n].aliases].some((a) => a.includes(w))),
    );
  }
  function symbol(n) {
    if (!Object.hasOwn(ICONS, n) || !/^[a-z0-9-]+$/.test(n)) throw Error('Неизвестная иконка');
    const { w, h, d } = ICONS[n];
    return (
      '<symbol id="fa-' +
      n +
      '" viewBox="0 0 ' +
      w +
      ' ' +
      h +
      '"><path fill="currentColor" d="' +
      d +
      '"/></symbol>'
    );
  }
  function sprite(items) {
    const unique = [...new Set(items)];
    if (!unique.length || unique.length > 100) throw Error('Выберите от 1 до 100 иконок');
    return (
      '<svg xmlns="http://www.w3.org/2000/svg">\n<metadata>' +
      CREDIT +
      '</metadata>\n' +
      unique.map(symbol).join('\n') +
      '\n</svg>'
    );
  }
  function usage(n) {
    symbol(n);
    return (
      '<svg width="24" height="24" aria-hidden="true"><use href="icons.svg#fa-' +
      n +
      '"></use></svg>'
    );
  }
  return { search, sprite, usage };
})();
