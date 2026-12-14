// Pull the faction's sheet tab as CSV at build time and refresh the snapshot.
// If the env var named in the faction config is unset, or the fetch fails,
// the committed snapshot is used unchanged, so the build never depends on Google.
import { writeFile } from 'node:fs/promises';
import { faction } from '../factions/index.mjs';

const url = process.env[faction.sheet.csvUrlEnv] || faction.sheet.csvUrl;

if (!url) {
  console.log(`[sheet] no CSV URL (${faction.sheet.csvUrlEnv} unset, none in config); using snapshot ${faction.sheet.snapshot}`);
  process.exit(0);
}

// Minimal RFC 4180 parser: quoted fields, escaped quotes, newlines in cells.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  // Trim trailing empty cells and drop empty rows, to match the Sheets API shape.
  return rows
    .map((r) => { while (r.length && r[r.length - 1] === '') r.pop(); return r; })
    .filter((r) => r.length);
}

try {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  if (/^\s*<!doctype html|<html/i.test(text)) throw new Error('got HTML, not CSV (is the sheet published?)');
  const values = parseCsv(text);
  if (values.length < 2) throw new Error('CSV has no data rows');
  // Guard against the wrong tab: the header must carry this faction's key columns.
  const header = values[0].map((h) => h.trim());
  const missing = ['group', 'unitName', 'type']
    .map((f) => faction.columns[f])
    .filter((h) => !header.includes(h));
  if (missing.length) throw new Error(`header lacks ${missing.join(', ')}; wrong tab for ${faction.id}?`);
  const out = {
    source: `${faction.sheet.workbook} / ${faction.sheet.tab} (fetched ${new Date().toISOString()})`,
    values,
  };
  await writeFile(faction.sheet.snapshot, JSON.stringify(out, null, 2) + '\n');
  console.log(`[sheet] fetched ${values.length - 1} rows into ${faction.sheet.snapshot}`);
} catch (err) {
  console.warn(`[sheet] fetch failed (${err.message}); using snapshot ${faction.sheet.snapshot}`);
}
