// Builds src/catalog.json and the generated README tables from the site's
// commercial-banks.js, so the package lists exactly the banks the API serves.
// Run: node scripts/gen-catalog.mjs   (needs ../astro-blog-starter-template)
import { writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const site = resolve(root, '../astro-blog-starter-template/src/data/commercial-banks.js');
const { COUNTRIES, commercialBanks } = await import(pathToFileURL(site).href);

const countries = [...COUNTRIES]
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((c) => ({
    code: c.code,
    name: c.name,
    currency: c.ccy,
    timezone: c.tz,
    centralBank: c.centralBank ?? null,
    banks: commercialBanks
      .filter((b) => b.country === c.code)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((b) => ({ code: b.code, name: b.name, ...(b.short ? { short: b.short } : {}), website: b.website ?? null, ratesUrl: b.ratesUrl ?? null })),
  }))
  .filter((c) => c.banks.length);

const bankCount = countries.reduce((n, c) => n + c.banks.length, 0);
writeFileSync(resolve(root, 'src/catalog.json'), JSON.stringify({ banks: bankCount, countries }) + '\n');

// README: summary counts + one table per country between markers.
const fmt = (n) => n.toLocaleString('en-US');
const base = 'https://allratestoday.com/bank-exchange-rate-api';
let tables = '';
for (const c of countries) {
  tables += `\n<details>\n<summary><b>${c.name}</b> (<code>${c.code}</code>, ${c.currency}): ${c.banks.length} ${c.banks.length === 1 ? 'bank' : 'banks'}</summary>\n\n| Bank | Bank code | Live rates |\n|---|---|---|\n`;
  for (const b of c.banks) tables += `| ${b.name} | \`${b.code}\` | [${b.short ?? b.name} exchange rate today](${base}/${c.code}/${b.code}/) |\n`;
  tables += `\n</details>\n`;
}
const readmePath = resolve(root, 'README.md');
let readme = readFileSync(readmePath, 'utf8');
readme = readme
  .replace(/<!-- banks:start -->[\s\S]*?<!-- banks:end -->/, `<!-- banks:start -->\n${tables}\n<!-- banks:end -->`)
  .replaceAll(/<!-- n:banks -->[^<]*<!-- \/n -->/g, `<!-- n:banks -->${fmt(bankCount)}<!-- /n -->`)
  .replaceAll(/<!-- n:countries -->[^<]*<!-- \/n -->/g, `<!-- n:countries -->${countries.length}<!-- /n -->`);
readme = readme.replace(/badge\/banks-[^-]+-/, `badge/banks-${encodeURIComponent(fmt(bankCount))}-`);
writeFileSync(readmePath, readme);
const pkgPath = resolve(root, 'package.json');
const pkg = readFileSync(pkgPath, 'utf8').replace(/[\d,]+ commercial banks in \d+ countries/, `${fmt(bankCount)} commercial banks in ${countries.length} countries`);
writeFileSync(pkgPath, pkg);
console.log(`${bankCount} banks in ${countries.length} countries`);
