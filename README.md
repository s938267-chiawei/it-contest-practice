# 資訊科技競賽練習

讓學生直接在瀏覽器用 **Blockly** 或 **Scratch 風格** 積木寫程式，練習資訊科技競賽題目，系統自動評測。

- 124 題，分成 5 個難度：入門（輸入輸出）、基礎（if/else）、進階（迴圈）、挑戰（字串與清單）、高手（演算法綜合）
- 其中 89 題「🏆 競賽題型」改寫自 [bDesigner 資訊競賽練習平台](https://bdesigner.star-kids.info/blockly2/index.php) 收錄的歷屆題目
- 每題都有「💡 一鍵解答」，附解題思路與積木註解，全部用測資驗證過
- 教師帳號（預設 許老師：`teacher` / `teacher123`）：新增學生帳號、班級總覽、學習矩陣、題目統計、學生學習歷程、題目管理、一鍵解答開放設定
- 學生帳號：題目練習、提交評測、自己的學習紀錄
- 沒有登入也可以瀏覽題目內容，登入後才能練習

## 使用方式

| | GitHub Pages ＋ Supabase（`docs/`） | 學校 PHP 主機（`server/`） |
|---|---|---|
| 需要 | 免費的 Supabase 專案 | PHP 7.4+ 與 pdo_sqlite |
| 帳號與紀錄 | 存在 Supabase 資料庫，全班共用，換電腦也看得到 | 存在主機上的 SQLite |
| 解答 | 一鍵解答由資料庫提供；但公開儲存庫中的 `problems.json` 看得到 | 由伺服器提供，網頁原始碼看不到 |

### GitHub Pages ＋ Supabase 設定
1. 在 Supabase 專案的 **SQL Editor** 貼上 [`supabase/setup.sql`](supabase/setup.sql) 全部內容並執行（可重複執行，不會刪資料）。
2. 到 **Project Settings → API** 複製 Project URL 與 anon public key，填進 `docs/config.js`。
3. GitHub **Settings → Pages** 選 `main` 分支的 `/docs` 資料夾。
4. 用 `teacher` / `teacher123`（許老師）登入，第一次登入會自動匯入 124 題；請到「設定」改密碼，再到「學生帳號」新增學生。

`docs/config.js` 的兩個值留空時，網站會改用「資料只存在瀏覽器」的模式。

### 學校 PHP 主機
把 `server/` 資料夾放到 PHP 主機，確認 `server/data` 可寫入即可。詳見 [server/README.md](server/README.md)。

## 專案結構

```
src/        網頁（index.html）、共用積木定義（blocks.js）、後端（api.php）
tools/      題庫與一鍵解答原始檔、建置程式
  build_problems.js  產生題庫並用全部測資驗證每一份解答
  sol_basic.js / p_bd.js  參考解答（JavaScript 子集，自動轉成積木）
  notes.js           解答的解題思路與註解
  build.js           產生 server/ 與 docs/
data/       產生出來的題庫 problems.json
supabase/   Supabase 後台設定（setup.sql）
server/     建置結果：PHP 主機版
docs/       建置結果：GitHub Pages 版（config.js 填 Supabase 設定）
```

## 修改後重新建置

```bash
npm install
npm run build
```

`build_problems.js` 會把每份參考解答轉成積木、執行全部測資，有任何一題不通過就會停止。
