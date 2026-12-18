// 自訂積木與 JavaScript 產生器（瀏覽器與 Node 驗證程式共用）
// 用法：installBlocks(Blockly, javascriptGenerator, Order)
// 積木文字（Blockly 模式）；Scratch 模式會在瀏覽器中換成 Scratch 的說法
var OJ_MSG_BLOCKLY = { OJ_READ_NUM: '讀入一個數字', OJ_READ_LINE: '讀入一行文字', OJ_READ_LIST: '讀入一行數字成為清單', OJ_PRINT: '輸出 %1', OJ_PRINT_INLINE: '輸出 %1 （不換行）',
  OJ_FLAG: '當程式開始執行', OJ_ASK: '詢問並等待（讀入下一筆資料）', OJ_ANSWER: '答案' };
var OJ_MSG_SCRATCH = { OJ_READ_NUM: '詢問並取得答案', OJ_READ_LINE: '詢問並取得一整行', OJ_READ_LIST: '詢問一整行並變成清單', OJ_PRINT: '說 %1', OJ_PRINT_INLINE: '說 %1 （不換行）',
  OJ_FLAG: '當 🏁 被點擊', OJ_ASK: '詢問並等待', OJ_ANSWER: '答案' };
function installBlocks(Blockly, G, O) {
  const IO = 20, MATH = 230, TEXT = 160;
  for (const k in OJ_MSG_BLOCKLY) if (!Blockly.Msg[k]) Blockly.Msg[k] = OJ_MSG_BLOCKLY[k];
  Blockly.defineBlocksWithJsonArray([
    { type: 'io_read_number', message0: '%{BKY_OJ_READ_NUM}', output: null, style: 'io_blocks', tooltip: '從輸入資料依序取得下一筆資料（以空白或換行分隔）；是數字就變成數字，否則保留文字' },
    { type: 'io_read_line', message0: '%{BKY_OJ_READ_LINE}', output: 'String', style: 'io_blocks', tooltip: '從輸入資料取得一整行文字' },
    { type: 'io_read_list', message0: '%{BKY_OJ_READ_LIST}', output: 'Array', style: 'io_blocks', tooltip: '讀入一整行，以空白分隔，變成清單' },
    { type: 'io_print', message0: '%{BKY_OJ_PRINT}', args0: [{ type: 'input_value', name: 'TEXT' }], previousStatement: null, nextStatement: null, style: 'io_out_blocks', tooltip: '輸出內容並換行' },
    { type: 'io_print_inline', message0: '%{BKY_OJ_PRINT_INLINE}', args0: [{ type: 'input_value', name: 'TEXT' }], previousStatement: null, nextStatement: null, style: 'io_out_blocks', tooltip: '輸出內容但不換行' },
    { type: 'sc_when_flag', message0: '%{BKY_OJ_FLAG}', nextStatement: null, style: 'hat_blocks', hat: 'cap', tooltip: '程式從這裡開始（可以不用）' },
    { type: 'sc_ask', message0: '%{BKY_OJ_ASK}', previousStatement: null, nextStatement: null, style: 'io_blocks', tooltip: '讀入下一筆資料，存到「答案」' },
    { type: 'sc_answer', message0: '%{BKY_OJ_ANSWER}', output: null, style: 'io_blocks', tooltip: '最近一次「詢問並等待」讀到的資料' },
    { type: 'math_int_div', message0: '%1 整數除以 %2', args0: [{ type: 'input_value', name: 'A', check: 'Number' }, { type: 'input_value', name: 'B', check: 'Number' }], inputsInline: true, output: 'Number', colour: MATH, tooltip: '相除後只取整數部分（無條件捨去），例如 7 整數除以 2 = 3' },
    { type: 'to_number', message0: '轉成數字 %1', args0: [{ type: 'input_value', name: 'VALUE' }], output: 'Number', colour: MATH, tooltip: '把文字（例如 "7"）轉成可以計算的數字 7' },
    { type: 'math_to_fixed', message0: '%1 四捨五入到小數第 %2 位', args0: [{ type: 'input_value', name: 'NUM', check: 'Number' }, { type: 'input_value', name: 'DIGITS', check: 'Number' }], inputsInline: true, output: 'String', colour: MATH, tooltip: '四捨五入並固定顯示小數位數，例如 3.1 → 3.10' },
  ]);
  G.forBlock['io_read_number'] = () => ['__io.readNumber()', O.FUNCTION_CALL];
  G.forBlock['sc_when_flag'] = () => '';
  G.forBlock['sc_ask'] = () => '__io.ask();\n';
  G.forBlock['sc_answer'] = () => ['__io.answer', O.MEMBER];
  G.forBlock['io_read_line'] = () => ['__io.readLine()', O.FUNCTION_CALL];
  G.forBlock['io_read_list'] = () => ['__io.readList()', O.FUNCTION_CALL];
  G.forBlock['io_print'] = (b, g) => `__io.print(${g.valueToCode(b, 'TEXT', O.NONE) || "''"});\n`;
  G.forBlock['io_print_inline'] = (b, g) => `__io.printInline(${g.valueToCode(b, 'TEXT', O.NONE) || "''"});\n`;
  G.forBlock['text_print'] = (b, g) => `__io.print(${g.valueToCode(b, 'TEXT', O.NONE) || "''"});\n`;
  G.forBlock['math_int_div'] = (b, g) => [`Math.floor(${g.valueToCode(b, 'A', O.DIVISION) || 0} / ${g.valueToCode(b, 'B', O.DIVISION) || 1})`, O.FUNCTION_CALL];
  G.forBlock['to_number'] = (b, g) => [`Number(${g.valueToCode(b, 'VALUE', O.NONE) || 0})`, O.FUNCTION_CALL];
  G.forBlock['math_to_fixed'] = (b, g) => [`__io.toFixed(${g.valueToCode(b, 'NUM', O.NONE) || 0}, ${g.valueToCode(b, 'DIGITS', O.NONE) || 0})`, O.FUNCTION_CALL];
  G.INFINITE_LOOP_TRAP = '__io.tick();\n';
}
// 執行環境（Web Worker 與 Node 共用）：回傳 io 物件與取得輸出的函式
function makeIO(input) {
  var lines = String(input || '').replace(/\r/g, '').split('\n'), li = 0, col = 0, out = [], cur = '', steps = 0, size = 0;
  function fmt(v) {
    if (Array.isArray(v)) return v.map(fmt).join(' ');
    if (v === true) return 'true'; if (v === false) return 'false';
    if (typeof v === 'number') { if (!isFinite(v)) return String(v); if (!Number.isInteger(v)) return String(Math.round(v * 1e10) / 1e10); }
    return String(v);
  }
  function tok() { while (li < lines.length) { var re = /\S+/g; re.lastIndex = col; var m = re.exec(lines[li]); if (m) { col = m.index + m[0].length; return m[0]; } li++; col = 0; } return null; }
  var io = {
    answer: '',
    ask: function () { io.answer = io.readNumber(); },
    readNumber: function () { var t = tok(); if (t === null) throw new Error('沒有更多輸入資料可以讀了'); var n = Number(t); return isNaN(n) ? t : n; },
    readLine: function () {
      if (col > 0 && li < lines.length && lines[li].slice(col).trim() === '') { li++; col = 0; }
      if (li >= lines.length) throw new Error('沒有更多輸入資料可以讀了');
      var s = lines[li].slice(col); li++; col = 0; return s.trim();
    },
    readList: function () { var s = io.readLine(); if (s === '') return []; var a = s.split(/\s+/); return a.every(function (x) { return !isNaN(Number(x)); }) ? a.map(Number) : a; },
    print: function (v) { cur += fmt(v); size += cur.length; out.push(cur); cur = ''; if (size > 200000) throw new Error('輸出的資料太多了'); },
    printInline: function (v) { cur += fmt(v); if (cur.length > 200000) throw new Error('輸出的資料太多了'); },
    toFixed: function (x, d) { x = Number(x); d = Math.max(0, Math.min(10, Math.floor(Number(d) || 0))); var p = Math.pow(10, d); return (Math.round((x + (x >= 0 ? 1 : -1) * 1e-9) * p) / p).toFixed(d); },
    tick: function () { if (++steps > 30000000) { var e = new Error('執行太久了，可能是無窮迴圈'); e.tle = true; throw e; } }
  };
  return { io: io, output: function () { var o = out.slice(); if (cur !== '') o.push(cur); return o.join('\n'); } };
}
if (typeof module !== 'undefined') module.exports = { installBlocks, makeIO, OJ_MSG_BLOCKLY, OJ_MSG_SCRATCH };
