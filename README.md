# 十二郵筒（Twelve Mailboxes）

一個有 12 個獨立郵筒的線上郵箱：任何人都能投遞，只有知道該郵筒密碼的人能閱讀。前端使用 Next.js，資料存放於 Supabase Postgres；服務端以 PBKDF2 雜湊保存密碼，登入後以 HttpOnly 簽章 Cookie 驗證。

## 功能

- 12 個獨立郵筒，編號 1–12。
- 公開投遞：寄件者不需要帳號或密碼。
- 私人收件匣：每個郵筒獨立密碼，伺服器驗證後才讀取信件。
- 首次登入強制更改預設密碼（初始密碼為郵筒編號 1–12）。
- 密碼以 PBKDF2-SHA256（310,000 iterations）雜湊儲存，不保存明文。
- 連續登入失敗 5 次，該郵筒鎖定 15 分鐘。
- Session 使用簽章 HttpOnly、SameSite=Strict Cookie；不把密碼或郵件存放在 localStorage。
- 公開投遞欄位驗證、字數限制及隱藏 honeypot 欄位。

## 重要安全說明

預設密碼 1 至 12 是公開且極易猜中的初始密碼，不具備實際保密能力。**請在公布網站網址前，先由 12 個郵筒的指定持有人逐一登入並更換密碼。** 否則任何知道網址的人都可能先用預設密碼登入並搶先更改密碼。每個郵筒第一次登入時都必須改成自己的密碼。請勿將 Supabase service_role key 或 SESSION_SECRET 放進前端程式、Git、公開文件或 NEXT_PUBLIC_ 環境變數。

## 建立資料庫

1. 建立一個 Supabase 專案。
2. 開啟 Supabase Dashboard → SQL Editor。
3. 將本專案的 `schema.sql` 全文貼上執行一次。
4. 到 Project Settings → API，取得 Project URL 與 `service_role` key。

資料表已啟用 RLS，沒有建立任何公開讀寫政策。所有資料存取都由伺服器 API 使用 `service_role` key 執行。這把 key 必須只存在伺服器環境變數。

## 本機啟動

```bash
npm install
cp .env.example .env.local
```

填入 `.env.local`：

- `SUPABASE_URL`：Supabase Project URL
- `SUPABASE_SERVICE_ROLE_KEY`：Supabase `service_role` key
- `SESSION_SECRET`：至少 40 個字元的隨機密鑰，可用 `openssl rand -hex 48` 產生

接著：

```bash
npm run dev
```

開啟 `http://localhost:3000`。

## 部署至 Vercel

1. 將此專案推送至新的 GitHub Repository。
2. 在 Vercel 匯入該 Repository。
3. 在 Vercel Project Settings → Environment Variables 加入上述三個環境變數（Production、Preview、Development 依需要設定）。
4. 重新部署。

## 預設密碼對照

| 郵筒 | 初始密碼 |
|---|---|
| 1 | `1` |
| 2 | `2` |
| 3 | `3` |
| 4 | `4` |
| 5 | `5` |
| 6 | `6` |
| 7 | `7` |
| 8 | `8` |
| 9 | `9` |
| 10 | `10` |
| 11 | `11` |
| 12 | `12` |

首次登入成功後必須更改密碼；更改前不能查看收件匣。

## 專案結構

- `app/`：網頁、郵筒頁面及 API Route Handlers
- `components/MailboxClient.tsx`：投遞、登入、改密碼、收件匣介面
- `lib/auth.ts`：PBKDF2 密碼雜湊與簽章 Session
- `lib/db.ts`：Supabase REST 資料庫存取
- `schema.sql`：資料表、索引、RLS 及 12 個預設郵筒

## 尚未包含

- 附件上傳、寄件通知、郵件刪除及管理員重設密碼。
- 目前顯示最新 100 封郵件；資料庫會持續保存全部信件。
- 若網站公開給大量訪客，建議再加 Cloudflare Turnstile 與 IP/郵筒級投遞速率限制。
