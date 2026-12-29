require('./setup');
const { test } = require('node:test');
const assert = require('node:assert/strict');
const paginate = require('../src/utils/pagination');
const buildSearch = require('../src/utils/search');

const fakeDelegate = (total) => ({
  calls: [],
  async findMany(args) {
    this.calls.push(args);
    return ['row'];
  },
  count: async () => total,
});

test('paginate returns everything when page and size are missing', async () => {
  const delegate = fakeDelegate(25);
  const result = await paginate(delegate, { where: {} }, {});
  assert.deepEqual(result, { data: ['row'], pagination: null });
  assert.deepEqual(delegate.calls, [{ where: {} }]);
});

test('paginate uses 0-based pages and a default size of 10', async () => {
  const delegate = fakeDelegate(25);
  const { pagination } = await paginate(delegate, {}, { page: 2 });
  assert.equal(delegate.calls[0].skip, 20);
  assert.equal(delegate.calls[0].take, 10);
  assert.deepEqual(pagination, {
    currentPage: 2,
    size: 10,
    totalRecords: 25,
    totalPages: 3,
    hasNextPage: false,
    hasPreviousPage: true,
  });
});

test('buildSearch requires every word and escapes LIKE wildcards', () => {
  const where = buildSearch('john 50%', (match) => [{ name: match }]);
  assert.deepEqual(where, {
    AND: [
      { OR: [{ name: { contains: 'john', mode: 'insensitive' } }] },
      { OR: [{ name: { contains: '50\\%', mode: 'insensitive' } }] },
    ],
  });
  assert.deepEqual(buildSearch(undefined, () => []), {});
});
