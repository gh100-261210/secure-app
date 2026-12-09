const assert = require('assert');
const app = require('./index');

assert.strictEqual(typeof app, 'function', 'app should be an Express handler');
console.log('All tests passed');
