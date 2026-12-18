// 把「JavaScript 子集」寫成的參考解答轉成 Blockly 積木 JSON（一鍵解答用）
// 支援：let/const、= += -= ++ --、四則/%/比較/且或非、if/else if/else、while、
//       for (let i = a; i <= b; i++)（計數迴圈）、for (const x of list)、break/continue、
//       repeat(n, () => {...})，以及下列輔助函式（清單與文字位置都從 1 開始）。
const acorn = require('acorn');

const CALLS = {
  readNum: () => ({ type: 'io_read_number' }),
  readLine: () => ({ type: 'io_read_line' }),
  readList: () => ({ type: 'io_read_list' }),
  join: (c, a) => ({ type: 'text_join', extraState: { itemCount: a.length }, inputs: Object.fromEntries(a.map((x, i) => ['ADD' + i, { block: c(x) }])) }),
  lenT: (c, [s]) => ({ type: 'text_length', inputs: { VALUE: { block: c(s) } } }),
  lenL: (c, [s]) => ({ type: 'lists_length', inputs: { VALUE: { block: c(s) } } }),
  at: (c, [l, i]) => ({ type: 'lists_getIndex', fields: { MODE: 'GET', WHERE: 'FROM_START' }, inputs: { VALUE: { block: c(l) }, AT: { block: c(i) } } }),
  charAt: (c, [s, i]) => ({ type: 'text_charAt', extraState: '<mutation at="true"></mutation>', fields: { WHERE: 'FROM_START' }, inputs: { VALUE: { block: c(s) }, AT: { block: c(i) } } }),
  substr: (c, [s, a, b]) => ({ type: 'text_getSubstring', extraState: '<mutation at1="true" at2="true"></mutation>', fields: { WHERE1: 'FROM_START', WHERE2: 'FROM_START' }, inputs: { STRING: { block: c(s) }, AT1: { block: c(a) }, AT2: { block: c(b) } } }),
  newList: (c, a) => ({ type: 'lists_create_with', extraState: { itemCount: a.length }, inputs: Object.fromEntries(a.map((x, i) => ['ADD' + i, { block: c(x) }])) }),
  repeatList: (c, [v, n]) => ({ type: 'lists_repeat', inputs: { ITEM: { block: c(v) }, NUM: { block: c(n) } } }),
  sortNum: (c, [l, d]) => ({ type: 'lists_sort', fields: { TYPE: 'NUMERIC', DIRECTION: d && d.value === 'desc' ? '-1' : '1' }, inputs: { LIST: { block: c(l) } } }),
  sortText: (c, [l]) => ({ type: 'lists_sort', fields: { TYPE: 'TEXT', DIRECTION: '1' }, inputs: { LIST: { block: c(l) } } }),
  indexOf: (c, [l, v]) => ({ type: 'lists_indexOf', fields: { END: 'FIRST' }, inputs: { VALUE: { block: c(l) }, FIND: { block: c(v) } } }),
  textIndexOf: (c, [s, v]) => ({ type: 'text_indexOf', fields: { END: 'FIRST' }, inputs: { VALUE: { block: c(s) }, FIND: { block: c(v) } } }),
  split: (c, [s, d]) => ({ type: 'lists_split', fields: { MODE: 'SPLIT' }, inputs: { INPUT: { block: c(s) }, DELIM: { block: c(d) } } }),
  listJoin: (c, [l, d]) => ({ type: 'lists_split', fields: { MODE: 'JOIN' }, inputs: { INPUT: { block: c(l) }, DELIM: { block: c(d) } } }),
  sumL: (c, [l]) => ({ type: 'math_on_list', fields: { OP: 'SUM' }, inputs: { LIST: { block: c(l) } } }),
  maxL: (c, [l]) => ({ type: 'math_on_list', fields: { OP: 'MAX' }, inputs: { LIST: { block: c(l) } } }),
  minL: (c, [l]) => ({ type: 'math_on_list', fields: { OP: 'MIN' }, inputs: { LIST: { block: c(l) } } }),
  idiv: (c, [a, b]) => ({ type: 'math_int_div', inputs: { A: { block: c(a) }, B: { block: c(b) } } }),
  toNum: (c, [a]) => ({ type: 'to_number', inputs: { VALUE: { block: c(a) } } }),
  toFixed: (c, [a, d]) => ({ type: 'math_to_fixed', inputs: { NUM: { block: c(a) }, DIGITS: { block: c(d) } } }),
  abs: (c, [a]) => ({ type: 'math_single', fields: { OP: 'ABS' }, inputs: { NUM: { block: c(a) } } }),
  sqrt: (c, [a]) => ({ type: 'math_single', fields: { OP: 'ROOT' }, inputs: { NUM: { block: c(a) } } }),
  round: (c, [a]) => ({ type: 'math_round', fields: { OP: 'ROUND' }, inputs: { NUM: { block: c(a) } } }),
  ceil: (c, [a]) => ({ type: 'math_round', fields: { OP: 'ROUNDUP' }, inputs: { NUM: { block: c(a) } } }),
  floor: (c, [a]) => ({ type: 'math_round', fields: { OP: 'ROUNDDOWN' }, inputs: { NUM: { block: c(a) } } }),
  max: (c, a) => ({ type: 'math_on_list', fields: { OP: 'MAX' }, inputs: { LIST: { block: CALLS.newList(c, a) } } }),
  min: (c, a) => ({ type: 'math_on_list', fields: { OP: 'MIN' }, inputs: { LIST: { block: CALLS.newList(c, a) } } }),
  isEmptyT: (c, [s]) => ({ type: 'text_isEmpty', inputs: { VALUE: { block: c(s) } } }),
};
const STMTS = {
  print: (c, [x]) => ({ type: 'io_print', inputs: { TEXT: { block: c(x) } } }),
  printInline: (c, [x]) => ({ type: 'io_print_inline', inputs: { TEXT: { block: c(x) } } }),
  setAt: (c, [l, i, v]) => ({ type: 'lists_setIndex', fields: { MODE: 'SET', WHERE: 'FROM_START' }, inputs: { LIST: { block: c(l) }, AT: { block: c(i) }, TO: { block: c(v) } } }),
  insertAt: (c, [l, i, v]) => ({ type: 'lists_setIndex', fields: { MODE: 'INSERT', WHERE: 'FROM_START' }, inputs: { LIST: { block: c(l) }, AT: { block: c(i) }, TO: { block: c(v) } } }),
  push: (c, [l, v]) => ({ type: 'lists_setIndex', extraState: '<mutation at="false"></mutation>', fields: { MODE: 'INSERT', WHERE: 'LAST' }, inputs: { LIST: { block: c(l) }, TO: { block: c(v) } } }),
  removeAt: (c, [l, i]) => ({ type: 'lists_getIndex', extraState: { isStatement: true }, fields: { MODE: 'REMOVE', WHERE: 'FROM_START' }, inputs: { VALUE: { block: c(l) }, AT: { block: c(i) } } }),
};
const BIN = { '+': 'ADD', '-': 'MINUS', '*': 'MULTIPLY', '/': 'DIVIDE', '**': 'POWER' };
const CMP = { '==': 'EQ', '===': 'EQ', '!=': 'NEQ', '!==': 'NEQ', '<': 'LT', '<=': 'LTE', '>': 'GT', '>=': 'GTE' };

function convert(src, noteList) {
  const ast = acorn.parse(src, { ecmaVersion: 2022 });
  const notes = (noteList || []).slice(); const used = [];
  const takeNote = (n) => { if (notes.length && src.slice(n.start, n.end).startsWith(notes[0][0])) { const t = notes.shift(); used.push(t[1]); return used.length + '. ' + t[1]; } return null; };
  const vars = new Map();
  const vid = (name) => { for (const k of vars.keys()) if (k !== name && k.toLowerCase() === name.toLowerCase()) throw new Error('變數名稱只差大小寫（積木視為同一個）：' + k + ' / ' + name); if (!vars.has(name)) vars.set(name, 'v_' + name); return { id: vars.get(name) }; };
  const num = (n) => ({ type: 'math_number', fields: { NUM: n } });

  function expr(n) {
    switch (n.type) {
      case 'Literal':
        if (typeof n.value === 'number') return num(n.value);
        if (typeof n.value === 'string') return { type: 'text', fields: { TEXT: n.value } };
        if (typeof n.value === 'boolean') return { type: 'logic_boolean', fields: { BOOL: n.value ? 'TRUE' : 'FALSE' } };
        break;
      case 'Identifier': return { type: 'variables_get', fields: { VAR: vid(n.name) } };
      case 'UnaryExpression':
        if (n.operator === '-' && n.argument.type === 'Literal') return num(-n.argument.value);
        if (n.operator === '-') return { type: 'math_single', fields: { OP: 'NEG' }, inputs: { NUM: { block: expr(n.argument) } } };
        if (n.operator === '!') return { type: 'logic_negate', inputs: { BOOL: { block: expr(n.argument) } } };
        break;
      case 'BinaryExpression':
        if (BIN[n.operator]) return { type: 'math_arithmetic', fields: { OP: BIN[n.operator] }, inputs: { A: { block: expr(n.left) }, B: { block: expr(n.right) } } };
        if (n.operator === '%') return { type: 'math_modulo', inputs: { DIVIDEND: { block: expr(n.left) }, DIVISOR: { block: expr(n.right) } } };
        if (CMP[n.operator]) return { type: 'logic_compare', fields: { OP: CMP[n.operator] }, inputs: { A: { block: expr(n.left) }, B: { block: expr(n.right) } } };
        break;
      case 'LogicalExpression':
        return { type: 'logic_operation', fields: { OP: n.operator === '&&' ? 'AND' : 'OR' }, inputs: { A: { block: expr(n.left) }, B: { block: expr(n.right) } } };
      case 'CallExpression': {
        const name = n.callee.name;
        if (CALLS[name]) return CALLS[name](expr, n.arguments);
        throw new Error('不支援的函式：' + name);
      }
    }
    throw new Error('不支援的運算式：' + n.type + ' @' + n.start + ' ' + src.slice(n.start, n.end));
  }
  function setVar(name, valueNode) { return { type: 'variables_set', fields: { VAR: vid(name) }, inputs: { VALUE: { block: expr(valueNode) } } }; }
  function change(name, block) { return { type: 'math_change', fields: { VAR: vid(name) }, inputs: { DELTA: { block } } }; }

  function stmt(n) {
    const note = n.type === 'BlockStatement' ? null : takeNote(n);
    const r = stmt0(n);
    if (note && r.length) r[0].icons = { comment: { text: note, pinned: false, height: 90, width: 260 } };
    return r;
  }
  function stmt0(n) {
    switch (n.type) {
      case 'VariableDeclaration': return n.declarations.map((d) => setVar(d.id.name, d.init || { type: 'Literal', value: 0 }));
      case 'ExpressionStatement': {
        const e = n.expression;
        if (e.type === 'AssignmentExpression') {
          const name = e.left.name;
          if (e.operator === '=') return [setVar(name, e.right)];
          if (e.operator === '+=') return [change(name, expr(e.right))];
          if (e.operator === '-=') return [change(name, e.right.type === 'Literal' ? num(-e.right.value) : { type: 'math_single', fields: { OP: 'NEG' }, inputs: { NUM: { block: expr(e.right) } } })];
          const op = { '*=': '*', '/=': '/', '%=': '%' }[e.operator];
          if (op) return [setVar(name, { type: 'BinaryExpression', operator: op, left: e.left, right: e.right })];
        }
        if (e.type === 'UpdateExpression') return [change(e.argument.name, num(e.operator === '++' ? 1 : -1))];
        if (e.type === 'CallExpression') {
          const name = e.callee.name;
          if (name === 'repeat') return [{ type: 'controls_repeat_ext', inputs: { TIMES: { block: expr(e.arguments[0]) }, DO: body(e.arguments[1].body) } }];
          if (STMTS[name]) return [STMTS[name](expr, e.arguments)];
        }
        throw new Error('不支援的敘述：' + src.slice(n.start, n.end));
      }
      case 'IfStatement': {
        const conds = [], dos = []; let cur = n, els = null;
        while (true) { conds.push(cur.test); dos.push(cur.consequent); if (cur.alternate && cur.alternate.type === 'IfStatement') { cur = cur.alternate; continue; } els = cur.alternate; break; }
        const b = { type: 'controls_if', inputs: {} };
        if (conds.length > 1 || els) b.extraState = Object.assign({}, conds.length > 1 ? { elseIfCount: conds.length - 1 } : {}, els ? { hasElse: true } : {});
        conds.forEach((c, i) => { b.inputs['IF' + i] = { block: expr(c) }; const d = body(dos[i]); if (d) b.inputs['DO' + i] = d; });
        if (els) { const d = body(els); if (d) b.inputs.ELSE = d; }
        return [b];
      }
      case 'WhileStatement': return [{ type: 'controls_whileUntil', fields: { MODE: 'WHILE' }, inputs: Object.assign({ BOOL: { block: expr(n.test) } }, body(n.body) ? { DO: body(n.body) } : {}) }];
      case 'ForStatement': {
        const v = n.init.declarations[0]; const name = v.id.name;
        const t = n.test; if (!['<=', '>='].includes(t.operator) || t.left.name !== name) throw new Error('for 只支援 i <= b 或 i >= b');
        const by = n.update.type === 'UpdateExpression' ? 1 : n.update.right.value;
        const b = { type: 'controls_for', fields: { VAR: vid(name) }, inputs: { FROM: { block: expr(v.init) }, TO: { block: expr(t.right) }, BY: { block: num(Math.abs(by)) } } };
        const d = body(n.body); if (d) b.inputs.DO = d; return [b];
      }
      case 'ForOfStatement': {
        const name = n.left.declarations[0].id.name;
        const b = { type: 'controls_forEach', fields: { VAR: vid(name) }, inputs: { LIST: { block: expr(n.right) } } };
        const d = body(n.body); if (d) b.inputs.DO = d; return [b];
      }
      case 'BreakStatement': return [{ type: 'controls_flow_statements', fields: { FLOW: 'BREAK' } }];
      case 'ContinueStatement': return [{ type: 'controls_flow_statements', fields: { FLOW: 'CONTINUE' } }];
      case 'BlockStatement': return n.body.flatMap(stmt);
      case 'EmptyStatement': return [];
    }
    throw new Error('不支援的敘述類型：' + n.type);
  }
  function chain(list) {
    if (!list.length) return null;
    for (let i = list.length - 2; i >= 0; i--) list[i].next = { block: list[i + 1] };
    return list[0];
  }
  function body(n) { const c = chain(n.type === 'BlockStatement' ? n.body.flatMap(stmt) : stmt(n)); return c ? { block: c } : null; }

  const top = chain(ast.body.flatMap(stmt));
  if (top) { top.x = 30; top.y = 30; }
  if (notes.length) throw new Error('註解沒有對應到積木：' + notes.map((x) => x[0]).join(' / '));
  return { variables: [...vars].map(([name, id]) => ({ name, id })), blocks: { languageVersion: 0, blocks: top ? [top] : [] }, steps: used };
}
module.exports = { convert };
