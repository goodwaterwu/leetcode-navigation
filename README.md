# 刷題資源導航 (Links Sidebar Viewer)

這是一個 React + Vite 專案，設計用來整合 LeetCode 練習與 YouTube 解說資源。此專案已配置好 GitHub Actions，可以自動部署至 GitHub Pages。

## 如何部署到 GitHub Pages

### 步驟 1: 建立 GitHub Repository
1. 在 GitHub 上建立一個新的 Repository（例如 `leetcode-nav`）。
2. 確保 Repository 是 Public（公開）的（如果是 Private，GitHub Pages 可能需要付費版）。

### 步驟 2: 推送程式碼
將此資料夾內的所有檔案推送到該 Repository。

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/leetcode-nav.git
git push -u origin main
```

### 步驟 3: 設定 GitHub Pages
1. 進入 Repository 的 **Settings** (設定) 頁面。
2. 在左側選單點擊 **Pages**。
3. 在 **Build and deployment** 區塊：
   - **Source**: 選擇 `GitHub Actions`。
4. 設定完成後，GitHub Actions 會自動開始建置。
5. 等待約 1-2 分鐘，Action 完成後，你的網站就會上線，並顯示網址（通常是 `https://your-username.github.io/leetcode-nav/`）。

## 本地開發

```bash
# 安裝依賴
pnpm install

# 啟動開發伺服器
pnpm dev

# 建置正式版
pnpm build
```

## 技術堆疊
- React 19
- Vite
- Tailwind CSS v4
- shadcn/ui
