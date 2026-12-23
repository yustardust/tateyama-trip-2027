# 立山黑部雪之大谷之旅

2027/4/21–4/25 燦星【雪之大谷】立山黑部・上高地・合掌村・兼六園 5 天行程 app（狗窩從印度金三角那個 app 複製過來，改成這團）。

- `site/`：網站本體（行程、地圖、狗窩、小遊戲）
- `worker/index.js`：狗窩 API（認領身分、聊天室、農場、排行榜），資料存在 D1（綁定名稱 `DB`）
- `wrangler.jsonc`：Cloudflare Workers 設定，跟 jeju-trip-2026 一樣用 Git 連動自動部署
