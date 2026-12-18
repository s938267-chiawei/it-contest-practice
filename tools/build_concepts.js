// 產生 data/concepts.json：概念說明＋範例積木（已驗證輸出）＋每一題用到的概念
const fs = require('fs');
const path = require('path');
const { CONCEPTS, detect } = require('./concepts.js');
const { convert } = require('./dsl.js');
const { toCode, run } = require('./runner.js');

const norm = (s) => String(s).replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
const stripIds = (o) => { if (Array.isArray(o)) return o.map(stripIds); if (o && typeof o === 'object') { const r = {}; for (const [k, v] of Object.entries(o)) { if (k === 'id' && typeof v === 'string' && 'type' in o) continue; r[k] = stripIds(v); } return r; } return o; };
let errors = 0;
const LESSONS = require('./lessons.js');
const blocksOf = (src) => { let json = convert(src, []); delete json.steps; ({ saved: json } = toCode(json)); json = stripIds(json); return { json, code: toCode(json).code }; };
const byId = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]));
if (LESSONS.length !== CONCEPTS.length) { console.log('教學數量和概念數量不同'); errors++; }
const defs = LESSONS.map((L) => {
  const c = byId[L.id];
  const steps = L.steps.map((st) => {
    const { json, code } = blocksOf(st.code); const r = run(code, st.input || '');
    if (!r.ok) { console.log('步驟執行錯誤：', c.name, st.title, r.err); errors++; }
    return { title: st.title, text: st.text, blocks: json, input: st.input || '', output: norm(r.out) };
  });
  const ex = L.exercise; const { json: solBlocks, code } = blocksOf(ex.sol);
  const tests = ex.tests.map((inp, i) => {
    const want = norm(ex.solve(inp)); const r = run(code, inp);
    if (!r.ok || norm(r.out) !== want) { console.log('練習答案不符：', c.name, JSON.stringify(inp), JSON.stringify(want), JSON.stringify(r.out), r.err || ''); errors++; }
    return { in: inp, out: want, sample: i < 2 };
  });
  const { example, ...rest } = c;
  return { ...rest, level: L.level, steps, exercise: { task: ex.task, hint: ex.hint, tests, solution: solBlocks } };
});
const problems = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data/problems.json'), 'utf8'));
const map = {};
for (const p of problems) map[p.title] = detect(p.solution);
fs.writeFileSync(path.join(__dirname, '..', 'data/concepts.json'), JSON.stringify({ defs, map }));
console.log('概念', defs.length, '題目', Object.keys(map).length, '錯誤', errors);
if (errors) process.exit(1);
