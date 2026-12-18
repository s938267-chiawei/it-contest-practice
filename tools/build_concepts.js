// 產生 data/concepts.json：概念說明＋範例積木（已驗證輸出）＋每一題用到的概念
const fs = require('fs');
const path = require('path');
const { CONCEPTS, detect } = require('./concepts.js');
const { convert } = require('./dsl.js');
const { toCode, run } = require('./runner.js');

const norm = (s) => String(s).replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
const stripIds = (o) => { if (Array.isArray(o)) return o.map(stripIds); if (o && typeof o === 'object') { const r = {}; for (const [k, v] of Object.entries(o)) { if (k === 'id' && typeof v === 'string' && 'type' in o) continue; r[k] = stripIds(v); } return r; } return o; };
let errors = 0;
const defs = CONCEPTS.map((c) => {
  let json = convert(c.example.code, []); delete json.steps;
  ({ saved: json } = toCode(json)); json = stripIds(json);
  const { code } = toCode(json);
  const r = run(code, c.example.input);
  if (!r.ok || norm(r.out) !== norm(c.example.output)) { console.log('範例輸出不符：', c.name, JSON.stringify(r.out), r.err || ''); errors++; }
  return { ...c, example: { ...c.example, blocks: json, code: undefined } };
});
const problems = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/problems.json'), 'utf8'));
const map = {};
for (const p of problems) map[p.title] = detect(p.solution);
fs.writeFileSync(path.join(__dirname, '..', 'data/concepts.json'), JSON.stringify({ defs, map }));
console.log('概念', defs.length, '題目', Object.keys(map).length, '錯誤', errors);
if (errors) process.exit(1);
