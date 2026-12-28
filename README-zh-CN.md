# 银行外汇牌价 API：bank-exchange-rates

[English](./README.md) | 简体中文

适用于 Node.js 和浏览器的**银行外汇牌价**客户端。获取 120 多个国家和地区 1,200 多家商业银行在自己网站上公布的买入价和卖出价（现汇、现钞等），每行附点差以及央行对同一货币的官方汇率。零依赖，自带 TypeScript 类型。

覆盖[中国内地的银行](https://allratestoday.com/zh/bank-exchange-rate-api/cn/)（[中国银行](https://allratestoday.com/zh/bank-exchange-rate-api/cn/boccn/)、[工商银行](https://allratestoday.com/zh/bank-exchange-rate-api/cn/icbc/)、[建设银行](https://allratestoday.com/zh/bank-exchange-rate-api/cn/ccb/)、[农业银行](https://allratestoday.com/zh/bank-exchange-rate-api/cn/abchina/)、[招商银行](https://allratestoday.com/zh/bank-exchange-rate-api/cn/cmbchina/)等）和[香港的银行](https://allratestoday.com/zh/bank-exchange-rate-api/hk/)（[汇丰](https://allratestoday.com/zh/bank-exchange-rate-api/hk/hsbchk/)、[恒生](https://allratestoday.com/zh/bank-exchange-rate-api/hk/hangseng/)、[中银香港](https://allratestoday.com/zh/bank-exchange-rate-api/hk/bochk/)等）。

> 银行牌价是零售价格，不是官方汇率。报税、报关和会计请使用[央行官方汇率](https://allratestoday.com/zh/central-bank-rates-api/)。

## 获取 API 密钥

在 [allratestoday.com/zh/register/](https://allratestoday.com/zh/register/) 注册即可获取免费 API 密钥，无需信用卡。免费密钥可查询最新牌价和单个历史日期。

## 安装

```bash
npm install bank-exchange-rates
```

## 快速开始

```ts
import { BankExchangeRates } from 'bank-exchange-rates';

const banks = new BankExchangeRates({ apiKey: process.env.ALLRATES_API_KEY! });

// 中国银行的美元买入价和卖出价（人民币）
const boc = await banks.rate('cn', 'boccn', 'USD');
console.log(boc.buy, boc.sell, boc.spread_pct, boc.official);

// 内地哪家银行卖出美元最便宜？
const best = await banks.compare('cn', 'USD', { side: 'sell' });
console.log(best[0].name, best[0].sell);
```

也可以直接调用 REST API：

```bash
curl "https://allratestoday.com/api/v1/bank-rates/cn/boccn?ccy=USD" \
  -H "Authorization: Bearer YOUR_API_KEY"
```

## 方法

| 方法 | 返回内容 |
|---|---|
| `country(cc)` | 某国家或地区所有银行的最新牌价 |
| `bank(cc, bank, { date? })` | 一家银行的完整牌价，最新或某一历史日期 |
| `rate(cc, bank, ccy, { date? })` | 一家银行的一种货币 |
| `history(cc, bank, ccy, { from?, to? })` | 每日买入价和卖出价序列（Medium 及以上套餐） |
| `compare(cc, ccy, { side? })` | 按价格从优到劣排序的银行列表 |

## 字段

所有价格均为每 1 单位外币兑本币。

| 字段 | 含义 |
|---|---|
| `buy` | 银行买入价：银行向您买入 1 单位外币所付的本币 |
| `sell` | 银行卖出价：银行向您卖出 1 单位外币所收的本币 |
| `mid` | 买入价与卖出价的中点 |
| `spread_pct` | 点差百分比：(卖出价 − 买入价) ÷ 中点 |
| `official` | 央行对同一货币的官方汇率（如有） |
| `vs_official_pct` | 银行中点与官方汇率的偏离百分比 |

牌价每小时从银行网站读取，并附银行自己的更新时间和我们的采集时间。银行代码、错误码和离线目录见[英文 README](./README.md)。

## 相关链接

- [AllRatesToday 中文官网](https://allratestoday.com/zh/)
- [汇率 API](https://allratestoday.com/zh/exchange-rate-api/) · [API 文档](https://allratestoday.com/zh/docs/) · [套餐与价格](https://allratestoday.com/zh/pricing/)
- [央行官方汇率 API](https://allratestoday.com/zh/central-bank-rates-api/) · [中国人民银行人民币汇率中间价](https://allratestoday.com/zh/central-bank-rates-api/pboc/) · [国家外汇管理局折算率](https://allratestoday.com/zh/central-bank-rates-api/safe/)
- [税务与海关汇率 API](https://allratestoday.com/zh/tax-authority-rates-api/) · [中国海关计征汇率](https://allratestoday.com/zh/tax-authority-rates-api/gacc/)
- [中国内地银行外汇牌价 API](https://allratestoday.com/zh/bank-exchange-rate-api/cn/) · [香港银行外汇牌价 API](https://allratestoday.com/zh/bank-exchange-rate-api/hk/)

## 许可证

MIT，见 [LICENSE](LICENSE)。
