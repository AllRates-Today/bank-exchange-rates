# Bank Exchange Rates API: buy and sell rates from <!-- n:banks -->1,223<!-- /n --> commercial banks

English | [简体中文](./README-zh-CN.md)

[![npm version](https://img.shields.io/npm/v/bank-exchange-rates.svg)](https://www.npmjs.com/package/bank-exchange-rates)
[![license](https://img.shields.io/npm/l/bank-exchange-rates.svg)](https://github.com/AllRates-Today/bank-exchange-rates/blob/main/LICENSE)
[![zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](https://www.npmjs.com/package/bank-exchange-rates)
[![banks](https://img.shields.io/badge/banks-1%2C223-1b7a40.svg)](https://allratestoday.com/bank-exchange-rate-api/bank-codes/)

**Live bank exchange rates for Node.js and browsers.** Get the buying rate and selling rate that each commercial bank shows on its own website (telegraphic transfer, cash notes and card boards) for <!-- n:banks -->1,223<!-- /n --> banks in <!-- n:countries -->124<!-- /n --> countries. Every row comes with the spread and the central bank's official rate for the same currency.

One API key covers SBI, HDFC, HSBC, DBS, Emirates NBD, Barclays, Commonwealth Bank, Bank of America, Deutsche Bank, Sparkassen and over a thousand other banks. Use it to compare bank exchange rates, track remittance rates, show "exchange rate today" boards, or audit what a bank charged against the official rate.

> Board rates are retail prices, not official rates. For tax, customs and accounting, use the [central bank official rates](https://allratestoday.com/central-bank-rates-api/).

## 🚀 Features

- 🏦 **<!-- n:banks -->1,223<!-- /n --> commercial banks, <!-- n:countries -->124<!-- /n --> countries:** India, UAE, Singapore, Hong Kong, the UK, the US, Germany, Australia, Sri Lanka, Pakistan, the Philippines, Vietnam and more
- 💱 **Buy and sell rates:** what the bank pays you and what it charges you, per 1 unit of foreign currency, in the local currency
- 📊 **Spread and official rate:** `spread_pct`, the central bank's `official` rate and `vs_official_pct` on every row
- 🕐 **Read hourly** from each bank's own page, with the bank's last-updated stamp and our capture time
- 📅 **Past days:** the stored board for any day in the last ~400 days; full daily history from the Medium plan up
- 🔎 **Offline bank catalog:** list countries and bank codes, or search by name, with no request
- 🏆 **`compare()`:** every bank in a country for one currency, best rate first
- 🪶 **Zero dependencies**, TypeScript types, ESM and CommonJS, Node.js 18+ and browsers

## 🔑 Get your API key

Get a free API key at [allratestoday.com/register](https://allratestoday.com/register). The free key works for the latest boards and single past days.

## 📦 Installation

```bash
npm install bank-exchange-rates
```

## 🏁 Quick start

```ts
import { BankExchangeRates } from 'bank-exchange-rates';

const banks = new BankExchangeRates({ apiKey: process.env.ALLRATES_API_KEY! });

// DBS Bank Singapore: buying and selling rate for USD, in SGD
const dbs = await banks.rate('sg', 'dbs', 'USD');
console.log(dbs.buy, dbs.sell, dbs.spread_pct, dbs.official);
// 1.275666 1.301063 1.971 1.2863

// Which bank in India sells USD cheapest right now?
const best = await banks.compare('in', 'USD', { side: 'sell' });
console.log(best[0].name, best[0].sell);
```

CommonJS:

```js
const { BankExchangeRates } = require('bank-exchange-rates');
```

## 📚 API reference

### Client

```ts
new BankExchangeRates({ apiKey, baseUrl?, timeout?, fetch? })
```

| Method | Endpoint | Returns |
|---|---|---|
| `country(cc)` | `GET /api/v1/bank-rates/{cc}` | Latest boards from every covered bank in the country |
| `bank(cc, bank, { date? })` | `GET /api/v1/bank-rates/{cc}/{bank}` | One bank's full board, latest or for a past day |
| `rate(cc, bank, ccy, { date? })` | `GET /api/v1/bank-rates/{cc}/{bank}?ccy=` | One bank, one currency |
| `history(cc, bank, ccy, { from?, to? })` | `GET /api/v1/bank-rates/{cc}/{bank}/history` | Daily buy/sell rows (Medium plan and up) |
| `compare(cc, ccy, { side? })` | one `country()` call | Banks sorted best first: lowest `sell` or highest `buy` |

Codes are lowercase country codes (ISO 3166, e.g. `in`, `sg`, `gb`) and bank codes (e.g. `sbi`, `dbs`, `hsbchk`). Find them with the catalog functions below or on the [bank codes page](https://allratestoday.com/bank-exchange-rate-api/bank-codes/).

### Response row

```json
{
  "ccy": "USD",
  "buy": 1.275666,
  "sell": 1.301063,
  "mid": 1.2883645,
  "spread_pct": 1.971,
  "official": 1.2863,
  "vs_official_pct": 0.16
}
```

| Field | Meaning |
|---|---|
| `buy` | What the bank pays you for 1 unit of `ccy`, in the home currency |
| `sell` | What the bank charges you for 1 unit of `ccy` |
| `mid` | Midpoint of buy and sell |
| `spread_pct` | (sell − buy) / mid, in percent |
| `official` | The central bank's official rate for the same currency, when it has one |
| `vs_official_pct` | How far the board mid sits from the official rate |
| `basis` | Which board: telegraphic transfer, cash notes, non-cash and so on |

Each board also carries `bank_updated_at` (the bank's own stamp), `captured_at`, `source_url`, a `disclaimer` and `attribution`.

### Offline catalog (no key, no request)

```ts
import { countries, country, banks, findBanks, BANK_COUNT, COUNTRY_COUNT } from 'bank-exchange-rates';

countries().length;          // covered countries
country('ae')?.currency;     // 'AED'
banks('sg').map((b) => b.code);
findBanks('hsbc');           // HSBC in every covered country
```

## 🛡️ Error handling

```ts
import { BankExchangeRatesError } from 'bank-exchange-rates';

try {
  await banks.history('in', 'sbi', 'USD', { from: '2025-01-01' });
} catch (e) {
  if (e instanceof BankExchangeRatesError) console.log(e.status, e.message);
}
```

| Status | Meaning |
|---|---|
| 400 | Bad code, currency or date |
| 401 | Missing or invalid API key |
| 403 | Your plan does not include this call (history ranges need the Medium plan or higher) |
| 404 | Country, bank or day not covered |
| 429 | Quota or rate limit reached |

Invalid codes are rejected before any request is sent.

<sub>AllRatesToday is a trading name of ALLRATESTODAY LIMITED, registered in England and Wales, company number 17660007.</sub>

## 🏦 Banks covered

<!-- n:banks -->1,223<!-- /n --> commercial banks in <!-- n:countries -->124<!-- /n --> countries. Each link opens that bank's live exchange rate page.

<!-- banks:start -->

<details>
<summary><b>Albania</b> (<code>al</code>, ALL): 6 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banka Credins | `credins` | [Credins exchange rate today](https://allratestoday.com/bank-exchange-rate-api/al/credins/) |
| BKT (Banka Kombëtare Tregtare) | `bkt` | [BKT exchange rate today](https://allratestoday.com/bank-exchange-rate-api/al/bkt/) |
| ProCredit Bank Albania | `procredital` | [ProCredit Albania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/al/procredital/) |
| Raiffeisen Bank Albania | `raiffeisenal` | [Raiffeisen Albania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/al/raiffeisenal/) |
| Union Bank (Albania) | `unionbankal` | [Union Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/al/unionbankal/) |
| United Bank of Albania | `ubaal` | [UBA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/al/ubaal/) |

</details>

<details>
<summary><b>Algeria</b> (<code>dz</code>, DZD): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BNP Paribas El Djazair | `bnpdz` | [BNP Paribas DZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/dz/bnpdz/) |
| Crédit Populaire d’Algérie (CPA) | `cpadz` | [CPA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/dz/cpadz/) |

</details>

<details>
<summary><b>Angola</b> (<code>ao</code>, AOA): 6 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco BAI | `bancobai` | [BAI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ao/bancobai/) |
| Banco BIC | `bicao` | [BIC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ao/bicao/) |
| Banco Comercial do Huambo | `bchao` | [BCH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ao/bchao/) |
| Banco Económico | `economicoao` | [Banco Económico exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ao/economicoao/) |
| Banco Sol | `bancosolao` | [Banco Sol exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ao/bancosolao/) |
| Banco Yetu | `yetuao` | [Yetu exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ao/yetuao/) |

</details>

<details>
<summary><b>Argentina</b> (<code>ar</code>, ARS): 8 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco Ciudad | `ciudadar` | [Banco Ciudad exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ar/ciudadar/) |
| Banco de Formosa | `formosaar` | [Banco Formosa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ar/formosaar/) |
| Banco de la Nación Argentina | `bnaar` | [Banco Nación exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ar/bnaar/) |
| Banco de La Pampa | `blpar` | [Banco de La Pampa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ar/blpar/) |
| Banco Provincia del Neuquén | `bpnar` | [BPN exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ar/bpnar/) |
| Banco Roela | `roelaar` | [Roela exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ar/roelaar/) |
| BBVA Argentina | `bbvaar` | [BBVA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ar/bbvaar/) |
| ICBC Argentina | `icbcar` | [ICBC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ar/icbcar/) |

</details>

<details>
<summary><b>Armenia</b> (<code>am</code>, AMD): 13 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ACBA Bank | `acba` | [ACBA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/acba/) |
| Ameriabank | `ameria` | [Ameriabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/ameria/) |
| AMIO Bank | `amiobank` | [AMIO Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/amiobank/) |
| AraratBank | `araratbank` | [AraratBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/araratbank/) |
| Armeconombank | `armeconombank` | [AEB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/armeconombank/) |
| ArmSwissBank | `armswiss` | [ArmSwiss exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/armswiss/) |
| Converse Bank | `conversebank` | [Converse Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/conversebank/) |
| Evocabank | `evocabank` | [Evocabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/evocabank/) |
| Fast Bank | `fastbank` | [Fast Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/fastbank/) |
| IDBank | `idbank` | [IDBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/idbank/) |
| Inecobank | `inecobank` | [Inecobank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/inecobank/) |
| Unibank | `unibank` | [Unibank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/unibank/) |
| VTB Bank Armenia | `vtbam` | [VTB AM exchange rate today](https://allratestoday.com/bank-exchange-rate-api/am/vtbam/) |

</details>

<details>
<summary><b>Australia</b> (<code>au</code>, AUD): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ANZ | `anz` | [ANZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/au/anz/) |
| Bendigo Bank | `bendigo` | [Bendigo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/au/bendigo/) |
| Commonwealth Bank of Australia | `commbank` | [CommBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/au/commbank/) |
| Suncorp Bank | `suncorp` | [Suncorp exchange rate today](https://allratestoday.com/bank-exchange-rate-api/au/suncorp/) |
| Westpac | `westpac` | [Westpac exchange rate today](https://allratestoday.com/bank-exchange-rate-api/au/westpac/) |

</details>

<details>
<summary><b>Austria</b> (<code>at</code>, EUR): 15 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bankhaus Carl Spängler | `spaengler` | [Spängler exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/spaengler/) |
| Bankhaus Schelhammer | `schelhammer` | [Schelhammer exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/schelhammer/) |
| BKS Bank | `bksbank` | [BKS Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/bksbank/) |
| DenizBank AG | `denizbankat` | [DenizBank AT exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/denizbankat/) |
| Erste Bank | `erste` | [Erste Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/erste/) |
| Hypo Tirol Bank | `hypotirol` | [Hypo Tirol exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/hypotirol/) |
| Hypo Vorarlberg | `hypovbg` | [Hypo Vorarlberg exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/hypovbg/) |
| Oberbank | `oberbank` | [Oberbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/oberbank/) |
| Raiffeisen Bank International | `rbiat` | [RBI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/rbiat/) |
| Raiffeisen-Landesbank Steiermark | `rlbstmk` | [RLB Steiermark exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/rlbstmk/) |
| Raiffeisen-Landesbank Tirol | `rlbtirol` | [RLB Tirol exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/rlbtirol/) |
| Raiffeisenlandesbank Oberösterreich | `rlbooe` | [Raiffeisen OÖ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/rlbooe/) |
| Schoellerbank | `schoellerbank` | [Schoellerbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/schoellerbank/) |
| UniCredit Bank Austria | `bankaustria` | [Bank Austria exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/bankaustria/) |
| Volksbank Wien | `volksbankwien` | [Volksbank Wien exchange rate today](https://allratestoday.com/bank-exchange-rate-api/at/volksbankwien/) |

</details>

<details>
<summary><b>Azerbaijan</b> (<code>az</code>, AZN): 16 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ABB | `abb` | [ABB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/abb/) |
| AccessBank (Azerbaijan) | `accessbankaz` | [AccessBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/accessbankaz/) |
| AFB Bank | `afbbank` | [AFB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/afbbank/) |
| Azər Türk Bank | `azerturkbank` | [Azər Türk Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/azerturkbank/) |
| Bank of Baku | `bankofbaku` | [Bank of Baku exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/bankofbaku/) |
| Expressbank | `expressbankaz` | [Expressbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/expressbankaz/) |
| Kapital Bank | `kapital` | [Kapital exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/kapital/) |
| Premium Bank | `premiumbankaz` | [Premium Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/premiumbankaz/) |
| Rabitabank | `rabitabank` | [Rabitabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/rabitabank/) |
| TuranBank | `turanbankaz` | [TuranBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/turanbankaz/) |
| Unibank (Azerbaijan) | `unibankaz` | [Unibank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/unibankaz/) |
| VTB Bank Azerbaijan | `vtbaz` | [VTB AZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/vtbaz/) |
| Xalq Bank | `xalqbankaz` | [Xalq Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/xalqbankaz/) |
| Yapı Kredi Bank Azərbaycan | `yapikrediaz` | [Yapı Kredi AZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/yapikrediaz/) |
| Yelo Bank | `yelo` | [Yelo Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/yelo/) |
| Ziraat Bank Azerbaijan | `ziraatbankaz` | [Ziraat AZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/az/ziraatbankaz/) |

</details>

<details>
<summary><b>Bahrain</b> (<code>bh</code>, BHD): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| National Bank of Kuwait (Bahrain) | `nbkbh` | [NBK Bahrain exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bh/nbkbh/) |

</details>

<details>
<summary><b>Bangladesh</b> (<code>bd</code>, BDT): 23 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| AB Bank PLC | `abbl` | [AB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/abbl/) |
| Bangladesh Commerce Bank | `bcbl` | [BCBL exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/bcbl/) |
| Bank Asia | `bankasia` | [Bank Asia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/bankasia/) |
| BASIC Bank | `basicbd` | [BASIC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/basicbd/) |
| BRAC Bank PLC | `brac` | [BRAC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/brac/) |
| City Bank PLC | `citybd` | [City Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/citybd/) |
| Dutch-Bangla Bank | `dbbl` | [DBBL exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/dbbl/) |
| Eastern Bank PLC | `eblbd` | [Eastern Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/eblbd/) |
| EXIM Bank Bangladesh | `eximbd` | [EXIM Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/eximbd/) |
| Jamuna Bank | `jamunabd` | [Jamuna Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/jamunabd/) |
| Mercantile Bank | `mercantilebd` | [Mercantile Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/mercantilebd/) |
| Midland Bank | `midlandbd` | [Midland Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/midlandbd/) |
| Mutual Trust Bank | `mtbbd` | [MTB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/mtbbd/) |
| NRB Bank | `nrbbankbd` | [NRB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/nrbbankbd/) |
| NRBC Bank | `nrbcbd` | [NRBC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/nrbcbd/) |
| Prime Bank PLC | `primebd` | [Prime Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/primebd/) |
| Pubali Bank PLC | `pubali` | [Pubali Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/pubali/) |
| Shimanto Bank | `shimanto` | [Shimanto Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/shimanto/) |
| Standard Chartered Bangladesh | `scbd` | [Standard Chartered exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/scbd/) |
| Standard Islami Bank | `standardislami` | [Standard Islami Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/standardislami/) |
| The Premier Bank | `premierbd` | [Premier Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/premierbd/) |
| Trust Bank | `trustbd` | [Trust Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/trustbd/) |
| United Commercial Bank | `ucbbd` | [UCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bd/ucbbd/) |

</details>

<details>
<summary><b>Barbados</b> (<code>bb</code>, BBD): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| RBC Royal Bank Barbados | `rbcbb` | [RBC Barbados exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bb/rbcbb/) |
| Republic Bank (Barbados) | `republicbb` | [Republic Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bb/republicbb/) |

</details>

<details>
<summary><b>Belarus</b> (<code>by</code>, BYN): 7 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Alfa-Bank Belarus | `alfabankby` | [Alfa-Bank BY exchange rate today](https://allratestoday.com/bank-exchange-rate-api/by/alfabankby/) |
| Bank RRB | `rrbby` | [Bank RRB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/by/rrbby/) |
| Belagroprombank | `belapb` | [Belagroprombank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/by/belapb/) |
| Belarusbank | `belarusbank` | [Belarusbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/by/belarusbank/) |
| BNB-Bank | `bnbby` | [BNB-Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/by/bnbby/) |
| MTBank | `mtbankby` | [MTBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/by/mtbankby/) |
| Priorbank | `priorbank` | [Priorbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/by/priorbank/) |

</details>

<details>
<summary><b>Bermuda</b> (<code>bm</code>, USD): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| HSBC Bank Bermuda | `hsbcbm` | [HSBC Bermuda exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bm/hsbcbm/) |

</details>

<details>
<summary><b>Bhutan</b> (<code>bt</code>, BTN): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of Bhutan | `bobbt` | [Bank of Bhutan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bt/bobbt/) |
| Druk PNB Bank | `drukpnb` | [Druk PNB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bt/drukpnb/) |
| T Bank | `tbankbt` | [T Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bt/tbankbt/) |

</details>

<details>
<summary><b>Bolivia</b> (<code>bo</code>, BOB): 7 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco BISA | `bisabo` | [BISA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bo/bisabo/) |
| Banco de Crédito de Bolivia | `bcpbo` | [BCP Bolivia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bo/bcpbo/) |
| Banco Económico | `banecobo` | [Baneco exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bo/banecobo/) |
| Banco Ganadero | `ganaderobo` | [Banco Ganadero exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bo/ganaderobo/) |
| Banco Nacional de Bolivia | `bnbbo` | [BNB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bo/bnbbo/) |
| Banco Unión | `unionbo` | [Banco Unión exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bo/unionbo/) |
| BancoSol | `bancosolbo` | [BancoSol exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bo/bancosolbo/) |

</details>

<details>
<summary><b>Bosnia and Herzegovina</b> (<code>ba</code>, BAM): 10 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ASA Banka | `asabanka` | [ASA Banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/asabanka/) |
| Atos bank | `atosbank` | [Atos bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/atosbank/) |
| Intesa Sanpaolo Banka Bosna i Hercegovina | `intesaba` | [Intesa BiH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/intesaba/) |
| NLB Banka Banja Luka | `nlbbl` | [NLB Banja Luka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/nlbbl/) |
| Nova banka | `novabankaba` | [Nova banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/novabankaba/) |
| ProCredit Bank BiH | `procreditba` | [ProCredit BiH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/procreditba/) |
| Raiffeisen Bank Bosnia and Herzegovina | `raiffeisenba` | [Raiffeisen BA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/raiffeisenba/) |
| Sparkasse Bank BiH | `sparkasseba` | [Sparkasse BiH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/sparkasseba/) |
| UniCredit Bank (Bosnia and Herzegovina) | `unicreditba` | [UniCredit BiH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/unicreditba/) |
| Union banka | `unionbankba` | [Union banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ba/unionbankba/) |

</details>

<details>
<summary><b>Botswana</b> (<code>bw</code>, BWP): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Absa Bank Botswana | `absabw` | [Absa Botswana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bw/absabw/) |
| Bank of Baroda (Botswana) | `barodabw` | [Baroda Botswana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bw/barodabw/) |
| BBS Bank | `bbsbw` | [BBS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bw/bbsbw/) |
| First Capital Bank Botswana | `firstcapbw` | [First Capital Botswana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bw/firstcapbw/) |
| First National Bank Botswana | `fnbbw` | [FNB Botswana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bw/fnbbw/) |

</details>

<details>
<summary><b>Brunei</b> (<code>bn</code>, BND): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Baiduri Bank | `baiduri` | [Baiduri exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bn/baiduri/) |
| Bank Islam Brunei Darussalam (BIBD) | `bibd` | [BIBD exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bn/bibd/) |

</details>

<details>
<summary><b>Bulgaria</b> (<code>bg</code>, EUR): 10 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Allianz Bank Bulgaria | `allianzbg` | [Allianz Bank BG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/allianzbg/) |
| Bulgarian-American Credit Bank | `bacb` | [BACB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/bacb/) |
| Central Cooperative Bank | `ccbbg` | [CCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/ccbbg/) |
| DSK Bank | `dskbank` | [DSK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/dskbank/) |
| Fibank (First Investment Bank) | `fibank` | [Fibank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/fibank/) |
| Investbank | `investbankbg` | [Investbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/investbankbg/) |
| Municipal Bank | `municipalbg` | [Municipal Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/municipalbg/) |
| Postbank Bulgaria | `postbankbg` | [Postbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/postbankbg/) |
| Tokuda Bank | `tokudabank` | [Tokuda exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/tokudabank/) |
| UniCredit Bulbank | `bulbank` | [Bulbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bg/bulbank/) |

</details>

<details>
<summary><b>Cambodia</b> (<code>kh</code>, KHR): 9 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ABA Bank | `aba` | [ABA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/aba/) |
| ACLEDA Bank | `acleda` | [ACLEDA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/acleda/) |
| Cambodian Public Bank | `campubank` | [Campu Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/campubank/) |
| Canadia Bank | `canadia` | [Canadia Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/canadia/) |
| CIMB Bank Cambodia | `cimbkh` | [CIMB Cambodia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/cimbkh/) |
| FTB (Foreign Trade Bank of Cambodia) | `ftbkh` | [FTB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/ftbkh/) |
| Hong Leong Bank Cambodia | `hlbkh` | [HLB Cambodia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/hlbkh/) |
| Sathapana Bank | `sathapana` | [Sathapana Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/sathapana/) |
| Wing Bank | `wingkh` | [Wing Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kh/wingkh/) |

</details>

<details>
<summary><b>Canada</b> (<code>ca</code>, CAD): 49 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| 1st Choice Savings | `firstchoicecu` | [1st Choice Savings exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/firstchoicecu/) |
| Access Credit Union | `accesscu` | [Access CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/accesscu/) |
| Alterna Savings | `alterna` | [Alterna exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/alterna/) |
| Assiniboine Credit Union | `assiniboine` | [Assiniboine CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/assiniboine/) |
| ATB Financial | `atb` | [ATB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/atb/) |
| Bank of China (Canada) | `boccanada` | [BOC Canada exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/boccanada/) |
| Beem Credit Union | `beemcu` | [Beem exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/beemcu/) |
| BMO Bank of Montreal | `bmo` | [BMO exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/bmo/) |
| Cambrian Credit Union | `cambrian` | [Cambrian CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/cambrian/) |
| Coastal Community Credit Union | `cccu` | [Coastal Community exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/cccu/) |
| Conexus Credit Union | `conexus` | [Conexus exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/conexus/) |
| Cornerstone Credit Union | `cornerstonecu` | [Cornerstone CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/cornerstonecu/) |
| CTBC Bank Canada | `ctbccanada` | [CTBC Canada exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/ctbccanada/) |
| Desjardins | `desjardins` | [Desjardins exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/desjardins/) |
| First Credit Union | `firstcu` | [First CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/firstcu/) |
| Healthcare & Municipal Employees Credit Union | `hmecu` | [HMECU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/hmecu/) |
| Innovation Credit Union | `innovationcu` | [Innovation CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/innovationcu/) |
| Kawartha Credit Union | `kawarthacu` | [Kawartha CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/kawarthacu/) |
| KEB Hana Bank Canada | `hanacanada` | [Hana Bank Canada exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/hanacanada/) |
| Kindred Credit Union | `kindred` | [Kindred CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/kindred/) |
| Kootenay Savings Credit Union | `kootenaysavings` | [Kootenay Savings exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/kootenaysavings/) |
| Ladysmith & District Credit Union | `ladysmithcu` | [Ladysmith CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/ladysmithcu/) |
| Lakeland Credit Union | `lakelandcu` | [Lakeland CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/lakelandcu/) |
| Libro Credit Union | `libro` | [Libro exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/libro/) |
| Mainstreet Credit Union | `mainstreetcu` | [Mainstreet CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/mainstreetcu/) |
| National Bank of Canada | `nbcanada` | [National Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/nbcanada/) |
| Nelson & District Credit Union | `nelsoncu` | [Nelson CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/nelsoncu/) |
| Prospera Credit Union | `prospera` | [Prospera exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/prospera/) |
| Prosperity Credit Union | `prosperitycu` | [Prosperity CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/prosperitycu/) |
| Radius Credit Union | `radiuscu` | [Radius CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/radiuscu/) |
| RBC Royal Bank | `rbc` | [RBC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/rbc/) |
| Scotiabank | `scotiabank` | [Scotiabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/scotiabank/) |
| Servus Credit Union | `servus` | [Servus exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/servus/) |
| Steinbach Credit Union | `steinbach` | [Steinbach CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/steinbach/) |
| Stride Credit Union | `stridecu` | [Stride CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/stridecu/) |
| Sunrise Credit Union | `sunrisecu` | [Sunrise CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/sunrisecu/) |
| Swan Valley Credit Union | `swanvalleycu` | [Swan Valley CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/swanvalleycu/) |
| Tandia Financial Credit Union | `tandia` | [Tandia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/tandia/) |
| Tangerine | `tangerine` | [Tangerine exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/tangerine/) |
| TD Canada Trust | `td` | [TD exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/td/) |
| Tru Cooperative Bank (Envision Financial) | `trucoop` | [Envision Financial exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/trucoop/) |
| Unity Credit Union | `unitycu` | [Unity CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/unitycu/) |
| Vermilion Credit Union | `vermilioncu` | [Vermilion CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/vermilioncu/) |
| Vision Credit Union | `visioncu` | [Vision CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/visioncu/) |
| Weyburn Credit Union | `weyburncu` | [Weyburn CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/weyburncu/) |
| Williams Lake & District Credit Union | `wldcu` | [WLDCU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/wldcu/) |
| Windsor Family Credit Union | `wfcu` | [WFCU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/wfcu/) |
| Your Credit Union | `yourcu` | [Your CU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/yourcu/) |
| Your Neighbourhood Credit Union | `yncu` | [YNCU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ca/yncu/) |

</details>

<details>
<summary><b>Cayman Islands</b> (<code>ky</code>, KYD): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| RBC Royal Bank (Cayman) | `rbcky` | [RBC Cayman exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ky/rbcky/) |

</details>

<details>
<summary><b>China</b> (<code>cn</code>, CNY): 59 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Agricultural Bank of China | `abchina` | [ABC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/abchina/) |
| Bank of Beijing | `bankofbeijing` | [Bank of Beijing exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/bankofbeijing/) |
| Bank of China | `boccn` | [Bank of China exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/boccn/) |
| Bank of Communications | `bocom` | [BOCOM exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/bocom/) |
| Bank of Guangzhou | `gzcb` | [Bank of Guangzhou exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/gzcb/) |
| Bank of Hangzhou | `hzbank` | [Bank of Hangzhou exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/hzbank/) |
| Bank of Jiangxi | `jxbank` | [Bank of Jiangxi exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/jxbank/) |
| Bank of Jiaxing | `bojx` | [Bank of Jiaxing exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/bojx/) |
| Bank of Jilin | `jlbank` | [Bank of Jilin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/jlbank/) |
| Bank of Nanjing | `njcb` | [Bank of Nanjing exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/njcb/) |
| Bank of Ningbo | `nbcb` | [Bank of Ningbo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/nbcb/) |
| Bank of Qingdao | `qdccb` | [Bank of Qingdao exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/qdccb/) |
| Bank of Shanghai | `bosc` | [Bank of Shanghai exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/bosc/) |
| Bank of Shaoxing | `sxccb` | [Bank of Shaoxing exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/sxccb/) |
| Bank of Tianjin | `bankoftianjin` | [Bank of Tianjin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/bankoftianjin/) |
| Bank of Wenzhou | `wzbank` | [Bank of Wenzhou exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/wzbank/) |
| Bank of Zhengzhou | `zzbank` | [Bank of Zhengzhou exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/zzbank/) |
| Beijing Rural Commercial Bank | `bjrcb` | [Beijing RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/bjrcb/) |
| China Bohai Bank | `cbhb` | [Bohai Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/cbhb/) |
| China CITIC Bank | `citiccn` | [CITIC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/citiccn/) |
| China Construction Bank | `ccb` | [CCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/ccb/) |
| China Guangfa Bank | `cgbchina` | [CGB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/cgbchina/) |
| China Merchants Bank | `cmbchina` | [CMB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/cmbchina/) |
| China Zheshang Bank | `czbank` | [CZBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/czbank/) |
| Chongqing Rural Commercial Bank | `cqrcb` | [Chongqing RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/cqrcb/) |
| Chongqing Three Gorges Bank | `ccqtgb` | [Three Gorges Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/ccqtgb/) |
| Dongguan Bank | `dongguanbank` | [Dongguan Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/dongguanbank/) |
| Dongguan Rural Commercial Bank | `drcbank` | [Dongguan RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/drcbank/) |
| Fudian Bank | `fudianbank` | [Fudian Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/fudianbank/) |
| Fujian Rural Credit Union | `fjnx` | [Fujian Rural Credit exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/fjnx/) |
| Fuxin Bank | `fuxinbank` | [Fuxin Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/fuxinbank/) |
| Guangdong Huaxing Bank | `ghbank` | [Huaxing Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/ghbank/) |
| Guangdong Nanhai Rural Commercial Bank | `nanhaibank` | [Nanhai RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/nanhaibank/) |
| Guangdong Nanyue Bank | `gdnybank` | [Nanyue Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/gdnybank/) |
| Guangdong Shunde Rural Commercial Bank | `sdebank` | [Shunde RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/sdebank/) |
| Hang Seng Bank (China) | `hangsengcn` | [Hang Seng China exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/hangsengcn/) |
| Harbin Bank | `hrbb` | [Harbin Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/hrbb/) |
| Hengfeng Bank | `hfbank` | [Hengfeng Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/hfbank/) |
| HSBC Bank (China) | `hsbccn` | [HSBC China exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/hsbccn/) |
| Huaxia Bank | `hxb` | [Huaxia Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/hxb/) |
| Huishang Bank | `huishang` | [Huishang Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/huishang/) |
| Industrial and Commercial Bank of China | `icbc` | [ICBC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/icbc/) |
| Industrial Bank | `cibcn` | [Industrial Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/cibcn/) |
| Jiangsu Changshu Rural Commercial Bank | `csrcbank` | [Changshu RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/csrcbank/) |
| Jiangsu Taicang Rural Commercial Bank | `tcrcb` | [Taicang RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/tcrcb/) |
| Jinhua Bank | `jhccb` | [Jinhua Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/jhccb/) |
| Luzhou Bank | `luzhoubank` | [Luzhou Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/luzhoubank/) |
| Ping An Bank | `pingan` | [Ping An Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/pingan/) |
| Postal Savings Bank of China | `psbc` | [PSBC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/psbc/) |
| Ruifeng Rural Commercial Bank | `ruifengbank` | [Ruifeng Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/ruifengbank/) |
| Shanghai Pudong Development Bank | `spdb` | [SPDB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/spdb/) |
| Shanghai Rural Commercial Bank | `shrcb` | [Shanghai RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/shrcb/) |
| Shengjing Bank | `shengjing` | [Shengjing Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/shengjing/) |
| Shenzhen Rural Commercial Bank | `szrcb` | [Shenzhen RCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/szrcb/) |
| Xiamen Bank | `xmbank` | [Xiamen Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/xmbank/) |
| Xiamen International Bank | `xib` | [Xiamen International Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/xib/) |
| Zhejiang Chouzhou Commercial Bank | `czcb` | [Chouzhou Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/czcb/) |
| Zhejiang Tailong Commercial Bank | `zjtlcb` | [Tailong Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/zjtlcb/) |
| Zhongyuan Bank | `zybank` | [Zhongyuan Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cn/zybank/) |

</details>

<details>
<summary><b>Costa Rica</b> (<code>cr</code>, CRC): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco LAFISE Costa Rica | `lafisecr` | [LAFISE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cr/lafisecr/) |
| Banco Popular (Costa Rica) | `popularcr` | [Banco Popular exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cr/popularcr/) |
| Banco Promerica Costa Rica | `promericacr` | [Promerica exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cr/promericacr/) |
| Davibank Costa Rica | `davibankcr` | [Davibank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cr/davibankcr/) |

</details>

<details>
<summary><b>Croatia</b> (<code>hr</code>, EUR): 17 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Addiko Bank (Croatia) | `addikohr` | [Addiko HR exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/addikohr/) |
| Agram banka | `agrambanka` | [Agram exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/agrambanka/) |
| Croatia banka | `croatiabanka` | [Croatia banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/croatiabanka/) |
| Erste Bank Croatia | `erstehr` | [Erste HR exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/erstehr/) |
| Hrvatska poštanska banka (HPB) | `hpb` | [HPB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/hpb/) |
| Imex banka | `imexbanka` | [Imex banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/imexbanka/) |
| Istarska kreditna banka Umag | `ikbhr` | [IKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/ikbhr/) |
| J&T banka (Croatia) | `jtbankahr` | [J&T banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/jtbankahr/) |
| Karlovačka banka | `kaba` | [Karlovačka banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/kaba/) |
| KentBank | `kentbank` | [KentBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/kentbank/) |
| OTP banka (Croatia) | `otphr` | [OTP HR exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/otphr/) |
| Podravska banka | `podravska` | [Podravska exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/podravska/) |
| Privredna banka Zagreb (PBZ) | `pbz` | [PBZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/pbz/) |
| Raiffeisenbank Austria (Croatia) | `rbahr` | [RBA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/rbahr/) |
| Samoborska banka | `sabank` | [Samoborska banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/sabank/) |
| Slatinska banka | `slatinska` | [Slatinska banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/slatinska/) |
| Zagrebačka banka | `zaba` | [Zaba exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hr/zaba/) |

</details>

<details>
<summary><b>Cyprus</b> (<code>cy</code>, EUR): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of Cyprus | `bankofcyprus` | [Bank of Cyprus exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cy/bankofcyprus/) |

</details>

<details>
<summary><b>Czechia</b> (<code>cz</code>, CZK): 10 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Air Bank | `airbank` | [Air Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/airbank/) |
| BNP Paribas Czech Republic | `bnpcz` | [BNP Paribas CZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/bnpcz/) |
| Fio banka | `fio` | [Fio exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/fio/) |
| J&T Banka | `jtbank` | [J&T exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/jtbank/) |
| Komerční banka | `komercni` | [KB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/komercni/) |
| mBank (Czech Republic) | `mbankcz` | [mBank CZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/mbankcz/) |
| PPF banka | `ppfbanka` | [PPF banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/ppfbanka/) |
| Raiffeisenbank (Czech Republic) | `raiffeisencz` | [Raiffeisenbank CZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/raiffeisencz/) |
| Trinity Bank | `trinitybank` | [Trinity Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/trinitybank/) |
| UniCredit Bank Czech Republic | `unicreditcz` | [UniCredit CZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/cz/unicreditcz/) |

</details>

<details>
<summary><b>Denmark</b> (<code>dk</code>, DKK): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BNP Paribas Denmark | `bnpdk` | [BNP Paribas DK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/dk/bnpdk/) |
| Danske Andelskassers Bank | `andelskassen` | [Andelskassen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/dk/andelskassen/) |
| Danske Bank | `danske` | [Danske Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/dk/danske/) |
| Nykredit | `nykredit` | [Nykredit exchange rate today](https://allratestoday.com/bank-exchange-rate-api/dk/nykredit/) |

</details>

<details>
<summary><b>Djibouti</b> (<code>dj</code>, DJF): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| CAC International Bank | `cacdj` | [CAC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/dj/cacdj/) |

</details>

<details>
<summary><b>Dominican Republic</b> (<code>do</code>, DOP): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco LAFISE República Dominicana | `lafisedo` | [LAFISE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/do/lafisedo/) |
| Banco López de Haro | `lopezharo` | [López de Haro exchange rate today](https://allratestoday.com/bank-exchange-rate-api/do/lopezharo/) |
| Banco Vimenca | `vimenca` | [Vimenca exchange rate today](https://allratestoday.com/bank-exchange-rate-api/do/vimenca/) |
| Scotiabank República Dominicana | `scotiado` | [Scotiabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/do/scotiado/) |

</details>

<details>
<summary><b>Egypt</b> (<code>eg</code>, EGP): 11 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ABK Egypt (Al Ahli Bank of Kuwait) | `abkeg` | [ABK Egypt exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/abkeg/) |
| Abu Dhabi Commercial Bank Egypt | `adcbeg` | [ADCB Egypt exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/adcbeg/) |
| Abu Dhabi Islamic Bank Egypt | `adibeg` | [ADIB Egypt exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/adibeg/) |
| Al Baraka Bank Egypt | `albarakaeg` | [Al Baraka Egypt exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/albarakaeg/) |
| Bank of Alexandria | `alexbank` | [Alexbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/alexbank/) |
| Banque Misr | `banquemisr` | [Banque Misr exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/banquemisr/) |
| Crédit Agricole Egypt | `caegypt` | [Crédit Agricole Egypt exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/caegypt/) |
| EGBANK (Egyptian Gulf Bank) | `egbank` | [EGBANK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/egbank/) |
| First Abu Dhabi Bank Misr (FABMISR) | `fabmisr` | [FABMISR exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/fabmisr/) |
| Housing and Development Bank | `hdbeg` | [HDB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/hdbeg/) |
| NBK Egypt (National Bank of Kuwait - Egypt) | `nbkeg` | [NBK Egypt exchange rate today](https://allratestoday.com/bank-exchange-rate-api/eg/nbkeg/) |

</details>

<details>
<summary><b>Estonia</b> (<code>ee</code>, EUR): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Coop Pank | `cooppank` | [Coop Pank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ee/cooppank/) |
| LHV Pank | `lhv` | [LHV exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ee/lhv/) |
| SEB | `sebee` | [SEB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ee/sebee/) |
| Swedbank | `swedbankee` | [Swedbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ee/swedbankee/) |

</details>

<details>
<summary><b>Ethiopia</b> (<code>et</code>, ETB): 21 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Abay Bank | `abay` | [Abay exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/abay/) |
| Ahadu Bank | `ahadu` | [Ahadu exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/ahadu/) |
| Amhara Bank | `amhara` | [Amhara Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/amhara/) |
| Bank of Abyssinia | `boaeth` | [BoA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/boaeth/) |
| Berhan Bank | `berhan` | [Berhan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/berhan/) |
| Bunna Bank | `bunna` | [Bunna exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/bunna/) |
| Commercial Bank of Ethiopia | `cbeth` | [CBE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/cbeth/) |
| Cooperative Bank of Oromia | `coopbank` | [Coopbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/coopbank/) |
| Dashen Bank | `dashen` | [Dashen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/dashen/) |
| Development Bank of Ethiopia | `dbe` | [DBE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/dbe/) |
| Enat Bank | `enat` | [Enat exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/enat/) |
| Gadaa Bank | `gadaa` | [Gadaa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/gadaa/) |
| Global Bank Ethiopia | `globalbank` | [Global Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/globalbank/) |
| Hibret Bank | `hibret` | [Hibret exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/hibret/) |
| Nib International Bank | `nib` | [Nib exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/nib/) |
| Omo Bank | `omobank` | [Omo Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/omobank/) |
| Tsedey Bank | `tsedey` | [Tsedey exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/tsedey/) |
| Tsehay Bank | `tsehay` | [Tsehay exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/tsehay/) |
| Wegagen Bank | `wegagen` | [Wegagen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/wegagen/) |
| ZamZam Bank | `zamzam` | [ZamZam exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/zamzam/) |
| Zemen Bank | `zemen` | [Zemen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/et/zemen/) |

</details>

<details>
<summary><b>Fiji</b> (<code>fj</code>, FJD): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BSP Fiji | `bspfj` | [BSP exchange rate today](https://allratestoday.com/bank-exchange-rate-api/fj/bspfj/) |

</details>

<details>
<summary><b>Finland</b> (<code>fi</code>, EUR): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Danske Bank | `danskefi` | [Danske Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/fi/danskefi/) |
| FOREX Bank | `forexfi` | [FOREX Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/fi/forexfi/) |
| Nordea | `nordea` | [Nordea exchange rate today](https://allratestoday.com/bank-exchange-rate-api/fi/nordea/) |

</details>

<details>
<summary><b>Georgia</b> (<code>ge</code>, GEL): 9 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of Georgia | `bogge` | [BoG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/bogge/) |
| Basisbank | `basisbank` | [Basisbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/basisbank/) |
| Cartu Bank | `cartubank` | [Cartu Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/cartubank/) |
| Halyk Bank Georgia | `halykge` | [Halyk Bank Georgia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/halykge/) |
| Isbank Georgia | `isbankge` | [Isbank GE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/isbankge/) |
| Liberty Bank | `libertybank` | [Liberty Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/libertybank/) |
| ProCredit Bank Georgia | `procreditge` | [ProCredit Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/procreditge/) |
| Silk Road Bank | `silkroadbank` | [Silk Road Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/silkroadbank/) |
| Terabank | `terabank` | [Terabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ge/terabank/) |

</details>

<details>
<summary><b>Germany</b> (<code>de</code>, EUR): 48 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Berenberg | `berenberg` | [Berenberg exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/berenberg/) |
| Commerzbank | `commerzbank` | [Commerzbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/commerzbank/) |
| Deutsche Bank | `deutschebank` | [Deutsche Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/deutschebank/) |
| DZ BANK (Volksbanken Raiffeisenbanken) | `dzbank` | [DZ BANK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/dzbank/) |
| Hamburger Sparkasse | `haspa` | [Haspa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/haspa/) |
| Kreissparkasse Böblingen | `kskboeblingen` | [KSK Böblingen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/kskboeblingen/) |
| Kreissparkasse Kusel | `kskkusel` | [KSK Kusel exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/kskkusel/) |
| Kreissparkasse Ravensburg | `kskravensburg` | [KSK Ravensburg exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/kskravensburg/) |
| Kreissparkasse Rottweil | `kskrottweil` | [KSK Rottweil exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/kskrottweil/) |
| Kreissparkasse Tübingen | `ksktuebingen` | [KSK Tübingen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/ksktuebingen/) |
| LBBW (Landesbank Baden-Württemberg) | `lbbw` | [LBBW exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/lbbw/) |
| Niederrheinische Sparkasse RheinLippe | `nispa` | [Nispa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/nispa/) |
| NORD/LB Norddeutsche Landesbank | `nordlb` | [NORD/LB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/nordlb/) |
| Oldenburgische Landesbank | `olb` | [OLB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/olb/) |
| Sparkasse Aachen | `sparkasseaachen` | [Sparkasse Aachen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/sparkasseaachen/) |
| Sparkasse Ansbach | `spkansbach` | [Spk Ansbach exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkansbach/) |
| Sparkasse Bad Tölz-Wolfratshausen | `spktoelz` | [Spk Bad Tölz exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spktoelz/) |
| Sparkasse Baden-Baden Gaggenau | `spkbadenbaden` | [Spk Baden-Baden exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkbadenbaden/) |
| Sparkasse Bamberg | `spkbamberg` | [Spk Bamberg exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkbamberg/) |
| Sparkasse Engen-Gottmadingen | `spkengo` | [Spk Engen-Gottmadingen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkengo/) |
| Sparkasse Freiburg-Nördlicher Breisgau | `sparkassefreiburg` | [Sparkasse Freiburg exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/sparkassefreiburg/) |
| Sparkasse Freising Moosburg | `spkfreising` | [Spk Freising exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkfreising/) |
| Sparkasse Fürth | `spkfuerth` | [Spk Fürth exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkfuerth/) |
| Sparkasse Gera-Greiz | `spkgeragreiz` | [Spk Gera-Greiz exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkgeragreiz/) |
| Sparkasse Hanau | `spkhanau` | [Spk Hanau exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkhanau/) |
| Sparkasse Hegau-Bodensee | `spkhegau` | [Spk Hegau-Bodensee exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkhegau/) |
| Sparkasse Hochrhein | `spkhochrhein` | [Spk Hochrhein exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkhochrhein/) |
| Sparkasse im Landkreis Schwandorf | `spkschwandorf` | [Spk Schwandorf exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkschwandorf/) |
| Sparkasse KölnBonn | `sparkassekoelnbonn` | [Sparkasse KölnBonn exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/sparkassekoelnbonn/) |
| Sparkasse Krefeld | `spkkrefeld` | [Spk Krefeld exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkkrefeld/) |
| Sparkasse Landsberg-Dießen | `spklandsberg` | [Spk Landsberg exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spklandsberg/) |
| Sparkasse Lörrach-Rheinfelden | `spkloerrach` | [Spk Lörrach exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkloerrach/) |
| Sparkasse Mainfranken Würzburg | `sparkassemainfranken` | [Sparkasse Mainfranken exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/sparkassemainfranken/) |
| Sparkasse Markgräflerland | `spkmarkgraeflerland` | [Spk Markgräflerland exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkmarkgraeflerland/) |
| Sparkasse Mittelfranken-Süd | `spkmfsued` | [Spk Mittelfranken-Süd exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkmfsued/) |
| Sparkasse Neu-Ulm–Illertissen | `spkneuulm` | [Spk Neu-Ulm exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkneuulm/) |
| Sparkasse Nördliche Oberpfalz | `spknopf` | [Spk Nördliche Oberpfalz exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spknopf/) |
| Sparkasse Oberland | `spkoberland` | [Spk Oberland exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkoberland/) |
| Sparkasse Passau | `spkpassau` | [Spk Passau exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkpassau/) |
| Sparkasse Pforzheim Calw | `spkpforzheim` | [Spk Pforzheim Calw exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkpforzheim/) |
| Sparkasse Rottal-Inn | `spkrottalinn` | [Spk Rottal-Inn exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkrottalinn/) |
| Sparkasse Schwaben-Bodensee | `spkschwaben` | [Spk Schwaben-Bodensee exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkschwaben/) |
| Sparkasse Ulm | `spkulm` | [Spk Ulm exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkulm/) |
| Sparkasse Zollernalb | `spkzollernalb` | [Spk Zollernalb exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkzollernalb/) |
| Stadt- und Kreissparkasse Erlangen Höchstadt Herzogenaurach | `spkerlangen` | [Spk Erlangen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/spkerlangen/) |
| Stadtsparkasse Augsburg | `sskaugsburg` | [SSK Augsburg exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/sskaugsburg/) |
| Stadtsparkasse Bocholt | `sskbocholt` | [SSK Bocholt exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/sskbocholt/) |
| UniCredit HypoVereinsbank | `hvb` | [HVB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/de/hvb/) |

</details>

<details>
<summary><b>Ghana</b> (<code>gh</code>, GHS): 11 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Absa Bank Ghana | `absagh` | [Absa Ghana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/absagh/) |
| CalBank | `calbank` | [CalBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/calbank/) |
| Consolidated Bank Ghana | `cbggh` | [CBG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/cbggh/) |
| Fidelity Bank Ghana | `fidelitygh` | [Fidelity Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/fidelitygh/) |
| First National Bank Ghana | `fnbgh` | [FNB Ghana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/fnbgh/) |
| GCB Bank | `gcb` | [GCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/gcb/) |
| National Investment Bank | `nibgh` | [NIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/nibgh/) |
| Prudential Bank Ghana | `prudentialgh` | [Prudential Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/prudentialgh/) |
| Republic Bank Ghana | `republicgh` | [Republic Bank Ghana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/republicgh/) |
| Stanbic Bank Ghana | `stanbicgh` | [Stanbic Ghana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/stanbicgh/) |
| Zenith Bank Ghana | `zenithgh` | [Zenith Ghana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gh/zenithgh/) |

</details>

<details>
<summary><b>Greece</b> (<code>gr</code>, EUR): 6 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Alpha Bank | `alphabank` | [Alpha Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gr/alphabank/) |
| Cooperative Bank of Chania | `chaniabank` | [Chania Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gr/chaniabank/) |
| CrediaBank (formerly Attica Bank) | `crediabank` | [CrediaBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gr/crediabank/) |
| Eurobank | `eurobank` | [Eurobank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gr/eurobank/) |
| National Bank of Greece | `nbgr` | [NBG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gr/nbgr/) |
| Piraeus Bank | `piraeus` | [Piraeus exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gr/piraeus/) |

</details>

<details>
<summary><b>Guatemala</b> (<code>gt</code>, GTQ): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco Agromercantil de Guatemala (BAM) | `bamgt` | [BAM exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gt/bamgt/) |
| Banco CHN (Crédito Hipotecario Nacional) | `chngt` | [CHN exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gt/chngt/) |
| Banco Ficohsa Guatemala | `ficohsagt` | [Ficohsa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gt/ficohsagt/) |
| Banrural Guatemala | `banruralgt` | [Banrural exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gt/banruralgt/) |

</details>

<details>
<summary><b>Guyana</b> (<code>gy</code>, GYD): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Citizens Bank Guyana | `citizensgy` | [Citizens Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gy/citizensgy/) |
| Guyana Bank for Trade and Industry (GBTI) | `gbti` | [GBTI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gy/gbti/) |

</details>

<details>
<summary><b>Haiti</b> (<code>ht</code>, HTG): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banque Nationale de Crédit (BNC Haïti) | `bnchaiti` | [BNC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ht/bnchaiti/) |
| Capital Bank Haïti | `capitalbankht` | [Capital Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ht/capitalbankht/) |
| Sogebank | `sogebank` | [Sogebank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ht/sogebank/) |

</details>

<details>
<summary><b>Honduras</b> (<code>hn</code>, HNL): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco Atlántida | `atlantidahn` | [Atlántida exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hn/atlantidahn/) |
| Banco de Occidente (Honduras) | `occidentehn` | [Banco de Occidente exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hn/occidentehn/) |
| Banco Ficohsa Honduras | `ficohsahn` | [Ficohsa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hn/ficohsahn/) |
| Banco LAFISE Honduras | `lafisehn` | [LAFISE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hn/lafisehn/) |
| Banrural Honduras | `banruralhn` | [Banrural exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hn/banruralhn/) |

</details>

<details>
<summary><b>Hong Kong</b> (<code>hk</code>, HKD): 16 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of China (Hong Kong) | `bochk` | [BOCHK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/bochk/) |
| Bank of Communications (Hong Kong) | `bocomhk` | [BoCom HK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/bocomhk/) |
| Chiyu Banking Corporation | `chiyu` | [Chiyu exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/chiyu/) |
| Chong Hing Bank | `chonghing` | [Chong Hing exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/chonghing/) |
| CMB Wing Lung Bank | `cmbwinglung` | [CMB Wing Lung exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/cmbwinglung/) |
| Dah Sing Bank | `dahsing` | [Dah Sing exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/dahsing/) |
| DBS Bank (Hong Kong) | `dbshk` | [DBS HK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/dbshk/) |
| Fubon Bank (Hong Kong) | `fubonhk` | [Fubon HK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/fubonhk/) |
| Hang Seng Bank | `hangseng` | [Hang Seng exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/hangseng/) |
| HSBC Hong Kong | `hsbchk` | [HSBC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/hsbchk/) |
| ICBC (Asia) | `icbcasia` | [ICBC (Asia) exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/icbcasia/) |
| Nanyang Commercial Bank | `nanyang` | [Nanyang exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/nanyang/) |
| OCBC Bank (Hong Kong) | `ocbchk` | [OCBC HK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/ocbchk/) |
| Public Bank (Hong Kong) | `publicbankhk` | [Public Bank HK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/publicbankhk/) |
| Shanghai Commercial Bank | `shacom` | [Shacom exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/shacom/) |
| The Bank of East Asia | `bea` | [BEA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hk/bea/) |

</details>

<details>
<summary><b>Hungary</b> (<code>hu</code>, HUF): 8 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BNP Paribas Hungary | `bnphu` | [BNP Paribas HU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hu/bnphu/) |
| CIB Bank | `cib` | [CIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hu/cib/) |
| Erste Bank Hungary | `erstehu` | [Erste exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hu/erstehu/) |
| K&H Bank | `khbank` | [K&H exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hu/khbank/) |
| MBH Bank | `mbh` | [MBH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hu/mbh/) |
| OTP Bank | `otp` | [OTP exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hu/otp/) |
| Raiffeisen Bank Hungary | `raiffeisenhu` | [Raiffeisen HU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hu/raiffeisenhu/) |
| UniCredit Bank Hungary | `unicredithu` | [UniCredit HU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/hu/unicredithu/) |

</details>

<details>
<summary><b>Iceland</b> (<code>is</code>, ISK): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Arion banki | `arionbanki` | [Arion exchange rate today](https://allratestoday.com/bank-exchange-rate-api/is/arionbanki/) |
| Íslandsbanki | `islandsbanki` | [Íslandsbanki exchange rate today](https://allratestoday.com/bank-exchange-rate-api/is/islandsbanki/) |
| Kvika banki | `kvika` | [Kvika exchange rate today](https://allratestoday.com/bank-exchange-rate-api/is/kvika/) |
| Landsbankinn | `landsbankinn` | [Landsbankinn exchange rate today](https://allratestoday.com/bank-exchange-rate-api/is/landsbankinn/) |
| Smári sparisjóður | `smari` | [Smári exchange rate today](https://allratestoday.com/bank-exchange-rate-api/is/smari/) |

</details>

<details>
<summary><b>India</b> (<code>in</code>, INR): 52 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Abhyudaya Co-operative Bank | `abhyudaya` | [Abhyudaya Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/abhyudaya/) |
| ANZ India | `anzin` | [ANZ India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/anzin/) |
| Axis Bank | `axis` | [Axis exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/axis/) |
| Bandhan Bank | `bandhan` | [Bandhan Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/bandhan/) |
| Bank of Bahrain and Kuwait (India) | `bbkin` | [BBK India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/bbkin/) |
| Bank of Baroda | `bob` | [BoB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/bob/) |
| Bank of Maharashtra | `bom` | [BoM exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/bom/) |
| Barclays Bank India | `barclaysin` | [Barclays India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/barclaysin/) |
| Bharat Co-operative Bank (Mumbai) | `bharatcoop` | [Bharat Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/bharatcoop/) |
| Bombay Mercantile Co-operative Bank | `bmcbank` | [Bombay Mercantile Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/bmcbank/) |
| Canara Bank | `canara` | [Canara exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/canara/) |
| Central Bank of India | `centralbankin` | [Central Bank of India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/centralbankin/) |
| Citibank India | `citiin` | [Citi India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/citiin/) |
| City Union Bank | `cub` | [City Union Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/cub/) |
| Cosmos Co-operative Bank | `cosmosbank` | [Cosmos Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/cosmosbank/) |
| CTBC Bank (India) | `ctbcin` | [CTBC India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/ctbcin/) |
| DBS Bank India | `dbsin` | [DBS India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/dbsin/) |
| DCB Bank | `dcbbank` | [DCB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/dcbbank/) |
| Deutsche Bank (India) | `deutschebankin` | [Deutsche Bank India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/deutschebankin/) |
| Dhanlaxmi Bank | `dhanlaxmi` | [Dhanlaxmi Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/dhanlaxmi/) |
| Emirates NBD (India) | `enbdin` | [Emirates NBD India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/enbdin/) |
| First Abu Dhabi Bank (India) | `fabin` | [FAB India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/fabin/) |
| HDFC Bank | `hdfc` | [HDFC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/hdfc/) |
| HSBC India | `hsbcin` | [HSBC India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/hsbcin/) |
| ICICI Bank | `icici` | [ICICI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/icici/) |
| Indian Overseas Bank | `iob` | [IOB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/iob/) |
| IndusInd Bank | `indusind` | [IndusInd Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/indusind/) |
| J.P. Morgan (India) | `jpmin` | [J.P. Morgan India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/jpmin/) |
| Jammu & Kashmir Bank | `jkbank` | [J&K Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/jkbank/) |
| Karnataka Bank | `karnatakabank` | [Karnataka Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/karnatakabank/) |
| Karur Vysya Bank | `kvb` | [Karur Vysya Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/kvb/) |
| KEB Hana Bank (India) | `hanain` | [KEB Hana India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/hanain/) |
| Kotak Mahindra Bank | `kotak` | [Kotak exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/kotak/) |
| Maharashtra State Co-operative Bank | `mscbank` | [MSC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/mscbank/) |
| Mizuho Bank (India) | `mizuhoin` | [Mizuho India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/mizuhoin/) |
| MUFG Bank (India) | `mufgin` | [MUFG India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/mufgin/) |
| NKGSB Co-operative Bank | `nkgsb` | [NKGSB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/nkgsb/) |
| Punjab & Sind Bank | `psbin` | [Punjab & Sind Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/psbin/) |
| Punjab National Bank | `pnb` | [PNB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/pnb/) |
| RBL Bank | `rbl` | [RBL Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/rbl/) |
| Saraswat Co-operative Bank | `saraswat` | [Saraswat Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/saraswat/) |
| SBM Bank (India) | `sbmin` | [SBM India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/sbmin/) |
| SMBC India | `smbcin` | [SMBC India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/smbcin/) |
| State Bank of India | `sbi` | [SBI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/sbi/) |
| SVC Co-operative Bank | `svcbank` | [SVC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/svcbank/) |
| Tamilnad Mercantile Bank | `tmbin` | [TMB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/tmbin/) |
| TJSB Sahakari Bank | `tjsb` | [TJSB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/tjsb/) |
| UCO Bank | `uco` | [UCO Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/uco/) |
| Ujjivan Small Finance Bank | `ujjivan` | [Ujjivan SFB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/ujjivan/) |
| Union Bank of India | `union` | [Union Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/union/) |
| VTB Bank (India) | `vtbin` | [VTB India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/vtbin/) |
| Woori Bank (India) | `wooriin` | [Woori India exchange rate today](https://allratestoday.com/bank-exchange-rate-api/in/wooriin/) |

</details>

<details>
<summary><b>Indonesia</b> (<code>id</code>, IDR): 27 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank Artha Graha Internasional | `arthagraha` | [Artha Graha exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/arthagraha/) |
| Bank Bumi Arta | `bankbumiarta` | [Bumi Arta exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bankbumiarta/) |
| Bank Central Asia | `bca` | [BCA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bca/) |
| Bank Danamon | `danamon` | [Danamon exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/danamon/) |
| Bank Ganesha | `bankganesha` | [Ganesha exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bankganesha/) |
| Bank INA Perdana | `bankina` | [Bank INA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bankina/) |
| Bank Mayapada | `mayapada` | [Mayapada exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/mayapada/) |
| Bank Mega | `bankmega` | [Bank Mega exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bankmega/) |
| Bank Multiarta Sentosa | `bankmas` | [Bank MAS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bankmas/) |
| Bank of China (Jakarta Branch) | `bocid` | [BOC Jakarta exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bocid/) |
| Bank Sahabat Sampoerna | `sampoerna` | [Bank Sampoerna exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/sampoerna/) |
| Bank Sinarmas | `sinarmas` | [Sinarmas exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/sinarmas/) |
| Bank SulutGo | `banksulutgo` | [SulutGo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/banksulutgo/) |
| Bank Victoria International | `bankvictoria` | [Bank Victoria exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bankvictoria/) |
| BNP Paribas Indonesia | `bnpid` | [BNP Paribas ID exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/bnpid/) |
| CIMB Niaga | `cimbniaga` | [CIMB Niaga exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/cimbniaga/) |
| DBS Indonesia | `dbsid` | [DBS Indonesia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/dbsid/) |
| HSBC Indonesia | `hsbcid` | [HSBC Indonesia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/hsbcid/) |
| ICBC Indonesia | `icbcid` | [ICBC Indonesia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/icbcid/) |
| J Trust Bank | `jtrustid` | [J Trust exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/jtrustid/) |
| Maybank Indonesia | `maybankid` | [Maybank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/maybankid/) |
| Nobu Bank | `nobubank` | [Nobu exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/nobubank/) |
| OCBC Indonesia | `ocbcid` | [OCBC ID exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/ocbcid/) |
| Panin Bank | `panin` | [Panin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/panin/) |
| PermataBank | `permata` | [Permata exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/permata/) |
| SMBC Indonesia | `smbci` | [SMBC Indonesia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/smbci/) |
| UOB Indonesia | `uobid` | [UOB Indonesia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/id/uobid/) |

</details>

<details>
<summary><b>Ireland</b> (<code>ie</code>, EUR): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| AIB (Allied Irish Banks) | `aib` | [AIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ie/aib/) |
| Bank of Ireland | `bankofireland` | [Bank of Ireland exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ie/bankofireland/) |

</details>

<details>
<summary><b>Israel</b> (<code>il</code>, ILS): 7 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank Hapoalim | `hapoalim` | [Hapoalim exchange rate today](https://allratestoday.com/bank-exchange-rate-api/il/hapoalim/) |
| Bank Leumi | `leumi` | [Leumi exchange rate today](https://allratestoday.com/bank-exchange-rate-api/il/leumi/) |
| Bank Yahav | `yahav` | [Yahav exchange rate today](https://allratestoday.com/bank-exchange-rate-api/il/yahav/) |
| Israel Discount Bank | `discountil` | [Discount exchange rate today](https://allratestoday.com/bank-exchange-rate-api/il/discountil/) |
| Mercantile Bank | `mercantile` | [Mercantile exchange rate today](https://allratestoday.com/bank-exchange-rate-api/il/mercantile/) |
| Mizrahi-Tefahot Bank | `mizrahi` | [Mizrahi-Tefahot exchange rate today](https://allratestoday.com/bank-exchange-rate-api/il/mizrahi/) |
| One Zero Digital Bank | `onezero` | [One Zero exchange rate today](https://allratestoday.com/bank-exchange-rate-api/il/onezero/) |

</details>

<details>
<summary><b>Italy</b> (<code>it</code>, EUR): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banca Sella | `sella` | [Banca Sella exchange rate today](https://allratestoday.com/bank-exchange-rate-api/it/sella/) |
| BCC della Romagna Occidentale | `bccromagnaocc` | [BCC Romagna Occ. exchange rate today](https://allratestoday.com/bank-exchange-rate-api/it/bccromagnaocc/) |
| BNL BNP Paribas | `bnl` | [BNL exchange rate today](https://allratestoday.com/bank-exchange-rate-api/it/bnl/) |
| UniCredit Italy | `unicreditit` | [UniCredit exchange rate today](https://allratestoday.com/bank-exchange-rate-api/it/unicreditit/) |

</details>

<details>
<summary><b>Jamaica</b> (<code>jm</code>, JMD): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| First Global Bank | `firstglobaljm` | [First Global Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jm/firstglobaljm/) |
| JMMB Bank | `jmmb` | [JMMB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jm/jmmb/) |
| JN Bank | `jnbank` | [JN Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jm/jnbank/) |
| National Commercial Bank Jamaica | `ncbjm` | [NCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jm/ncbjm/) |
| Scotiabank Jamaica | `scotiajm` | [Scotiabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jm/scotiajm/) |

</details>

<details>
<summary><b>Japan</b> (<code>jp</code>, JPY): 72 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| 77 Bank | `bank77` | [77 Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/bank77/) |
| Akita Bank | `akitabank` | [Akita Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/akitabank/) |
| Amagasaki Shinkin Bank | `amagasakishinkin` | [Amagasaki Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/amagasakishinkin/) |
| Aomori Michinoku Bank | `aomorimichinoku` | [Aomori Michinoku Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/aomorimichinoku/) |
| Bank of China Tokyo | `bocjapan` | [Bank of China Tokyo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/bocjapan/) |
| Bank of Fukuoka | `fukuokabank` | [Fukuoka Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/fukuokabank/) |
| Bank of Kyoto | `kyotobank` | [Kyoto Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kyotobank/) |
| Bank of Nagoya | `nagoyabank` | [Bank of Nagoya exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/nagoyabank/) |
| Bank of Okinawa | `okinawabank` | [Okinawa Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/okinawabank/) |
| Bank of Yokohama | `yokohamabank` | [Yokohama exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/yokohamabank/) |
| Chiba Bank | `chibabank` | [Chiba Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/chibabank/) |
| Chiba Kogyo Bank | `chibakogyo` | [Chiba Kogyo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/chibakogyo/) |
| Daishi Hokuetsu Bank | `daishihokuetsu` | [Daishi Hokuetsu exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/daishihokuetsu/) |
| Ehime Bank | `ehimebank` | [Himegin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/ehimebank/) |
| First Bank of Toyama | `firstbanktoyama` | [First Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/firstbanktoyama/) |
| Fuji Shinkin Bank | `fujishinkin` | [Fuji Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/fujishinkin/) |
| Fukui Bank | `fukuibank` | [Fukui Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/fukuibank/) |
| Gifu Shinkin Bank | `gifushinkin` | [Gifu Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/gifushinkin/) |
| GMO Aozora Net Bank | `gmoaozora` | [GMO Aozora Net Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/gmoaozora/) |
| Gunma Bank | `gunmabank` | [Gunma exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/gunmabank/) |
| Hachijuni Nagano Bank | `hachijuni` | [Hachijuni exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hachijuni/) |
| Hamamatsu Iwata Shinkin Bank | `hamamatsuiwata` | [Hamamatsu Iwata Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hamamatsuiwata/) |
| Hekikai Shinkin Bank | `hekikaishinkin` | [Hekikai Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hekikaishinkin/) |
| Hiroshima Bank | `hiroshimabank` | [Hiroshima Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hiroshimabank/) |
| Hiroshima Shinkin Bank | `hiroshimashinkin` | [Hiroshima Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hiroshimashinkin/) |
| Hokkaido Bank | `hokkaidobank` | [Hokkaido Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hokkaidobank/) |
| Hokuriku Bank | `hokurikubank` | [Hokuriku Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hokurikubank/) |
| Hokuyo Bank | `hokuyo` | [Hokuyo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hokuyo/) |
| Hyakujushi Bank | `hyakujushi` | [Hyakujushi Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/hyakujushi/) |
| Iyo Bank | `iyobank` | [Iyo Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/iyobank/) |
| Joyo Bank | `joyobank` | [Joyo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/joyobank/) |
| Juhachi-Shinwa Bank | `juhachishinwa` | [Juhachi-Shinwa Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/juhachishinwa/) |
| Juroku Bank | `juroku` | [Juroku Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/juroku/) |
| Kagawa Bank | `kagawabank` | [Kagawa Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kagawabank/) |
| Keiyo Bank | `keiyobank` | [Keiyo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/keiyobank/) |
| Kita-Nippon Bank | `kitanippon` | [Kitagin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kitanippon/) |
| Kitakyushu Bank | `kitakyushubank` | [Kitakyushu Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kitakyushubank/) |
| Kochi Bank | `kochibank` | [Kochi Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kochibank/) |
| Kofu Shinkin Bank | `kofushinkin` | [Kofu Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kofushinkin/) |
| Kumamoto Bank | `kumamotobank` | [Kumamoto Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kumamotobank/) |
| Kyoto Chuo Shinkin Bank | `kyotochuo` | [Kyoto Chuo Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kyotochuo/) |
| Kyoto Shinkin Bank | `kyotoshinkin` | [Kyoto Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/kyotoshinkin/) |
| Miyazaki Bank | `miyazakibank` | [Miyagin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/miyazakibank/) |
| Momiji Bank | `momijibank` | [Momiji Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/momijibank/) |
| MUFG Bank | `mufg` | [MUFG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/mufg/) |
| Nishio Shinkin Bank | `nishioshinkin` | [Nishio Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/nishioshinkin/) |
| Ogaki Kyoritsu Bank | `ogakikyoritsu` | [OKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/ogakikyoritsu/) |
| Okazaki Shinkin Bank | `okazakishinkin` | [Okazaki Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/okazakishinkin/) |
| Osaka Shinkin Bank | `osakashinkin` | [Osaka Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/osakashinkin/) |
| Saga Bank | `sagabank` | [Saga Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/sagabank/) |
| Saitama-ken Shinkin Bank | `saitamakenshinkin` | [Saitama-ken Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/saitamakenshinkin/) |
| San-ju-San Bank | `sanjusan` | [33 Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/sanjusan/) |
| SBJ Bank | `sbjbank` | [SBJ Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/sbjbank/) |
| Seto Shinkin Bank | `setoshinkin` | [Seto Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/setoshinkin/) |
| Shiga Bank | `shigabank` | [Shiga Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/shigabank/) |
| Shikoku Bank | `shikokubank` | [Shikoku Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/shikokubank/) |
| Shinkin Central Bank | `shinkincentral` | [Shinkin Central Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/shinkincentral/) |
| Shoko Chukin Bank | `shokochukin` | [Shoko Chukin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/shokochukin/) |
| Shonai Bank | `shonaibank` | [Shonai exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/shonaibank/) |
| SMBC Trust Bank (PRESTIA) | `prestia` | [PRESTIA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/prestia/) |
| Sony Bank | `sonybank` | [Sony Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/sonybank/) |
| Sugamo Shinkin Bank | `sugamoshinkin` | [Sugamo Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/sugamoshinkin/) |
| Sumitomo Mitsui Banking Corporation | `smbc` | [SMBC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/smbc/) |
| Tama Shinkin Bank | `tamashinkin` | [Tama Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/tamashinkin/) |
| Toho Bank | `tohobank` | [Toho exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/tohobank/) |
| Tokyo Higashi Shinkin Bank | `tokyohigashishinkin` | [Tokyo Higashi Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/tokyohigashishinkin/) |
| Toyota Shinkin Bank | `toyotashinkin` | [Toyota Shinkin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/toyotashinkin/) |
| Tsukuba Bank | `tsukubabank` | [Tsukuba Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/tsukubabank/) |
| UI Bank | `uibank` | [UI Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/uibank/) |
| Yamagata Bank | `yamagatabank` | [Yamagata exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/yamagatabank/) |
| Yamaguchi Bank | `yamaguchibank` | [Yamaguchi Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/yamaguchibank/) |
| Yamanashi Chuo Bank | `yamanashichuo` | [Yamanashi Chuo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/jp/yamanashichuo/) |

</details>

<details>
<summary><b>Kazakhstan</b> (<code>kz</code>, KZT): 10 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Altyn Bank | `altynbank` | [Altyn Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/altynbank/) |
| Bank CenterCredit | `bcckz` | [BCC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/bcckz/) |
| Bank RBK | `bankrbk` | [Bank RBK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/bankrbk/) |
| Bereke Bank | `berekebank` | [Bereke Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/berekebank/) |
| Eurasian Bank | `eubank` | [Eurasian Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/eubank/) |
| Freedom Bank Kazakhstan | `freedomkz` | [Freedom Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/freedomkz/) |
| Halyk Bank | `halyk` | [Halyk exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/halyk/) |
| Home Credit Bank Kazakhstan | `homecreditkz` | [Home Credit exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/homecreditkz/) |
| Nurbank | `nurbank` | [Nurbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/nurbank/) |
| Shinhan Bank Kazakhstan | `shinhankz` | [Shinhan KZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kz/shinhankz/) |

</details>

<details>
<summary><b>Kenya</b> (<code>ke</code>, KES): 11 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of Africa Kenya | `boakenya` | [BOA Kenya exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/boakenya/) |
| Diamond Trust Bank Kenya | `dtbke` | [DTB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/dtbke/) |
| Family Bank | `familybank` | [Family Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/familybank/) |
| Gulf African Bank | `gulfafrican` | [Gulf African Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/gulfafrican/) |
| KCB Bank Kenya | `kcb` | [KCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/kcb/) |
| NCBA Bank Kenya | `ncba` | [NCBA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/ncba/) |
| Prime Bank Kenya | `primebankke` | [Prime Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/primebankke/) |
| SBM Bank Kenya | `sbmke` | [SBM Kenya exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/sbmke/) |
| Sidian Bank | `sidian` | [Sidian Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/sidian/) |
| Stanbic Bank Kenya | `stanbicke` | [Stanbic Kenya exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/stanbicke/) |
| Victoria Commercial Bank | `victoriake` | [Victoria Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ke/victoriake/) |

</details>

<details>
<summary><b>Kosovo</b> (<code>xk</code>, EUR): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banka Ekonomike | `bekonomike` | [Banka Ekonomike exchange rate today](https://allratestoday.com/bank-exchange-rate-api/xk/bekonomike/) |
| Banka për Biznes | `bpbks` | [BPB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/xk/bpbks/) |
| NLB Banka Prishtina | `nlbks` | [NLB Prishtina exchange rate today](https://allratestoday.com/bank-exchange-rate-api/xk/nlbks/) |
| ProCredit Bank Kosovo | `procreditks` | [ProCredit Kosovo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/xk/procreditks/) |
| Raiffeisen Bank Kosovo | `raiffeisenks` | [Raiffeisen Kosovo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/xk/raiffeisenks/) |

</details>

<details>
<summary><b>Kuwait</b> (<code>kw</code>, KWD): 8 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Al Ahli Bank of Kuwait | `abk` | [ABK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kw/abk/) |
| Boubyan Bank | `boubyan` | [Boubyan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kw/boubyan/) |
| Burgan Bank | `burgan` | [Burgan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kw/burgan/) |
| Commercial Bank of Kuwait | `cbkkw` | [CBK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kw/cbkkw/) |
| Gulf Bank | `gulfbank` | [Gulf Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kw/gulfbank/) |
| Kuwait Finance House | `kfh` | [KFH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kw/kfh/) |
| Kuwait International Bank | `kib` | [KIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kw/kib/) |
| National Bank of Kuwait | `nbkkw` | [NBK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kw/nbkkw/) |

</details>

<details>
<summary><b>Kyrgyzstan</b> (<code>kg</code>, KGS): 14 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bai-Tushum Bank | `baitushum` | [Bai-Tushum exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/baitushum/) |
| Bakai Bank | `bakai` | [Bakai Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/bakai/) |
| Bank of Asia | `bankasiakg` | [Bank of Asia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/bankasiakg/) |
| Capital Bank (Kyrgyzstan) | `capitalbankkg` | [Capital Bank KG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/capitalbankkg/) |
| Demir Bank | `demirbank` | [Demir Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/demirbank/) |
| Dos-Credobank | `doscredobank` | [Dos-Credobank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/doscredobank/) |
| Eco Islamic Bank | `eibkg` | [Eco Islamic Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/eibkg/) |
| FINCA Bank Kyrgyzstan | `fincakg` | [FINCA KG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/fincakg/) |
| Kompanion Bank | `kompanion` | [Kompanion exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/kompanion/) |
| KSB Bank | `ksbkg` | [KSB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/ksbkg/) |
| MBANK (Kyrgyzstan) | `mbankkg` | [MBANK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/mbankkg/) |
| Optima Bank | `optimabank` | [Optima Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/optimabank/) |
| RSK Bank (Eldik Bank) | `rskbank` | [RSK Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/rskbank/) |
| Tolubay Bank | `tolubaybank` | [Tolubay exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kg/tolubaybank/) |

</details>

<details>
<summary><b>Laos</b> (<code>la</code>, LAK): 7 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ACLEDA Bank Lao | `acledala` | [ACLEDA Lao exchange rate today](https://allratestoday.com/bank-exchange-rate-api/la/acledala/) |
| APB (Agricultural Promotion Bank) | `apblao` | [APB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/la/apblao/) |
| BCEL (Banque pour le Commerce Extérieur Lao) | `bcel` | [BCEL exchange rate today](https://allratestoday.com/bank-exchange-rate-api/la/bcel/) |
| BIC Bank Lao | `biclao` | [BIC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/la/biclao/) |
| JDB (Joint Development Bank) | `jdblao` | [JDB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/la/jdblao/) |
| KBank Laos (Kasikornthai Bank) | `kbanklao` | [KBank Laos exchange rate today](https://allratestoday.com/bank-exchange-rate-api/la/kbanklao/) |
| Lao-Viet Bank | `laoviet` | [Lao-Viet Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/la/laoviet/) |

</details>

<details>
<summary><b>Latvia</b> (<code>lv</code>, EUR): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BluOr Bank | `bluorbank` | [BluOr Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lv/bluorbank/) |
| Citadele | `citadele` | [Citadele exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lv/citadele/) |
| Industra Bank | `industralv` | [Industra exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lv/industralv/) |
| SEB | `seblv` | [SEB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lv/seblv/) |
| Swedbank | `swedbanklv` | [Swedbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lv/swedbanklv/) |

</details>

<details>
<summary><b>Liechtenstein</b> (<code>li</code>, CHF): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Liechtensteinische Landesbank | `llb` | [LLB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/li/llb/) |
| VP Bank | `vpbankli` | [VP Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/li/vpbankli/) |

</details>

<details>
<summary><b>Lithuania</b> (<code>lt</code>, EUR): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| SEB | `seblt` | [SEB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lt/seblt/) |
| Swedbank | `swedbanklt` | [Swedbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lt/swedbanklt/) |

</details>

<details>
<summary><b>Luxembourg</b> (<code>lu</code>, EUR): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Spuerkeess (BCEE) | `spuerkeess` | [Spuerkeess exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lu/spuerkeess/) |

</details>

<details>
<summary><b>Macau</b> (<code>mo</code>, MOP): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco Comercial de Macau | `bcmmo` | [BCM exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mo/bcmmo/) |
| Luso International Banking | `luso` | [Luso exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mo/luso/) |
| Tai Fung Bank | `taifung` | [Tai Fung exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mo/taifung/) |

</details>

<details>
<summary><b>Madagascar</b> (<code>mg</code>, MGA): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| AccèsBanque Madagascar | `accesbanquemg` | [AccèsBanque exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mg/accesbanquemg/) |

</details>

<details>
<summary><b>Malawi</b> (<code>mw</code>, MWK): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| First Capital Bank Malawi | `firstcapmw` | [First Capital exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mw/firstcapmw/) |
| NBS Bank | `nbsmw` | [NBS Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mw/nbsmw/) |

</details>

<details>
<summary><b>Malaysia</b> (<code>my</code>, MYR): 16 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Al Rajhi Bank Malaysia | `alrajhimy` | [Al Rajhi Bank Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/alrajhimy/) |
| AmBank | `ambank` | [AmBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/ambank/) |
| Bangkok Bank Berhad (Malaysia) | `bblmy` | [Bangkok Bank Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/bblmy/) |
| Bank Muamalat Malaysia | `muamalat` | [Bank Muamalat exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/muamalat/) |
| Bank of China (Malaysia) | `bocmy` | [Bank of China Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/bocmy/) |
| CIMB Bank | `cimb` | [CIMB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/cimb/) |
| Hong Leong Bank | `hlbmy` | [Hong Leong Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/hlbmy/) |
| HSBC Malaysia | `hsbcmy` | [HSBC Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/hsbcmy/) |
| ICBC (Malaysia) | `icbcmy` | [ICBC Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/icbcmy/) |
| Kuwait Finance House (Malaysia) | `kfhmy` | [KFH Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/kfhmy/) |
| Maybank | `maybankmy` | [Maybank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/maybankmy/) |
| Public Bank | `publicbank` | [Public Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/publicbank/) |
| RHB Bank | `rhb` | [RHB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/rhb/) |
| SMBC Malaysia (Sumitomo Mitsui Banking Corporation Malaysia) | `smbcmy` | [SMBC Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/smbcmy/) |
| Standard Chartered Malaysia | `scmy` | [Standard Chartered Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/scmy/) |
| UOB Malaysia | `uobmy` | [UOB Malaysia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/my/uobmy/) |

</details>

<details>
<summary><b>Maldives</b> (<code>mv</code>, MVR): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| HBL Maldives | `hblmv` | [HBL Maldives exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mv/hblmv/) |
| Maldives Islamic Bank | `mib` | [Maldives Islamic Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mv/mib/) |
| SBI Maldives | `sbimv` | [SBI Maldives exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mv/sbimv/) |

</details>

<details>
<summary><b>Malta</b> (<code>mt</code>, EUR): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| HSBC Bank Malta | `hsbcmt` | [HSBC Malta exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mt/hsbcmt/) |
| Lombard Bank Malta | `lombardmt` | [Lombard exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mt/lombardmt/) |

</details>

<details>
<summary><b>Mauritius</b> (<code>mu</code>, MUR): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ABC Banking Corporation | `abcmu` | [ABC Banking exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mu/abcmu/) |
| AfrAsia Bank | `afrasia` | [AfrAsia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mu/afrasia/) |
| Bank One | `bankonemu` | [Bank One exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mu/bankonemu/) |
| MauBank | `maubank` | [MauBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mu/maubank/) |
| MCB (Mauritius Commercial Bank) | `mcbmu` | [MCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mu/mcbmu/) |

</details>

<details>
<summary><b>Mexico</b> (<code>mx</code>, MXN): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banca Afirme | `afirme` | [Afirme exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mx/afirme/) |
| Banco Azteca | `azteca` | [Banco Azteca exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mx/azteca/) |
| Banco Monex | `monex` | [Monex exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mx/monex/) |
| BBVA México | `bbvamx` | [BBVA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mx/bbvamx/) |
| Scotiabank México | `scotiamx` | [Scotiabank MX exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mx/scotiamx/) |

</details>

<details>
<summary><b>Moldova</b> (<code>md</code>, MDL): 8 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Comerțbank | `comertbank` | [Comerțbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/md/comertbank/) |
| EuroCreditBank | `eurocreditbank` | [EuroCreditBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/md/eurocreditbank/) |
| FinComBank | `fincombank` | [FinComBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/md/fincombank/) |
| maib | `maib` | [maib exchange rate today](https://allratestoday.com/bank-exchange-rate-api/md/maib/) |
| Moldindconbank | `micb` | [Moldindconbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/md/micb/) |
| OTP Bank Moldova | `otpmd` | [OTP Moldova exchange rate today](https://allratestoday.com/bank-exchange-rate-api/md/otpmd/) |
| ProCredit Bank Moldova | `procreditmd` | [ProCredit MD exchange rate today](https://allratestoday.com/bank-exchange-rate-api/md/procreditmd/) |
| Victoriabank | `victoriabank` | [Victoriabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/md/victoriabank/) |

</details>

<details>
<summary><b>Mongolia</b> (<code>mn</code>, MNT): 8 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bogd Bank | `bogdbank` | [Bogd Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mn/bogdbank/) |
| Chinggis Khaan Bank | `ckbank` | [CK Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mn/ckbank/) |
| Golomt Bank | `golomt` | [Golomt Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mn/golomt/) |
| Khan Bank | `khanbank` | [Khan Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mn/khanbank/) |
| State Bank of Mongolia | `statebankmn` | [State Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mn/statebankmn/) |
| Trade and Development Bank of Mongolia | `tdbm` | [TDB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mn/tdbm/) |
| Trans Bank | `transbankmn` | [Trans Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mn/transbankmn/) |
| XacBank | `xacbank` | [XacBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mn/xacbank/) |

</details>

<details>
<summary><b>Montenegro</b> (<code>me</code>, EUR): 8 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Adriatic Bank (Montenegro) | `adriaticme` | [Adriatic Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/me/adriaticme/) |
| Crnogorska komercijalna banka | `ckb` | [CKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/me/ckb/) |
| Erste Bank Montenegro | `ersteme` | [Erste Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/me/ersteme/) |
| Hipotekarna banka | `hipotekarna` | [Hipotekarna banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/me/hipotekarna/) |
| Lovćen banka | `lovcenbanka` | [Lovćen banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/me/lovcenbanka/) |
| NLB Banka Podgorica | `nlbme` | [NLB Podgorica exchange rate today](https://allratestoday.com/bank-exchange-rate-api/me/nlbme/) |
| Prva banka Crne Gore | `prvabankacg` | [Prva banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/me/prvabankacg/) |
| Zapad banka | `zapadbanka` | [Zapad banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/me/zapadbanka/) |

</details>

<details>
<summary><b>Mozambique</b> (<code>mz</code>, MZN): 5 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Absa Bank Moçambique | `absamz` | [Absa Mozambique exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mz/absamz/) |
| BCI (Banco Comercial e de Investimentos) | `bcimz` | [BCI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mz/bcimz/) |
| First Capital Bank Mozambique | `firstcapitalmz` | [First Capital Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mz/firstcapitalmz/) |
| Millennium bim | `bimmz` | [Millennium bim exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mz/bimmz/) |
| Nedbank Moçambique | `nedbankmz` | [Nedbank Mozambique exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mz/nedbankmz/) |

</details>

<details>
<summary><b>Namibia</b> (<code>na</code>, NAD): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| First National Bank Namibia | `fnbna` | [FNB Namibia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/na/fnbna/) |

</details>

<details>
<summary><b>Nepal</b> (<code>np</code>, NPR): 10 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Everest Bank | `everest` | [Everest Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/everest/) |
| Garima Bikas Bank | `garima` | [Garima Bikas Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/garima/) |
| Laxmi Sunrise Bank | `laxmisunrise` | [Laxmi Sunrise exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/laxmisunrise/) |
| Machhapuchchhre Bank | `machbank` | [Machhapuchchhre Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/machbank/) |
| Mahalaxmi Bikas Bank | `mahalaxmi` | [Mahalaxmi Bikas Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/mahalaxmi/) |
| Muktinath Bikas Bank | `muktinath` | [Muktinath Bikas Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/muktinath/) |
| Nabil Bank | `nabil` | [Nabil Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/nabil/) |
| NMB Bank | `nmbnp` | [NMB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/nmbnp/) |
| Prime Commercial Bank | `primenp` | [Prime Commercial Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/primenp/) |
| Rastriya Banijya Bank | `rbbnp` | [RBB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/np/rbbnp/) |

</details>

<details>
<summary><b>Netherlands</b> (<code>nl</code>, EUR): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ABN AMRO | `abnamro` | [ABN AMRO exchange rate today](https://allratestoday.com/bank-exchange-rate-api/nl/abnamro/) |
| SNS (de Volksbank) | `snsbank` | [SNS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/nl/snsbank/) |

</details>

<details>
<summary><b>New Zealand</b> (<code>nz</code>, NZD): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ANZ Bank New Zealand | `anznz` | [ANZ NZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/nz/anznz/) |
| ASB Bank | `asb` | [ASB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/nz/asb/) |
| Bank of New Zealand | `bnz` | [BNZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/nz/bnz/) |

</details>

<details>
<summary><b>Nicaragua</b> (<code>ni</code>, NIO): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Avanz | `avanzni` | [Avanz exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ni/avanzni/) |
| Banco Ficohsa Nicaragua | `ficohsani` | [Ficohsa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ni/ficohsani/) |
| Banco LAFISE Bancentro (Nicaragua) | `lafiseni` | [LAFISE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ni/lafiseni/) |
| Banpro Grupo Promerica | `banproni` | [Banpro exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ni/banproni/) |

</details>

<details>
<summary><b>Nigeria</b> (<code>ng</code>, NGN): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Stanbic IBTC Bank | `stanbicibtc` | [Stanbic IBTC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ng/stanbicibtc/) |

</details>

<details>
<summary><b>North Macedonia</b> (<code>mk</code>, MKD): 7 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Halkbank AD Skopje | `halkbankmk` | [Halkbank Skopje exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mk/halkbankmk/) |
| Komercijalna banka | `kbmk` | [Komercijalna exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mk/kbmk/) |
| NLB Banka Skopje | `nlbmk` | [NLB Skopje exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mk/nlbmk/) |
| ProCredit Bank North Macedonia | `procreditmk` | [ProCredit MK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mk/procreditmk/) |
| Sparkasse Bank Makedonija | `sparkassemk` | [Sparkasse MK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mk/sparkassemk/) |
| Stopanska banka | `stopanska` | [Stopanska exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mk/stopanska/) |
| TTK Banka | `ttk` | [TTK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/mk/ttk/) |

</details>

<details>
<summary><b>Norway</b> (<code>no</code>, NOK): 14 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BNP Paribas Norway | `bnpno` | [BNP Paribas NO exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/bnpno/) |
| DNB | `dnbno` | [DNB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/dnbno/) |
| FOREX Bank | `forexno` | [FOREX Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/forexno/) |
| Nordea | `nordeano` | [Nordea exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/nordeano/) |
| SpareBank 1 Gudbrandsdal | `sb1gudbrandsdal` | [SpareBank 1 Gudbrandsdal exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1gudbrandsdal/) |
| SpareBank 1 Hallingdal Valdres | `sb1hallingdal` | [SpareBank 1 Hallingdal Valdres exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1hallingdal/) |
| SpareBank 1 Helgeland | `sb1helgeland` | [SpareBank 1 Helgeland exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1helgeland/) |
| SpareBank 1 Nord-Norge | `sb1nordnorge` | [SpareBank 1 Nord-Norge exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1nordnorge/) |
| SpareBank 1 Nordmøre | `sb1nordmore` | [SpareBank 1 Nordmøre exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1nordmore/) |
| SpareBank 1 Østfold Akershus | `sb1ostfoldakershus` | [SpareBank 1 Østfold Akershus exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1ostfoldakershus/) |
| SpareBank 1 Østlandet | `sb1ostlandet` | [SpareBank 1 Østlandet exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1ostlandet/) |
| SpareBank 1 Ringerike Hadeland | `sb1ringerike` | [SpareBank 1 Ringerike Hadeland exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1ringerike/) |
| SpareBank 1 SMN | `sb1smn` | [SpareBank 1 SMN exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1smn/) |
| SpareBank 1 Sør-Norge | `sb1sornorge` | [SpareBank 1 Sør-Norge exchange rate today](https://allratestoday.com/bank-exchange-rate-api/no/sb1sornorge/) |

</details>

<details>
<summary><b>Oman</b> (<code>om</code>, OMR): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank Muscat | `bankmuscat` | [Bank Muscat exchange rate today](https://allratestoday.com/bank-exchange-rate-api/om/bankmuscat/) |
| First Abu Dhabi Bank Oman | `fabom` | [FAB Oman exchange rate today](https://allratestoday.com/bank-exchange-rate-api/om/fabom/) |
| National Bank of Oman | `nbo` | [NBO exchange rate today](https://allratestoday.com/bank-exchange-rate-api/om/nbo/) |
| Oman Arab Bank | `oab` | [Oman Arab Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/om/oab/) |

</details>

<details>
<summary><b>Pakistan</b> (<code>pk</code>, PKR): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank Makramah | `makramah` | [Bank Makramah exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pk/makramah/) |
| Habib Metropolitan Bank | `habibmetro` | [HabibMetro exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pk/habibmetro/) |
| National Bank of Pakistan | `nbppk` | [NBP exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pk/nbppk/) |
| United Bank Limited | `ubl` | [UBL exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pk/ubl/) |

</details>

<details>
<summary><b>Palestine</b> (<code>ps</code>, ILS): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Palestine Islamic Bank | `pibps` | [Palestine Islamic Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ps/pibps/) |
| Safa Bank | `safaps` | [Safa Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ps/safaps/) |

</details>

<details>
<summary><b>Papua New Guinea</b> (<code>pg</code>, PGK): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BSP (Bank South Pacific) | `bsppg` | [BSP exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pg/bsppg/) |
| Kina Bank | `kinabank` | [Kina Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pg/kinabank/) |

</details>

<details>
<summary><b>Paraguay</b> (<code>py</code>, PYG): 6 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco Atlas | `atlaspy` | [Atlas exchange rate today](https://allratestoday.com/bank-exchange-rate-api/py/atlaspy/) |
| Banco Basa | `basapy` | [Basa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/py/basapy/) |
| Banco Familiar | `familiarpy` | [Familiar exchange rate today](https://allratestoday.com/bank-exchange-rate-api/py/familiarpy/) |
| Banco GNB Paraguay | `gnbpy` | [GNB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/py/gnbpy/) |
| Solar Banco | `solarpy` | [Solar exchange rate today](https://allratestoday.com/bank-exchange-rate-api/py/solarpy/) |
| ueno bank | `uenopy` | [ueno exchange rate today](https://allratestoday.com/bank-exchange-rate-api/py/uenopy/) |

</details>

<details>
<summary><b>Philippines</b> (<code>ph</code>, PHP): 10 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Asia United Bank | `aub` | [AUB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/aub/) |
| Bank of Commerce | `bankcom` | [Bank of Commerce exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/bankcom/) |
| Bank of the Philippine Islands | `bpi` | [BPI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/bpi/) |
| China Bank | `chinabank` | [Chinabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/chinabank/) |
| China Bank Savings | `chinabanksavings` | [China Bank Savings exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/chinabanksavings/) |
| EastWest Bank | `eastwest` | [EastWest exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/eastwest/) |
| HSBC Philippines | `hsbcph` | [HSBC Philippines exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/hsbcph/) |
| Metrobank | `metrobank` | [Metrobank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/metrobank/) |
| Philippine Business Bank | `pbbph` | [PBB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/pbbph/) |
| Philippine Savings Bank | `psbank` | [PSBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ph/psbank/) |

</details>

<details>
<summary><b>Poland</b> (<code>pl</code>, PLN): 38 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Alior Bank | `alior` | [Alior exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/alior/) |
| Auret Bank Spółdzielczy | `auretbank` | [Auret Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/auretbank/) |
| Bank Millennium | `millenniumpl` | [Millennium exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/millenniumpl/) |
| Bank Pekao | `pekao` | [Pekao exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/pekao/) |
| Bank Pocztowy | `pocztowy` | [Pocztowy exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/pocztowy/) |
| Bank Polskiej Spółdzielczości (Bank BPS) | `bankbps` | [Bank BPS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bankbps/) |
| Bank Spółdzielczy Rzemiosła w Krakowie | `bsrkrakow` | [BSR Kraków exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsrkrakow/) |
| Bank Spółdzielczy w Andrespolu | `bsandrespol` | [BS Andrespol exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsandrespol/) |
| Bank Spółdzielczy w Brodnicy | `bsbrodnica` | [BS Brodnica exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsbrodnica/) |
| Bank Spółdzielczy w Czarnkowie | `bsczarnkow` | [BS Czarnków exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsczarnkow/) |
| Bank Spółdzielczy w Dąbrowie Tarnowskiej | `bsdabrowatarn` | [BS Dąbrowa Tarnowska exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsdabrowatarn/) |
| Bank Spółdzielczy w Iłży | `bsilza` | [BS Iłża exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsilza/) |
| Bank Spółdzielczy w Łańcucie | `bslancut` | [BS Łańcut exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bslancut/) |
| Bank Spółdzielczy w Lubartowie | `bslubartow` | [BS Lubartów exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bslubartow/) |
| Bank Spółdzielczy w Ostrowi Mazowieckiej | `bsostrowmaz` | [BS Ostrów Mazowiecka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsostrowmaz/) |
| Bank Spółdzielczy w Pucku | `bspuck` | [BS Puck exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bspuck/) |
| Bank Spółdzielczy w Skierniewicach | `bsskierniewice` | [BS Skierniewice exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsskierniewice/) |
| Bank Spółdzielczy w Staszowie | `bsstaszow` | [BS Staszów exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsstaszow/) |
| Bank Spółdzielczy w Szczytnie | `bsszczytno` | [BS Szczytno exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsszczytno/) |
| BNP Paribas Bank Polska | `bnppl` | [BNP Paribas exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bnppl/) |
| Citi Handlowy | `citihandlowy` | [Citi Handlowy exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/citihandlowy/) |
| Crédit Agricole Bank Polska | `capl` | [Crédit Agricole exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/capl/) |
| Erste Bank Polska (formerly Santander Bank Polska) | `erstepl` | [Erste Bank Polska exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/erstepl/) |
| HEXA Bank Spółdzielczy | `hexabank` | [HEXA Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/hexabank/) |
| InoBank | `inobank` | [InoBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/inobank/) |
| Krakowski Bank Spółdzielczy | `krakowskibs` | [Krakowski BS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/krakowskibs/) |
| Łącki Bank Spółdzielczy | `bslacko` | [Łącki BS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bslacko/) |
| mBank | `mbank` | [mBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/mbank/) |
| Międzypowiatowy Bank Spółdzielczy w Myszkowie | `bsmyszkow` | [MBS Myszków exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/bsmyszkow/) |
| Morąsko-Zalewski Bank Spółdzielczy | `mzbs` | [Morąsko-Zalewski BS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/mzbs/) |
| PKO Bank Polski | `pkobp` | [PKO BP exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/pkobp/) |
| Raiffeisen Bank International (Poland branch) | `raiffeisenpl` | [RBI Poland exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/raiffeisenpl/) |
| SAN Bank Spółdzielczy | `sanbank` | [SAN Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/sanbank/) |
| SBR Bank (Spółdzielczy Bank Rozwoju) | `sbrbank` | [SBR Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/sbrbank/) |
| SGB-Bank | `sgbbank` | [SGB-Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/sgbbank/) |
| Spółdzielczy Bank Ludowy w Zakrzewie | `sblzakrzewo` | [SBL Zakrzewo exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/sblzakrzewo/) |
| Toyota Bank Polska | `toyotabank` | [Toyota Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/toyotabank/) |
| VeloBank | `velobank` | [VeloBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pl/velobank/) |

</details>

<details>
<summary><b>Portugal</b> (<code>pt</code>, EUR): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco BAI Europa | `baieuropa` | [BAI Europa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pt/baieuropa/) |
| Banco BPI | `bpipt` | [BPI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/pt/bpipt/) |

</details>

<details>
<summary><b>Qatar</b> (<code>qa</code>, QAR): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Commercial Bank of Qatar | `cbq` | [CBQ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/qa/cbq/) |
| Masraf Al Rayan | `alrayan` | [Al Rayan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/qa/alrayan/) |
| Qatar Islamic Bank | `qib` | [QIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/qa/qib/) |
| QIIB (Qatar International Islamic Bank) | `qiib` | [QIIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/qa/qiib/) |

</details>

<details>
<summary><b>Romania</b> (<code>ro</code>, RON): 11 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banca Comercială Română | `bcr` | [BCR exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/bcr/) |
| BRD - Groupe Société Générale | `brd` | [BRD exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/brd/) |
| CEC Bank | `cec` | [CEC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/cec/) |
| Exim Banca Românească | `eximbankro` | [Exim Banca Românească exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/eximbankro/) |
| ING Bank România | `ingro` | [ING Romania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/ingro/) |
| Intesa Sanpaolo Bank România | `intesaro` | [Intesa RO exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/intesaro/) |
| Libra Internet Bank | `librabank` | [Libra exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/librabank/) |
| Nexent Bank | `nexentbank` | [Nexent exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/nexentbank/) |
| Patria Bank | `patriabank` | [Patria exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/patriabank/) |
| ProCredit Bank România | `procreditro` | [ProCredit RO exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/procreditro/) |
| UniCredit Bank România | `unicreditro` | [UniCredit Romania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ro/unicreditro/) |

</details>

<details>
<summary><b>Russia</b> (<code>ru</code>, RUB): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Gazprombank | `gazprombank` | [Gazprombank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ru/gazprombank/) |
| Raiffeisenbank Russia | `raiffeisenru` | [Raiffeisenbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ru/raiffeisenru/) |
| VTB | `vtb` | [VTB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ru/vtb/) |

</details>

<details>
<summary><b>Rwanda</b> (<code>rw</code>, RWF): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Access Bank Rwanda | `accessrw` | [Access Rwanda exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rw/accessrw/) |

</details>

<details>
<summary><b>Serbia</b> (<code>rs</code>, RSD): 15 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| 3 Banka | `trecabankars` | [3 Banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/trecabankars/) |
| Addiko Bank Serbia | `addikors` | [Addiko RS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/addikors/) |
| Adriatic Bank | `adriaticrs` | [Adriatic Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/adriaticrs/) |
| AIK Banka | `aikbank` | [AIK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/aikbank/) |
| API Bank | `apibankrs` | [API Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/apibankrs/) |
| Banca Intesa (Serbia) | `intesars` | [Banca Intesa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/intesars/) |
| Banka Poštanska štedionica | `postanska` | [Poštanska štedionica exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/postanska/) |
| Erste Bank Serbia | `ersters` | [Erste Srbija exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/ersters/) |
| Halkbank Serbia | `halkbankrs` | [Halkbank RS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/halkbankrs/) |
| NLB Komercijalna banka | `nlbkb` | [NLB Komercijalna exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/nlbkb/) |
| OTP banka Srbija | `otprs` | [OTP Srbija exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/otprs/) |
| ProCredit Bank Serbia | `procreditrs` | [ProCredit RS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/procreditrs/) |
| Raiffeisen Bank Serbia | `raiffeisenrs` | [Raiffeisen RS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/raiffeisenrs/) |
| UniCredit Bank Serbia | `unicreditrs` | [UniCredit RS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/unicreditrs/) |
| Yettel Bank | `yettelrs` | [Yettel Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/rs/yettelrs/) |

</details>

<details>
<summary><b>Seychelles</b> (<code>sc</code>, SCR): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Absa Bank (Seychelles) | `absasc` | [Absa Seychelles exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sc/absasc/) |

</details>

<details>
<summary><b>Singapore</b> (<code>sg</code>, SGD): 10 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of China Singapore | `bocsg` | [BOC Singapore exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/bocsg/) |
| CIMB Bank Singapore | `cimbsg` | [CIMB Singapore exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/cimbsg/) |
| DBS Bank | `dbs` | [DBS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/dbs/) |
| HSBC Singapore | `hsbcsg` | [HSBC SG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/hsbcsg/) |
| ICBC Singapore | `icbcsg` | [ICBC SG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/icbcsg/) |
| Maybank Singapore | `maybanksg` | [Maybank SG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/maybanksg/) |
| OCBC | `ocbc` | [OCBC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/ocbc/) |
| RHB Singapore | `rhbsg` | [RHB SG exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/rhbsg/) |
| State Bank of India Singapore | `sbisg` | [SBI Singapore exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/sbisg/) |
| United Overseas Bank | `uob` | [UOB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sg/uob/) |

</details>

<details>
<summary><b>Slovakia</b> (<code>sk</code>, EUR): 9 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ČSOB (Slovakia) | `csobsk` | [ČSOB SK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/csobsk/) |
| Fio banka (Slovakia) | `fiosk` | [Fio SK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/fiosk/) |
| J&T Banka (Slovakia) | `jtbankask` | [J&T Banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/jtbankask/) |
| mBank (Slovakia) | `mbanksk` | [mBank SK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/mbanksk/) |
| Penta Bank | `pentabank` | [Penta Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/pentabank/) |
| Prima banka Slovensko | `primabanka` | [Prima banka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/primabanka/) |
| Slovenská sporiteľňa | `slsp` | [Slovenská sporiteľňa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/slsp/) |
| UniCredit Bank (Slovakia) | `unicreditsk` | [UniCredit SK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/unicreditsk/) |
| VÚB banka | `vub` | [VÚB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sk/vub/) |

</details>

<details>
<summary><b>Slovenia</b> (<code>si</code>, EUR): 6 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Delavska hranilnica | `delavska` | [DH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/si/delavska/) |
| Hranilnica LON | `lonsi` | [Hranilnica LON exchange rate today](https://allratestoday.com/bank-exchange-rate-api/si/lonsi/) |
| Intesa Sanpaolo Bank (Slovenia) | `intesasi` | [Intesa SI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/si/intesasi/) |
| NLB | `nlb` | [NLB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/si/nlb/) |
| OTP banka (Slovenia) | `otpsi` | [OTP SI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/si/otpsi/) |
| UniCredit Banka Slovenija | `unicreditsi` | [UniCredit SI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/si/unicreditsi/) |

</details>

<details>
<summary><b>South Africa</b> (<code>za</code>, ZAR): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Absa Bank | `absa` | [Absa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/za/absa/) |
| Nedbank | `nedbank` | [Nedbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/za/nedbank/) |
| Standard Bank | `standardbank` | [Standard Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/za/standardbank/) |

</details>

<details>
<summary><b>South Korea</b> (<code>kr</code>, KRW): 11 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BNK Busan Bank | `busanbank` | [Busan Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/busanbank/) |
| BNK Kyongnam Bank | `knbank` | [Kyongnam Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/knbank/) |
| Citibank Korea | `citikr` | [Citibank Korea exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/citikr/) |
| Hana Bank | `hana` | [Hana exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/hana/) |
| IBK Industrial Bank of Korea | `ibk` | [IBK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/ibk/) |
| Jeonbuk Bank | `jbbank` | [Jeonbuk Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/jbbank/) |
| KB Kookmin Bank | `kbstar` | [KB Kookmin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/kbstar/) |
| Kwangju Bank | `kjbank` | [Kwangju Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/kjbank/) |
| SC First Bank | `sckr` | [SC First Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/sckr/) |
| Suhyup Bank | `suhyup` | [Suhyup exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/suhyup/) |
| Woori Bank | `woori` | [Woori exchange rate today](https://allratestoday.com/bank-exchange-rate-api/kr/woori/) |

</details>

<details>
<summary><b>Spain</b> (<code>es</code>, EUR): 39 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Arquia Banca | `arquia` | [Arquia Banca exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/arquia/) |
| Banca March | `bancamarch` | [Banca March exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/bancamarch/) |
| Banco Cooperativo Español | `bancocooperativo` | [Banco Cooperativo Español exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/bancocooperativo/) |
| Banco Pichincha España | `pichinchaes` | [Banco Pichincha España exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/pichinchaes/) |
| Banco Santander (Spain) | `santanderes` | [Santander ES exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/santanderes/) |
| Bankinter | `bankinter` | [Bankinter exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/bankinter/) |
| Caixa Popular | `caixapopular` | [Caixa Popular exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/caixapopular/) |
| Caixa Rural Albal | `cralbal` | [Caixa Rural Albal exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/cralbal/) |
| Caixa Rural Algemesí | `caixalgemesi` | [Caixa Rural Algemesí exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/caixalgemesi/) |
| Caixa Rural Almassora | `caixalmassora` | [Caixa Rural Almassora exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/caixalmassora/) |
| Caixa Rural Benicarló | `caixabenicarlo` | [Caixa Rural Benicarló exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/caixabenicarlo/) |
| Caixa Rural de Onda | `caixaonda` | [Caixa Rural de Onda exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/caixaonda/) |
| Caixa Rural Galega | `caixaruralgalega` | [Caixa Rural Galega exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/caixaruralgalega/) |
| Caixa Rural L’Alcúdia | `cralcudia` | [Caixa Rural L’Alcúdia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/cralcudia/) |
| Caixa Rural Vinaròs | `caixavinaros` | [Caixa Rural Vinaròs exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/caixavinaros/) |
| CaixaBank | `caixabank` | [CaixaBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/caixabank/) |
| Caja de Ingenieros | `cajaingenieros` | [Caja de Ingenieros exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/cajaingenieros/) |
| Caja Rural Central | `crcentral` | [CR Central exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crcentral/) |
| Caja Rural de Aragón | `craragon` | [CR Aragón exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/craragon/) |
| Caja Rural de Asturias | `crasturias` | [CR Asturias exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crasturias/) |
| Caja Rural de Extremadura | `crextremadura` | [CR Extremadura exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crextremadura/) |
| Caja Rural de Jaén | `crjaen` | [CR Jaén exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crjaen/) |
| Caja Rural de Navarra | `crnavarra` | [CR Navarra exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crnavarra/) |
| Caja Rural de Soria | `crsoria` | [CR Soria exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crsoria/) |
| Caja Rural de Teruel | `crteruel` | [CR Teruel exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crteruel/) |
| Caja Rural de Zamora | `crzamora` | [CR Zamora exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crzamora/) |
| Caja Rural del Sur | `crdelsur` | [CR del Sur exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crdelsur/) |
| Caja Rural Granada | `crgranada` | [CR Granada exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/crgranada/) |
| Cajamar Caja Rural | `cajamar` | [Cajamar exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/cajamar/) |
| Cajasiete Caja Rural | `cajasiete` | [Cajasiete Caja Rural exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/cajasiete/) |
| Cajaviva Caja Rural | `cajaviva` | [Cajaviva Caja Rural exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/cajaviva/) |
| CBNK Banco de Colectivos | `cbnk` | [CBNK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/cbnk/) |
| Colonya, Caixa d’Estalvis de Pollença | `colonya` | [Colonya exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/colonya/) |
| Deutsche Bank España | `deutschebankes` | [Deutsche Bank ES exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/deutschebankes/) |
| Eurocaja Rural | `eurocajarural` | [Eurocaja Rural exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/eurocajarural/) |
| Globalcaja | `globalcaja` | [Globalcaja exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/globalcaja/) |
| Kutxabank | `kutxabank` | [Kutxabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/kutxabank/) |
| Ruralnostra | `ruralnostra` | [Ruralnostra exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/ruralnostra/) |
| Unicaja | `unicaja` | [Unicaja exchange rate today](https://allratestoday.com/bank-exchange-rate-api/es/unicaja/) |

</details>

<details>
<summary><b>Sri Lanka</b> (<code>lk</code>, LKR): 13 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Amana Bank PLC | `amana` | [Amana Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/amana/) |
| Cargills Bank PLC | `cargills` | [Cargills Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/cargills/) |
| Commercial Bank of Ceylon | `combank` | [ComBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/combank/) |
| Deutsche Bank Sri Lanka | `deutschelk` | [Deutsche Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/deutschelk/) |
| DFCC Bank PLC | `dfcc` | [DFCC Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/dfcc/) |
| Hatton National Bank | `hnb` | [HNB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/hnb/) |
| HSBC Sri Lanka | `hsbclk` | [HSBC Sri Lanka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/hsbclk/) |
| National Development Bank | `ndb` | [NDB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/ndb/) |
| Nations Trust Bank | `ntb` | [Nations Trust exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/ntb/) |
| Pan Asia Bank | `panasia` | [Pan Asia Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/panasia/) |
| People’s Bank | `peoples` | [People’s Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/peoples/) |
| Sampath Bank | `sampath` | [Sampath exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/sampath/) |
| Seylan Bank | `seylan` | [Seylan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/lk/seylan/) |

</details>

<details>
<summary><b>Suriname</b> (<code>sr</code>, SRD): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Finabank | `finabank` | [Finabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sr/finabank/) |
| Hakrinbank | `hakrinbank` | [Hakrinbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sr/hakrinbank/) |
| Republic Bank (Suriname) | `republicsr` | [Republic Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/sr/republicsr/) |

</details>

<details>
<summary><b>Sweden</b> (<code>se</code>, SEK): 6 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| BNP Paribas Sweden | `bnpse` | [BNP Paribas SE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/se/bnpse/) |
| Danske Bank | `danskese` | [Danske Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/se/danskese/) |
| FOREX Bank | `forexse` | [FOREX Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/se/forexse/) |
| Nordea | `nordease` | [Nordea exchange rate today](https://allratestoday.com/bank-exchange-rate-api/se/nordease/) |
| SEB | `seb` | [SEB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/se/seb/) |
| Swedbank | `swedbank` | [Swedbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/se/swedbank/) |

</details>

<details>
<summary><b>Switzerland</b> (<code>ch</code>, CHF): 21 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Aargauische Kantonalbank | `akb` | [AKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/akb/) |
| Bank Avera | `bankavera` | [Bank Avera exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/bankavera/) |
| Bank EKI | `bankeki` | [Bank EKI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/bankeki/) |
| Bank SLM | `bankslm` | [Bank SLM exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/bankslm/) |
| Banque Cantonale de Fribourg | `bcf` | [BCF exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/bcf/) |
| Banque Cantonale Neuchâteloise | `bcneuchatel` | [BCN exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/bcneuchatel/) |
| Banque Cantonale Vaudoise | `bcvaud` | [BCV exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/bcvaud/) |
| Berner Kantonalbank | `bekb` | [BEKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/bekb/) |
| BNP Paribas (Suisse) | `bnpch` | [BNP Paribas CH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/bnpch/) |
| Ersparniskasse Rüeggisberg | `ekrueggisberg` | [EKR exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/ekrueggisberg/) |
| Graubündner Kantonalbank | `gkb` | [GKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/gkb/) |
| LLB Schweiz | `llbch` | [LLB Schweiz exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/llbch/) |
| Migros Bank | `migrosbank` | [Migros Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/migrosbank/) |
| Nidwaldner Kantonalbank | `nkb` | [NKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/nkb/) |
| PostFinance | `postfinance` | [PostFinance exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/postfinance/) |
| Raiffeisen Schweiz | `raiffeisench` | [Raiffeisen exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/raiffeisench/) |
| Schwyzer Kantonalbank | `szkb` | [SZKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/szkb/) |
| St.Galler Kantonalbank | `sgkb` | [SGKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/sgkb/) |
| Thurgauer Kantonalbank | `tkb` | [TKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/tkb/) |
| Zuger Kantonalbank | `zugerkb` | [Zuger KB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/zugerkb/) |
| Zürcher Kantonalbank | `zkb` | [ZKB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ch/zkb/) |

</details>

<details>
<summary><b>Taiwan</b> (<code>tw</code>, TWD): 29 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of Panhsin | `panhsin` | [Panhsin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/panhsin/) |
| Bank SinoPac | `sinopac` | [SinoPac exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/sinopac/) |
| Cathay United Bank | `cathaybk` | [Cathay United exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/cathaybk/) |
| Chang Hwa Bank | `chb` | [Chang Hwa exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/chb/) |
| DBS Bank (Taiwan) | `dbstw` | [DBS Taiwan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/dbstw/) |
| E.SUN Bank | `esun` | [E.SUN exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/esun/) |
| EnTie Commercial Bank | `entiebank` | [EnTie exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/entiebank/) |
| Far Eastern International Bank | `feib` | [Far Eastern exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/feib/) |
| First Commercial Bank | `firstbank` | [First Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/firstbank/) |
| HSBC Bank (Taiwan) | `hsbctw` | [HSBC Taiwan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/hsbctw/) |
| Hua Nan Commercial Bank | `hncb` | [Hua Nan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/hncb/) |
| Hwatai Bank | `hwatai` | [Hwatai exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/hwatai/) |
| KGI Bank | `kgibank` | [KGI exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/kgibank/) |
| King’s Town Bank | `kingstown` | [King’s Town exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/kingstown/) |
| Land Bank of Taiwan | `landbank` | [Land Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/landbank/) |
| Mega International Commercial Bank | `megabank` | [Mega Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/megabank/) |
| Next Bank | `nextbank` | [Next Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/nextbank/) |
| O-Bank | `obank` | [O-Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/obank/) |
| Shanghai Commercial & Savings Bank | `scsb` | [SCSB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/scsb/) |
| Shin Kong Bank | `skbank` | [Shin Kong exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/skbank/) |
| Standard Chartered Bank (Taiwan) | `sctw` | [Standard Chartered Taiwan exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/sctw/) |
| Sunny Bank | `sunnybank` | [Sunny Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/sunnybank/) |
| Taipei Fubon Bank | `fubon` | [Taipei Fubon exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/fubon/) |
| Taipei Star Bank | `taipeistar` | [Taipei Star exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/taipeistar/) |
| Taishin International Bank | `taishin` | [Taishin exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/taishin/) |
| Taiwan Business Bank | `tbb` | [TBB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/tbb/) |
| Taiwan Cooperative Bank | `tcb` | [TCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/tcb/) |
| Union Bank of Taiwan | `ubot` | [Union Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/ubot/) |
| Yuanta Commercial Bank | `yuanta` | [Yuanta exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tw/yuanta/) |

</details>

<details>
<summary><b>Tajikistan</b> (<code>tj</code>, TJS): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Amonatbonk | `amonatbonk` | [Amonatbonk exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tj/amonatbonk/) |
| Eskhata Bank | `eskhata` | [Eskhata exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tj/eskhata/) |
| Spitamen Bank | `spitamen` | [Spitamen Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tj/spitamen/) |

</details>

<details>
<summary><b>Tanzania</b> (<code>tz</code>, TZS): 14 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Absa Bank Tanzania | `absatz` | [Absa Tanzania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/absatz/) |
| Azania Bank | `azania` | [Azania Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/azania/) |
| Bank of Baroda (Tanzania) | `barodatz` | [Baroda Tanzania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/barodatz/) |
| CRDB Bank | `crdb` | [CRDB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/crdb/) |
| DCB Commercial Bank | `dcbtz` | [DCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/dcbtz/) |
| Exim Bank Tanzania | `eximtz` | [Exim Tanzania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/eximtz/) |
| KCB Bank Tanzania | `kcbtz` | [KCB Tanzania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/kcbtz/) |
| Mkombozi Commercial Bank | `mkombozi` | [Mkombozi exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/mkombozi/) |
| Mwanga Hakika Bank | `mhbtz` | [Mwanga Hakika exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/mhbtz/) |
| National Bank of Commerce (Tanzania) | `nbctz` | [NBC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/nbctz/) |
| NMB Bank | `nmb` | [NMB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/nmb/) |
| People’s Bank of Zanzibar | `pbztz` | [PBZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/pbztz/) |
| Stanbic Bank Tanzania | `stanbictz` | [Stanbic Tanzania exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/stanbictz/) |
| Tanzania Commercial Bank | `tcbtz` | [TCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tz/tcbtz/) |

</details>

<details>
<summary><b>Thailand</b> (<code>th</code>, THB): 11 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bangkok Bank | `bbl` | [Bangkok Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/bbl/) |
| Bank of China (Thai) | `bocth` | [Bank of China Thai exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/bocth/) |
| CIMB Thai | `cimbth` | [CIMB Thai exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/cimbth/) |
| EXIM Thailand (Export-Import Bank of Thailand) | `eximth` | [EXIM Thailand exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/eximth/) |
| Government Savings Bank (GSB) | `gsb` | [GSB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/gsb/) |
| HSBC Thailand | `hsbcth` | [HSBC Thailand exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/hsbcth/) |
| ICBC (Thai) | `icbcth` | [ICBC Thai exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/icbcth/) |
| Islamic Bank of Thailand | `ibankth` | [Islamic Bank of Thailand exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/ibankth/) |
| LH Bank (Land and Houses Bank) | `lhbank` | [LH Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/lhbank/) |
| TMBThanachart Bank (ttb) | `ttb` | [ttb exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/ttb/) |
| UOB Thailand | `uobth` | [UOB TH exchange rate today](https://allratestoday.com/bank-exchange-rate-api/th/uobth/) |

</details>

<details>
<summary><b>The Bahamas</b> (<code>bs</code>, BSD): 1 bank</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| RBC Royal Bank Bahamas | `rbcbs` | [RBC Royal Bank Bahamas exchange rate today](https://allratestoday.com/bank-exchange-rate-api/bs/rbcbs/) |

</details>

<details>
<summary><b>Trinidad and Tobago</b> (<code>tt</code>, TTD): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| JMMB Bank (Trinidad and Tobago) | `jmmbtt` | [JMMB TT exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tt/jmmbtt/) |
| RBC Royal Bank Trinidad and Tobago | `rbctt` | [RBC Royal Bank TT exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tt/rbctt/) |
| Republic Bank Trinidad and Tobago | `republictt` | [Republic Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tt/republictt/) |

</details>

<details>
<summary><b>Tunisia</b> (<code>tn</code>, TND): 7 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Al Baraka Bank Tunisia | `albarakatn` | [Al Baraka TN exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tn/albarakatn/) |
| Arab Tunisian Bank (ATB) | `atbtn` | [ATB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tn/atbtn/) |
| Attijari Bank Tunisie | `attijaritn` | [Attijari Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tn/attijaritn/) |
| Banque de Tunisie et des Emirats (BTE) | `btetn` | [BTE exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tn/btetn/) |
| BH Bank | `bhtn` | [BH Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tn/bhtn/) |
| Société Tunisienne de Banque (STB) | `stbtn` | [STB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tn/stbtn/) |
| Tunisian Saudi Bank (TSB) | `tsbtn` | [TSB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tn/tsbtn/) |

</details>

<details>
<summary><b>Turkey</b> (<code>tr</code>, TRY): 23 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Akbank | `akbank` | [Akbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/akbank/) |
| Albaraka Türk | `albarakatr` | [Albaraka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/albarakatr/) |
| Alternatif Bank | `alternatifbank` | [Alternatif Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/alternatifbank/) |
| Anadolubank | `anadolubank` | [Anadolubank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/anadolubank/) |
| DenizBank | `denizbank` | [DenizBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/denizbank/) |
| Dünya Katılım | `dunyakatilim` | [Dünya Katılım exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/dunyakatilim/) |
| Emlak Katılım | `emlakkatilim` | [Emlak Katılım exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/emlakkatilim/) |
| Enpara Bank | `enpara` | [Enpara exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/enpara/) |
| Fibabanka | `fibabanka` | [Fibabanka exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/fibabanka/) |
| Halkbank | `halkbank` | [Halkbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/halkbank/) |
| ICBC Turkey | `icbctr` | [ICBC Turkey exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/icbctr/) |
| ING Türkiye | `ingtr` | [ING exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/ingtr/) |
| İşbank | `isbank` | [İşbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/isbank/) |
| Kuveyt Türk | `kuveytturk` | [Kuveyt Türk exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/kuveytturk/) |
| Odeabank | `odeabank` | [Odeabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/odeabank/) |
| QNB Türkiye | `qnbtr` | [QNB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/qnbtr/) |
| Şekerbank | `sekerbank` | [Şekerbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/sekerbank/) |
| TEB (Türk Ekonomi Bankası) | `teb` | [TEB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/teb/) |
| Türkiye Finans | `turkiyefinans` | [Türkiye Finans exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/turkiyefinans/) |
| Vakıf Katılım | `vakifkatilim` | [Vakıf Katılım exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/vakifkatilim/) |
| Yapı Kredi | `yapikredi` | [Yapı Kredi exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/yapikredi/) |
| Ziraat Bankası | `ziraat` | [Ziraat exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/ziraat/) |
| Ziraat Dinamik | `ziraatdinamik` | [Ziraat Dinamik exchange rate today](https://allratestoday.com/bank-exchange-rate-api/tr/ziraatdinamik/) |

</details>

<details>
<summary><b>Uganda</b> (<code>ug</code>, UGX): 4 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of Baroda (Uganda) | `barodaug` | [Baroda Uganda exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ug/barodaug/) |
| Centenary Bank | `centenaryug` | [Centenary Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ug/centenaryug/) |
| Finance Trust Bank | `ftbug` | [Finance Trust exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ug/ftbug/) |
| Pride Bank | `pridebankug` | [Pride Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ug/pridebankug/) |

</details>

<details>
<summary><b>Ukraine</b> (<code>ua</code>, UAH): 30 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| A-Bank | `abank` | [A-Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/abank/) |
| Accordbank | `accordbank` | [Accordbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/accordbank/) |
| Altbank | `altbank` | [Altbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/altbank/) |
| Bank 3/4 | `bank34` | [Bank 3/4 exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/bank34/) |
| Bank Credit Dnipro | `creditdnipro` | [Credit Dnipro exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/creditdnipro/) |
| Bank Trust-Capital | `trustcapital` | [Trust-Capital exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/trustcapital/) |
| Bank Ukrainian Capital | `ukrcapital` | [Ukrainian Capital exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/ukrcapital/) |
| BTA Bank (Ukraine) | `btabankua` | [BTA Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/btabankua/) |
| Clearing House Bank | `clearinghouse` | [Clearing House exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/clearinghouse/) |
| Credit Agricole Bank Ukraine | `creditagricoleua` | [Credit Agricole UA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/creditagricoleua/) |
| Creditwest Bank | `creditwest` | [Creditwest exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/creditwest/) |
| CRYSTALBANK | `crystalbank` | [CRYSTALBANK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/crystalbank/) |
| European Industrial Bank | `europrombank` | [EIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/europrombank/) |
| First Investment Bank (Ukraine) | `pinbankua` | [PINbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/pinbankua/) |
| Globus Bank | `globusbank` | [Globus exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/globusbank/) |
| Industrialbank | `industrialbank` | [Industrialbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/industrialbank/) |
| MetaBank | `metabankua` | [MetaBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/metabankua/) |
| Monobank | `monobank` | [Monobank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/monobank/) |
| MTB Bank | `mtbua` | [MTB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/mtbua/) |
| OTP Bank Ukraine | `otpua` | [OTP Ukraine exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/otpua/) |
| Piraeus Bank (Ukraine) | `piraeusua` | [Piraeus Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/piraeusua/) |
| Policombank | `policombank` | [Policombank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/policombank/) |
| Pravex Bank | `pravex` | [Pravex exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/pravex/) |
| PrivatBank | `privatbank` | [PrivatBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/privatbank/) |
| ProCredit Bank Ukraine | `procreditua` | [ProCredit UA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/procreditua/) |
| PUMB | `pumb` | [PUMB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/pumb/) |
| RADABANK | `radabank` | [RADABANK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/radabank/) |
| Ukreximbank | `ukreximbank` | [Ukreximbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/ukreximbank/) |
| UKRSIBBANK | `ukrsibbank` | [UKRSIBBANK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/ukrsibbank/) |
| Unex Bank | `unexbank` | [Unex Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ua/unexbank/) |

</details>

<details>
<summary><b>United Arab Emirates</b> (<code>ae</code>, AED): 8 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Abu Dhabi Islamic Bank | `adib` | [ADIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ae/adib/) |
| Bank of Sharjah | `bos` | [BOS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ae/bos/) |
| Dubai Islamic Bank | `dib` | [DIB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ae/dib/) |
| Emirates Islamic | `emiratesislamic` | [Emirates Islamic exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ae/emiratesislamic/) |
| Emirates NBD | `enbd` | [ENBD exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ae/enbd/) |
| First Abu Dhabi Bank | `fab` | [FAB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ae/fab/) |
| National Bank of Fujairah | `nbf` | [NBF exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ae/nbf/) |
| RAKBANK | `rakbank` | [RAKBANK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/ae/rakbank/) |

</details>

<details>
<summary><b>United Kingdom</b> (<code>gb</code>, GBP): 7 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of Ireland UK | `boiuk` | [Bank of Ireland UK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gb/boiuk/) |
| BNP Paribas UK | `bnpgb` | [BNP Paribas GB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gb/bnpgb/) |
| Danske Bank UK | `danskeuk` | [Danske Bank UK exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gb/danskeuk/) |
| M&S Bank Travel Money | `mandsbank` | [M&S Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gb/mandsbank/) |
| NatWest | `natwest` | [NatWest exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gb/natwest/) |
| Post Office Travel Money | `postoffice` | [Post Office exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gb/postoffice/) |
| Royal Bank of Scotland | `rbs` | [RBS exchange rate today](https://allratestoday.com/bank-exchange-rate-api/gb/rbs/) |

</details>

<details>
<summary><b>United States</b> (<code>us</code>, USD): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Bank of America | `bofa` | [BofA exchange rate today](https://allratestoday.com/bank-exchange-rate-api/us/bofa/) |
| United Nations Federal Credit Union | `unfcu` | [UNFCU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/us/unfcu/) |
| Zions Bank | `zions` | [Zions exchange rate today](https://allratestoday.com/bank-exchange-rate-api/us/zions/) |

</details>

<details>
<summary><b>Uruguay</b> (<code>uy</code>, UYU): 2 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Banco República (BROU) | `brou` | [BROU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uy/brou/) |
| Itaú Uruguay | `itauuy` | [Itaú exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uy/itauuy/) |

</details>

<details>
<summary><b>Uzbekistan</b> (<code>uz</code>, UZS): 21 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| Agrobank | `agrobank` | [Agrobank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/agrobank/) |
| Aloqabank | `aloqabank` | [Aloqabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/aloqabank/) |
| Anorbank | `anorbank` | [Anorbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/anorbank/) |
| Asakabank | `asakabank` | [Asakabank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/asakabank/) |
| Asia Alliance Bank | `aabuz` | [Asia Alliance Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/aabuz/) |
| Davr Bank | `davrbank` | [Davr Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/davrbank/) |
| Garant Bank | `garantbank` | [Garant Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/garantbank/) |
| Hamkorbank | `hamkorbank` | [Hamkorbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/hamkorbank/) |
| InfinBank | `infinbank` | [InfinBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/infinbank/) |
| Ipoteka Bank | `ipotekabank` | [Ipoteka Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/ipotekabank/) |
| KDB Bank Uzbekistan | `kdbuz` | [KDB Bank UZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/kdbuz/) |
| Madad Invest Bank | `madadinvest` | [Madad Invest exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/madadinvest/) |
| Mikrokreditbank | `mkbankuz` | [Mikrokreditbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/mkbankuz/) |
| National Bank of Uzbekistan | `nbuz` | [NBU exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/nbuz/) |
| Octobank | `octobank` | [Octobank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/octobank/) |
| Orient Finans Bank | `ofb` | [OFB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/ofb/) |
| Poytaxt Bank | `poytaxtbank` | [Poytaxt Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/poytaxtbank/) |
| TBC Bank Uzbekistan | `tbcuz` | [TBC UZ exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/tbcuz/) |
| Trustbank | `trustbank` | [Trustbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/trustbank/) |
| Turonbank | `turonbank` | [Turonbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/turonbank/) |
| Xalq Banki | `xalqbank` | [Xalq Banki exchange rate today](https://allratestoday.com/bank-exchange-rate-api/uz/xalqbank/) |

</details>

<details>
<summary><b>Vietnam</b> (<code>vn</code>, VND): 30 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| ACB (Asia Commercial Bank) | `acb` | [ACB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/acb/) |
| Agribank | `agribank` | [Agribank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/agribank/) |
| Bac A Bank | `bacabank` | [Bac A Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/bacabank/) |
| BaoViet Bank | `baovietbank` | [BaoViet Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/baovietbank/) |
| BIDV | `bidv` | [BIDV exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/bidv/) |
| Eximbank (Vietnam Export Import Commercial Joint Stock Bank) | `eximbankvn` | [Eximbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/eximbankvn/) |
| Hong Leong Bank Vietnam | `hlbvn` | [Hong Leong Bank Vietnam exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/hlbvn/) |
| HSBC Vietnam | `hsbcvn` | [HSBC Vietnam exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/hsbcvn/) |
| ICBC Hanoi Branch | `icbcvn` | [ICBC Hanoi exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/icbcvn/) |
| LPBank (LienVietPostBank) | `lpbank` | [LPBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/lpbank/) |
| MB (Military Commercial Joint Stock Bank) | `mbbank` | [MB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/mbbank/) |
| MBV (Modern Bank of Vietnam, formerly OceanBank) | `mbv` | [MBV exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/mbv/) |
| MSB (Vietnam Maritime Commercial Joint Stock Bank) | `msbvn` | [MSB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/msbvn/) |
| MUFG Bank Ho Chi Minh City Branch | `mufgvn` | [MUFG Bank HCMC exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/mufgvn/) |
| Nam A Bank | `namabank` | [Nam A Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/namabank/) |
| OCB (Orient Commercial Bank) | `ocb` | [OCB exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/ocb/) |
| PVcomBank | `pvcombank` | [PVcomBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/pvcombank/) |
| Sacombank (Saigon Thuong Tin Commercial Joint Stock Bank) | `sacombank` | [Sacombank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/sacombank/) |
| SeABank | `seabank` | [SeABank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/seabank/) |
| Standard Chartered Vietnam | `scvn` | [Standard Chartered Vietnam exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/scvn/) |
| Techcombank | `techcombank` | [Techcombank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/techcombank/) |
| TPBank (Tien Phong Bank) | `tpbank` | [TPBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/tpbank/) |
| UOB Vietnam | `uobvn` | [UOB Vietnam exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/uobvn/) |
| VietABank (Viet A Bank) | `vietabank` | [VietABank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/vietabank/) |
| Vietbank (Viet Nam Thuong Tin) | `vietbank` | [Vietbank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/vietbank/) |
| Vietcombank | `vcb` | [Vietcombank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/vcb/) |
| VietinBank | `vietinbank` | [VietinBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/vietinbank/) |
| Vikki Bank (formerly DongA Bank) | `vikkibank` | [Vikki Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/vikkibank/) |
| VPBank (Vietnam Prosperity Bank) | `vpbank` | [VPBank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/vpbank/) |
| Woori Bank Vietnam | `woorivn` | [Woori Bank Vietnam exchange rate today](https://allratestoday.com/bank-exchange-rate-api/vn/woorivn/) |

</details>

<details>
<summary><b>Zambia</b> (<code>zm</code>, ZMW): 3 banks</summary>

| Bank | Bank code | Live rates |
|---|---|---|
| AB Bank Zambia | `abbankzm` | [AB Bank exchange rate today](https://allratestoday.com/bank-exchange-rate-api/zm/abbankzm/) |
| First National Bank Zambia | `fnbzm` | [FNB Zambia exchange rate today](https://allratestoday.com/bank-exchange-rate-api/zm/fnbzm/) |
| Zambia National Commercial Bank (Zanaco) | `zanaco` | [Zanaco exchange rate today](https://allratestoday.com/bank-exchange-rate-api/zm/zanaco/) |

</details>

<!-- banks:end -->

Missing a bank? [Request it](https://allratestoday.com/contact/).

## 🌍 More from AllRatesToday

- [Bank Exchange Rate API](https://allratestoday.com/bank-exchange-rate-api/): live bank boards, country by country
- [Central bank official rates](https://allratestoday.com/central-bank-rates-api/): 141 central banks and 68 [tax and customs authorities](https://allratestoday.com/tax-authority-rates-api/)
- [Real-time mid-market rates](https://allratestoday.com/exchange-rate-api/): 160+ currencies, updated every 60 seconds
- [@allratestoday/sdk](https://www.npmjs.com/package/@allratestoday/sdk): the full SDK (mid-market, official and bank rates)
- [bank-exchange-rates for Python](https://pypi.org/project/bank-exchange-rates/): the same client for Python, `pip install bank-exchange-rates` ([GitHub](https://github.com/AllRates-Today/bank-exchange-rates-python))
- [bank-exchange-rates-mcp](https://www.npmjs.com/package/bank-exchange-rates-mcp): these bank rates as an MCP server for Claude, Cursor and other AI agents ([GitHub](https://github.com/AllRates-Today/bank-exchange-rates-mcp))
- [@allratestoday/mcp-server](https://www.npmjs.com/package/@allratestoday/mcp-server): bank rates for AI agents (`get_bank_rates`)

## 🔗 Links

- **Website:** [allratestoday.com](https://allratestoday.com)
- [Bank Rates API documentation](https://allratestoday.com/docs#bank-rates)
- [Bank codes](https://allratestoday.com/bank-exchange-rate-api/bank-codes/)
- [API Documentation](https://allratestoday.com/developers)
- [Register (Free)](https://allratestoday.com/register)
- [Dashboard](https://allratestoday.com/profile)
- [Status](https://allratestoday.com/status)
- [Postman collection](https://allratestoday.com/postman/)
- [GitHub](https://github.com/AllRates-Today/bank-exchange-rates)

## 📜 License

MIT. Rates come from each named bank's public website; pages that show them need a visible link to [allratestoday.com](https://allratestoday.com).
