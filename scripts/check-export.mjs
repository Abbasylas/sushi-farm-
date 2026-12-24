// After every build: does the finished page say exactly what the menu data says?
import { access, readFile } from 'node:fs/promises';

const html = await readFile('out/index.html', 'utf8');
const menu = JSON.parse(await readFile('data/menu.json', 'utf8'));
const business = JSON.parse(await readFile('data/business.json', 'utf8'));
const markup = html.replace(/<script[\s\S]*?<\/script>/g, '');
const body = markup.slice(markup.indexOf('<main'), markup.indexOf('</main>')).replace(/<!--.*?-->/g, '');
const decode = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\u00a0/g, ' ');
const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
const text = (s) =>
  decode(s.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
const problems = [];
let checked = 0;

for (const section of menu.sections) {
  const shown = [
    ...(body.match(new RegExp(`<section id="${section.id}"[\\s\\S]*?</section>`))?.[0] ?? '').matchAll(/<li id="([^"]+)"[\s\S]*?<\/li>/g),
  ];
  if (shown.length !== section.items.length) problems.push(`${section.title}: ${shown.length} shown, ${section.items.length} in the data`);
  for (const item of section.items) {
    checked++;
    const where = `${section.title} ${item.name}`;
    const found = shown.find(([, id]) => id === item.id);
    if (!found) {
      problems.push(`${where}: missing`);
      continue;
    }
    const row = text(found[0]);
    if (!row.startsWith(`${item.name} ${money(item.priceUsd)}`)) problems.push(`${where}: name or price differs in "${row}"`);
    if (item.description && !row.endsWith(item.description)) problems.push(`${where}: description differs`);
    if (item.portion && section.title !== 'Drinks') {
      const portion = item.portion.replace(/\bpcs\b/, 'pieces');
      if (
        !row.includes(portion) &&
        !text(body.match(new RegExp(`<h3 id="${section.id}-title">[\\s\\S]*?</div>`))?.[0] ?? '').includes(portion)
      )
        problems.push(`${where}: portion "${portion}" not shown`);
    }
  }
}

const ids = [...markup.matchAll(/ id="([^"]+)"/g)].map(([, id]) => id);
for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) problems.push(`The id "${id}" is used twice`);
for (const file of new Set([...markup.matchAll(/\/img\/[\w.-]+/g)].map(([m]) => m))) {
  await access(`out${file}`).catch(() => problems.push(`Missing photo ${file}`));
}
for (const branch of business.branches) if (!body.includes(`tel:${branch.phoneE164}`)) problems.push(`No call link for ${branch.name}`);
if (/maps[^"]*sushi/i.test(html)) problems.push('A map link searches for the restaurant by name');

if (problems.length) {
  console.error(`Menu check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Menu check passed: ${checked} items, prices and descriptions match the data`);
