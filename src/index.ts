/**
 * bank-exchange-rates: buy and sell exchange rates from commercial banks
 * worldwide, through the AllRatesToday Bank Exchange Rate API.
 *
 * Board rates are the retail prices each bank shows on its own website, read
 * hourly and quoted as home currency per 1 unit of foreign currency. They are
 * bank prices, not official rates.
 *
 * Docs: https://allratestoday.com/docs#bank-rates
 * Bank codes: https://allratestoday.com/bank-exchange-rate-api/bank-codes/
 */
import catalogData from './catalog.json';

const DEFAULT_BASE_URL = 'https://allratestoday.com';

// ---------------------------------------------------------------- catalog

export interface CatalogBank {
  /** Bank code, unique inside its country, e.g. `dbs`. */
  code: string;
  name: string;
  short?: string;
  website: string | null;
  /** The bank's own exchange-rate page that the board is read from. */
  ratesUrl: string | null;
}

export interface CatalogCountry {
  /** ISO 3166 alpha-2, lowercase, e.g. `sg`. */
  code: string;
  name: string;
  /** Home currency every board in this country is quoted in, e.g. `SGD`. */
  currency: string;
  timezone: string;
  /** Central-bank source code for the official rate shown next to each row. */
  centralBank: string | null;
  banks: CatalogBank[];
}

const catalog = catalogData as { banks: number; countries: CatalogCountry[] };

/** Every country with at least one covered bank, sorted by name. Offline: no request, no key. */
export function countries(): CatalogCountry[] {
  return catalog.countries;
}

/** One country by code, or `undefined`. Offline. */
export function country(code: string): CatalogCountry | undefined {
  const cc = code.trim().toLowerCase();
  return catalog.countries.find((c) => c.code === cc);
}

/** Covered banks, in one country or everywhere. Offline. */
export function banks(countryCode?: string): Array<CatalogBank & { country: string }> {
  const list = countryCode ? [country(countryCode)].filter(Boolean) as CatalogCountry[] : catalog.countries;
  return list.flatMap((c) => c.banks.map((b) => ({ ...b, country: c.code })));
}

/**
 * Search banks by name, short name, code or country. Offline.
 *
 * ```ts
 * findBanks('hsbc'); // HSBC in every country it is covered
 * ```
 */
export function findBanks(query: string): Array<CatalogBank & { country: string }> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return catalog.countries.flatMap((c) =>
    c.banks
      .filter((b) => `${b.name} ${b.short ?? ''} ${b.code}`.toLowerCase().includes(q) || c.name.toLowerCase() === q || c.code === q)
      .map((b) => ({ ...b, country: c.code })),
  );
}

/** Number of covered banks in the bundled catalog. */
export const BANK_COUNT: number = catalog.banks;
/** Number of covered countries in the bundled catalog. */
export const COUNTRY_COUNT: number = catalog.countries.length;

// ---------------------------------------------------------------- API types

export interface BankRateRow {
  /** Foreign currency, e.g. `USD`. */
  ccy: string;
  /** What the bank pays you for 1 unit of `ccy`, in the home currency. */
  buy: number | null;
  /** What the bank charges you for 1 unit of `ccy`, in the home currency. */
  sell: number | null;
  mid: number | null;
  /** (sell - buy) / mid, in percent. */
  spread_pct: number | null;
  /** The central bank's official rate for the same currency, when it has one. */
  official: number | null;
  /** How far the board mid sits from the official rate, in percent. */
  vs_official_pct: number | null;
  /** Set when this row comes from a different board than the bank's default. */
  basis?: string;
}

export interface BankBoard {
  bank: string;
  name: string;
  source_url?: string;
  /** The bank's own last-updated stamp, as printed on its page. */
  bank_updated_at: string | null;
  /** Which board: telegraphic transfer, cash notes, non-cash and so on. */
  basis: string | null;
  /** When AllRatesToday read the page (ISO 8601). */
  captured_at: string;
  rates: BankRateRow[];
}

export interface Attribution {
  source: string;
  url: string;
  terms: string;
  bank_url?: string;
}

export interface CountryRatesResponse {
  country: string;
  quote_ccy: string;
  official_source: string | null;
  official_date: string | null;
  banks: BankBoard[];
  disclaimer: string;
  attribution: Attribution;
}

export interface BankRatesResponse extends BankBoard {
  country: string;
  quote_ccy: string;
  disclaimer: string;
  attribution: Attribution;
}

export interface BankRateResponse extends Omit<BankBoard, 'rates'>, BankRateRow {
  country: string;
  quote_ccy: string;
  disclaimer: string;
  attribution: Attribution;
}

export interface HistoryRow {
  date: string;
  buy: number | null;
  sell: number | null;
  mid: number | null;
  /** Set on days the bank quoted this currency only as bank notes, e.g. `cash`. */
  basis?: string;
  /** Extra boards some banks print (for example SBI bill and travel-card rates). */
  [extra: string]: unknown;
}

export interface HistoryResponse {
  bank: string;
  name: string;
  country: string;
  ccy: string;
  quote_ccy: string;
  basis?: string;
  from: string;
  to: string;
  count: number;
  truncated: boolean;
  billed_requests: number;
  rates: HistoryRow[];
  disclaimer: string;
  attribution: Attribution;
}

export interface ClientOptions {
  /** Your AllRatesToday API key. Free key: https://allratestoday.com/register */
  apiKey: string;
  baseUrl?: string;
  /** Request timeout in milliseconds (default 15000). */
  timeout?: number;
  /** Custom fetch, e.g. for tests or old runtimes. Defaults to globalThis.fetch. */
  fetch?: typeof fetch;
}

export class BankExchangeRatesError extends Error {
  status?: number;
  body?: unknown;
  constructor(message: string, status?: number, body?: unknown) {
    super(message);
    this.name = 'BankExchangeRatesError';
    this.status = status;
    this.body = body;
  }
}

type DateLike = string | Date;

// ---------------------------------------------------------------- client

/**
 * Client for the Bank Exchange Rate API. Needs an API key; the free key works
 * for latest boards and single past days. History ranges need the Medium plan or higher.
 *
 * ```ts
 * import { BankExchangeRates } from 'bank-exchange-rates';
 * const banks = new BankExchangeRates({ apiKey: process.env.ALLRATES_API_KEY! });
 *
 * const dbs = await banks.rate('sg', 'dbs', 'USD');
 * console.log(dbs.buy, dbs.sell, dbs.bank_updated_at);
 * ```
 */
export class BankExchangeRates {
  private apiKey: string;
  private baseUrl: string;
  private timeout: number;
  private fetchImpl: typeof fetch;

  constructor(options: ClientOptions) {
    if (!options || !options.apiKey) {
      throw new BankExchangeRatesError('An API key is required. Get a free one at https://allratestoday.com/register');
    }
    this.apiKey = options.apiKey;
    this.baseUrl = options.baseUrl || DEFAULT_BASE_URL;
    this.timeout = options.timeout ?? 15000;
    const f = options.fetch ?? (globalThis as { fetch?: typeof fetch }).fetch;
    if (!f) throw new BankExchangeRatesError('No fetch available. Use Node.js 18+ or pass options.fetch.');
    this.fetchImpl = f;
  }

  /** Latest boards from every covered bank in one country. */
  async country(countryCode: string): Promise<CountryRatesResponse> {
    return this.get(`/api/v1/bank-rates/${cc(countryCode)}`);
  }

  /** One bank's full latest board, or its stored board for a past day (`date`, about 400 days kept). */
  async bank(countryCode: string, bankCode: string, options: { date?: DateLike } = {}): Promise<BankRatesResponse> {
    const params: Record<string, string> = {};
    if (options.date) params.date = day(options.date);
    return this.get(`/api/v1/bank-rates/${cc(countryCode)}/${code(bankCode)}`, params);
  }

  /** One bank, one currency: buy, sell, spread and the official rate next to it. */
  async rate(countryCode: string, bankCode: string, currency: string, options: { date?: DateLike } = {}): Promise<BankRateResponse> {
    const params: Record<string, string> = { ccy: ccy(currency) };
    if (options.date) params.date = day(options.date);
    return this.get(`/api/v1/bank-rates/${cc(countryCode)}/${code(bankCode)}`, params);
  }

  /** Daily buy/sell history for one bank and currency (Medium plan and up). Defaults to the last year. */
  async history(
    countryCode: string,
    bankCode: string,
    currency: string,
    options: { from?: DateLike; to?: DateLike } = {},
  ): Promise<HistoryResponse> {
    const params: Record<string, string> = { ccy: ccy(currency) };
    if (options.from) params.from = day(options.from);
    if (options.to) params.to = day(options.to);
    return this.get(`/api/v1/bank-rates/${cc(countryCode)}/${code(bankCode)}/history`, params);
  }

  /**
   * Compare every covered bank in a country for one currency, best first.
   * `side: 'sell'` (default) sorts by the lowest price to buy the currency
   * from the bank; `side: 'buy'` sorts by the highest price the bank pays you.
   */
  async compare(
    countryCode: string,
    currency: string,
    options: { side?: 'buy' | 'sell' } = {},
  ): Promise<Array<BankRateRow & { bank: string; name: string; bank_updated_at: string | null; basis: string | null }>> {
    const side = options.side ?? 'sell';
    const want = ccy(currency);
    const res = await this.country(countryCode);
    const rows = res.banks.flatMap((b) =>
      b.rates
        .filter((r) => r.ccy === want && typeof r[side] === 'number')
        .map((r) => ({ ...r, bank: b.bank, name: b.name, bank_updated_at: b.bank_updated_at, basis: r.basis ?? b.basis })),
    );
    return rows.sort((a, b) => (side === 'sell' ? (a.sell as number) - (b.sell as number) : (b.buy as number) - (a.buy as number)));
  }

  private async get<T>(path: string, params: Record<string, string> = {}): Promise<T> {
    const url = new URL(path, this.baseUrl);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
    const timer = ctl ? setTimeout(() => ctl.abort(), this.timeout) : undefined;
    let res: Response;
    try {
      res = await this.fetchImpl(url.toString(), {
        headers: { Authorization: `Bearer ${this.apiKey}`, Accept: 'application/json' },
        signal: ctl?.signal,
      });
    } catch (e) {
      throw new BankExchangeRatesError(`Request failed: ${(e as Error).message}`);
    } finally {
      if (timer) clearTimeout(timer);
    }
    const text = await res.text();
    let body: unknown = text;
    try {
      body = JSON.parse(text);
    } catch {
      /* non-JSON error page */
    }
    if (!res.ok) {
      const msg = (body && typeof body === 'object' && ((body as any).error || (body as any).message)) || res.statusText;
      throw new BankExchangeRatesError(`HTTP ${res.status}: ${msg}`, res.status, body);
    }
    return body as T;
  }
}

function cc(v: string): string {
  const s = String(v ?? '').trim().toLowerCase();
  if (!/^[a-z]{2}$/.test(s)) throw new BankExchangeRatesError(`Invalid country code: ${v}. Use two letters, e.g. "in" or "sg".`);
  return s;
}
function code(v: string): string {
  const s = String(v ?? '').trim().toLowerCase();
  if (!/^[a-z0-9_-]{2,30}$/.test(s)) throw new BankExchangeRatesError(`Invalid bank code: ${v}. See banks() or https://allratestoday.com/bank-exchange-rate-api/bank-codes/`);
  return s;
}
function ccy(v: string): string {
  const s = String(v ?? '').trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(s)) throw new BankExchangeRatesError(`Invalid currency code: ${v}. Use ISO 4217, e.g. "USD".`);
  return s;
}
function day(v: DateLike): string {
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new BankExchangeRatesError(`Invalid date: ${v}. Use YYYY-MM-DD.`);
  return s;
}

export default BankExchangeRates;
