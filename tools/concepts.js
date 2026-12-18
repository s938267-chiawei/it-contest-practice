// 程式設計基本概念：定義、範例（JavaScript 子集，會轉成積木）與自動標示
// 每一題的概念由「參考解答用到哪些積木與結構」自動判斷。
const CONCEPTS = [
  { id: 'io', icon: '⌨️', name: '輸入與輸出', color: '#c1622f',
    what: '程式從「輸入資料」讀進數字或文字，處理完再把答案「輸出」。競賽題目都是：讀入 → 計算 → 輸出。',
    like: '就像販賣機：投錢、按按鈕（輸入），掉出飲料（輸出）。',
    points: ['「讀入一個數字」每用一次就依序拿下一筆資料（空白或換行分隔）。', '「讀入一行文字」會拿一整行；「讀入一行清單」把一行用空白切成清單。', '輸出格式要和題目完全一樣：大小寫、全形半形、要不要換行都很重要。'],
    blocks: '讀入一個數字、讀入一行文字、輸出',
    example: { code: `let name = readLine();\nprint(join('你好，', name));`, input: '小明', output: '你好，小明' } },
  { id: 'var', icon: '📦', name: '變數', color: '#a55b80',
    what: '變數是有名字的盒子，可以把資料存起來，之後再拿出來用或改掉。',
    like: '像貼了標籤的置物盒：「分數」盒子裡放 85，需要時打開來看。',
    points: ['讀進來的資料通常要先存進變數，因為「讀入」積木每用一次就會讀下一筆。', '「設定」會把盒子裡的東西換掉，舊的值就不見了。', '變數名字取得有意義（例如 total、count），程式比較好讀。'],
    blocks: '設定變數為、變數',
    example: { code: `let a = readNum();\nlet b = readNum();\nlet t = a;\na = b;\nb = t;\nprint(a);\nprint(b);`, input: '3 8', output: '8\n3' } },
  { id: 'math', icon: '➗', name: '數學運算', color: '#5b67a5',
    what: '用加減乘除、次方、四捨五入、絕對值等積木把數字算出結果。',
    like: '程式就是一台很聽話的計算機，但「先乘除後加減」的順序要靠積木怎麼疊來決定。',
    points: ['積木疊在越裡面的越先算，例如 (a + b) × 2。', '一般除法會有小數；只要整數部分要用「整數除以」。', '題目要求小數位數時，用「四捨五入到小數第 N 位」。'],
    blocks: '四則運算、四捨五入、絕對值、平方根',
    example: { code: `let w = readNum();\nlet h = readNum();\nprint(w * h);\nprint(2 * (w + h));`, input: '3 4', output: '12\n14' } },
  { id: 'mod', icon: '🔢', name: '整除與餘數', color: '#3f7fa8',
    what: '「取餘數」和「整數除以」是競賽最常用的兩個運算：判斷奇偶、倍數，或把數字拆成一位一位。',
    like: '17 顆糖分給 5 個人：每人 3 顆（整數除以），剩 2 顆（餘數）。',
    points: ['n 除以 2 的餘數是 0 → 偶數；n 除以 k 的餘數是 0 → n 是 k 的倍數。', 'n 除以 10 的餘數 = 個位數；n 整數除以 10 = 去掉個位數。', '重複「取個位數、去掉個位數」就能把每一位拆出來。'],
    blocks: '取餘數、整數除以',
    example: { code: `let n = readNum();\nprint(n % 10);\nprint(idiv(n, 10));`, input: '1234', output: '4\n123' } },
  { id: 'if', icon: '🔀', name: '條件判斷', color: '#5b80a5',
    what: '用「如果…否則…」讓程式依照條件走不同的路。條件是用比較積木（＝、≠、＞、＜…）得到的「真」或「假」。',
    like: '如果下雨就帶傘，否則戴帽子。',
    points: ['「否則如果」可以接很多個分支，由上往下檢查，第一個成立的才會執行。', '等級分類（90 以上 A、80 以上 B…）要從大的條件先判斷。', '別忘了「剛好等於」的邊界情況，例如 60 分算不算及格。'],
    blocks: '如果…否則、比較（＝ ＞ ＜ ≧ ≦ ≠）',
    example: { code: `let s = readNum();\nif (s >= 60) { print('及格'); } else { print('不及格'); }`, input: '75', output: '及格' } },
  { id: 'logic', icon: '🔗', name: '邏輯運算', color: '#4f8f8f',
    what: '用「且」、「或」、「不成立」把好幾個條件組合起來。',
    like: '「是週末 且 天氣好」才去郊遊；「生日 或 考滿分」就有獎勵。',
    points: ['「且」：兩邊都成立才成立。「或」：有一邊成立就成立。', '範圍判斷要用「且」：10 ≦ n 且 n ≦ 20。', '複雜條件可以先拆成小條件想清楚再組合。'],
    blocks: '且、或、不成立、真／假',
    example: { code: `let y = readNum();\nif ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) { print('閏年'); } else { print('平年'); }`, input: '2024', output: '閏年' } },
  { id: 'loop', icon: '🔁', name: '計次迴圈', color: '#5ba55b',
    what: '已經知道要做幾次時，用「重複 N 次」或「計數迴圈（i 從 1 數到 N）」讓同一段積木一直執行。',
    like: '跑操場 5 圈：不用寫 5 次「跑一圈」，說「重複 5 次」就好。',
    points: ['題目先給「有 N 筆資料」時，通常先讀 N，再重複 N 次讀資料。', '計數迴圈的變數 i 每次會自動加 1，可以拿來當第幾次、第幾個。', '「對清單中的每一項」會依序取出清單裡的每個值。'],
    blocks: '重複 N 次、計數迴圈、對清單中的每一項',
    example: { code: `let n = readNum();\nfor (let i = 1; i <= n; i++) { print(i * i); }`, input: '4', output: '1\n4\n9\n16' } },
  { id: 'while', icon: '⏳', name: '條件迴圈', color: '#3f9b6b',
    what: '不知道要做幾次、只知道「什麼時候停」時，用「當條件成立時重複」。',
    like: '一直吃到飽為止——不知道要吃幾口，但知道什麼時候停。',
    points: ['迴圈裡一定要有東西讓條件慢慢變成不成立，否則會無窮迴圈（執行超時）。', '拆位數、輾轉相除法、讀到 0 為止，都是條件迴圈的典型用法。', '「中斷迴圈」可以提早跳出。'],
    blocks: '當…重複、中斷迴圈',
    example: { code: `let n = readNum();\nlet c = 0;\nwhile (n > 0) {\n  n = idiv(n, 10);\n  c += 1;\n}\nprint(c);`, input: '20481', output: '5' } },
  { id: 'nested', icon: '🪆', name: '巢狀迴圈', color: '#2f8a5a',
    what: '迴圈裡面再放一個迴圈。外圈每跑一次，內圈就會完整跑一輪，常用來印圖形、做表格、兩兩比較。',
    like: '時鐘：分針（外圈）走一格，秒針（內圈）就要轉完一整圈。',
    points: ['外圈控制「第幾行」，內圈控制「這一行做幾次」。', '內外圈的計數變數名字要不同（例如 i 和 j）。', '執行次數是相乘的：外圈 N 次 × 內圈 M 次。'],
    blocks: '迴圈裡放迴圈',
    example: { code: `let n = readNum();\nfor (let i = 1; i <= n; i++) {\n  let line = '';\n  for (let j = 1; j <= i; j++) { line = join(line, '*'); }\n  print(line);\n}`, input: '3', output: '*\n**\n***' } },
  { id: 'accum', icon: '➕', name: '累加與計數', color: '#8a7a2f',
    what: '先準備一個從 0 開始的變數，在迴圈裡一次一次加上去：可以算總和、平均，或數有幾個符合條件。',
    like: '存錢筒：每天放一點進去，最後打開就是總額。',
    points: ['迴圈開始「之前」要先把總和或計數設成 0。', '總和用「把 total 加上 x」；計數用「把 count 加上 1」。', '平均 = 總和 ÷ 個數，最後再算。'],
    blocks: '把變數加上、設定變數為（變數＋…）',
    example: { code: `let n = readNum();\nlet total = 0;\nrepeat(n, () => { total += readNum(); });\nprint(total);`, input: '4\n3 5 2 8', output: '18' } },
  { id: 'maxmin', icon: '🏔️', name: '找最大／最小值', color: '#a5765b',
    what: '先假設第一個是最大（或最小），再一個一個比較，遇到更大的就換掉。',
    like: '打擂台：台上先站一個人，新的挑戰者比較強就換他站上去。',
    points: ['起始值用「第一筆資料」最安全，不要隨便用 0（資料可能都是負數）。', '「＞」和「≧」的差別會影響相同值時記下的是第一個還是最後一個。', '清單可以直接用「清單中的最大值／最小值」積木。'],
    blocks: '如果（x ＞ 最大）就設定、清單的最大值',
    example: { code: `let n = readNum();\nlet m = readNum();\nrepeat(n - 1, () => {\n  let x = readNum();\n  if (x > m) { m = x; }\n});\nprint(m);`, input: '5\n3 9 -2 7 4', output: '9' } },
  { id: 'string', icon: '🔤', name: '字串處理', color: '#5ba58c',
    what: '文字也是資料：可以接起來、算長度、取出第幾個字、找某個字在哪裡。',
    like: '把一串字母當成一排有編號的座位，第 1 個、第 2 個…都可以點名。',
    points: ['積木裡文字的位置是從 1 開始數。', '「建立字串使用」可以把好幾段接在一起，也常用來組合輸出格式。', '從頭到尾掃過每一個字，常和計次迴圈一起用。'],
    blocks: '建立字串使用、的長度、取得第 # 個字、尋找文字',
    example: { code: `let s = readLine();\nlet r = '';\nfor (let i = lenT(s); i >= 1; i--) { r = join(r, charAt(s, i)); }\nprint(r);`, input: 'ABCDE', output: 'EDCBA' } },
  { id: 'list', icon: '📋', name: '清單（陣列）', color: '#745ba5',
    what: '清單可以用一個名字存很多筆資料，再用「第幾個」把它們拿出來或改掉。',
    like: '一排置物櫃，櫃子 1、櫃子 2、櫃子 3…每格都能放東西。',
    points: ['積木裡清單的位置從 1 開始。', '需要「之後還要再看一次資料」時就要用清單存起來，例如先算平均再找高於平均的。', '可以用清單當計數器，例如統計每個數字出現幾次。'],
    blocks: '讀入一行清單、建立清單、取得第 # 項、設定第 # 項、長度',
    example: { code: `let a = readList();\nlet n = lenL(a);\nfor (let i = n; i >= 1; i--) { print(at(a, i)); }`, input: '10 20 30', output: '30\n20\n10' } },
  { id: 'sort', icon: '📶', name: '排序', color: '#a55b5b',
    what: '把資料由小到大（或由大到小）排好。排好之後，找中位數、前幾名、去除重複都會變簡單。',
    like: '體育課排隊：依身高由矮到高站好。',
    points: ['「排序清單」積木可以選數字或字母順序、遞增或遞減。', '也可以自己寫氣泡排序：相鄰兩個比較，順序不對就交換。', '交換兩個值要借一個暫存變數。'],
    blocks: '排序清單、交換清單中的兩項',
    example: { code: `let a = readList();\nlet b = sortNum(a);\nprint(listJoin(b, ' '));`, input: '5 2 9 1', output: '1 2 5 9' } },
];

const LOOPS = new Set(['controls_repeat_ext', 'controls_for', 'controls_forEach', 'controls_whileUntil', 'controls_repeat']);
const STRING_T = new Set(['text_join', 'text_charAt', 'text_length', 'text_indexOf', 'text_getSubstring', 'lists_split', 'text_isEmpty', 'text_append', 'text_changeCase', 'text_trim', 'to_number']);

function detect(sol) {
  const o = typeof sol === 'string' ? JSON.parse(sol) : sol;
  const found = new Set();
  const types = new Set();
  // 走訪：記錄每個積木外面包了幾層迴圈
  const visit = (b, loopDepth) => {
    if (!b || typeof b !== 'object') return;
    types.add(b.type);
    const isLoop = LOOPS.has(b.type);
    if (isLoop && loopDepth > 0) found.add('nested');
    const t = b.type;
    if (loopDepth > 0) {
      if (t === 'math_change') found.add('accum');
      if (t === 'variables_set' || t === 'text_append') {
        const name = b.fields && b.fields.VAR && (b.fields.VAR.name || b.fields.VAR.id || b.fields.VAR);
        const v = b.inputs && b.inputs.VALUE && b.inputs.VALUE.block;
        if (v && ['math_arithmetic', 'text_join'].includes(v.type) && JSON.stringify(v).includes(JSON.stringify(name))) {
          if (v.type === 'math_arithmetic' && ['ADD', 'MINUS', 'MULTIPLY'].includes(v.fields && v.fields.OP)) found.add('accum');
        }
      }
    }
    if (t === 'controls_if') {
      // 「如果 x ＞ m 就設定 m」：比較的一邊是變數，成立時設定同一個變數 → 找最大／最小
      const n = (b.extraState && b.extraState.elseIfCount) || 0;
      for (let k = 0; k <= n; k++) {
        const c = b.inputs && b.inputs['IF' + k] && b.inputs['IF' + k].block;
        const d = b.inputs && b.inputs['DO' + k] && b.inputs['DO' + k].block;
        if (!c || !d || c.type !== 'logic_compare' || !['GT', 'LT', 'GTE', 'LTE'].includes(c.fields && c.fields.OP)) continue;
        const sides = [c.inputs && c.inputs.A && c.inputs.A.block, c.inputs && c.inputs.B && c.inputs.B.block].filter(Boolean);
        const vars = sides.filter((s) => s.type === 'variables_get').map((s) => JSON.stringify(s.fields.VAR));
        for (let s = d; s; s = s.next && s.next.block) {
          if (s.type === 'variables_set' && vars.includes(JSON.stringify(s.fields.VAR))) found.add('maxmin');
          if (s.type === 'lists_setIndex' && sides.some((x) => x.type === 'lists_getIndex')) found.add('sort_swap');
        }
      }
    }
    if (t === 'math_on_list' && ['MAX', 'MIN'].includes(b.fields && b.fields.OP)) found.add('maxmin_list');
    const inner = isLoop ? loopDepth + 1 : loopDepth;
    for (const [k, v] of Object.entries(b.inputs || {})) {
      const isBody = isLoop && (k === 'DO' || k === 'DO0');
      if (v.block) visit(v.block, isBody ? inner : loopDepth);
      if (v.shadow) visit(v.shadow, loopDepth);
    }
    if (b.next && b.next.block) visit(b.next.block, loopDepth);
  };
  for (const b of (o.blocks && o.blocks.blocks) || []) visit(b, 0);
  const has = (...xs) => xs.some((x) => types.has(x));
  const out = [];
  if (has('io_print', 'io_print_inline', 'io_read_number', 'io_read_line', 'io_read_list', 'sc_ask')) out.push('io');
  if (has('variables_set')) out.push('var');
  if (has('math_arithmetic', 'math_single', 'math_round', 'math_to_fixed', 'math_on_list')) out.push('math');
  if (has('math_modulo', 'math_int_div')) out.push('mod');
  if (has('controls_if')) out.push('if');
  if (has('logic_operation', 'logic_negate')) out.push('logic');
  if (has('controls_repeat_ext', 'controls_for', 'controls_forEach', 'controls_repeat')) out.push('loop');
  if (has('controls_whileUntil')) out.push('while');
  if (found.has('nested')) out.push('nested');
  if (found.has('accum')) out.push('accum');
  if (found.has('maxmin') || found.has('maxmin_list')) out.push('maxmin');
  if ([...types].some((x) => STRING_T.has(x))) out.push('string');
  if ([...types].some((x) => x.startsWith('lists_') && x !== 'lists_split') || has('io_read_list', 'controls_forEach')) out.push('list');
  if (has('lists_sort') || (found.has('sort_swap') && found.has('nested'))) out.push('sort');
  return out;
}

module.exports = { CONCEPTS, detect };
