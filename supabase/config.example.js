// Supabase 後台設定（Project Settings → API 可以找到這兩個值）
// anon key 本來就是給網頁用的公開金鑰，可以放在 GitHub；請勿放 service_role key。
// 兩個值都留空時，網站會改用「資料只存在瀏覽器」的模式。
window.OJ_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: ''
};
