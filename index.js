'use strict';

class NanoBananaPlugin {
  constructor(options = {}) {
    this.name = 'nano-banana-plugin';
    this.options = {
      ripeness: options.ripeness || 'ripe',
      count: options.count || 1,
    };
  }

  apply(context) {
    context.hooks = context.hooks || {};
    context.hooks[this.name] = {
      ripeness: this.options.ripeness,
      count: this.options.count,
      getBananas: () => this.getBananas(),
    };
  }

  getBananas() {
    const { ripeness, count } = this.options;
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      ripeness,
      emoji: '🍌',
    }));
  }
}

module.exports = NanoBananaPlugin;
