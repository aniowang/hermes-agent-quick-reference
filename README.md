# Hermes Agent 指令手冊（繁體中文）

**線上版：** <https://hermes-agent-quick-reference-git.pages.dev/>

**GitHub：** <https://github.com/aniowang/hermes-agent-quick-reference>

將常用 Hermes Agent 終端機命令、聊天斜線指令與快捷鍵整理成可搜尋的繁體中文速查頁，附官方文件來源。

## 功能

- 搜尋指令、按類別篩選，並一鍵複製內容。
- 純靜態網站，無外部執行期依賴。
- 指令與說明以官方文件為參考；不同 Hermes 版本、介面及訊息平台的功能可能不同。

## 本機建置與預覽

需要 Node.js。無需安裝 npm 套件：

```bash
npm run build
npx serve dist
```

建置結果位於 `dist/`。也可以直接在瀏覽器開啟 `index.html` 預覽原始頁面。

## 部署

網站已透過 Cloudflare Pages 的 Git 整合部署：

- Production branch：`main`
- Build command：`npm run build`
- Build output directory：`dist`
- 推送更新至 GitHub `main` 後，Cloudflare Pages 會自動建置並部署。

線上網址：<https://hermes-agent-quick-reference-git.pages.dev/>

## 內容與官方來源

指令資料與繁體中文說明位於 `index.html`。官方文件：

- <https://hermesagent.com/docs/reference/cli-commands>
- <https://hermesagent.com/docs/reference/slash-commands>
- <https://hermesagent.com/docs/user-guide/cli>
- <https://hermesagent.com/docs/user-guide/tui>
- <https://hermesagent.com/docs/user-guide/configuration>

官方指令會隨版本演進；使用時請以本機 `hermes --help`、聊天中的 `/help` 及最新官方文件為準。
