# 黃名帝國・十二郵筒（WME Mail）

12 個獨立郵筒：任何人都可以投遞；只有持有該郵筒密碼的人才能閱讀。

## 架構
- GitHub：程式碼及版本紀錄
- Cloudflare Workers：網站與 API
- Cloudflare D1：郵筒密碼雜湊、郵件與投遞限流資料
- 不使用 Vercel、Supabase、localStorage 或第三方前端資源

## 功能
- 郵筒編號 1–12，各有獨立密碼
- 公開投遞，不需登入；收件匣需登入正確郵筒
- 初始密碼是郵筒編號，首次登入強制更換（至少 10 字元）
- PBKDF2-SHA256，310,000 次迭代、獨立 salt
- 錯誤密碼 5 次鎖定 15 分鐘
- HttpOnly、Secure、SameSite=Strict 簽章 Session Cookie
- 寄件欄位驗證、honeypot、每 IP 十分鐘最多 6 封
- 郵件內容以純文字顯示

## 部署
此 Repository 已配置 Cloudflare Worker wme-mail 與 D1 wme-mail-db。Worker 的 D1 綁定名稱是 DB，另需設定 Worker Secret SESSION_SECRET（至少 40 字元）。請勿將 Secret 寫入 Git。
資料庫結構與 12 個初始郵筒的密碼雜湊見 schema.sql。實際運行資料庫已初始化。

## 安全提醒
預設密碼 1–12 是臨時密碼，非常容易猜中。公開網址前，請讓 12 位郵筒持有人各自登入並更換密碼。尚未更換密碼的郵筒不具備實際保密能力。

網站網址：https://wme-mail.annynn1990.workers.dev\n\n預設密碼對照：郵筒 1 的密碼是 1，郵筒 2 是 2，依此類推至郵筒 12 的 12。
