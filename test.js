'use strict';

const NanoBananaPlugin = require('./index');

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  PASS: ${message}`);
    passed++;
  } else {
    console.error(`  FAIL: ${message}`);
    failed++;
  }
}

console.log('NanoBananaPlugin tests');

const plugin = new NanoBananaPlugin({ ripeness: 'green', count: 3 });
assert(plugin.name === 'nano-banana-plugin', 'has correct name');
assert(plugin.options.ripeness === 'green', 'stores ripeness option');
assert(plugin.options.count === 3, 'stores count option');

const bananas = plugin.getBananas();
assert(bananas.length === 3, 'getBananas returns correct count');
assert(bananas[0].ripeness === 'green', 'bananas have correct ripeness');
assert(bananas[0].id === 1, 'bananas are numbered from 1');

const ctx = {};
plugin.apply(ctx);
assert(typeof ctx.hooks['nano-banana-plugin'] === 'object', 'apply registers hook on context');
assert(typeof ctx.hooks['nano-banana-plugin'].getBananas === 'function', 'hook exposes getBananas');

const defaults = new NanoBananaPlugin();
assert(defaults.options.ripeness === 'ripe', 'default ripeness is ripe');
assert(defaults.options.count === 1, 'default count is 1');

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
