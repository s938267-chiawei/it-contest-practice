// 資訊科技競賽題目（參考 bDesigner 資訊競賽練習平台 https://bdesigner.star-kids.info/blockly2/）
// ot：原平台公開的測資（輸入各行以 / 分隔 => 正確輸出），作為範例並用來驗證參考解答
// extra：另外補充的隱藏測資輸入（正確輸出由已驗證的參考解答產生）
// 比對方式與原平台相同：忽略所有空白
module.exports = [
/* ───────── level 1 ───────── */
{ src: 45, level: 1, title: '圓柱體積計算',
  description: '小新正在學習幾何，請幫他寫程式計算圓柱體的體積：體積 = 底面積 × 高 = 半徑 × 半徑 × π × 高。π 固定使用 3.14。',
  input: '第一行為半徑 r，第二行為高 h（正整數）。', output: '輸出體積，四捨五入到小數點後兩位（例如 197.82）。',
  hint: '「數學」分類有「四捨五入到小數第 __ 位」積木。',
  ot: '3/7=>197.82 ; 9/9=>2289.06', extra: ['1/1', '10/3', '5/12', '7/1'],
  sol: `let r = readNum();
let h = readNum();
print(toFixed(r * r * 3.14 * h, 2));` },
{ src: 76, level: 1, title: '考試座位安排',
  description: '教室有 N 排座位，每排 M 個位子。學生依座號（從 1 開始）「由前往後、由左往右」依序就座：先坐滿第 1 排，再坐第 2 排……。給定座號 K，請算出他坐在第幾排第幾個位子。',
  input: '第一行兩個整數 N M；第二行一個整數 K（1 ≤ K ≤ N×M）。', output: '輸出兩個整數：排數與該排的位置，以空白分隔。',
  hint: '排數 = (K - 1) 整數除以 M，再加 1；位置 = (K - 1) 除以 M 的餘數，再加 1。',
  ot: '5 4/7=>2 3 ; 3 5/13=>3 3', extra: ['5 4/1', '5 4/20', '1 1/1', '10 10/55', '3 7/7'],
  sol: `let n = readNum();
let m = readNum();
let k = readNum();
print(join(idiv(k - 1, m) + 1, ' ', (k - 1) % m + 1));` },
{ src: 86, level: 1, title: '公車時刻表',
  description: '公車從早上 06:00 發出首班車，之後每隔 M 分鐘發一班。小明現在的時間是 H 點 S 分，請問他最少還要等幾分鐘下一班車才會來？剛好有車則輸出 0。（小明到達時間一定在 06:00 之後、末班車之前）',
  input: '一行三個整數 H S M。', output: '輸出要等待的分鐘數。',
  hint: '先算出從 6:00 到現在過了幾分鐘，再用取餘數判斷。',
  ot: '7 30 30=>0 ; 7 5 15=>10', extra: ['6 0 20', '6 1 20', '23 59 7', '12 0 45', '9 10 60'],
  sol: `let h = readNum();
let s = readNum();
let m = readNum();
let t = (h * 60 + s - 360) % m;
if (t == 0) { print(0); } else { print(m - t); }` },
{ src: 72, level: 1, title: '我是神箭手',
  description: '靶心在座標 (0,0)。箭會受地心引力影響：每離靶 8 公尺，箭往下掉 1 公分（未滿 8 公尺不計）。箭也會受風力影響：每離靶 10 公尺，箭往風吹的方向偏移「風速」公分（未滿 10 公尺不計；風速正數往右吹、負數往左吹）。請算出弓箭手應該瞄準的座標 (x, y)，讓箭剛好命中靶心。',
  input: '第一行為風速（整數，可為負數）；第二行為距離（公尺）。', output: '輸出兩個整數 x y。',
  hint: '風往右吹就要往左瞄（x 為負）；箭會往下掉就要往上瞄（y 為正）。',
  ot: '3/24=>-6 3 ; 5/40=>-20 5', extra: ['-2/35', '0/7', '4/80', '-5/100', '1/9'],
  sol: `let w = readNum();
let d = readNum();
print(join(0 - w * idiv(d, 10), ' ', idiv(d, 8)));` },
{ src: 47, level: 1, title: '房間磁磚的購買計算',
  description: '室內設計師要幫客戶的房間鋪磁磚。磁磚規格是 60 公分 × 60 公分，每包 12 片，磁磚可以切割拼鋪。房間地板的長、寬以公尺為單位，請算出最少要買幾包磁磚才能鋪滿整個房間。',
  input: '第一行為房間的長，第二行為房間的寬（公尺，可能有小數）。', output: '輸出最少要買的包數。',
  hint: '先把公尺換成公分算出面積，需要的片數 = 面積 ÷ 3600（無條件進位），包數 = 片數 ÷ 12（無條件進位）。',
  ot: '4/4=>4 ; 5/3.5=>5', extra: ['0.6/0.6', '3/3', '7.2/4.8', '10/10', '2.5/1.3'],
  sol: `let l = round(readNum() * 100);
let w = round(readNum() * 100);
let tiles = ceil(l * w / 3600);
print(ceil(tiles / 12));` },

/* ───────── level 2：條件判斷 ───────── */
{ src: 21, level: 2, title: '遊樂場',
  description: '遊樂園門票：兒童票每張 400 元、成人票每張 500 元；親子套票 1 張兒童票 + 1 張成人票每組 800 元。輸入兒童與成人人數，算出最優惠的總票價。',
  input: '第一行兒童人數，第二行成人人數。', output: '輸出最優惠的總價。',
  hint: '能湊成套票的組數是兩種人數中比較少的那個。',
  ot: '5/5=>4000 ; 6/3=>3600', extra: ['0/0', '0/4', '2/7', '1000/999', '1/0'],
  sol: `let a = readNum();
let b = readNum();
let k = a;
if (b < k) { k = b; }
print(k * 800 + (a - k) * 400 + (b - k) * 500);` },
{ src: 19, level: 2, title: '三角形',
  description: '輸入三個正整數，判斷能否組成三角形（任意兩邊和必須大於第三邊）。',
  input: '第一行輸入 3（邊的數量），第二行輸入三個正整數。', output: '可以輸出 yes，不行輸出 no。',
  ot: '3/9 6 8=>yes ; 3/1 2 3=>no', extra: ['3/5 5 5', '3/10 1 10', '3/1 1 5', '3/2 7 4', '3/3 4 5'],
  sol: `let n = readNum();
let a = readNum();
let b = readNum();
let c = readNum();
if (a + b > c && a + c > b && b + c > a) { print('yes'); } else { print('no'); }` },
{ src: 20, level: 2, title: '刮刮樂',
  description: '每張刮刮樂上有三個 0～9 的數字。出現一個 6 得 100 元，兩個 6 得 200 元，三個 6 得 500 元（只能領最高的一種）。給你刮刮樂上的三個數字，請問可以得到多少獎金？',
  input: '一個三位數的數字字串（例如 266）。', output: '輸出獎金。',
  hint: '用「讀入一行文字」讀成文字，再一個字一個字檢查是不是 "6"。',
  ot: '666=>500 ; 600=>100 ; 266=>200 ; 123=>0', extra: ['006', '660', '999', '616', '000'],
  sol: `let s = readLine();
let c = 0;
for (let i = 1; i <= 3; i++) {
  if (charAt(s, i) == '6') { c++; }
}
if (c == 3) { print(500); } else if (c == 2) { print(200); } else if (c == 1) { print(100); } else { print(0); }` },
{ src: 24, level: 2, title: '奇緣蛋糕特賣',
  description: '蛋糕原價每個 300 元，每筆訂單運費 80 元。購買 1～5 個打 9 折，6～10 個打 8 折，11～15 個打 7 折，16 個以上打 6 折；折扣後金額滿 1200 元免運費。請算出應付總金額。',
  input: '一個正整數，代表購買蛋糕的數量。', output: '輸出應付的總金額。',
  ot: '4=>1160 ; 17=>3060', extra: ['1', '5', '6', '10', '11', '16', '3'],
  sol: `let n = readNum();
let rate = 0.6;
if (n <= 5) { rate = 0.9; } else if (n <= 10) { rate = 0.8; } else if (n <= 15) { rate = 0.7; }
let total = round(n * 300 * rate);
if (total < 1200) { total += 80; }
print(total);` },
{ src: 25, level: 2, title: '健康小管家（BMI）',
  description: 'BMI = 體重(公斤) ÷ (身高(公尺) × 身高(公尺))，計算後四捨五入取到小數點後一位。分類：小於 18.5 體重過輕；18.5～24.9 正常範圍；25.0～29.9 體重過重；30.0～34.9 輕度肥胖；35.0～39.9 中度肥胖；40.0 以上重度肥胖。',
  input: '第一行身高（公分），第二行體重（公斤）。', output: '輸出 BMI 值與分類，以空白分隔，例如：16.5 體重過輕。',
  hint: '身高要先除以 100 換成公尺。四捨五入到小數一位：乘 10、四捨五入、再除以 10。',
  ot: '165/45=>16.5 體重過輕 ; 180/85=>26.2 體重過重', extra: ['170/65', '160/90', '150/80', '175/120', '180/60'],
  sol: `let h = readNum() / 100;
let w = readNum();
let bmi = round(w / (h * h) * 10) / 10;
let t = '重度肥胖';
if (bmi < 18.5) { t = '體重過輕'; } else if (bmi < 25) { t = '正常範圍'; } else if (bmi < 30) { t = '體重過重'; } else if (bmi < 35) { t = '輕度肥胖'; } else if (bmi < 40) { t = '中度肥胖'; }
print(join(bmi, ' ', t));` },
{ src: 30, level: 2, title: '我的健康小管家（BMR）',
  description: '簡化的基礎代謝率公式（年齡固定 14 歲）：BMR = 655 + 9.6 × 體重(kg) + 1.8 × 身高(cm) − 4.7 × 14，計算後四捨五入到整數。分類：小於 1200 極低能量；1200～1499 較低能量；1500～1799 標準能量；1800～2099 較高能量；2100 以上極高能量。',
  input: '第一行身高（公分），第二行體重（公斤）。', output: '輸出 BMR 與分類，以空白分隔。',
  ot: '170/55=>1423 較低能量 ; 175/70=>1576 標準能量', extra: ['150/30', '160/45', '180/90', '190/110', '165/60'],
  sol: `let h = readNum();
let w = readNum();
let b = round(655 + 9.6 * w + 1.8 * h - 4.7 * 14);
let t = '極高能量';
if (b < 1200) { t = '極低能量'; } else if (b < 1500) { t = '較低能量'; } else if (b < 1800) { t = '標準能量'; } else if (b < 2100) { t = '較高能量'; }
print(join(b, ' ', t));` },
{ src: 28, level: 2, title: '魔法公車車票計算',
  description: '公車共有 1～15 號站，10 號站是「魔法分隔站」。旅程沒有跨越 10 號站是一段票 10 元；跨越 10 號站（一站在 10 號之前、另一站在 10 號之後）是兩段票 20 元。年齡 12 歲以下（小於 12）可享半價。',
  input: '一行三個整數：上車站號、下車站號、年齡。', output: '輸出車票金額。',
  ot: '5 8 18=>10 ; 7 12 20=>20 ; 13 10 8=>5', extra: ['14 5 11', '14 5 12', '10 15 30', '1 9 6', '9 11 40'],
  sol: `let a = readNum();
let b = readNum();
let age = readNum();
let price = 10;
if ((a < 10 && b > 10) || (a > 10 && b < 10)) { price = 20; }
if (age < 12) { price = price / 2; }
print(price);` },
{ src: 41, level: 2, title: '航運費用計算',
  description: '運河有 1～20 號停靠站，10 號站是水門。航行未跨越水門（兩站都在 10 號之前或都在 10 號之後，含 10 號）收 10 點；跨越水門（一站小於 10、另一站大於 10）收 20 點。船隻排水量未滿 12 是小船，通行費打 5 折。',
  input: '一行三個整數：起點編號、終點編號、排水量。', output: '輸出應付通行費。',
  ot: '5 8 18=>10 ; 7 12 20=>20 ; 13 10 8=>5', extra: ['9 11 11', '20 1 12', '10 20 5', '3 3 100', '15 2 1'],
  sol: `let a = readNum();
let b = readNum();
let w = readNum();
let fee = 10;
if ((a < 10 && b > 10) || (a > 10 && b < 10)) { fee = 20; }
if (w < 12) { fee = fee / 2; }
print(fee);` },
{ src: 48, level: 2, title: '美味餐車三明治',
  description: '三明治售價 = 成本 × 1.5（四捨五入到整數）。11 點（含）以後打八折，12 點（含）以後打六折，折扣後也要四捨五入到整數。請判斷該時段賣出是否有利潤，並算出賺或賠多少錢。',
  input: '第一行成本（整數），第二行時間（整點，0～23）。', output: '有賺錢輸出「有利潤 賺 X 元」，沒賺錢輸出「無利潤 賠 X 元」。',
  ot: '20/11=>有利潤 賺 4 元 ; 35/12=>無利潤 賠 3 元', extra: ['40/9', '100/12', '15/11', '61/13', '33/10'],
  sol: `let c = readNum();
let h = readNum();
let price = round(c * 1.5);
if (h >= 12) { price = round(price * 0.6); } else if (h >= 11) { price = round(price * 0.8); }
let p = price - c;
if (p > 0) { print(join('有利潤 賺 ', p, ' 元')); } else { print(join('無利潤 賠 ', 0 - p, ' 元')); }` },
{ src: 46, level: 2, title: '身體質量指數與健康判斷',
  description: 'BMI = 體重 ÷ (身高 × 身高)，身高以公尺為單位，結果四捨五入到小數點後兩位。BMI < 18.5 過輕；18.5 ≤ BMI < 24 標準；BMI ≥ 24 過重。',
  input: '第一行體重（公斤），第二行身高（公尺）。', output: '輸出 BMI（兩位小數）與判斷結果，以空白分隔。',
  ot: '60/1.55=>24.97 過重 ; 38/1.43=>18.58 標準', extra: ['45/1.6', '70/1.7', '50/1.65', '90/1.75', '40/1.5'],
  sol: `let w = readNum();
let h = readNum();
let bmi = w / (h * h);
let t = '過重';
if (bmi < 18.5) { t = '過輕'; } else if (bmi < 24) { t = '標準'; }
print(join(toFixed(bmi, 2), ' ', t));` },
{ src: 70, level: 2, title: '貨物重量計費',
  description: '貨運採累進計費：0～10 公斤每公斤 30 元；超過 10 公斤到 30 公斤的部分每公斤 25 元；超過 30 公斤到 50 公斤的部分每公斤 20 元；超過 50 公斤的部分每公斤 15 元。',
  input: '一個整數 w，代表貨物重量（公斤）。', output: '輸出寄件費用。',
  ot: '6=>180 ; 32=>840', extra: ['10', '30', '50', '51', '100', '0'],
  sol: `let w = readNum();
let fee = 0;
if (w <= 10) { fee = w * 30; } else if (w <= 30) { fee = 300 + (w - 10) * 25; } else if (w <= 50) { fee = 800 + (w - 30) * 20; } else { fee = 1200 + (w - 50) * 15; }
print(fee);` },
{ src: 11, level: 2, title: '棒球場的座位',
  description: '棒球場共 9000 個座位，分三大區，每區 90 排。第一、三區是普通區，各 2250 席，每排 25 人；第二區是搖滾區 4500 席，每排 50 人。座位從第一區開始編號，由左至右、由前至後，再接續第二、三區。輸入座位號碼，輸出在哪一區、哪一排的第幾個位置。',
  input: '一個整數：座位號碼（1～9000）。', output: '輸出三個整數：區、排、位置，以空白分隔。',
  ot: '1881=>1 76 6 ; 3045=>2 16 45 ; 8241=>3 60 16', extra: ['1', '2250', '2251', '6750', '6751', '9000'],
  sol: `let n = readNum();
let zone = 1;
let per = 25;
if (n > 6750) { zone = 3; n -= 6750; } else if (n > 2250) { zone = 2; n -= 2250; per = 50; }
print(join(zone, ' ', idiv(n - 1, per) + 1, ' ', (n - 1) % per + 1));` },
{ src: 58, level: 2, title: '台灣星鏈衛星佈署',
  description: '沿著長度 L 公里的路段每隔 D 公里佈署衛星（L 不能被 D 整除時，剩下不足一個間隔的距離不佈署，間隔數取整數商）。模式 1：起點與終點都佈署；模式 2：只有起點佈署；模式 3：起點與終點都不佈署；模式 4：首尾相接的圓形軌道。請算出需要的衛星數量。',
  input: '第一行 L，第二行 D，第三行模式 M（1～4）。', output: '輸出衛星總數。',
  hint: '先算間隔數 k = L 整數除以 D。圓形軌道的起點和終點是同一個點。',
  ot: '1000/200/1=>6 ; 1000/200/3=>4 ; 1050/200/2=>5 ; 800/200/4=>4', extra: ['1050/200/1', '1050/200/3', '1000/250/4', '90/10/2', '5/2/1'],
  sol: `let l = readNum();
let d = readNum();
let m = readNum();
let k = idiv(l, d);
if (m == 1) { print(k + 1); } else if (m == 3) { print(k - 1); } else { print(k); }` },

/* ───────── level 3：迴圈 ───────── */
{ src: 1, level: 3, title: '臨時屋',
  description: '防災演習時，運輸車把災民送到收容所。收容所有多間臨時屋（1～12 間），容量各不相同；第一間住滿後才開放第二間，依此類推。請算出這次演習共開放了幾間臨時屋。（若所有臨時屋都住滿仍不夠，也只開放全部的間數）',
  input: '第一行運送人數；第二行臨時屋間數 N；第三行 N 個整數，依序為每間的容量。', output: '輸出開放的臨時屋間數。',
  ot: '9/3/10 5 15=>1 ; 50/4/30 20 15 55=>2 ; 0/2/30 20=>0 ; 37/2/10 20=>2', extra: ['30/3/30 20 10', '31/3/30 20 10', '100/4/10 10 10 10', '1/1/5', '60/5/10 20 30 40 50'],
  sol: `let p = readNum();
let n = readNum();
let count = 0;
repeat(n, () => {
  let c = readNum();
  if (p > 0) { p -= c; count++; }
});
print(count);` },
{ src: 2, level: 3, title: '超商收銀結帳',
  description: '收銀機依序讀取每樣商品的價格，最後顧客付款。先算出總金額：付款足夠就輸出應找的金額，不足就輸出「付款金額不足」。',
  input: '第一行商品數量 N；第二行 N 個整數為各商品價格；第三行為付款金額。', output: '應找的金額，或「付款金額不足」。',
  ot: '3/50 30 20/120=>20 ; 2/40 35/60=>付款金額不足 ; 4/10 20 30 40/100=>0 ; 5/5 5 5 5 5/50=>25', extra: ['1/100/99', '3/1 2 3/1000', '2/500 500/999', '1/7/7'],
  sol: `let n = readNum();
let total = 0;
repeat(n, () => { total += readNum(); });
let pay = readNum();
if (pay >= total) { print(pay - total); } else { print('付款金額不足'); }` },
{ src: 3, level: 3, title: '電影院找座位',
  description: '一家人想在同一排找到連續 K 個空座位。這一排的空位形成好幾段「連續空位」，給你每一段的座位數，請算出共有幾種坐法（位置不同就算不同坐法）。',
  input: '第一行 K；第二行連續空位的段數 M；第三行 M 個整數為每段的座位數。', output: '輸出坐法總數。',
  hint: '一段有 s 個連續空位時，若 s ≥ K，就有 s − K + 1 種坐法。',
  ot: '3/2/6 2=>4 ; 2/3/3 5 4=>9 ; 4/1/4=>1 ; 5/3/1 3 4=>0', extra: ['1/3/1 1 1', '2/2/10 1', '6/4/6 7 8 2', '3/1/2'],
  sol: `let k = readNum();
let m = readNum();
let ans = 0;
repeat(m, () => {
  let s = readNum();
  if (s >= k) { ans += s - k + 1; }
});
print(ans);` },
{ src: 7, level: 3, title: '最大公因數',
  description: '輸入一組正整數，請計算這些數字的最大公因數。',
  input: '第一行 N，代表數字的個數；第二行 N 個正整數。', output: '輸出最大公因數。',
  hint: '先求前兩個數的最大公因數，再拿結果和下一個數求最大公因數，依此類推（輾轉相除法）。',
  ot: '2/6 9=>3 ; 3/4 6 12=>2 ; 2/1 99=>1 ; 1/8=>8', extra: ['4/12 18 24 30', '3/7 14 21', '2/100 75', '3/17 19 23', '2/1024 768'],
  sol: `let n = readNum();
let g = readNum();
repeat(n - 1, () => {
  let b = readNum();
  while (b != 0) {
    let r = g % b;
    g = b;
    b = r;
  }
});
print(g);` },
{ src: 8, level: 3, title: '傳球遊戲',
  description: 'N 位同學（編號 1～N）圍成圓圈傳球。球一開始在 1 號手上，每次固定往後數 K 個人傳球（K=1 傳給下一位，K=2 跳過 1 人）。一直傳到球回到 1 號手上為止，請依序輸出球經過的同學編號（包含開頭與結尾的 1）。',
  input: '第一行 N（2～1000），第二行 K（1～1000）。', output: '一行，以空白分隔的編號。',
  hint: '下一個位置 = (目前編號 − 1 + K) 除以 N 的餘數 + 1。',
  ot: '5/2=>1 3 5 2 4 1 ; 4/1=>1 2 3 4 1 ; 6/3=>1 4 1 ; 12/9=>1 10 7 4 1', extra: ['2/1', '7/7', '10/4', '3/1000'],
  sol: `let n = readNum();
let k = readNum();
let p = 1;
printInline(1);
p = (p - 1 + k) % n + 1;
printInline(join(' ', p));
while (p != 1) {
  p = (p - 1 + k) % n + 1;
  printInline(join(' ', p));
}
print('');` },
{ src: 9, level: 3, title: '找零錢計算',
  description: '收銀機有 100、50、10、5、1 元五種錢幣，每種數量有限。顧客付款後要找零，請在不超過庫存的前提下，從大面額開始盡量多用，以最少的枚數找零。若無法剛好找出需要的金額，輸出「無法找零」。',
  input: '第一行購物金額；第二行付款金額；第三行 5 個整數，依序為 100、50、10、5、1 元的庫存數量。', output: '可找零時輸出五個整數（各面額找出的枚數，以空白分隔）；否則輸出「無法找零」。',
  ot: '270/500/3 3 10 10 20=>2 0 3 0 0 ; 500/500/1 2 3 4 5=>0 0 0 0 0 ; 123/150/2 2 2 2 0=>無法找零', extra: ['1/1000/9 1 4 1 4', '37/100/0 1 0 2 3', '88/100/1 1 1 1 1', '45/100/0 0 5 2 10'],
  sol: `let price = readNum();
let pay = readNum();
let x = pay - price;
let ans = newList();
for (const d of newList(100, 50, 10, 5, 1)) {
  let have = readNum();
  let use = idiv(x, d);
  if (use > have) { use = have; }
  push(ans, use);
  x -= use * d;
}
if (x == 0) { print(ans); } else { print('無法找零'); }` },
{ src: 10, level: 3, title: '班服投票',
  description: '班服有 1、2、3 三種款式，同學投票選出最喜歡的款式。請統計每款的票數，輸出票數最高的款式編號；如果最高票有兩款以上同票，輸出「請重新投票」。',
  input: '第一行投票數 N；第二行 N 個整數（1～3）。', output: '最高票的款式編號，或「請重新投票」。',
  ot: '8/1 2 2 3 2 1 3 2=>2 ; 6/1 2 3 1 2 3=>請重新投票 ; 5/3 3 1 2 3=>3', extra: ['1/1', '2/1 2', '3/2 2 3', '4/3 1 1 3', '5/1 1 1 2 3'],
  sol: `let n = readNum();
let c = newList(0, 0, 0);
repeat(n, () => {
  let v = readNum();
  setAt(c, v, at(c, v) + 1);
});
let best = maxL(c);
let who = 0;
let ties = 0;
for (let i = 1; i <= 3; i++) {
  if (at(c, i) == best) { ties++; who = i; }
}
if (ties > 1) { print('請重新投票'); } else { print(who); }` },
{ src: 17, level: 3, title: '校園販賣機自動補貨',
  description: '販賣機每種飲料都有庫存量。庫存低於 10 罐的一律補到 20 罐，10 罐以上的不補。請算出補貨後所有飲料的總罐數。',
  input: '第一行飲料種類數 N；第二行 N 個整數為各飲料庫存。', output: '輸出補貨後的總罐數。',
  ot: '5/12 8 5 20 18=>90 ; 4/9 9 9 9=>80 ; 6/10 11 19 0 7 30=>110', extra: ['1/10', '1/0', '3/25 25 25', '6/10 9 30 1 15 100'],
  sol: `let n = readNum();
let total = 0;
repeat(n, () => {
  let x = readNum();
  if (x < 10) { x = 20; }
  total += x;
});
print(total);` },
{ src: 18, level: 3, title: '偶數和',
  description: '輸入兩個正整數（由小到大），計算這兩個數之間（含兩端）所有偶數的和。',
  input: '第一行起始數，第二行結束數。', output: '輸出偶數和。',
  ot: '10/20=>90 ; 31/39=>140', extra: ['1/1', '2/2', '1/100', '7/9', '50/51'],
  sol: `let a = readNum();
let b = readNum();
let s = 0;
for (let i = a; i <= b; i++) {
  if (i % 2 == 0) { s += i; }
}
print(s);` },
{ src: 40, level: 3, title: '小隊長的奇數號碼',
  description: '老師給小隊長一個起始號碼和一個結束號碼，請找出兩個號碼之間（含兩端）所有奇數，並算出它們的總和。',
  input: '第一行起始號碼，第二行結束號碼。', output: '輸出奇數總和。',
  ot: '10/20=>75 ; 31/39=>175', extra: ['1/1', '2/2', '1/100', '8/10', '99/101'],
  sol: `let a = readNum();
let b = readNum();
let s = 0;
for (let i = a; i <= b; i++) {
  if (i % 2 == 1) { s += i; }
}
print(s);` },
{ src: 22, level: 3, title: '歌唱比賽',
  description: '5 位評審評分（0～10 分）。成績計算方式：去除一個最高分和一個最低分，再計算剩下分數的平均值。',
  input: '第一行輸入 5，第二行輸入 5 個分數。', output: '輸出平均分數（若不是整數，無條件捨去）。',
  ot: '5/10 8 9 9 9=>9 ; 5/10 9 9 6 6=>8 ; 5/7 7 7 7 7=>7', extra: ['5/0 10 5 5 5', '5/1 2 3 4 5', '5/10 10 0 9 8', '5/6 7 8 9 10'],
  sol: `let n = readNum();
let a = newList();
repeat(n, () => { push(a, readNum()); });
print(floor((sumL(a) - maxL(a) - minL(a)) / (n - 2)));` },
{ src: 26, level: 3, title: '鋼琴小才子計分挑戰',
  description: '7 位評審各給 1～10 分（可能有小數）。最終成績是去掉一個最高分和一個最低分後，剩下 5 個分數的總和。',
  input: '一行 7 個分數。', output: '輸出最終總成績。',
  ot: '8 9 7 9 8 10 7=>41 ; 1.5 2.5 3.5 4.5 5.5 6.5 7.5=>22.5', extra: ['10 10 10 10 10 10 10', '1 2 3 4 5 6 7', '9.5 8 7.5 10 6 8.5 9'],
  sol: `let a = readList();
print(sumL(a) - maxL(a) - minL(a));` },
{ src: 23, level: 3, title: '質數和',
  description: '輸入兩個 100 以內的正整數（由小到大），找出兩數之間（含兩端）的所有質數，計算它們的和；沒有質數就輸出 0。可以試試「埃拉托斯特尼篩法」。',
  input: '第一行起始數，第二行結束數。', output: '輸出質數和。',
  ot: '21/30=>52 ; 13/19=>49 ; 54/58=>0', extra: ['1/1', '1/100', '2/2', '90/100', '1/10'],
  sol: `let a = readNum();
let b = readNum();
let s = 0;
for (let n = a; n <= b; n++) {
  let prime = n >= 2;
  let i = 2;
  while (i * i <= n && prime) {
    if (n % i == 0) { prime = false; }
    i++;
  }
  if (prime) { s += n; }
}
print(s);` },
{ src: 16, level: 3, title: '檢查碼',
  description: '會員卡號格式：1 個英文字母 + 4 個數字 + 1 個檢查碼。字母對應數字 A=11、B=13、C=15、D=17。把「字母對應的數字 + 4 個數字 + 檢查碼」加起來，除以 5 的餘數是 4 才是正確的卡號。例如 B20135：13+2+0+1+3+5=24，24 除以 5 餘 4，正確。',
  input: '一行會員卡號。', output: '正確輸出 yes，不正確輸出 no。',
  ot: 'C20351=>no ; D15713=>yes', extra: ['B20135', 'A15274', 'A00003', 'D99999', 'C12348'],
  sol: `let s = readLine();
let t = 11 + 2 * (textIndexOf('ABCD', charAt(s, 1)) - 1);
for (let i = 2; i <= 6; i++) { t += toNum(charAt(s, i)); }
if (t % 5 == 4) { print('yes'); } else { print('no'); }` },
{ src: 27, level: 3, title: '幸運號碼大樂透',
  description: '玩家從 1～99 中選 5 個不同號碼。本期 10 個幸運號碼是：7、24、31、42、45、56、63、78、80、99。對中 5 個得 100000、4 個得 10000、3 個得 2000、2 個得 500、1 個得 200、0 個得 0 玩具幣。',
  input: '一行 5 個號碼。', output: '輸出「猜中X個號碼，獎金Y元」。',
  ot: '7 18 29 31 35=>猜中2個號碼，獎金500元 ; 1 2 3 4 5=>猜中0個號碼，獎金0元', extra: ['7 24 31 42 45', '7 24 31 42 1', '56 63 78 2 3', '99 1 2 3 4', '80 99 63 56 45'],
  sol: `let lucky = newList(7, 24, 31, 42, 45, 56, 63, 78, 80, 99);
let prize = newList(0, 200, 500, 2000, 10000, 100000);
let c = 0;
repeat(5, () => {
  if (indexOf(lucky, readNum()) > 0) { c++; }
});
print(join('猜中', c, '個號碼，獎金', at(prize, c + 1), '元'));` },
{ src: 29, level: 3, title: '幸運數字彩虹樂透',
  description: '每張彩券選 6 個數字（1～49）。本次開獎號碼為：10、18、29、31、35、36。猜中 6 個得 100000 元；5 個 10000 元；4 個 1000 元；3 個 100 元；2 個或更少 0 元。',
  input: '一行 6 個號碼。', output: '輸出「猜中X個號碼，獎金Y元」。',
  ot: '10 18 29 31 35 36=>猜中6個號碼，獎金100000元 ; 1 2 3 4 5 6=>猜中0個號碼，獎金0元', extra: ['10 18 29 31 35 1', '10 18 29 31 2 3', '10 18 29 4 5 6', '10 18 1 2 3 4', '36 1 2 3 4 5'],
  sol: `let win = newList(10, 18, 29, 31, 35, 36);
let c = 0;
repeat(6, () => {
  if (indexOf(win, readNum()) > 0) { c++; }
});
let m = 0;
if (c == 6) { m = 100000; } else if (c == 5) { m = 10000; } else if (c == 4) { m = 1000; } else if (c == 3) { m = 100; }
print(join('猜中', c, '個號碼，獎金', m, '元'));` },
{ src: 31, level: 3, title: '東台線上 3C 購物平台',
  description: '商品編號與價格：1 電競滑鼠 3490、2 電競鍵盤 7990、3 電腦椅 3990、4 電腦機殼 2590、5 電腦桌 6890、6 記憶體 3490、7 SSD 1490。系統先讀電子錢包餘額，再依序讀購買的商品編號，輸入 -1 表示結帳。',
  input: '第一個數字為錢包餘額，接著是商品編號，最後一個是 -1。', output: '餘額足夠輸出「結帳成功，餘額剩X元」，不足輸出「餘額不足，請另外加值X元」。',
  ot: '10000/1/4/-1=>結帳成功，餘額剩3920元 ; 5000/3/5/-1=>餘額不足，請另外加值5880元', extra: ['3490/1/-1', '20000/7/7/7/2/-1', '100/-1', '9999/2/3/-1'],
  sol: `let price = newList(3490, 7990, 3990, 2590, 6890, 3490, 1490);
let money = readNum();
let total = 0;
let id = readNum();
while (id != -1) {
  total += at(price, id);
  id = readNum();
}
if (money >= total) { print(join('結帳成功，餘額剩', money - total, '元')); } else { print(join('餘額不足，請另外加值', total - money, '元')); }` },
{ src: 32, level: 3, title: '程式設計師阿倫',
  description: '阿倫第 1 天寫了 A 個程式、第 2 天寫了 B 個；從第 3 天開始，每天寫的數量等於前 2 天的總和。請算出第 N 天寫了幾個程式。',
  input: '一行三個整數 N A B。', output: '輸出第 N 天寫的程式數量。',
  ot: '4 1 2=>5 ; 1 1 1=>1 ; 10 1 1=>55', extra: ['2 3 7', '3 3 7', '20 1 2', '5 0 1'],
  sol: `let n = readNum();
let a = readNum();
let b = readNum();
let i = 3;
while (i <= n) {
  let c = a + b;
  a = b;
  b = c;
  i++;
}
if (n == 1) { print(a); } else { print(b); }` },
{ src: 33, level: 3, title: '超市採購即時通',
  description: '小華每拿一種商品，就把「數量 × 單價」加進累積總金額，並立刻輸出目前的累積總金額。',
  input: '第一個數字 N 為商品種類數；接著 N 組數字，每組是數量 Q 與單價 P。', output: '依序輸出 N 個累積總金額，以空白分隔。',
  ot: '2/3 10 2 50=>30 130 ; 3/4 5 3 30 1 100=>20 110 210', extra: ['1/1 1', '4/2 25 1 99 3 3 10 10', '2/0 50 5 0'],
  sol: `let n = readNum();
let total = 0;
let ans = newList();
repeat(n, () => {
  let q = readNum();
  let p = readNum();
  total += q * p;
  push(ans, total);
});
print(ans);` },
{ src: 34, level: 3, title: '金門小三通春運調度',
  description: '每小時固定發一班船，限載 150 人（就算沒人也照常開船，算 1 班）。固定航班開走後，若碼頭還有超過 50 人在等，就加開 1 艘加班船（也限載 150 人，每小時最多加開 1 艘）。沒載走的人留到下一小時。最後一小時結束仍留在碼頭的人不算成功載運。',
  input: '第一個數字 N 為營運小時數；接著 N 個數字為每小時新到達的旅客人數。', output: '輸出兩個整數：成功載運總人數、總船班數。',
  ot: '1/220=>220 2 ; 1/350=>300 2 ; 2/60 40=>100 2', extra: ['1/0', '3/500 0 0', '2/50 51', '4/100 200 300 400', '1/200'],
  sol: `let n = readNum();
let wait = 0;
let carried = 0;
let ships = 0;
repeat(n, () => {
  wait += readNum();
  let t = min(wait, 150);
  carried += t;
  wait -= t;
  ships++;
  if (wait > 50) {
    t = min(wait, 150);
    carried += t;
    wait -= t;
    ships++;
  }
});
print(join(carried, ' ', ships));` },
{ src: 49, level: 3, title: '雲端資料備份',
  description: '公司租用多個雲端硬碟，備份檔案時依序填入：第一個硬碟滿了才使用第二個，依此類推。請算出這次備份共用了幾個硬碟；若檔案總量超過所有硬碟的總容量，輸出「待備份檔案總容量超過雲端硬碟總空間,無法完整備份,請重新輸入。」',
  input: '第一行待備份檔案總量（MB）；第二行硬碟數量 N；第三行 N 個數字為各硬碟容量。', output: '輸出使用的硬碟數，或上述提示文字。',
  ot: '50/2/100 50=>1 ; 800/3/500 200 300=>3', extra: ['1000/3/500 200 300', '1001/3/500 200 300', '0/2/10 10', '700/3/500 200 300'],
  sol: `let data = readNum();
let n = readNum();
let count = 0;
let left = data;
repeat(n, () => {
  let c = readNum();
  if (left > 0) { left -= c; count++; }
});
if (left > 0) { print('待備份檔案總容量超過雲端硬碟總空間,無法完整備份,請重新輸入。'); } else { print(count); }` },
{ src: 57, level: 3, title: '資訊競賽獎勵統計',
  description: '每位選手依得分領取最高的一項獎勵：90 分以上金牌、80 分以上銀牌、70 分以上銅牌、60 分以上佳作，未滿 60 分只有參賽證明。請統計金牌、銀牌、銅牌、佳作各有幾人。',
  input: '第一個數字 N 為參賽人數，接著 N 個得分。', output: '輸出四個整數：金、銀、銅、佳作人數。',
  ot: '6/92 55 80 90 72 65=>2 1 1 1 ; 3/45 60 59=>0 0 0 1', extra: ['1/100', '4/89 79 69 59', '5/90 80 70 60 50', '2/0 0'],
  sol: `let n = readNum();
let c = newList(0, 0, 0, 0);
repeat(n, () => {
  let s = readNum();
  if (s >= 90) { setAt(c, 1, at(c, 1) + 1); } else if (s >= 80) { setAt(c, 2, at(c, 2) + 1); } else if (s >= 70) { setAt(c, 3, at(c, 3) + 1); } else if (s >= 60) { setAt(c, 4, at(c, 4) + 1); }
});
print(c);` },
{ src: 67, level: 3, title: '猜數字小幫手（簡易版）',
  description: '答案 X 是 1～100 的整數。小幫手從範圍 L=1、R=100 開始，每次猜 mid = (L + R) 整數除以 2：mid < X 時 L = mid + 1；mid > X 時 R = mid − 1；mid = X 就停止。請算出總共猜了幾次。',
  input: '一個整數 X。', output: '輸出猜測次數。',
  ot: '75=>2 ; 10=>6', extra: ['50', '1', '100', '37', '63'],
  sol: `let x = readNum();
let l = 1;
let r = 100;
let count = 1;
let mid = idiv(l + r, 2);
while (mid != x) {
  if (mid < x) { l = mid + 1; } else { r = mid - 1; }
  mid = idiv(l + r, 2);
  count++;
}
print(count);` },
{ src: 60, level: 3, title: '猜數字小幫手',
  description: '規則同「猜數字小幫手（簡易版）」：從 L=1、R=100 開始，每次猜 mid = (L + R) 整數除以 2，依大小調整範圍，直到猜中。這次除了次數，還要輸出每一次猜的數字。',
  input: '一個整數 X（1～100）。', output: '第一行輸出每次猜的數字（以空白分隔），第二行輸出猜的次數。',
  ot: '75=>50 75 2 ; 10=>50 25 12 6 9 10 6', extra: ['50', '1', '100', '37', '64'],
  sol: `let x = readNum();
let l = 1;
let r = 100;
let guesses = newList();
let mid = idiv(l + r, 2);
push(guesses, mid);
while (mid != x) {
  if (mid < x) { l = mid + 1; } else { r = mid - 1; }
  mid = idiv(l + r, 2);
  push(guesses, mid);
}
print(guesses);
print(lenL(guesses));` },
{ src: 69, level: 3, title: '金門坑道開關管理',
  description: '坑道一開始是關閉（CLOSED）。收到 O：若是關閉就轉為開啟（OPEN），並記錄一次成功開放；已開啟則不變。收到 C：若是開啟就轉為關閉；已關閉則不變。請輸出最後的狀態與成功開放次數。',
  input: '第一個數字 N 為指令數；接著 N 個指令（O 或 C）。', output: '輸出最後狀態（OPEN 或 CLOSED）與開放次數，以空白分隔。',
  ot: '5/O C O O C=>CLOSED 2 ; 4/C O C C=>CLOSED 1', extra: ['1/O', '3/C C C', '6/O O C O C O', '2/O C'],
  sol: `let n = readNum();
let state = 'CLOSED';
let count = 0;
repeat(n, () => {
  let c = readNum();
  if (c == 'O' && state == 'CLOSED') { state = 'OPEN'; count++; } else if (c == 'C') { state = 'CLOSED'; }
});
print(join(state, ' ', count));` },
{ src: 62, level: 3, title: '金門坑道參觀系統',
  description: '系統有三種狀態：未開放 IDLE、參觀中 OPEN、暫停 PAUSED，一開始是 IDLE。IDLE 收到 S 轉為 OPEN（並記錄一次開放參觀）；OPEN 收到 P 轉為 PAUSED、收到 E 結束；PAUSED 收到 R 轉為 OPEN、收到 E 結束。其他指令狀態不變；結束（END）後的指令都不處理。',
  input: '第一個數字 N 為指令數；接著 N 個指令（S、P、R、E）。', output: '輸出最終狀態（IDLE、OPEN、PAUSED 或 END）與參觀次數，以空白分隔。',
  ot: '5/S P R P E=>END 1 ; 6/P S S P R E=>END 1', extra: ['1/E', '3/S P R', '4/S P P S', '5/S E S P R', '2/R P'],
  sol: `let n = readNum();
let state = 'IDLE';
let count = 0;
repeat(n, () => {
  let c = readNum();
  if (state == 'IDLE') {
    if (c == 'S') { state = 'OPEN'; count++; }
  } else if (state == 'OPEN') {
    if (c == 'P') { state = 'PAUSED'; } else if (c == 'E') { state = 'END'; }
  } else if (state == 'PAUSED') {
    if (c == 'R') { state = 'OPEN'; } else if (c == 'E') { state = 'END'; }
  }
});
print(join(state, ' ', count));` },
{ src: 77, level: 3, title: '智慧氣候監測：氣溫全距',
  description: '感測器回傳了 N 筆氣溫資料。請找出最高溫與最低溫，計算兩者的差（全距），作為氣候穩定性的指標。',
  input: '第一行 N；第二行 N 個整數氣溫（可能為負數）。', output: '輸出全距（最大值 − 最小值）。',
  ot: '5/10 50 30 20 40=>40 ; 6/5 8 12 3 9 3=>9', extra: ['1/7', '3/-5 0 5', '4/-10 -20 -30 -40', '2/100 100'],
  sol: `let n = readNum();
let a = readList();
print(maxL(a) - minL(a));` },
{ src: 82, level: 3, title: '零用錢是否足夠',
  description: '錢包裡有固定的零用錢，第 1 天到第 4 天各有一筆花費。從第 1 天開始依序扣除花費：若某天扣完後剩下的錢小於 0，立刻輸出「第X天不夠用」；4 天都扣完沒問題就輸出「錢剛好或有剩」。',
  input: '第一行零用錢總額；第二行 4 個整數為每天的花費。', output: '「第X天不夠用」或「錢剛好或有剩」。',
  ot: '5/6 10 10 10=>第1天不夠用 ; 100/25 25 25 25=>錢剛好或有剩', extra: ['100/30 30 30 30', '50/10 10 10 21', '0/0 0 0 0', '60/20 20 21 0'],
  sol: `let money = readNum();
let day = 0;
for (let i = 1; i <= 4; i++) {
  money -= readNum();
  if (money < 0 && day == 0) { day = i; }
}
if (day > 0) { print(join('第', day, '天不夠用')); } else { print('錢剛好或有剩'); }` },
{ src: 83, level: 3, title: '機器人戰鬥力比對',
  description: '每隻機器人都要和其他所有機器人比較戰鬥力：比對手高得 1 分，比對手低或平手得 0 分。請依輸入順序輸出每隻機器人的總積分。',
  input: '第一行 N；第二行 N 個整數為戰鬥力。', output: '依序輸出 N 個積分，以空白分隔。',
  ot: '5/5 5 5 5 5=>0 0 0 0 0 ; 1/99=>0', extra: ['3/1 2 3', '4/10 30 20 30', '5/9 1 8 2 7'],
  sol: `let n = readNum();
let a = readList();
let ans = newList();
for (const x of a) {
  let s = 0;
  for (const y of a) {
    if (x > y) { s++; }
  }
  push(ans, s);
}
print(ans);` },
{ src: 84, level: 3, title: '字串內的秘密數字',
  description: '攔截到的訊息中藏了許多數字，把訊息中所有的數字字元（0～9）當成個位數加起來，就是金庫密碼。例如 Key5Word2 的密碼是 7。英文和符號都忽略。',
  input: '一行包含英文與數字的字串。', output: '輸出數字總和。',
  hint: '用「讀入一行文字」讀成文字，再檢查每個字元是不是在 "0123456789" 裡面。',
  ot: 'Agent007=>7 ; 12345=>15', extra: ['Key5Word2', 'abc', 'a1b2c3d4', '9x9y9z', 'Hello2026!'],
  sol: `let s = readLine();
let t = 0;
for (let i = 1; i <= lenT(s); i++) {
  let c = charAt(s, i);
  if (textIndexOf('0123456789', c) > 0) { t += toNum(c); }
}
print(t);` },
{ src: 87, level: 3, title: '連續成績進步分析',
  description: '老師記錄了你 N 天的測驗成績。從第 2 天開始，每天都和前一天比較：比前一天高就是「進步」，沒有比前一天高就中斷。請找出「連續進步」的最長天數。（第 1 天不列入計算）',
  input: '第一行 N；第二行 N 個成績。', output: '輸出最長的連續進步天數。',
  ot: '5/100 90 80 80 70=>0 ; 5/60 60 60 60 60=>0', extra: ['5/60 70 80 90 100', '6/50 60 55 65 75 85', '1/90', '7/1 2 1 2 3 1 2'],
  sol: `let n = readNum();
let prev = readNum();
let cur = 0;
let best = 0;
repeat(n - 1, () => {
  let x = readNum();
  if (x > prev) { cur++; } else { cur = 0; }
  if (cur > best) { best = cur; }
  prev = x;
});
print(best);` },
{ src: 51, level: 3, title: '射箭比賽成績計算',
  description: '每箭 0～10 分，總成績規則：第一箭採原始分數；之後若分數低於前一箭，採原始分數；與前一箭相同（但不是連續兩個 10 分），得原始分數的 2 倍；高於前一箭，或連續兩箭都是 10 分，得原始分數的 3 倍。',
  input: '第一行 N（5～10）；第二行 N 個分數。', output: '輸出總成績。',
  ot: '5/7 7 9 10 10=>108 ; 7/5 3 3 4 10 0 3=>65', extra: ['5/10 10 10 10 10', '5/0 0 0 0 0', '6/9 8 7 6 5 4', '5/1 2 3 4 5'],
  sol: `let n = readNum();
let prev = readNum();
let total = prev;
repeat(n - 1, () => {
  let x = readNum();
  if (x == 10 && prev == 10) { total += x * 3; } else if (x < prev) { total += x; } else if (x == prev) { total += x * 2; } else { total += x * 3; }
  prev = x;
});
print(total);` },
{ src: 54, level: 3, title: '機器人行走軌跡',
  description: '機器人從 (0,0) 出發，只能在 0 ≤ x ≤ 10、0 ≤ y ≤ 10 的範圍內移動。指令 U5 表示向上 5 步（y+5）、D3 向下 3 步、L2 向左 2 步、R4 向右 4 步。一步一步走，若某一步會超出邊界，那一步就不移動。請輸出最後的位置。',
  input: '第一行指令數量；第二行為指令（字母 U/D/L/R 加上 1～9 的數字），以空白分隔。', output: '輸出最後座標，格式 (x,y)。',
  hint: '一步會超出邊界就不動，等於「走到邊界就停下來」。',
  ot: '5/U2 D3 D4 L5 R3=>(3,0) ; 4/R3 L2 U3 D1=>(1,2)', extra: ['1/U9', '3/R9 R9 U1', '4/U5 U5 U5 D2', '2/L1 D1'],
  sol: `let n = readNum();
let x = 0;
let y = 0;
repeat(n, () => {
  let c = readNum();
  let d = charAt(c, 1);
  let k = toNum(charAt(c, 2));
  if (d == 'U') { y = min(10, y + k); } else if (d == 'D') { y = max(0, y - k); } else if (d == 'L') { x = max(0, x - k); } else { x = min(10, x + k); }
});
print(join('(', x, ',', y, ')'));` },
{ src: 74, level: 3, title: '買五送一',
  description: '飲料店優惠：把所有飲料依價格由高到低排序，每滿 6 杯（第 6、12、18…杯）那一杯免費。請算出應付的總金額。',
  input: '第一行杯數 N；第二行 N 個整數為每杯價格。', output: '輸出應付總金額。',
  ot: '6/80 70 60 50 40 30=>300 ; 9/30 30 30 30 30 40 40 40 40=>280', extra: ['5/10 20 30 40 50', '12/10 20 30 40 50 60 70 80 90 100 110 120', '1/50', '7/35 45 55 65 25 15 75'],
  sol: `let n = readNum();
let a = sortNum(readList(), 'desc');
let total = 0;
for (let i = 1; i <= n; i++) {
  if (i % 6 != 0) { total += at(a, i); }
}
print(total);` },
{ src: 75, level: 3, title: '歡樂抽獎',
  description: '每位同學抽 1 顆紅球和 3 顆白球（數字 0～9）。一定要使用紅球，可選擇使用 0～3 顆白球，數字加總是 7 的倍數就中獎。不用白球即中獎為特獎；用 1 顆為頭獎；用 2 顆為二獎；用 3 顆為三獎；都不行則未中獎。以使用白球數量最少為優先。',
  input: '第一行紅球數字；第二行三顆白球數字。', output: '輸出特獎、頭獎、二獎、三獎或未中獎。',
  ot: '2/6 4 2=>三獎 ; 8/3 2 5=>未中獎', extra: ['7/1 2 3', '3/4 0 0', '1/2 4 9', '0/0 0 0', '5/1 1 1'],
  sol: `let r = readNum();
let a = readNum();
let b = readNum();
let c = readNum();
if (r % 7 == 0) { print('特獎'); }
else if ((r + a) % 7 == 0 || (r + b) % 7 == 0 || (r + c) % 7 == 0) { print('頭獎'); }
else if ((r + a + b) % 7 == 0 || (r + a + c) % 7 == 0 || (r + b + c) % 7 == 0) { print('二獎'); }
else if ((r + a + b + c) % 7 == 0) { print('三獎'); }
else { print('未中獎'); }` },
{ src: 68, level: 3, title: '風獅爺排排隊（簡易版）',
  description: '把風獅爺依身高由矮到高排好：每次比較相鄰兩尊，左邊比右邊高就交換（氣泡排序）。請輸出排好後的身高，以及總共交換了幾次。',
  input: '第一行數量 N；第二行 N 個身高。', output: '輸出排好的身高（以空白分隔），接著輸出交換次數。',
  ot: '4/150 120 110 100=>100 110 120 150 6 ; 4/120 110 140 130=>110 120 130 140 2', extra: ['4/100 110 120 130', '5/50 40 30 20 10', '3/2 3 1', '2/9 9'],
  sol: `let n = readNum();
let a = readList();
let swaps = 0;
for (let i = 1; i <= n - 1; i++) {
  for (let j = 1; j <= n - i; j++) {
    if (at(a, j) > at(a, j + 1)) {
      let t = at(a, j);
      setAt(a, j, at(a, j + 1));
      setAt(a, j + 1, t);
      swaps++;
    }
  }
}
print(a);
print(swaps);` },

/* ───────── level 4：字串、清單與模擬 ───────── */
{ src: 4, level: 4, title: '大富翁',
  description: '環形棋盤有 N 格，每格標示金錢變化（正數獲得、負數失去、0 不變）。玩家從第 1 格出發、起始金額 0（起點不結算）。依序骰出點數往前走，每次落在新格子就結算；錢不夠扣時只扣到 0 元。超過第 N 格會繞回第 1 格。請算出最後的金額。',
  input: '第一行 N；第二行 N 個整數為各格的金錢變化；第三行骰子次數 M；第四行 M 個點數。', output: '輸出最後的金額。',
  ot: '5/10 -5 0 20 -10/3/1 2 3=>15 ; 4/50 -20 10 -5/4/4 1 1 1=>35 ; 3/-10 5 -5/2/1 2=>0 ; 2/50 -30/2/6 6=>100', extra: ['1/7/3/1 1 1', '6/0 100 -50 -50 20 0/5/1 1 1 1 1', '3/5 5 5/1/100'],
  sol: `let n = readNum();
let board = newList();
repeat(n, () => { push(board, readNum()); });
let m = readNum();
let p = 1;
let money = 0;
repeat(m, () => {
  p = (p - 1 + readNum()) % n + 1;
  money += at(board, p);
  if (money < 0) { money = 0; }
});
print(money);` },
{ src: 13, level: 4, title: '綠能任務挑戰',
  description: '環狀地圖有 N 個地點，每個地點有能量變化值。玩家從第 1 個地點出發（初始能量 0，第 1 格不計），依骰子點數移動，每到一個新地點就加上能量變化。總能量超過 50 時維持在 50（能源過載）；降到 0 或以下時自動設為 5（環境危機）。請輸出最後能量與過程中的最高能量。',
  input: '第一行 N；第二行 N 個整數；第三行骰子次數 M；第四行 M 個點數。', output: '輸出最終能量與最高能量，以空白分隔。',
  ot: '4/25 10 30 -5/4/1 1 2 1=>50 50 ; 5/10 -5 0 20 -10/3/1 2 3=>20 25 ; 5/-10 -20 10 0 30/5/1 1 1 1 1=>35 45', extra: ['3/0 -1 -1/2/1 1', '2/100 -100/3/1 1 1', '4/1 2 3 4/4/1 1 1 1'],
  sol: `let n = readNum();
let map = newList();
repeat(n, () => { push(map, readNum()); });
let m = readNum();
let p = 1;
let e = 0;
let best = 0;
repeat(m, () => {
  p = (p - 1 + readNum()) % n + 1;
  e += at(map, p);
  if (e > 50) { e = 50; }
  if (e <= 0) { e = 5; }
  if (e > best) { best = e; }
});
print(join(e, ' ', best));` },
{ src: 5, level: 4, title: '可口便當',
  description: '主廚先看當天所有訂單上的套餐（編號 1～9），再列出烹煮順序。請依烹煮順序，列出所有套餐被處理的順序。例如訂單 8 9 9 9 8、烹煮順序 9 8，就輸出 9 9 9 8 8。',
  input: '第一行訂單數 N；第二行 N 個套餐編號；第三行套餐種類數 M；第四行 M 個編號為烹煮順序。', output: '輸出處理順序，以空白分隔。',
  ot: '5/8 9 9 9 8/2/9 8=>9 9 9 8 8 ; 7/3 1 4 1 5 9 3/5/1 9 4 3 5=>1 1 9 4 3 3 5', extra: ['1/5/1/5', '6/1 2 3 1 2 3/3/3 2 1', '8/2 2 2 2 7 7 7 7/2/7 2'],
  sol: `let n = readNum();
let orders = readList();
let m = readNum();
let seq = readList();
let ans = newList();
for (const k of seq) {
  for (const x of orders) {
    if (x == k) { push(ans, k); }
  }
}
print(ans);` },
{ src: 6, level: 4, title: '短片欣賞',
  description: '圖書館連續播放 N 部短片（最多 20 部），短片代碼是大寫英文字母，同一系列用相同字母。娜娜最喜歡某一系列，而且能連續看 K 場。請算出她最多能看到幾部最喜歡的系列短片。',
  input: '第一行 N；第二行 N 個代碼；第三行為 K 與最喜歡的代碼。', output: '輸出最多能看到的部數。',
  hint: '從每一個起點開始，數接下來 K 場中有幾部喜歡的短片，取最大值。',
  ot: '8/A B C A W A Q A/5 A=>3 ; 3/X G X/2 X=>1', extra: ['5/A A A A A/3 A', '4/B C D E/2 A', '6/A B A B A B/6 B', '1/Z/1 Z'],
  sol: `let n = readNum();
let a = newList();
repeat(n, () => { push(a, readNum()); });
let k = readNum();
let fav = readNum();
let best = 0;
for (let s = 1; s <= n - k + 1; s++) {
  let c = 0;
  for (let i = s; i <= s + k - 1; i++) {
    if (at(a, i) == fav) { c++; }
  }
  if (c > best) { best = c; }
}
print(best);` },
{ src: 12, level: 4, title: '挑選喜歡的午餐區間',
  description: '學校提供 N 天的午餐菜單，每天的主餐用一個字母表示。小虎有一種或多種最愛的餐點，他想挑出連續 K 天，讓最愛餐點出現最多次；若有好幾段次數相同，選最早的一段。請輸出最愛餐點出現的次數與這段期間的起始天數。',
  input: '第一行 N；第二行 N 個字母；第三行 K；第四行最愛的餐點（一個或多個字母，以空白分隔）。', output: '輸出出現次數與起始天數，以空白分隔。',
  ot: '7/A B A C A B A/3/A=>2 1 ; 10/A B C D A B C C B A/4/A C=>3 5 ; 5/A B C D E/2/A B C D E=>2 1', extra: ['4/B B B B/2/A', '6/A C A C A C/6/C', '5/D A A D A/2/A D'],
  sol: `let n = readNum();
let menu = newList();
repeat(n, () => { push(menu, readNum()); });
let k = readNum();
let fav = readList();
let best = -1;
let start = 1;
for (let s = 1; s <= n - k + 1; s++) {
  let c = 0;
  for (let i = s; i <= s + k - 1; i++) {
    if (indexOf(fav, at(menu, i)) > 0) { c++; }
  }
  if (c > best) { best = c; start = s; }
}
print(join(best, ' ', start));` },
{ src: 14, level: 4, title: '購買紀念品',
  description: '小明想把剩下的日幣盡量花完，買到最多件紀念品。紀念品店有 M 種商品，每種有價格與剩餘數量。請算出最多可以買幾件。',
  input: '第一行剩下的日幣 N；第二行商品種類數 M；第三行 M 個價格；第四行 M 個對應的剩餘數量。', output: '輸出最多可以買到的件數。',
  hint: '想買最多件，就從最便宜的商品開始買（貪婪法）。',
  ot: '1000/3/100 300 200/3 4 2=>6 ; 500/3/600 700 800/3 4 5=>0 ; 1500/3/200 300 100/2 1 4=>7 ; 1285/3/400 300 100/4 6 3=>6', extra: ['10000/1/150/100', '999/4/250 50 120 80/2 3 1 5', '0/2/1 2/5 5'],
  sol: `let money = readNum();
let m = readNum();
let price = readList();
let qty = readList();
let count = 0;
repeat(m, () => {
  let best = 1;
  for (let i = 2; i <= m; i++) {
    if (at(price, i) < at(price, best)) { best = i; }
  }
  let p = at(price, best);
  let k = min(at(qty, best), idiv(money, p));
  count += k;
  money -= k * p;
  setAt(price, best, 999999999);
});
print(count);` },
{ src: 15, level: 4, title: '攻擊防禦力平衡',
  description: '角色有魔法攻擊力與魔法防禦力。小麗有 3 件道具，每件同時增加攻擊與防禦，每件最多用 1 次、效果可以疊加。請用最少件數的道具讓攻擊力等於防禦力，並依編號由小到大輸出用了哪幾件；無法達成輸出 0。',
  input: '第一行攻擊力；第二行防禦力；第三行 6 個整數：第 1、2、3 件道具的攻擊加成，再接第 1、2、3 件的防禦加成。', output: '輸出道具編號（以空白分隔），或 0。',
  hint: '3 件道具只有 7 種用法：先試 1 件（3 種），再試 2 件（3 種），最後 3 件全用。',
  ot: '15/20/20 5 10 10 15 5=>3 ; 10/15/5 20 15 10 10 25=>1 2 ; 10/25/15 10 15 10 5 20=>0', extra: ['0/30/10 10 10 0 0 0', '50/40/5 5 0 15 10 5', '5/6/3 2 4 1 1 4'],
  sol: `let atk = readNum();
let def = readNum();
let a1 = readNum();
let a2 = readNum();
let a3 = readNum();
let d1 = readNum();
let d2 = readNum();
let d3 = readNum();
let x = atk - def;
if (x + a1 - d1 == 0) { print(1); }
else if (x + a2 - d2 == 0) { print(2); }
else if (x + a3 - d3 == 0) { print(3); }
else if (x + a1 - d1 + a2 - d2 == 0) { print('1 2'); }
else if (x + a1 - d1 + a3 - d3 == 0) { print('1 3'); }
else if (x + a2 - d2 + a3 - d3 == 0) { print('2 3'); }
else if (x + a1 - d1 + a2 - d2 + a3 - d3 == 0) { print('1 2 3'); }
else { print(0); }` },
{ src: 50, level: 4, title: '綠色節能競賽：電價分段計費',
  description: '電費採四段累進：120 度（含）以下每度 1.63 元；121～330 度超出部分每度 2.38 元；331～500 度超出部分每度 3.52 元；501 度以上超出部分每度 4.80 元。每戶電費四捨五入到整數後再比較。請找出電費最低與最高的那一戶（戶序號從 1 開始，同額取較前面的）與其電費。',
  input: '第一行戶數 N；第二行 N 個整數為各戶用電度數。', output: '輸出四個整數：最低戶序號、最低電費、最高戶序號、最高電費。',
  ot: '3/555 339 80=>3 130 1 1558 ; 4/222 911 349 119=>4 194 2 3267', extra: ['1/120', '2/330 500', '3/0 1000 501', '3/200 200 200'],
  sol: `let n = readNum();
let lowI = 0;
let lowF = 0;
let highI = 0;
let highF = 0;
for (let i = 1; i <= n; i++) {
  let d = readNum();
  let f = 0;
  if (d <= 120) { f = d * 1.63; }
  else if (d <= 330) { f = 120 * 1.63 + (d - 120) * 2.38; }
  else if (d <= 500) { f = 120 * 1.63 + 210 * 2.38 + (d - 330) * 3.52; }
  else { f = 120 * 1.63 + 210 * 2.38 + 170 * 3.52 + (d - 500) * 4.8; }
  f = round(f);
  if (i == 1 || f < lowF) { lowI = i; lowF = f; }
  if (i == 1 || f > highF) { highI = i; highF = f; }
}
print(join(lowI, ' ', lowF, ' ', highI, ' ', highF));` },
{ src: 52, level: 4, title: '猜數字 XAYB',
  description: '電腦設定一組不重複的數字當答案，玩家輸入相同長度、不重複的數字猜測。請以 XAYB 的格式輸出比對結果：X 是數字與位置都正確的個數，Y 是數字正確但位置錯誤的個數。',
  input: '第一行 N；第二行 N 個數字為答案；第三行 N 個數字為猜測。', output: '輸出 XAYB，例如 1A2B。',
  ot: '4/4 7 1 9/4 9 7 8=>1A2B ; 3/3 5 8/5 3 8=>1A2B', extra: ['4/1 2 3 4/1 2 3 4', '4/1 2 3 4/5 6 7 8', '4/1 2 3 4/4 3 2 1', '2/0 9/9 0'],
  sol: `let n = readNum();
let ans = readList();
let g = readList();
let a = 0;
let b = 0;
for (let i = 1; i <= n; i++) {
  if (at(g, i) == at(ans, i)) { a++; } else if (indexOf(ans, at(g, i)) > 0) { b++; }
}
print(join(a, 'A', b, 'B'));` },
{ src: 53, level: 4, title: '寶可夢訓練師',
  description: '輸入多組寶可夢的「屬性 數量」，請依屬性第一次出現的順序，輸出每個屬性的寶可夢總數（重複的屬性只輸出一次）。',
  input: '第一行 N；第二行 N 組「屬性名稱 數量」，以空白分隔。', output: '依序輸出「屬性 數量」，以空白分隔。',
  ot: '5/火 2 水 1 火 3 電 2 水 1=>火 5 水 2 電 2 ; 4/草 1 草 2 毒 3 草 4=>草 7 毒 3', extra: ['1/冰 9', '3/龍 1 龍 1 龍 1', '4/火 1 水 2 草 3 電 4'],
  sol: `let n = readNum();
let names = newList();
let counts = newList();
repeat(n, () => {
  let t = readNum();
  let c = readNum();
  let k = indexOf(names, t);
  if (k == 0) { push(names, t); push(counts, c); } else { setAt(counts, k, at(counts, k) + c); }
});
let out = newList();
for (let i = 1; i <= lenL(names); i++) {
  push(out, at(names, i));
  push(out, at(counts, i));
}
print(out);` },
{ src: 55, level: 4, title: '學校運動會排名',
  description: '輸入 N 個班級的「班級名稱 總得分」（不會有相同分數），依總分由高到低排序，輸出排名前二分之一（四捨五入取整數）的班級名稱。',
  input: '第一行 N（N ≥ 3）；第二行 N 組「班級名稱 總得分」。', output: '依名次輸出班級名稱，以空白分隔。',
  ot: '5/一甲 85 二乙 92 三丙 78 四丁 95 五戊 88=>四丁 二乙 五戊 ; 3/一甲 70 二乙 90 三丙 80=>二乙 三丙', extra: ['4/A 1 B 2 C 3 D 4', '6/甲 60 乙 50 丙 40 丁 30 戊 20 己 10', '3/X 3 Y 1 Z 2'],
  sol: `let n = readNum();
let names = newList();
let scores = newList();
repeat(n, () => { push(names, readNum()); push(scores, readNum()); });
let k = round(n / 2);
let out = newList();
repeat(k, () => {
  let best = 1;
  for (let i = 2; i <= n; i++) {
    if (at(scores, i) > at(scores, best)) { best = i; }
  }
  push(out, at(names, best));
  setAt(scores, best, -1);
});
print(out);` },
{ src: 59, level: 4, title: '「一杯心情」飲料調製',
  description: '五層漸層奶蓋茶：每種原料（B、M、T、F、J）有密度值，密度大的沉在下層、小的浮在上層；密度相同時保持輸入的先後順序（先倒入的在下面）。請輸出飲料由杯底到杯口的原料順序。',
  input: '5 組資料，每組是一個大寫字母與一個整數密度。', output: '輸出 5 個代碼，以空白分隔。',
  ot: 'B 100 M 110 T 120 F 130 J 140=>J F T M B ; B 50 M 50 T 50 F 50 J 50=>B M T F J', extra: ['B 120 J 120 T 110 M 110 F 90', 'F 100 M 110 T 110 J 110 B 120', 'T 1 M 3 B 2 F 3 J 1'],
  sol: `let names = newList();
let d = newList();
repeat(5, () => { push(names, readNum()); push(d, readNum()); });
let out = newList();
repeat(5, () => {
  let best = 1;
  for (let i = 2; i <= 5; i++) {
    if (at(d, i) > at(d, best)) { best = i; }
  }
  push(out, at(names, best));
  setAt(d, best, -999999);
});
print(out);` },
{ src: 61, level: 4, title: '風獅爺排排隊',
  description: '用氣泡排序把風獅爺依身高由矮到高排好：每一輪從左到右比較相鄰兩尊，左邊比右邊高就交換，該輪最大的會「浮」到正確位置。請輸出每一輪結束後的身高序列，最後輸出總交換次數。',
  input: '第一行 N（2～10）；第二行 N 個身高。', output: '前 N−1 行為每一輪後的序列，最後一行為交換次數。',
  ot: '4/150 120 180 110=>120 150 110 180 120 110 150 180 110 120 150 180 4 ; 5/160 140 170 130 150=>140 160 130 150 170 140 130 150 160 170 130 140 150 160 170 130 140 150 160 170 6', extra: ['2/2 1', '3/1 2 3', '4/40 30 20 10'],
  sol: `let n = readNum();
let a = readList();
let swaps = 0;
for (let i = 1; i <= n - 1; i++) {
  for (let j = 1; j <= n - i; j++) {
    if (at(a, j) > at(a, j + 1)) {
      let t = at(a, j);
      setAt(a, j, at(a, j + 1));
      setAt(a, j + 1, t);
      swaps++;
    }
  }
  print(a);
}
print(swaps);` },
{ src: 43, level: 4, title: '智慧倉儲',
  description: '取貨店有大、中、小三種櫃子，一個櫃子只放一件貨物。貨物任一邊超過 80 公分只能放大櫃子；否則任一邊超過 30 公分可放中或大櫃子；三邊都不超過 30 公分可放小、中、大櫃子。每件貨物都要優先使用能放的最小櫃子；能放的櫃子都用完就無法放入。請統計各種櫃子用了幾個，以及幾件貨物無法放入。',
  input: '前三個數字為大、中、小櫃子數量；接著貨物件數 N；再接 3×N 個數字為每件貨物的長、寬、高。', output: '輸出四個整數：大櫃、中櫃、小櫃使用數量、無法放入的件數。',
  ot: '2 2 2/3/30 30 30 30 30 30 30 30 40=>0 1 2 0 ; 2 1 1/3/30 30 30 30 30 30 30 30 40=>1 1 1 0 ; 1 2 5/4/60 30 30 30 60 30 30 60 65 100 5 5=>1 2 0 1', extra: ['0 0 0/2/1 1 1 90 1 1', '1 1 1/3/81 1 1 81 1 1 10 10 10', '3 0 0/4/5 5 5 50 50 50 90 90 90 1 1 1'],
  sol: `let L = readNum();
let M = readNum();
let S = readNum();
let n = readNum();
let uL = 0;
let uM = 0;
let uS = 0;
let fail = 0;
repeat(n, () => {
  let big = max(readNum(), readNum(), readNum());
  let size = 1;
  if (big > 80) { size = 3; } else if (big > 30) { size = 2; }
  if (size == 1 && uS < S) { uS++; }
  else if (size <= 2 && uM < M) { uM++; }
  else if (uL < L) { uL++; }
  else { fail++; }
});
print(join(uL, ' ', uM, ' ', uS, ' ', fail));` },
{ src: 71, level: 4, title: '想去遊樂園',
  description: '大人國：成人（含 65 歲以上）全票 599 元，12 歲以下半票 299 元；「祖孫樂」優惠為每位 65 歲以上長者可免費帶一位 6 歲以下兒童。七福村：年齡是 7 的倍數者免費，全票 499 元，9 歲以下半票 299 元。請算出兩間的總票價，輸出比較便宜的遊樂園與金額。',
  input: '第一行同行人數 N；第二行 N 個年齡（皆為正整數）。', output: '輸出較便宜的遊樂園名稱與金額，以空白分隔。',
  ot: '3/70 5 10=>七福村 798 ; 4/65 5 10 12=>大人國 1197', extra: ['1/30', '2/70 3', '3/66 2 4', '4/21 35 49 8'],
  sol: `let n = readNum();
let a = readList();
let elders = 0;
let kids = 0;
let p1 = 0;
let p2 = 0;
for (const x of a) {
  if (x >= 65) { elders++; }
  if (x <= 6) { kids++; }
  if (x <= 12) { p1 += 299; } else { p1 += 599; }
  if (x % 7 != 0) {
    if (x <= 9) { p2 += 299; } else { p2 += 499; }
  }
}
p1 -= min(elders, kids) * 299;
if (p1 <= p2) { print(join('大人國 ', p1)); } else { print(join('七福村 ', p2)); }` },
{ src: 73, level: 4, title: '會員入場統計',
  description: '會員卡號為 1 個英文字母 + 4 個數字 + 1 個檢查碼。總和 = 字母對應數字 + 4 個數字 + 檢查碼；總和除以 10 的餘數為 0 或 1 才是合法卡號。普通會員：A(11)、B(13)、C(15)；貴賓會員：V(17)、I(19)、P(21)；學生會員：S(23)、T(25)、U(27)。請統計合法入場者中人數最多的類別。',
  input: '第一行卡號數量 N；第二行 N 個卡號。', output: '輸出人數最多的類別名稱；並列時依「普通會員 貴賓會員 學生會員」的順序全部輸出，以空白分隔。',
  ot: '2/S11114 T00007=>學生會員 ; 3/A12347 V00003 S11113=>貴賓會員 學生會員', extra: ['1/A00009', '3/A00009 B00007 V00003', '2/C00005 U00003', '4/P00009 I00001 T00005 S00007'],
  sol: `let n = readNum();
let letters = 'ABCVIPSTU';
let c = newList(0, 0, 0);
repeat(n, () => {
  let s = readNum();
  let k = textIndexOf(letters, charAt(s, 1));
  let t = 9 + 2 * k;
  for (let i = 2; i <= 6; i++) { t += toNum(charAt(s, i)); }
  if (t % 10 <= 1) {
    let g = idiv(k - 1, 3) + 1;
    setAt(c, g, at(c, g) + 1);
  }
});
let names = newList('普通會員', '貴賓會員', '學生會員');
let best = maxL(c);
let out = newList();
for (let i = 1; i <= 3; i++) {
  if (at(c, i) == best) { push(out, at(names, i)); }
}
print(out);` },
{ src: 78, level: 4, title: '快遞物流中心分類',
  description: '奇數重量的包裹是標準配送，偶數重量是重物配送。標準配送先裝車且輕的先裝；重物配送後裝車且重的先裝。請輸出包裹的裝車順序。',
  input: '第一行包裹數 N；第二行 N 個重量（0～100）。', output: '輸出裝車順序，以空白分隔。',
  ot: '6/5 12 3 8 7 10=>3 5 7 12 10 8 ; 8/15 20 11 6 9 14 2 13=>9 11 13 15 20 14 6 2', extra: ['1/0', '3/1 3 5', '4/2 4 6 8', '5/100 99 0 1 50'],
  sol: `let n = readNum();
let a = readList();
let odd = newList();
let even = newList();
for (const x of a) {
  if (x % 2 == 1) { push(odd, x); } else { push(even, x); }
}
let out = newList();
for (const x of sortNum(odd, 'asc')) { push(out, x); }
for (const x of sortNum(even, 'desc')) { push(out, x); }
print(out);` },
{ src: 79, level: 4, title: '寶可夢聯盟大挑戰',
  description: '每隻寶可夢有名字、攻擊力、防禦力。戰鬥力 = (攻擊力 + 防禦力) × 戰技加成；攻擊力 > 防禦力時加成為 2，相等為 3，小於為 1。請輸出戰鬥力第二高的寶可夢資料（保證戰鬥力都不同）。',
  input: '第一行 N；接著 N 組「名稱 攻擊力 防禦力」。', output: '輸出「名稱 攻擊力 防禦力 戰鬥力」。',
  ot: '4/皮卡丘 10 5 小火龍 7 7 傑尼龜 6 9 伊布 8 8=>小火龍 7 7 42 ; 5/妙蛙種子 6 6 波波 5 3 可達鴨 4 7 尼多力諾 9 4 喵喵 3 3=>尼多力諾 9 4 26', extra: ['2/A 1 2 B 2 1', '3/X 10 10 Y 50 1 Z 1 50', '4/甲 3 3 乙 4 4 丙 5 5 丁 6 6'],
  sol: `let n = readNum();
let names = newList();
let atk = newList();
let def = newList();
let pow = newList();
repeat(n, () => {
  push(names, readNum());
  let a = readNum();
  let d = readNum();
  push(atk, a);
  push(def, d);
  let k = 1;
  if (a > d) { k = 2; } else if (a == d) { k = 3; }
  push(pow, (a + d) * k);
});
let first = 1;
for (let i = 2; i <= n; i++) {
  if (at(pow, i) > at(pow, first)) { first = i; }
}
let second = 0;
for (let i = 1; i <= n; i++) {
  if (i != first && (second == 0 || at(pow, i) > at(pow, second))) { second = i; }
}
print(join(at(names, second), ' ', at(atk, second), ' ', at(def, second), ' ', at(pow, second)));` },
{ src: 85, level: 4, title: '最佳派對地點',
  description: 'N 個好朋友住在同一條直線馬路上，每個人家有一個座標。派對必須在其中一個人家舉辦，且所有人走到派對地點的距離總和要最小。請輸出最佳地點的座標與最小距離總和；若有多個地點一樣好，輸出座標較小的。',
  input: '第一行 N；第二行 N 個整數座標。', output: '輸出最佳座標與最小距離總和，以空白分隔。',
  hint: '距離要用「絕對值」積木，例如 2 − 10 的絕對值是 8。',
  ot: '3/1 9 3=>3 8 ; 5/10 20 30 40 50=>30 60', extra: ['1/7', '2/10 0', '4/1 2 3 4', '5/-5 5 -5 5 0'],
  sol: `let n = readNum();
let a = readList();
let bestP = 0;
let bestD = -1;
for (const p of a) {
  let d = 0;
  for (const q of a) { d += abs(p - q); }
  if (bestD == -1 || d < bestD || (d == bestD && p < bestP)) { bestP = p; bestD = d; }
}
print(join(bestP, ' ', bestD));` },
{ src: 88, level: 4, title: '卡住的鍵盤',
  description: '小明的鍵盤壞了，按一下可能連續出現好幾個一樣的字。給你一串大寫字母，找出連續出現最多次的字母與次數；平手時輸出最先出現的那一個。',
  input: '一行大寫英文字母字串。', output: '輸出該字母與次數，以空白分隔（例如 R 3）。',
  ot: 'RRRGGGBB=>R3 ; ABCDEFG=>A1', extra: ['AAABCCCCDD', 'Z', 'ABBBCCCC', 'QQQQQ'],
  sol: `let s = readLine();
let best = charAt(s, 1);
let bestN = 1;
let cur = 1;
for (let i = 2; i <= lenT(s); i++) {
  if (charAt(s, i) == charAt(s, i - 1)) { cur++; } else { cur = 1; }
  if (cur > bestN) { bestN = cur; best = charAt(s, i); }
}
print(join(best, ' ', bestN));` },
{ src: 81, level: 4, title: '數位顯示器',
  description: '七段顯示器的數字 0～9 分別需要 6、2、5、5、4、5、6、3、7、6 條 LED 燈條。給定 N 條燈條，要剛好全部用完，組成一個最多 2 位數的數字：每個數字最多用一次（兩位數的兩個數字不同）、不可有前導零。請輸出可以組成的最大值；做不到輸出 -1。',
  input: '一個整數 N（2～30）。', output: '輸出最大值或 -1。',
  hint: '從 99 往下一個一個試，第一個符合條件的就是答案。',
  ot: '3=>7 ; 7=>74', extra: ['2', '4', '12', '13', '14', '30', '10'],
  sol: `let n = readNum();
let seg = newList(6, 2, 5, 5, 4, 5, 6, 3, 7, 6);
let ans = -1;
let v = 99;
while (v >= 0 && ans == -1) {
  if (v < 10) {
    if (at(seg, v + 1) == n) { ans = v; }
  } else {
    let t = idiv(v, 10);
    let o = v % 10;
    if (t != o && at(seg, t + 1) + at(seg, o + 1) == n) { ans = v; }
  }
  v--;
}
print(ans);` },
{ src: 102, level: 4, title: '運動會分群',
  description: '把連續的班級分成 A、B 兩群（A 是前面的班級、B 是後面的班級），讓兩群的學生人數越接近越好。請先輸出人數較少的一群，再輸出人數較多的一群。',
  input: '第一行班級數 N；第二行 N 個整數為各班人數。', output: '輸出兩群人數（少的在前），以空白分隔。',
  ot: '6/10 12 7 15 23 24=>44 47 ; 7/12 0 2 8 2 3 0=>13 14', extra: ['2/5 5', '2/1 100', '5/1 2 3 4 5', '4/9 1 1 1'],
  sol: `let n = readNum();
let a = readList();
let total = sumL(a);
let left = 0;
let bestDiff = -1;
let bestA = 0;
for (let i = 1; i <= n - 1; i++) {
  left += at(a, i);
  let d = abs(total - 2 * left);
  if (bestDiff == -1 || d < bestDiff) { bestDiff = d; bestA = left; }
}
let small = min(bestA, total - bestA);
print(join(small, ' ', total - small));` },
{ src: 92, level: 4, title: '考試獎勵',
  description: '老師每週一到週五各考一次，每次可得到「分數 ÷ 10（無條件捨去）」的點數，點數會累積。每週五可用點數兌換娃娃（每週最多一隻）：第一週人人有資格；第二週起，該週五的分數必須比前一週五高才有資格。有資格且點數足夠就兌換。請算出總共換到幾隻娃娃，以及剩下的點數。',
  input: '第一行為週數 W，接著 W 個數字為每週娃娃需要的點數；接下來 W 行，每行 5 個分數（週一到週五）。', output: '輸出兌換的娃娃數與剩餘點數，以空白分隔。',
  ot: '1 23/10 20 30 40 50=>0 15 ; 4 10 20 80 99/80 88 60 70 90/70 71 72 73 74/89 80 85 83 81/100 100 100 100 100=>2 73', extra: ['2 5 5/50 50 50 50 50/60 60 60 60 60', '2 5 5/50 50 50 50 60/60 60 60 60 50', '3 100 1 1/9 9 9 9 9/10 10 10 10 10/20 20 20 20 20'],
  sol: `let w = readNum();
let cost = newList();
repeat(w, () => { push(cost, readNum()); });
let points = 0;
let dolls = 0;
let lastFri = -1;
for (let i = 1; i <= w; i++) {
  let fri = 0;
  repeat(5, () => {
    fri = readNum();
    points += idiv(fri, 10);
  });
  if ((i == 1 || fri > lastFri) && points >= at(cost, i)) {
    points -= at(cost, i);
    dolls++;
  }
  lastFri = fri;
}
print(join(dolls, ' ', points));` },
{ src: 93, level: 4, title: '簽唱會門票',
  description: '粉絲報名時附上粉絲積分。場地最多能邀請 K 人，而且相同積分的粉絲不能只邀請一部分。從積分最高的一群開始邀請，若加入下一群後人數會超過 K 就停止。請依報名順序輸出獲邀粉絲的編號；沒有人獲邀輸出 0。',
  input: '第一行為人數上限 K 與報名人數 N；第二行 N 個積分。', output: '依報名順序輸出獲邀粉絲的編號（從 1 開始，以空白分隔），或 0。',
  ot: '3 6/90 95 80 95 70 60=>1 2 4 ; 3 5/10 10 10 10 10=>0 ; 3 5/60 80 95 60 60=>2 3', extra: ['5 5/10 10 10 10 10', '1 3/5 9 7', '4 6/1 2 2 3 3 3', '10 3/1 2 3'],
  sol: `let k = readNum();
let n = readNum();
let a = readList();
let cut = 999999999;
let taken = 0;
let going = true;
while (going) {
  let next = -1;
  for (const x of a) {
    if (x < cut && x > next) { next = x; }
  }
  if (next == -1) { going = false; } else {
    let c = 0;
    for (const x of a) {
      if (x == next) { c++; }
    }
    if (taken + c <= k) { taken += c; cut = next; } else { going = false; }
  }
}
let out = newList();
for (let i = 1; i <= n; i++) {
  if (at(a, i) >= cut) { push(out, i); }
}
if (lenL(out) == 0) { print(0); } else { print(out); }` },

/* ───────── level 5：演算法綜合 ───────── */
{ src: 35, level: 5, title: '數位能量方塊實驗',
  description: '每輪擲三個方塊（1～6），依組合調整累積能量（初始 0，不限順序）：恰有兩個相同，就把第三個不同的點數加進能量；{1,2,3} 能量減半（無條件捨去）；{4,5,6} 能量翻倍；三個都相同，能量乘以該點數。其他組合為無效，能量不變；若連續三輪都無效，系統崩潰，能量歸零（並重新計算連續次數）。',
  input: '第一個數字 N 為輪數；接著 3×N 個點數。', output: '輸出最終能量。',
  hint: '先把三個點數排序，判斷組合會比較容易。',
  ot: '3/2 1 3 6 4 5 2 2 4=>4 ; 4/2 2 6 1 4 5 2 3 5 1 2 6=>0 ; 1/2 2 5=>5 ; 2/2 4 2 5 4 6=>8', extra: ['3/3 3 1 3 3 3 1 2 3', '6/1 1 6 1 4 6 1 3 5 2 4 6 1 2 4 6 6 6', '2/5 5 5 2 2 2', '4/1 1 2 1 3 5 2 4 6 1 5 6'],
  sol: `let n = readNum();
let e = 0;
let bad = 0;
repeat(n, () => {
  let d = sortNum(newList(readNum(), readNum(), readNum()), 'asc');
  let a = at(d, 1);
  let b = at(d, 2);
  let c = at(d, 3);
  let valid = true;
  if (a == b && b == c) { e = e * a; }
  else if (a == b) { e += c; }
  else if (b == c) { e += a; }
  else if (a == 1 && b == 2 && c == 3) { e = idiv(e, 2); }
  else if (a == 4 && b == 5 && c == 6) { e = e * 2; }
  else { valid = false; }
  if (valid) { bad = 0; } else {
    bad++;
    if (bad == 3) { e = 0; bad = 0; }
  }
});
print(e);` },
{ src: 36, level: 5, title: '糖尿病血糖趨勢與預警',
  description: '血糖分三區：低血糖（< 70）、正常（70～180）、高血糖（> 180）。從「非低血糖區」進入低血糖區算一次低血糖事件；從「非高血糖區」進入高血糖區算一次高血糖事件（持續停在同一區不重複計次）。另外請找出「連續上升」或「連續下降」所造成的最大差值（方向改變就重新累計）。',
  input: '第一個數字 N 為觀察次數；第二個為起始血糖 S；接著 N 個血糖變化量（不為 0）。', output: '輸出低血糖次數、高血糖次數、最大連續差值，以空白分隔。',
  ot: '3/100/110 -160 220=>1 2 220 ; 6/100/40 50 -20 -30 -80 -10=>1 1 140', extra: ['1/100/10', '4/100/-40 -10 100 50', '5/150/40 -100 -10 200 -300', '3/200/-50 60 -100'],
  sol: `let n = readNum();
let v = readNum();
let zone = 2;
if (v < 70) { zone = 1; } else if (v > 180) { zone = 3; }
let low = 0;
let high = 0;
let run = 0;
let best = 0;
repeat(n, () => {
  let d = readNum();
  v += d;
  let z = 2;
  if (v < 70) { z = 1; } else if (v > 180) { z = 3; }
  if (z == 1 && zone != 1) { low++; }
  if (z == 3 && zone != 3) { high++; }
  zone = z;
  if ((d > 0 && run > 0) || (d < 0 && run < 0)) { run += d; } else { run = d; }
  if (abs(run) > best) { best = abs(run); }
});
print(join(low, ' ', high, ' ', best));` },
{ src: 56, level: 5, title: '機器人跳樓梯',
  description: '機器人一次可以往上跳 1～K 階。樓梯共有 N 階，請算出剛好到達第 N 階的不同跳法總數。（1 ≤ K ≤ N ≤ 30）',
  input: '第一行 N，第二行 K。', output: '輸出跳法總數。',
  hint: '到第 i 階的方法數 = 到第 i−1、i−2、…、i−K 階的方法數總和（動態規劃）。',
  ot: '4/2=>5 ; 4/3=>7', extra: ['1/1', '10/1', '10/10', '30/2', '30/3', '20/5'],
  sol: `let n = readNum();
let k = readNum();
let ways = newList(1);
for (let i = 1; i <= n; i++) {
  let s = 0;
  for (let j = 1; j <= k; j++) {
    if (i - j >= 0) { s += at(ways, i - j + 1); }
  }
  push(ways, s);
}
print(at(ways, n + 1));` },
{ src: 44, level: 5, title: '王牌教練',
  description: '4 或 5 名選手參加 400 公尺接力，要選 4 人上場並安排棒次。每位選手有跑步時間 r 與接棒時間 b。總時間 = 4 人跑步時間總和 + 3 次接棒時間；每次接棒時間是交接兩人接棒時間中較大的那個。請算出最短總時間。',
  input: '第一個數字 N（4 或 5）；接著 N 組「r b」。', output: '輸出最短總時間（秒）。',
  hint: '人數很少，可以用四層迴圈試遍所有不重複的排法。',
  ot: '4/10 1 10 1 10 1 10 1=>43 ; 4/13 1 9 4 12 2 11 3=>54 ; 5/12 3 15 4 13 2 11 6 11 1=>58', extra: ['4/1 1 2 2 3 3 4 4', '5/10 10 10 1 10 1 10 1 10 1', '5/20 1 20 1 20 1 20 1 5 9'],
  sol: `let n = readNum();
let r = newList();
let b = newList();
repeat(n, () => { push(r, readNum()); push(b, readNum()); });
let best = 999999;
for (let i = 1; i <= n; i++) {
  for (let j = 1; j <= n; j++) {
    for (let k = 1; k <= n; k++) {
      for (let l = 1; l <= n; l++) {
        if (i != j && i != k && i != l && j != k && j != l && k != l) {
          let t = at(r, i) + at(r, j) + at(r, k) + at(r, l) + max(at(b, i), at(b, j)) + max(at(b, j), at(b, k)) + max(at(b, k), at(b, l));
          if (t < best) { best = t; }
        }
      }
    }
  }
}
print(best);` },
{ src: 80, level: 5, title: '省電大作戰',
  description: '冷氣開著每小時耗 1 度電；每次從關機變成開機要額外耗 5 度電。給你 N 小時的行程（1 表示在房間、冷氣必須開著；0 表示不在，可關掉也可繼續開著以省下下次的啟動費），請算出滿足需求的最少總耗電。',
  input: '第一行 N；第二行 N 個 0 或 1。', output: '輸出最少總耗電度數。',
  hint: '兩段「在房間」之間若空了 g 小時，繼續開著要 g 度，重新開機要 5 度，取比較小的。',
  ot: '5/1 1 1 1 1=>10 ; 8/1 0 0 1 0 1 0 0=>11', extra: ['3/0 0 0', '1/1', '12/1 0 0 0 0 0 0 1 0 0 0 0', '10/0 1 0 0 0 0 1 1 0 1'],
  sol: `let n = readNum();
let total = 0;
let last = 0;
for (let i = 1; i <= n; i++) {
  if (readNum() == 1) {
    total++;
    if (last == 0) { total += 5; } else { total += min(i - last - 1, 5); }
    last = i;
  }
}
print(total);` },
{ src: 89, level: 5, title: '外送員的接單策略',
  description: '有 N 張訂單，每張有開始與結束時間，外送員同一時間只能送一張。若一張的結束時間剛好等於下一張的開始時間，可以銜接。請算出時間不衝突時最多能接幾張訂單。',
  input: '第一行 N；接著 N 組「開始 結束」時間。', output: '輸出最多可接的訂單數。',
  hint: '每次都選「結束時間最早」而且不衝突的訂單（貪婪法）。',
  ot: '3/1 10 2 3 4 5=>2 ; 3/20 30 0 10 10 20=>3', extra: ['1/0 100', '4/1 2 1 2 1 2 1 2', '5/1 4 3 5 0 6 5 7 8 9', '3/0 0 0 0 0 0'],
  sol: `let n = readNum();
let s = newList();
let e = newList();
repeat(n, () => { push(s, readNum()); push(e, readNum()); });
let now = -1;
let count = 0;
let going = true;
while (going) {
  let pick = 0;
  for (let i = 1; i <= n; i++) {
    if (at(s, i) >= now && (pick == 0 || at(e, i) < at(e, pick))) { pick = i; }
  }
  if (pick == 0) { going = false; } else {
    count++;
    now = at(e, pick);
    setAt(s, pick, -999);
  }
}
print(count);` },
{ src: 90, level: 5, title: '小島越野賽（國小）',
  description: '小機器人站在第 1 格，要走到最後一格，每格有高度。走法：①平地小衝刺（1 秒）：前方連續兩格都和現在一樣高，可直接到前方第 2 格；②爬小階梯（1 秒）：往前 1 格，高度差在 1 以內；③動力大跳躍（3 秒）：下一格比現在高 2 層以上，往前 1 格；④跨越小坑洞（2 秒）：前方第 1 格比較矮、第 2 格和現在一樣高，可直接到第 2 格；⑤深谷急降（1 秒）：下一格比現在低 2 層以上，往前 1 格。請算出到達最後一格的最少秒數。',
  input: '第一個數字 N 為格數；接著 N 個高度。', output: '輸出最少秒數。',
  hint: '用清單記錄到達每一格的最少秒數，從前面往後推（動態規劃）。',
  ot: '3/1 1 1=>1 ; 2/1 2=>1', extra: ['1/5', '5/1 1 2 2 1', '4/1 5 1 5', '6/3 1 3 1 3 3', '5/1 3 5 7 9'],
  sol: `let n = readNum();
let h = readList();
let t = repeatList(999999, n);
setAt(t, 1, 0);
for (let i = 1; i <= n - 1; i++) {
  let d = at(h, i + 1) - at(h, i);
  let c = 1;
  if (d >= 2) { c = 3; }
  if (at(t, i) + c < at(t, i + 1)) { setAt(t, i + 1, at(t, i) + c); }
  if (i + 2 <= n) {
    if (at(h, i + 2) == at(h, i) && at(h, i + 1) == at(h, i) && at(t, i) + 1 < at(t, i + 2)) { setAt(t, i + 2, at(t, i) + 1); }
    if (at(h, i + 2) == at(h, i) && at(h, i + 1) < at(h, i) && at(t, i) + 2 < at(t, i + 2)) { setAt(t, i + 2, at(t, i) + 2); }
  }
}
print(at(t, n));` },
{ src: 91, level: 5, title: '基地台訊號覆蓋（國中）',
  description: 'N×N 地圖中有若干基地台，數字是初始強度。距離採曼哈頓距離（行差 + 列差），每遠 1 格強度減 1，最低為 0；多個訊號重疊時取最高的。請統計訊號好（≥ 4）、普通（2～3）、弱（1）、無訊號（0）的格子數。',
  input: '第一個數字 N；接著 N×N 個數字（由左至右、由上至下，0 表示沒有基地台）。', output: '輸出四個整數：好、普通、弱、無訊號的格子數。',
  ot: '2/4 0 0 0=>1 3 0 0 ; 3/0 0 0 0 1 0 0 0 0=>0 0 1 8 ; 3/0 0 0 0 3 0 0 0 0=>0 5 4 0 ; 4/5 0 0 0 0 0 0 0 0 0 0 0 0 0 0 4=>4 12 0 0', extra: ['1/0', '1/9', '3/0 0 0 0 0 0 0 0 0', '4/0 0 0 0 0 6 0 0 0 0 0 0 0 0 0 0'],
  sol: `let n = readNum();
let g = newList();
repeat(n * n, () => { push(g, readNum()); });
let c = newList(0, 0, 0, 0);
for (let r = 1; r <= n; r++) {
  for (let col = 1; col <= n; col++) {
    let best = 0;
    for (let k = 1; k <= n * n; k++) {
      if (at(g, k) > 0) {
        let kr = idiv(k - 1, n) + 1;
        let kc = (k - 1) % n + 1;
        let s = at(g, k) - abs(kr - r) - abs(kc - col);
        if (s > best) { best = s; }
      }
    }
    let i = 4;
    if (best >= 4) { i = 1; } else if (best >= 2) { i = 2; } else if (best == 1) { i = 3; }
    setAt(c, i, at(c, i) + 1);
  }
}
print(c);` },
{ src: 94, level: 5, title: '闖關遊戲',
  description: '12 個房間依編號順時針圍成一圈（1→2→…→12→1）。每個房間螢幕有 -3～+3 的數字：+i 要前往順時針第 i 個房間，-i 要前往逆時針第 i 個房間；離開房間後該房間的數字正負交換。進入數字為 0 的房間，或累計進入 11 個房間時闖關成功。三組起始設定（房間 1～12）：A：+1 +2 +3 -1 -2 -3 +1 +2 +3 -3 -2 -1；B：-2 -2 -3 -2 -2 -3 -2 -2 -3 -2 -2 -3；C：+1 +2 -1 0 +1 -2 +2 +1 -1 +2 -2 0。',
  input: '一行：起始設定（A、B 或 C）與第一個進入的房間編號。', output: '依序輸出進入的房間編號，以空白分隔。',
  ot: 'A 2=>2 4 3 6 3 12 11 9 12 1 2 ; B 12=>12 9 6 3 12 3 6 9 12 9 6 ; C 5=>5 6 4', extra: ['A 1', 'C 4', 'B 1', 'C 1', 'A 7'],
  sol: `let set = readNum();
let p = readNum();
let a = newList(1, 2, 3, -1, -2, -3, 1, 2, 3, -3, -2, -1);
if (set == 'B') { a = newList(-2, -2, -3, -2, -2, -3, -2, -2, -3, -2, -2, -3); }
if (set == 'C') { a = newList(1, 2, -1, 0, 1, -2, 2, 1, -1, 2, -2, 0); }
let out = newList(p);
while (at(a, p) != 0 && lenL(out) < 11) {
  let v = at(a, p);
  setAt(a, p, 0 - v);
  p = (p - 1 + v + 12) % 12 + 1;
  push(out, p);
}
print(out);` },
{ src: 95, level: 5, title: '火星探測車',
  description: '探測車出發前充滿 100 單位電力。每個任務有電力需求（不超過 100）與科學價值，每個任務最多做一次。請在電力足夠的範圍內，選出總科學價值最高的任務組合，輸出最高總價值。',
  input: '第一個數字 N 為任務數；接著 N 組「電力需求 科學價值」。', output: '輸出最高總科學價值。',
  hint: '這是「背包問題」：用清單記錄每種電力用量下能得到的最高價值。',
  ot: '3/20 50/40 60/30 70=>180 ; 2/96 220/51 113=>220 ; 4/80 100/50 60/20 30/10 10=>130', extra: ['1/100 5', '2/100 5 1 6', '5/10 1 20 2 30 3 40 4 50 5', '4/60 100 50 70 50 70 1 1'],
  sol: `let n = readNum();
let best = repeatList(0, 101);
repeat(n, () => {
  let w = readNum();
  let v = readNum();
  for (let c = 100; c >= w; c--) {
    if (at(best, c - w + 1) + v > at(best, c + 1)) { setAt(best, c + 1, at(best, c - w + 1) + v); }
  }
});
print(at(best, 101));` },
{ src: 96, level: 5, title: '熱浪區間',
  description: '給定 n 天的最高氣溫與高溫門檻 T。熱浪區間是一段連續的天數，第一天和最後一天的氣溫都達到門檻，而且區間內所有達到門檻的日子，氣溫是嚴格遞增的（至少 2 天）。請找出天數最長的熱浪區間，輸出總天數與最早的起始日（第一天為 1）。',
  input: '第一行為天數 n 與門檻 T；第二行 n 個氣溫（一位小數）。', output: '輸出熱浪區間總天數與起始日，以空白分隔。',
  ot: '8 32.0/25.0 32.1 31.9 31.9 32.3 32.5 31.0 32.5=>5 2 ; 7 34.0/35.2 36.3 34.0 28.0 34.1 35.0 36.0=>5 3', extra: ['3 30.0/30.0 30.1 30.2', '4 30.0/31.0 20.0 20.0 31.5', '5 25.0/26.0 25.5 27.0 28.0 26.5', '6 33.3/33.3 33.3 33.4 10.0 33.5 33.6'],
  sol: `let n = readNum();
let T = readNum();
let a = readList();
let best = 0;
let start = 0;
for (let i = 1; i <= n - 1; i++) {
  if (at(a, i) >= T) {
    let last = at(a, i);
    let j = i + 1;
    let ok = true;
    while (j <= n && ok) {
      if (at(a, j) >= T) {
        if (at(a, j) > last) {
          last = at(a, j);
          if (j - i + 1 > best) { best = j - i + 1; start = i; }
        } else { ok = false; }
      }
      j++;
    }
  }
}
print(join(best, ' ', start));` },
];
