# Hermes 指令手冊（繁體中文）

純靜態、無外部依賴的 Hermes Agent 指令查找頁。入口為 `index.html`，可直接在瀏覽器開啟或作為靜態網站部署。

## 本機預覽

在此資料夾執行：

```bash
npx serve .
```

或以任一靜態檔案伺服器提供目錄內容。網站只需 `index.html`，不需要 npm install 或建置流程。

## 內容與來源

- `index.html` 內建指令資料與繁體中文說明。
- 官方參考：
  - https://hermesagent.com/docs/reference/cli-commands
  - https://hermesagent.com/docs/reference/slash-commands
  - https://hermesagent.com/docs/user-guide/cli
  - https://hermesagent.com/docs/user-guide/tui
  - https://hermesagent.com/docs/user-guide/configuration
- 官方指令會隨版本演進；網站標示的查核日期與官方連結應一併更新。
- CLI、TUI、Desktop 與不同訊息平台可用功能存在差異；使用時以本機 `hermes --help`、聊天中的 `/help` 與官方文件為準。

## 部署狀態

目前僅為本機靜態專案，尚未建立 GitHub repository、推送或部署 Cloudflare。此類外部操作需在本機驗證及內容審閱後另行確認。
