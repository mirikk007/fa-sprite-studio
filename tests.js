'use strict';
async function runChecks() {
  let passed = 0;
  function equal(a, b) {
    if (JSON.stringify(a) !== JSON.stringify(b))
      throw Error(JSON.stringify(a) + ' !== ' + JSON.stringify(b));
    passed++;
  }
  function fails(fn) {
    try {
      fn();
    } catch {
      passed++;
      return;
    }
    throw Error('Expected rejection');
  }
  const all = SpriteKit.search('');
  equal(all.length > 1000, true);
  equal(SpriteKit.search('CLouD').includes('cloud'), true);
  equal(SpriteKit.search('home').includes('house'), true);
  equal(SpriteKit.sprite(['star', 'star']).split('<symbol').length, 2);
  equal(SpriteKit.sprite(['star']).includes('CC BY 4.0'), true);
  equal(
    all.every((n) => SpriteKit.usage(n).includes('#fa-' + n)),
    true,
  );
  fails(() => SpriteKit.sprite(['__proto__']));
  fails(() => SpriteKit.sprite([]));
  fails(() => SpriteKit.sprite(all));

  warn('PASS ' + passed);
}
runChecks().catch((e) => warn('FAIL ' + e.message));
