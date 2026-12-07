# Buckme 理財 App 開發與協作規則

## 1. 語言規範
- 所有回覆與說明一律使用**繁體中文**。

## 2. 專案主檔與核心功能保護
- 本專案主檔為 `index.html`。
- 修改程式碼時，**必須完整保留**以下現有功能與設定，不得意外刪除或破壞：
  - Firebase Google 登入與 Firestore 即時同步設定
  - 櫻花粉／星月夜間模式
  - 布可醬角色
  - iOS 截圖 AI 捷徑（`smartocr`）功能

## 3. 修改後驗證與發佈流程
- 每次修改完成後，請先檢查 JavaScript 語法確認無錯誤。
- 確認無誤後，再執行 `git commit` 並 `git push` 到 GitHub，讓 iPhone 與電腦網頁版自動更新。
