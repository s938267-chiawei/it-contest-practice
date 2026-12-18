// 產生題庫：每題以參考解答自動計算測資的正確輸出，避免手算錯誤。
// 用法：node tools/build_problems.js  → 輸出 data/problems.json
// tag: 'contest' 表示參考歷屆資訊科技競賽題型（來源：滿州國中 Padlet 參考資料）
const fs = require('fs');
const path = require('path');

const L = (s) => s.trim().split('\n');
const nums = (s) => s.trim().split(/\s+/).map(Number);
const isPrime = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };

const P = [];
const add = (p) => P.push(p);

/* ═════════ 入門 level 1：輸入、輸出與運算 ═════════ */
add({ level: 1, title: '原樣輸出',
  description: '讀入一行字串 S，原封不動地輸出。這是所有程式題目的第一步：學會「讀入」和「輸出」。',
  input: '一行字串 S（不含空白）。', output: '輸出 S。',
  hint: '把「讀入一行文字」積木放進「輸出」積木裡就完成了！',
  solve: (s) => s.trim(), tests: ['HELLO', 'TAIPEI', 'abc123', 'Blockly', 'X'] });
add({ level: 1, title: '輸出兩次',
  description: '讀入一行字串 S，把 S 接在 S 的後面輸出（字串串接）。',
  input: '一行字串 S（不含空白）。', output: '輸出 S 接 S。',
  hint: '使用「文字」分類中的「建立字串使用」積木，把兩個 S 接起來。先用變數把讀入的文字存起來喔！',
  solve: (s) => s.trim() + s.trim(), tests: ['ABC', '7', 'Hi', 'pingtung', '00'] });
add({ level: 1, title: '字串長度',
  description: '讀入一行字串 S，輸出 S 有幾個字元。',
  input: '一行字串 S（不含空白，長度 1～100）。', output: '輸出 S 的長度。',
  hint: '「文字」分類中有「的長度」積木。',
  solve: (s) => String(s.trim().length), tests: ['BANANA', 'A', 'APPLE', 'ProgrammingIsFun', 'abcdefghijklmnopqrstuvwxyz'] });
add({ level: 1, title: '你好，資訊競賽',
  description: '讀入一位同學的名字，然後向他打招呼。',
  input: '一行文字，代表名字（不含空白）。', output: '輸出一行：「你好，名字！」（使用全形逗號與全形驚嘆號）。',
  solve: (s) => `你好，${s.trim()}！`, tests: ['小明', '王大同', 'Amy', '陳小華', 'Bob'] });
add({ level: 1, title: '兩數相加',
  description: '讀入兩個整數 a 和 b，輸出它們的和。',
  input: '一行，兩個整數 a、b，以空白分隔（-10000 ≤ a, b ≤ 10000）。', output: '輸出 a + b 的結果。',
  hint: '「讀入一個數字」積木每用一次，就會依序取得下一個數字。',
  solve: (s) => { const [a, b] = nums(s); return String(a + b); }, tests: ['3 5', '100 -30', '0 0', '-7 -8', '9999 10000', '1234 4321'] });
add({ level: 1, title: '長方形的面積與周長',
  description: '已知長方形的長和寬，請算出它的面積和周長。',
  input: '一行，兩個正整數：長 w 與寬 h（1 ≤ w, h ≤ 1000）。', output: '第一行輸出面積，第二行輸出周長。',
  solve: (s) => { const [w, h] = nums(s); return `${w * h}\n${2 * (w + h)}`; }, tests: ['3 4', '10 10', '1 1', '25 8', '1000 999', '7 13'] });
add({ level: 1, title: '溫度轉換',
  description: '把攝氏溫度 C 轉換成華氏溫度 F。公式：F = C × 9 ÷ 5 + 32。',
  input: '一個整數 C，保證是 5 的倍數（-100 ≤ C ≤ 200）。', output: '輸出換算後的華氏溫度（整數）。',
  hint: '先乘再除，結果才會剛好是整數。',
  solve: (s) => String(nums(s)[0] * 9 / 5 + 32), tests: ['100', '0', '-40', '35', '-100', '200', '25'] });
add({ level: 1, title: '買鉛筆找零錢',
  description: '一支鉛筆 p 元，小華買了 n 支，付給老闆 m 元。請問老闆要找多少錢？',
  input: '一行，三個整數 p、n、m，保證 m ≥ p × n（1 ≤ p ≤ 100，1 ≤ n ≤ 50，m ≤ 10000）。', output: '輸出應找回的金額。',
  solve: (s) => { const [p, n, m] = nums(s); return String(m - p * n); }, tests: ['12 3 100', '5 10 50', '25 4 1000', '99 50 5000', '1 1 1', '18 7 500'] });

/* ═════════ 基礎 level 2：條件判斷 ═════════ */
add({ level: 2, title: '奇偶數判斷',
  description: '讀入一個整數，判斷它是奇數還是偶數。',
  input: '一個整數 n（-1000000 ≤ n ≤ 1000000）。', output: '若 n 為偶數輸出「偶數」，否則輸出「奇數」。',
  hint: '用「取餘數」積木：n 除以 2 的餘數是 0 就是偶數。負數也要小心喔！',
  solve: (s) => (Math.abs(nums(s)[0]) % 2 === 0 ? '偶數' : '奇數'), tests: ['7', '10', '0', '-3', '-8', '999999', '1000000'] });
add({ level: 2, title: '及格與否',
  description: '讀入一個分數，60 分（含）以上為及格，否則不及格。',
  input: '一個整數分數 s（0 ≤ s ≤ 100）。', output: '及格輸出 PASS，不及格輸出 FAIL（英文大寫）。',
  solve: (s) => (nums(s)[0] >= 60 ? 'PASS' : 'FAIL'), tests: ['59', '60', '100', '0', '75', '1'] });
add({ level: 2, title: '閏年判斷',
  description: '西元年份若「能被 4 整除但不能被 100 整除」，或「能被 400 整除」，就是閏年。請判斷輸入的年份是不是閏年。',
  input: '一個正整數 y（1 ≤ y ≤ 9999）。', output: '是閏年輸出「閏年」，否則輸出「平年」。',
  hint: '可以用「且」、「或」積木組合多個條件。',
  solve: (s) => { const y = nums(s)[0]; return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? '閏年' : '平年'; }, tests: ['2024', '2023', '1900', '2000', '2100', '1600', '4', '2026'] });
add({ level: 2, title: '三數找最大',
  description: '讀入三個整數，輸出其中最大的數。',
  input: '一行，三個整數 a、b、c（-10000 ≤ a, b, c ≤ 10000）。', output: '輸出最大值。',
  hint: '可以用巢狀的「如果」判斷，或先假設 a 最大，再和 b、c 比較。',
  solve: (s) => String(Math.max(...nums(s))), tests: ['3 9 5', '10 2 7', '1 2 30', '-5 -2 -9', '4 4 4', '-1 0 -1', '10000 -10000 0'] });
add({ level: 2, title: '等級評分',
  description: '依照分數換算等級：90 分以上為 A，80～89 為 B，70～79 為 C，60～69 為 D，60 分以下為 F。',
  input: '一個整數分數 s（0 ≤ s ≤ 100）。', output: '輸出對應的等級字母。',
  hint: '多重分支：使用「如果…否則如果…否則」積木（點積木左上角的齒輪可以增加「否則如果」）。',
  solve: (s) => { const x = nums(s)[0]; return x >= 90 ? 'A' : x >= 80 ? 'B' : x >= 70 ? 'C' : x >= 60 ? 'D' : 'F'; }, tests: ['85', '95', '80', '79', '60', '59', '0', '100', '70'] });
add({ level: 2, title: '三角形構成',
  description: '給你三條邊長，判斷它們能不能圍成一個三角形。條件是：任意兩邊之和都要大於第三邊。',
  input: '一行，三個正整數 a、b、c（1 ≤ a, b, c ≤ 10000）。', output: '可以構成三角形輸出「是」，否則輸出「否」。',
  solve: (s) => { const [a, b, c] = nums(s); return a + b > c && a + c > b && b + c > a ? '是' : '否'; }, tests: ['1 1 5', '3 4 5', '1 2 3', '5 5 5', '10 1 10', '2 7 4', '100 1 100'] });
add({ level: 2, title: '象限判斷',
  description: '輸入平面上一個點的 X 座標與 Y 座標，判斷它在第幾象限。',
  input: '一行，兩個整數 X、Y，保證都不為 0（-1000 ≤ X, Y ≤ 1000）。', output: '輸出「第一象限」、「第二象限」、「第三象限」或「第四象限」。',
  hint: '第一象限：X>0 且 Y>0；第二象限：X<0 且 Y>0；第三象限：X<0 且 Y<0；第四象限：X>0 且 Y<0。',
  solve: (s) => { const [x, y] = nums(s); return x > 0 ? (y > 0 ? '第一象限' : '第四象限') : (y > 0 ? '第二象限' : '第三象限'); }, tests: ['-3 5', '1 1', '-2 -9', '7 -1', '1000 -1000', '-1 1'] });
add({ level: 2, title: '季節分類',
  description: '輸入月份，輸出對應的季節：3～5 月為春天，6～8 月為夏天，9～11 月為秋天，12、1、2 月為冬天。',
  input: '一個整數 m（1 ≤ m ≤ 12）。', output: '輸出「春天」、「夏天」、「秋天」或「冬天」。',
  solve: (s) => { const m = nums(s)[0]; return m >= 3 && m <= 5 ? '春天' : m >= 6 && m <= 8 ? '夏天' : m >= 9 && m <= 11 ? '秋天' : '冬天'; }, tests: ['1', '3', '5', '6', '8', '9', '11', '12', '2'] });
add({ level: 2, title: '停車費計算',
  description: '某停車場收費方式：停車 30 分鐘以內（含）免費；超過 30 分鐘後，全部時間每 30 分鐘收 20 元，未滿 30 分鐘以 30 分鐘計；但一次最多收 300 元。請算出停車費。',
  input: '一個整數 t，代表停車分鐘數（0 ≤ t ≤ 1440）。', output: '輸出停車費。',
  hint: '例如停 45 分鐘：超過 30 分鐘，所以 45 分鐘全部計費，45 分鐘算 2 個 30 分鐘，共 40 元。',
  solve: (s) => { const t = nums(s)[0]; if (t <= 30) return '0'; return String(Math.min(300, Math.ceil(t / 30) * 20)); }, tests: ['45', '30', '0', '31', '60', '61', '240', '1440', '449', '450', '451'] });
add({ level: 2, title: '遊樂場', tag: 'contest',
  description: '主題遊樂園的門票分成兒童票與成人票：兒童票每張 400 元，成人票每張 500 元。另外有親子套票組：1 張兒童票加 1 張成人票，每組 800 元。輸入兒童人數與成人人數，請算出最優惠的總票價。',
  input: '第一行為兒童人數 a，第二行為成人人數 b（0 ≤ a, b ≤ 1000）。', output: '輸出最優惠的總價。',
  hint: '能湊成親子套票的組數是「兒童人數和成人人數比較小的那一個」，剩下的人再分別買單張票。',
  solve: (s) => { const [a, b] = nums(s); const k = Math.min(a, b); return String(k * 800 + (a - k) * 400 + (b - k) * 500); }, tests: ['5\n5', '6\n3', '0\n0', '0\n4', '2\n7', '1000\n999', '1\n0'] });

/* ═════════ 進階 level 3：迴圈 ═════════ */
add({ level: 3, title: '連續數字加總',
  description: '計算 1 + 2 + 3 + … + N 的總和。',
  input: '一個正整數 N（1 ≤ N ≤ 10000）。', output: '輸出總和。',
  hint: '使用「計數迴圈」積木，讓變數從 1 數到 N，每次把變數加進總和。',
  solve: (s) => { const n = nums(s)[0]; return String(n * (n + 1) / 2); }, tests: ['10', '1', '100', '9999', '10000', '37'] });
add({ level: 3, title: '數列加總',
  description: '先輸入數列有幾個數字，再輸入這些數字，請算出這個數列的總和。',
  input: '第一行為整數 n（1 ≤ n ≤ 100）；第二行為 n 個以空白分隔的整數（每個介於 -10000 到 10000）。', output: '輸出 n 個數字的總和。',
  hint: '先讀入 n，再用「重複 n 次」積木，每次「讀入一個數字」加進總和。',
  solve: (s) => { const a = nums(s); let t = 0; for (let i = 1; i <= a[0]; i++) t += a[i]; return String(t); }, tests: ['3\n50 30 20', '2\n40 35', '1\n7', '5\n-1 -2 -3 -4 -5', '6\n100 200 300 400 500 600'] });
add({ level: 3, title: '九九乘法表',
  description: '讀入一個整數 N，輸出 N 的乘法表（乘 1 到乘 9）。',
  input: '一個整數 N（1 ≤ N ≤ 99）。', output: '共 9 行，第 i 行格式為「N*i=答案」，中間沒有空白。例如 3*2=6。',
  solve: (s) => { const n = nums(s)[0]; const o = []; for (let i = 1; i <= 9; i++) o.push(`${n}*${i}=${n * i}`); return o.join('\n'); }, tests: ['3', '9', '1', '12', '99'] });
add({ level: 3, title: '階乘計算',
  description: 'N 的階乘寫成 N!，等於 1 × 2 × 3 × … × N。請算出 N!。',
  input: '一個正整數 N（1 ≤ N ≤ 18）。', output: '輸出 N! 的值。',
  hint: '累乘時，乘積的初始值要設成 1，不是 0 喔！',
  solve: (s) => { const n = nums(s)[0]; let r = 1; for (let i = 2; i <= n; i++) r *= i; return String(r); }, tests: ['5', '1', '3', '10', '18', '12'] });
add({ level: 3, title: '正因數尋找',
  description: '找出正整數 N 的所有正因數（可以整除 N 的正整數），由小到大輸出。',
  input: '一個正整數 N（1 ≤ N ≤ 10000）。', output: '一行，由小到大輸出所有正因數，以一個空白分隔。',
  hint: '用迴圈檢查 1 到 N，如果 N 除以 i 的餘數是 0，i 就是因數。可以用「輸出（不換行）」把數字輸出在同一行。',
  solve: (s) => { const n = nums(s)[0]; const o = []; for (let i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o.join(' '); }, tests: ['6', '1', '7', '12', '100', '9973', '360'] });
add({ level: 3, title: '質數判斷',
  description: '質數是大於 1、且只有 1 和自己兩個因數的整數。請判斷輸入的數是不是質數。',
  input: '一個整數 N（1 ≤ N ≤ 1000000）。', output: '是質數輸出「是」，否則輸出「否」。',
  hint: '只要檢查 2 到 √N 之間有沒有可以整除 N 的數就好，這樣會快很多（優化迴圈）。',
  solve: (s) => (isPrime(nums(s)[0]) ? '是' : '否'), tests: ['7', '1', '2', '9', '97', '999983', '1000000', '15', '7919'] });
add({ level: 3, title: '猜數字遊戲',
  description: '猜數字遊戲：系統先決定一個目標數字，玩家依序猜數字。每猜一次就回應「猜高了」、「猜低了」或「猜對了」。一旦猜對，遊戲就結束，後面的猜測不用理會。',
  input: '第一行為目標數字 T；第二行為猜測次數 n（1 ≤ n ≤ 50）；第三行為 n 個以空白分隔的猜測值。', output: '每次猜測輸出一行回應，猜對後就停止輸出。',
  hint: '可以用「重複 當…」迴圈，條件是「還沒猜對而且還有猜測值」。',
  solve: (s) => { const a = nums(s); const t = a[0], n = a[1]; const o = []; for (let i = 0; i < n; i++) { const g = a[2 + i]; if (g > t) o.push('猜高了'); else if (g < t) o.push('猜低了'); else { o.push('猜對了'); break; } } return o.join('\n'); },
  tests: ['50\n3\n40 60 50', '7\n1\n7', '30\n4\n50 10 30 30', '100\n3\n1 2 3', '25\n5\n50 25 12 37 25'] });
add({ level: 3, title: '星星三角形',
  description: '輸出一個高度為 n 的直角三角形，第 i 行有 i 顆星星「*」。',
  input: '一個整數 n（1 ≤ n ≤ 30）。', output: '共 n 行，第 i 行輸出 i 個「*」，中間沒有空白。',
  hint: '可以用兩層迴圈；或在每一行把字串接上一顆星星再輸出。',
  solve: (s) => { const n = nums(s)[0]; const o = []; for (let i = 1; i <= n; i++) o.push('*'.repeat(i)); return o.join('\n'); }, tests: ['4', '1', '2', '7', '30'] });
add({ level: 3, title: '找零錢計算',
  description: '收銀機要用最少張數的紙鈔與硬幣找錢。面額有 1000、500、100、50、10、5、1 元。請算出找 X 元時，每種面額各需要幾張（枚）。',
  input: '一個整數 X（0 ≤ X ≤ 10000）。', output: '共 7 行，依序輸出 1000、500、100、50、10、5、1 元的數量。',
  hint: '從大面額開始：數量 = X 整數除以面額，剩下的錢 = X 除以面額的餘數。',
  solve: (s) => { let x = nums(s)[0]; const o = []; for (const d of [1000, 500, 100, 50, 10, 5, 1]) { o.push(Math.floor(x / d)); x %= d; } return o.join('\n'); }, tests: ['1888', '0', '4', '10000', '666', '2345', '999'] });
add({ level: 3, title: '超商收銀結帳', tag: 'contest',
  description: '顧客到超商購物，收銀機依序讀取每樣商品的價格，最後顧客拿出一筆錢付款。請先算出所有商品的總金額：如果付款金額大於或等於總金額，輸出應找的金額；如果付款金額不足，輸出「付款金額不足」。',
  input: '第一行：整數 N，代表購買的商品數量（1 ≤ N ≤ 100）。第二行：N 個整數，代表每樣商品的價格。第三行：一個整數，代表付款金額。', output: '付款足夠輸出應找的金額（整數）；不足則輸出「付款金額不足」。',
  solve: (s) => { const a = nums(s); const n = a[0]; let t = 0; for (let i = 1; i <= n; i++) t += a[i]; const pay = a[n + 1]; return pay >= t ? String(pay - t) : '付款金額不足'; },
  tests: ['3\n50 20 30\n120', '2\n40 35\n60', '1\n100\n100', '4\n15 25 35 45\n1000', '5\n99 99 99 99 99\n494', '3\n1 2 3\n0'] });
add({ level: 3, title: '校園販賣機自動補貨', tag: 'contest',
  description: '學校販賣機販售多種飲料，每種飲料都有目前庫存量。為了避免缺貨，系統規定：庫存低於 10 罐的飲料，一律自動補貨到 20 罐；庫存大於或等於 10 罐的不補貨。請讀入各飲料的庫存，進行自動補貨後，輸出所有飲料的總罐數。',
  input: '第一行：整數 N，代表飲料的種類數（1 ≤ N ≤ 50）。第二行：N 個整數，代表各飲料目前的庫存量，以空白分隔。', output: '輸出自動補貨後的飲料總罐數。',
  solve: (s) => { const a = nums(s); let t = 0; for (let i = 1; i <= a[0]; i++) t += a[i] < 10 ? 20 : a[i]; return String(t); },
  tests: ['5\n12 8 5 20 18', '4\n9 9 9 9', '1\n10', '1\n0', '6\n10 9 30 1 15 100', '3\n25 25 25'] });

/* ═════════ 挑戰 level 4：字串與清單 ═════════ */
add({ level: 4, title: '字串反轉',
  description: '讀入一行字串 S，把它倒過來輸出。',
  input: '一行字串 S（不含空白，長度 1～100）。', output: '輸出倒過來的字串。',
  hint: '用計數迴圈從最後一個字元數回第一個字元（間隔 -1），把每個字元接到新字串上。',
  solve: (s) => s.trim().split('').reverse().join(''), tests: ['HELLO', 'A', 'abc', 'racecar', '12345', 'Pingtung2026'] });
add({ level: 4, title: '字元計數',
  description: '讀入一個字串與一個目標字元，計算目標字元在字串中出現了幾次（大小寫視為不同）。',
  input: '一行，包含字串 S 與目標字元 c，中間以一個空白分隔。', output: '輸出 c 在 S 中出現的次數。',
  hint: '可以用「讀入一個數字」積木分別讀到 S 和 c（它也能讀文字）。再用迴圈一個字一個字比較。',
  solve: (s) => { const [str, c] = s.trim().split(/\s+/); return String(str.split('').filter((x) => x === c).length); }, tests: ['BANANA A', 'BANANA N', 'BANANA Z', 'aAaAa a', 'mississippi s', 'X X'] });
add({ level: 4, title: '清單總和與平均',
  description: '讀入一行數字，算出它們的總和與平均。',
  input: '一行，若干個以空白分隔的整數（1～100 個，每個介於 0～1000）。', output: '第一行輸出總和；第二行輸出平均，四捨五入到整數。',
  hint: '用「讀入一行數字成為清單」一次讀完，再用「數學」分類中的「清單的總和」或迴圈加總。',
  solve: (s) => { const a = nums(s); const t = a.reduce((x, y) => x + y, 0); return `${t}\n${Math.round(t / a.length)}`; }, tests: ['1 2 3 4 5', '10', '1 2', '90 85 77 60', '0 0 0 1', '1000 999 998'] });
add({ level: 4, title: '清單找最大最小',
  description: '讀入一行數字，找出其中的最大值與最小值（極值搜尋）。',
  input: '一行，若干個以空白分隔的整數（1～100 個，每個介於 -10000～10000）。', output: '第一行輸出最大值，第二行輸出最小值。',
  hint: '先假設第一個數字同時是最大和最小，再用迴圈逐一比較。',
  solve: (s) => { const a = nums(s); return `${Math.max(...a)}\n${Math.min(...a)}`; }, tests: ['8 2 10 5', '7', '-1 -5 -3', '3 3 3', '100 -100 0 50 -50', '1 2 3 4 5 6 7 8 9'] });
add({ level: 4, title: '氣泡排序',
  description: '讀入一行亂序的數字，請由小到大排序後輸出。建議練習「氣泡排序」：重複比較相鄰兩個數字，順序錯了就交換。',
  input: '一行，若干個以空白分隔的整數（1～50 個）。', output: '一行，由小到大輸出，以一個空白分隔。',
  hint: '外層迴圈跑 n-1 次，內層迴圈比較第 j 個和第 j+1 個，如果前面比較大就交換。輸出整個清單時，數字會自動以空白分隔。',
  solve: (s) => nums(s).sort((a, b) => a - b).join(' '), tests: ['3 1 4 2', '5', '2 1', '9 8 7 6 5 4 3 2 1', '1 2 3', '10 -3 7 0 -3 22'] });
add({ level: 4, title: '數字的位數和',
  description: '讀入一個正整數，算出它每一位數字加起來的總和。例如 2026 的位數和是 2+0+2+6 = 10。',
  input: '一個正整數 N（1 ≤ N ≤ 1000000000）。', output: '輸出位數和。',
  hint: '「N 除以 10 的餘數」可以取出個位數，「N 整數除以 10」可以去掉個位數。也可以把 N 當成文字一個字一個字處理。',
  solve: (s) => String(s.trim().split('').reduce((a, c) => a + Number(c), 0)), tests: ['2026', '7', '1000000000', '999999999', '12345', '10'] });
add({ level: 4, title: '歌唱比賽', tag: 'contest',
  description: '歌唱比賽邀請多位評審評分，每位評審給 0～10 分。成績計算方式：把分數排序後，去除一個最高分和一個最低分，再計算剩餘分數的平均。',
  input: '第一行：評審人數 n（3 ≤ n ≤ 10）。第二行：n 個以空白分隔的整數分數。', output: '輸出平均分數（若不是整數，無條件捨去）。',
  hint: '其實不一定要排序：總和減掉最大值和最小值，再除以 n-2 就可以了。',
  solve: (s) => { const a = nums(s); const n = a[0]; const b = a.slice(1, n + 1); const t = b.reduce((x, y) => x + y, 0) - Math.max(...b) - Math.min(...b); return String(Math.floor(t / (n - 2))); },
  tests: ['5\n10 8 9 9 9', '5\n10 9 9 6 6', '5\n7 7 7 7 7', '3\n0 10 5', '6\n1 2 3 4 5 6', '4\n10 10 0 9'] });
add({ level: 4, title: '檢查碼', tag: 'contest',
  description: '書店的會員卡號格式為：1 個英文字母 + 4 個數字 + 1 個檢查碼。英文字母對應的數字為 A=11、B=13、C=15、D=17。把「字母對應的數字 + 4 個數字 + 檢查碼」全部加起來，除以 5 的餘數如果是 4，就是正確的會員卡號，否則就是偽造的。例如 B20135：13+2+0+1+3+5=24，24 除以 5 餘 4，是正確的卡號。',
  input: '一行會員卡號（字母只會是 A、B、C、D）。', output: '正確輸出 yes，不正確輸出 no。',
  hint: '用「取得文字中的第 # 個字」一個一個取出字元，數字字元可以直接拿去做加法運算。',
  solve: (s) => { const c = s.trim(); let t = { A: 11, B: 13, C: 15, D: 17 }[c[0]]; for (let i = 1; i < c.length; i++) t += Number(c[i]); return t % 5 === 4 ? 'yes' : 'no'; },
  tests: ['C20351', 'D15713', 'B20135', 'A15274', 'A00003', 'D99999', 'C12348'] });

/* ═════════ 高手 level 5：演算法綜合 ═════════ */
add({ level: 5, title: '最大公因數與最小公倍數',
  description: '讀入兩個正整數，求它們的最大公因數（GCD）與最小公倍數（LCM）。',
  input: '一行，兩個正整數 a、b（1 ≤ a, b ≤ 100000）。', output: '第一行輸出最大公因數，第二行輸出最小公倍數。',
  hint: '輾轉相除法：當 b 不是 0 時，重複「(a, b) 變成 (b, a 除以 b 的餘數)」。',
  solve: (s) => { let [a, b] = nums(s); const p = a * b; while (b) { [a, b] = [b, a % b]; } return `${a}\n${p / a}`; }, tests: ['12 18', '7 5', '100 100', '1 99999', '84 36', '99991 99989', '65536 1024'] });
add({ level: 5, title: '質數和', tag: 'contest',
  description: '輸入兩個 100 以內的正整數（由小到大），找出這兩個數之間（含兩端）的所有質數，計算這些質數的和。如果沒有質數，輸出 0。可以試試「埃拉托斯特尼篩法」：從 2 開始，把每個質數的倍數都刪除，最後沒被刪掉的就是質數。',
  input: '第一行：起始數 a；第二行：結束數 b（1 ≤ a ≤ b ≤ 100）。', output: '輸出 a 到 b 之間所有質數的和。',
  solve: (s) => { const [a, b] = nums(s); let t = 0; for (let i = a; i <= b; i++) if (isPrime(i)) t += i; return String(t); },
  tests: ['21\n30', '13\n19', '54\n58', '1\n1', '1\n100', '2\n2', '90\n100'] });
add({ level: 5, title: '購買紀念品', tag: 'contest',
  description: '小明到日本旅遊，回國前發現還有一些日幣沒花完，想用剩下的錢買最多件紀念品送給朋友。紀念品店有 M 種商品，每種商品有價格和剩餘數量。請算出在不超過剩下金額的情況下，最多可以買到幾件紀念品。',
  input: '第一行：整數 N，剩下的日幣總數。第二行：整數 M，商品種類數（1 ≤ M ≤ 50）。第三行：M 個整數，每種商品的價格。第四行：M 個整數，對應每種商品的剩餘數量。', output: '輸出最多可以買到的紀念品件數。',
  hint: '想買最多件，就要從最便宜的商品開始買（貪婪法）。可以先把商品依價格排序。',
  solve: (s) => { const ls = L(s); let n = Number(ls[0]); const pr = nums(ls[2]), q = nums(ls[3]); const it = pr.map((p, i) => [p, q[i]]).sort((a, b) => a[0] - b[0]); let c = 0; for (const [p, k] of it) { const t = Math.min(k, Math.floor(n / p)); c += t; n -= t * p; } return String(c); },
  tests: ['1000\n3\n100 300 200\n3 4 2', '500\n3\n600 700 800\n3 4 5', '10000\n1\n150\n100', '999\n4\n250 50 120 80\n2 3 1 5', '0\n2\n1 2\n5 5', '12345\n5\n1000 300 4500 75 600\n3 10 2 8 4'] });
add({ level: 5, title: '可口便當', tag: 'contest',
  description: '便當店主廚每天早上會先看當天所有訂單上的套餐（最多 9 種，編號 1～9），再列出套餐的烹煮順序。請依據訂單內容與主廚決定的烹煮順序，列出所有套餐被處理的順序。例如訂單為 8 9 9 9 8、烹煮順序為 9 8，就要先做三個 9 號餐，再做兩個 8 號餐，輸出 9 9 9 8 8。',
  input: '第一行：訂單數 N（1 ≤ N ≤ 100）。第二行：N 個套餐編號，以空白分隔。第三行：不同套餐的種類數 M。第四行：M 個套餐編號，代表烹煮順序。', output: '一行，依處理順序輸出 N 個套餐編號，以一個空白分隔。',
  hint: '依照烹煮順序，每一種套餐都去數它在訂單中出現幾次，就輸出幾次。',
  solve: (s) => { const ls = L(s); const ord = nums(ls[1]); const seq = nums(ls[3]); const o = []; for (const k of seq) for (const x of ord) if (x === k) o.push(k); return o.join(' '); },
  tests: ['5\n8 9 9 9 8\n2\n9 8', '7\n3 1 4 1 5 9 3\n5\n1 9 4 3 5', '1\n5\n1\n5', '6\n1 2 3 1 2 3\n3\n3 2 1', '9\n9 8 7 6 5 4 3 2 1\n9\n1 2 3 4 5 6 7 8 9', '8\n2 2 2 2 7 7 7 7\n2\n7 2'] });
add({ level: 5, title: '攻擊防禦力平衡', tag: 'contest',
  description: '小麗在玩 RPG 手機遊戲，角色有「魔法攻擊」與「魔法防禦」兩種能力。她有 3 件魔法道具，每件道具會同時增加攻擊力和防禦力，每件道具最多只能用 1 次，效果可以疊加。小麗想用「最少件數」的道具，讓攻擊力剛好等於防禦力。請找出要使用哪些道具；如果有多種最少件數的用法，輸出編號組合最小的那一種（先比第一個編號，再比第二個）。如果無法達成，輸出 0。',
  input: '第一行：角色的魔法攻擊力。第二行：角色的魔法防禦力（保證兩者一開始不相等）。第三行：6 個整數，先依序是第 1、2、3 件道具的攻擊力加成，再依序是第 1、2、3 件道具的防禦力加成。', output: '一行，由小到大輸出使用的道具編號，以一個空白分隔；無法達成則輸出 0。',
  hint: '3 件道具的用法只有 7 種：先試用 1 件（3 種），再試用 2 件（3 種），最後 3 件全用。',
  solve: (s) => { const a = nums(s); const atk = a[0], def = a[1], ia = a.slice(2, 5), id = a.slice(5, 8);
    const combos = [[0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]];
    for (const c of combos) { let x = atk, y = def; for (const i of c) { x += ia[i]; y += id[i]; } if (x === y) return c.map((i) => i + 1).join(' '); } return '0'; },
  tests: ['15\n20\n20 5 10 10 15 5', '10\n15\n5 20 15 10 10 25', '10\n20\n1 1 1 1 1 1', '0\n30\n10 10 10 0 0 0', '50\n40\n5 5 0 15 10 5', '5\n6\n3 2 4 1 1 4'] });
add({ level: 5, title: '爬樓梯',
  description: '小明爬樓梯，每一步可以爬 1 階或 2 階。請問爬上 n 階的樓梯，共有幾種不同的爬法？',
  input: '一個正整數 n（1 ≤ n ≤ 45）。', output: '輸出不同爬法的數量。',
  hint: '爬到第 n 階的方法數 = 爬到第 n-1 階的方法數 + 爬到第 n-2 階的方法數。',
  solve: (s) => { const n = nums(s)[0]; let a = 1, b = 1; for (let i = 2; i <= n; i++) [a, b] = [b, a + b]; return String(b); }, tests: ['3', '1', '2', '5', '10', '45', '30'] });
add({ level: 5, title: '傳球遊戲',
  description: 'n 位同學圍成一圈，編號 1 到 n。從 1 號開始報數，報到 k 的同學離開圈子，下一位同學再從 1 開始報數，直到只剩一位同學。請問最後留下的是幾號？',
  input: '一行，兩個正整數 n、k（1 ≤ n ≤ 1000，1 ≤ k ≤ 1000）。', output: '輸出最後留下的同學編號。',
  hint: '可以用「清單」放入 1～n，用一個位置變數記錄目前報數到誰，刪除後位置要用餘數繞回開頭。',
  solve: (s) => { const [n, k] = nums(s); const a = []; for (let i = 1; i <= n; i++) a.push(i); let p = 0; while (a.length > 1) { p = (p + k - 1) % a.length; a.splice(p, 1); } return String(a[0]); }, tests: ['5 2', '1 3', '7 3', '10 1', '6 6', '1000 1000', '41 3'] });
add({ level: 5, title: '電影院找座位',
  description: '電影院有 R 排座位，每排 C 個位子，0 表示空位、1 表示已有人坐。k 位好朋友想坐在「同一排而且連續」的空位上。請問共有幾種不同的選法？（位置不同就算不同選法）',
  input: '第一行三個整數 R、C、k（1 ≤ R, C ≤ 30，1 ≤ k ≤ C）。接下來 R 行，每行 C 個以空白分隔的 0 或 1。', output: '輸出可以選擇的方法數。',
  hint: '可以用「讀入一行數字成為清單」一次讀一整排。每一排從左到右檢查每個起點，看接下來 k 個位子是否都是 0。',
  solve: (s) => { const ls = L(s); const [R, C, k] = nums(ls[0]); let cnt = 0; for (let r = 1; r <= R; r++) { const row = nums(ls[r]); for (let i = 0; i + k <= C; i++) { let ok = true; for (let j = i; j < i + k; j++) if (row[j] !== 0) { ok = false; break; } if (ok) cnt++; } } return String(cnt); },
  tests: ['3 5 2\n0 0 1 0 0\n1 0 0 0 1\n1 1 1 1 1', '1 1 1\n0', '1 1 1\n1', '2 4 4\n0 0 0 0\n0 0 1 0', '2 6 1\n0 1 0 1 0 1\n1 1 1 1 1 0', '3 10 3\n0 0 0 0 0 0 0 0 0 0\n0 0 1 0 0 0 1 0 0 0\n1 0 0 1 0 0 1 0 0 1'] });

// 產生資料：合併 bDesigner 競賽題、轉換一鍵解答並驗證
const { convert } = require('./dsl.js');
const { toCode, run } = require('./runner.js');
const SOL = require('./sol_basic.js');
const NOTES = require('./notes.js');
const BD = require('./p_bd.js');
const DROP = ['超商收銀結帳', '遊樂場', '歌唱比賽', '檢查碼', '質數和', '購買紀念品', '可口便當', '攻擊防禦力平衡', '校園販賣機自動補貨', '電影院找座位'];
const RENAME = { '找零錢計算': '最少張數找零', '傳球遊戲': '圍圈報數' };
const norm = (s) => String(s).replace(/\r/g, '').split('\n').map((l) => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
const loose = (s) => String(s).replace(/\s/g, '');
const all = [];
let errors = 0;
for (const p0 of P) {
  if (DROP.includes(p0.title)) continue;
  const p = { ...p0, title: RENAME[p0.title] || p0.title };
  const tests = p.tests.map((inp, i) => ({ in: inp, out: p.solve(inp), sample: i < 2 }));
  all.push({ level: p.level, title: p.title, tag: '', description: p.description, input_desc: p.input, output_desc: p.output, hint: p.hint || '', loose: false, tests, sol: SOL[p.title] });
}
for (const b of BD) {
  const ot = b.ot.split(' ; ').map((t) => { const [i, o] = t.split('=>'); return { in: i.split('/').join('\n'), out: o.trim(), sample: true, official: true }; });
  const extra = (b.extra || []).map((i) => ({ in: i.split('/').join('\n'), out: null, sample: false }));
  all.push({ level: b.level, title: b.title, tag: 'contest', src: b.src, description: b.description, input_desc: b.input, output_desc: b.output, hint: b.hint || '', loose: true, tests: [...ot, ...extra], sol: b.sol });
}
const stripIds = (o) => { if (Array.isArray(o)) return o.map(stripIds); if (o && typeof o === 'object') { const r = {}; for (const [k, v] of Object.entries(o)) { if (k === 'id' && typeof v === 'string' && 'type' in o) continue; r[k] = stripIds(v); } return r; } return o; };
const out = [];
const seq = {};
all.sort((a, b) => a.level - b.level);
all.forEach((p, idx) => {
  if (!p.sol) { console.log('缺少解答：', p.title); errors++; return; }
  let json, code, count;
  const nt = NOTES[p.title]; if (!nt) { console.log('缺少註解：', p.title); errors++; }
  let steps = [];
  try { json = convert(p.sol, nt ? nt.notes : []); steps = json.steps; delete json.steps; ({ saved: json } = toCode(json)); json = stripIds(json); ({ code, count } = toCode(json)); json.explain = { idea: nt ? nt.idea : '', steps }; } catch (e) { console.log('轉換失敗：', p.title, e.message); errors++; return; }
  for (const t of p.tests) {
    const r = run(code, t.in);
    if (!r.ok) { console.log('執行錯誤：', p.title, JSON.stringify(t.in), r.err); errors++; continue; }
    if (t.out === null) { t.out = norm(r.out); continue; }
    const same = p.loose ? loose(r.out) === loose(t.out) : norm(r.out) === norm(t.out);
    if (!same) { console.log('答案不符：', p.title, JSON.stringify(t.in), '期望', JSON.stringify(t.out), '得到', JSON.stringify(r.out)); errors++; }
  }
  seq[p.level] = (seq[p.level] || 0) + 1;
  out.push({ id: out.length + 1, level: p.level, sort: seq[p.level], title: p.title, tag: p.tag, src: p.src || null,
    description: p.description, input_desc: p.input_desc, output_desc: p.output_desc, hint: p.hint, loose: p.loose,
    tests: p.tests.map((t) => ({ in: t.in, out: t.out, sample: !!t.sample })), solution: JSON.stringify(json), sol_blocks: count });
});
const dir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'problems.json'), JSON.stringify(out));
console.log('題目數', out.length, JSON.stringify(seq), '競賽題', out.filter((p) => p.tag).length, '錯誤', errors);
if (errors) process.exit(1);
