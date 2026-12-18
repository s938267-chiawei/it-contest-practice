// 基礎題的一鍵解答（JavaScript 子集，會自動轉成積木）
module.exports = {
'原樣輸出': `print(readLine());`,
'輸出兩次': `let s = readLine();
print(join(s, s));`,
'字串長度': `print(lenT(readLine()));`,
'你好，資訊競賽': `print(join('你好，', readLine(), '！'));`,
'兩數相加': `print(readNum() + readNum());`,
'長方形的面積與周長': `let w = readNum();
let h = readNum();
print(w * h);
print(2 * (w + h));`,
'溫度轉換': `let c = readNum();
print(c * 9 / 5 + 32);`,
'買鉛筆找零錢': `let p = readNum();
let n = readNum();
let m = readNum();
print(m - p * n);`,
'奇偶數判斷': `let n = readNum();
if (n % 2 == 0) { print('偶數'); } else { print('奇數'); }`,
'及格與否': `let s = readNum();
if (s >= 60) { print('PASS'); } else { print('FAIL'); }`,
'閏年判斷': `let y = readNum();
if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) { print('閏年'); } else { print('平年'); }`,
'三數找最大': `let a = readNum();
let b = readNum();
let c = readNum();
let m = a;
if (b > m) { m = b; }
if (c > m) { m = c; }
print(m);`,
'等級評分': `let s = readNum();
if (s >= 90) { print('A'); } else if (s >= 80) { print('B'); } else if (s >= 70) { print('C'); } else if (s >= 60) { print('D'); } else { print('F'); }`,
'三角形構成': `let a = readNum();
let b = readNum();
let c = readNum();
if (a + b > c && a + c > b && b + c > a) { print('是'); } else { print('否'); }`,
'象限判斷': `let x = readNum();
let y = readNum();
if (x > 0 && y > 0) { print('第一象限'); } else if (x < 0 && y > 0) { print('第二象限'); } else if (x < 0 && y < 0) { print('第三象限'); } else { print('第四象限'); }`,
'季節分類': `let m = readNum();
if (m >= 3 && m <= 5) { print('春天'); } else if (m >= 6 && m <= 8) { print('夏天'); } else if (m >= 9 && m <= 11) { print('秋天'); } else { print('冬天'); }`,
'停車費計算': `let t = readNum();
let fee = 0;
if (t > 30) { fee = ceil(t / 30) * 20; }
if (fee > 300) { fee = 300; }
print(fee);`,
'連續數字加總': `let n = readNum();
let sum = 0;
for (let i = 1; i <= n; i++) { sum += i; }
print(sum);`,
'數列加總': `let n = readNum();
let sum = 0;
repeat(n, () => { sum += readNum(); });
print(sum);`,
'九九乘法表': `let n = readNum();
for (let i = 1; i <= 9; i++) { print(join(n, '*', i, '=', n * i)); }`,
'階乘計算': `let n = readNum();
let f = 1;
for (let i = 1; i <= n; i++) { f = f * i; }
print(f);`,
'正因數尋找': `let n = readNum();
let ans = newList();
for (let i = 1; i <= n; i++) {
  if (n % i == 0) { push(ans, i); }
}
print(ans);`,
'質數判斷': `let n = readNum();
let prime = n >= 2;
let i = 2;
while (i * i <= n && prime) {
  if (n % i == 0) { prime = false; }
  i++;
}
if (prime) { print('是'); } else { print('否'); }`,
'猜數字遊戲': `let t = readNum();
let n = readNum();
repeat(n, () => {
  let g = readNum();
  if (t > 0) {
    if (g > t) { print('猜高了'); } else if (g < t) { print('猜低了'); } else { print('猜對了'); t = -1; }
  }
});`,
'星星三角形': `let n = readNum();
let line = '';
for (let i = 1; i <= n; i++) {
  line = join(line, '*');
  print(line);
}`,
'最少張數找零': `let x = readNum();
for (const d of newList(1000, 500, 100, 50, 10, 5, 1)) {
  print(idiv(x, d));
  x = x % d;
}`,
'字串反轉': `let s = readLine();
let r = '';
for (let i = lenT(s); i >= 1; i--) { r = join(r, charAt(s, i)); }
print(r);`,
'字元計數': `let s = readNum();
let c = readNum();
let count = 0;
for (let i = 1; i <= lenT(s); i++) {
  if (charAt(s, i) == c) { count++; }
}
print(count);`,
'清單總和與平均': `let a = readList();
let s = sumL(a);
print(s);
print(round(s / lenL(a)));`,
'清單找最大最小': `let a = readList();
print(maxL(a));
print(minL(a));`,
'氣泡排序': `let a = readList();
let n = lenL(a);
for (let i = 1; i <= n - 1; i++) {
  for (let j = 1; j <= n - i; j++) {
    if (at(a, j) > at(a, j + 1)) {
      let t = at(a, j);
      setAt(a, j, at(a, j + 1));
      setAt(a, j + 1, t);
    }
  }
}
print(a);`,
'數字的位數和': `let n = readNum();
let s = 0;
while (n > 0) {
  s += n % 10;
  n = idiv(n, 10);
}
print(s);`,
'最大公因數與最小公倍數': `let a = readNum();
let b = readNum();
let p = a * b;
while (b != 0) {
  let r = a % b;
  a = b;
  b = r;
}
print(a);
print(p / a);`,
'爬樓梯': `let n = readNum();
let a = 1;
let b = 1;
let i = 2;
while (i <= n) {
  let c = a + b;
  a = b;
  b = c;
  i++;
}
print(b);`,
'圍圈報數': `let n = readNum();
let k = readNum();
let a = newList();
for (let i = 1; i <= n; i++) { push(a, i); }
let p = 0;
while (lenL(a) > 1) {
  p = (p + k - 1) % lenL(a);
  removeAt(a, p + 1);
}
print(at(a, 1));`,
};
