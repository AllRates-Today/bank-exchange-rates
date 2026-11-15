import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BankExchangeRates, BankExchangeRatesError, countries, country, banks, findBanks, BANK_COUNT, COUNTRY_COUNT } from '../dist/index.mjs';

const fake = (body, status = 200, seen = []) => async (url, init) => {
  seen.push({ url, init });
  return new Response(JSON.stringify(body), { status });
};

test('catalog is offline and consistent', () => {
  assert.ok(BANK_COUNT > 1000);
  assert.equal(countries().length, COUNTRY_COUNT);
  assert.equal(banks().length, BANK_COUNT);
  assert.equal(country('SG').currency, 'SGD');
  assert.ok(banks('in').some((b) => b.code === 'sbi'));
  assert.ok(findBanks('hsbc').length > 3);
  assert.deepEqual(findBanks('  '), []);
});

test('rate() builds the request and sends the key as a bearer token', async () => {
  const seen = [];
  const c = new BankExchangeRates({ apiKey: 'k1', fetch: fake({ ccy: 'USD', buy: 1, sell: 2 }, 200, seen) });
  const r = await c.rate('SG', 'DBS', 'usd', { date: new Date('2026-10-15T12:00:00Z') });
  assert.equal(r.sell, 2);
  assert.equal(seen[0].url, 'https://allratestoday.com/api/v1/bank-rates/sg/dbs?ccy=USD&date=2026-10-15');
  assert.equal(seen[0].init.headers.Authorization, 'Bearer k1');
});

test('compare() sorts best first on either side', async () => {
  const body = { banks: [
    { bank: 'a', name: 'A', bank_updated_at: null, basis: 'TT', rates: [{ ccy: 'USD', buy: 80, sell: 84 }] },
    { bank: 'b', name: 'B', bank_updated_at: null, basis: 'TT', rates: [{ ccy: 'USD', buy: 81, sell: 83 }, { ccy: 'EUR', buy: 90, sell: 95 }] },
    { bank: 'c', name: 'C', bank_updated_at: null, basis: null, rates: [{ ccy: 'USD', buy: null, sell: null }] },
  ] };
  const c = new BankExchangeRates({ apiKey: 'k', fetch: fake(body) });
  assert.deepEqual((await c.compare('in', 'USD')).map((r) => r.bank), ['b', 'a']);
  assert.deepEqual((await c.compare('in', 'USD', { side: 'buy' })).map((r) => r.bank), ['b', 'a']);
});

test('errors carry status and the API message', async () => {
  const c = new BankExchangeRates({ apiKey: 'k', fetch: fake({ error: 'paid plan' }, 403) });
  await assert.rejects(c.history('in', 'sbi', 'USD'), (e) => e instanceof BankExchangeRatesError && e.status === 403 && /paid plan/.test(e.message));
});

test('bad input is rejected before any request', async () => {
  const seen = [];
  const c = new BankExchangeRates({ apiKey: 'k', fetch: fake({}, 200, seen) });
  await assert.rejects(() => c.country('india'));
  await assert.rejects(() => c.rate('in', 'sbi', 'US'));
  await assert.rejects(() => c.bank('in', 'sbi', { date: '15/10/2026' }));
  assert.equal(seen.length, 0);
  assert.throws(() => new BankExchangeRates({}));
});
