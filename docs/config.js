// Supabase 後台設定（Supabase → Project Settings → API Keys 可以找到 anon public key）
// anon key 本來就是給網頁用的公開金鑰，可以放在 GitHub；請勿放 service_role key。
// 兩個值任一留空時，網站會改用「資料只存在瀏覽器」的模式。
window.OJ_CONFIG = {
  supabaseUrl: 'https://bgwxfwsllnybakeiogfm.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJnd3hmd3NsbG55YmFrZWlvZ2ZtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwMzcwOTcsImV4cCI6MjExMTYxMzA5N30.-gAnQ_h1XDCdO5oA3c25DjWkZsxY_7COVzrpqbfCNN0'
};
