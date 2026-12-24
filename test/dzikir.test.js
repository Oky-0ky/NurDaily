const assert = require('node:assert/strict');
const test = require('node:test');
const handler = require('../api/dzikir');

function createResponse() {
  return {
    headers: {},
    statusCode: undefined,
    body: undefined,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
    end() {
      return this;
    },
  };
}

test('returns all dzikir with metadata when waktu is omitted', () => {
  const res = createResponse();

  handler({ method: 'GET', query: {} }, res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.data.length, 23);
  assert.ok(res.body.meta);
});

test('filters dzikir by waktu', () => {
  const pagiRes = createResponse();
  const petangRes = createResponse();

  handler({ method: 'GET', query: { waktu: 'pagi' } }, pagiRes);
  handler({ method: 'GET', query: { waktu: 'petang' } }, petangRes);

  assert.equal(pagiRes.statusCode, 200);
  assert.ok(pagiRes.body.data.every((item) => item.waktu.includes('pagi')));
  assert.equal(pagiRes.body.data.length, 20);
  assert.ok(petangRes.body.data.every((item) => item.waktu.includes('petang')));
  assert.equal(petangRes.body.data.length, 17);
});

test('rejects an unsupported waktu value', () => {
  const res = createResponse();

  handler({ method: 'GET', query: { waktu: 'malam' } }, res);

  assert.equal(res.statusCode, 400);
  assert.match(res.body.error, /pagi.*petang/);
});

test('rejects methods other than GET and OPTIONS', () => {
  const res = createResponse();

  handler({ method: 'POST', query: {} }, res);

  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, 'GET, OPTIONS');
});
