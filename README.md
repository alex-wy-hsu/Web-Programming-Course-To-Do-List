# To-Do List 代辦清單網頁應用程式

一個簡潔易用的純前端代辦清單（To-Do List）網頁應用程式，使用 React + TypeScript + Vite 開發。

## 應用程式預覽

![To-Do List 初始畫面](to-do-list.png)

## 功能特色

- ✅ 新增代辦事項（包含標題與描述）
- ✅ 展開/收合代辦事項描述
- ✅ 勾選完成狀態
- ✅ 刪除代辦事項
- ✅ 輸入驗證（標題不可為空）
- ✅ 純前端實作，資料存於記憶體
- ✅ 簡潔美觀的 UI 設計（米色背景、圓角卡片、紅色刪除按鈕）

## 快速開始

### 前置需求

- Node.js (建議版本 16 以上)
- npm 或 yarn

### 安裝步驟

1. **克隆或下載此專案**
   ```bash
   git clone <repository-url>
   cd Web-Programming-Course-To-Do-List
   ```

2. **安裝相依套件**
   ```bash
   npm install
   ```

3. **啟動開發伺服器**
   ```bash
   npm run dev
   ```

4. **開啟瀏覽器**
   
   開發伺服器啟動後，在瀏覽器中開啟顯示的本地網址（通常是 `http://localhost:5173`）

### 使用方式

1. 在「New To-Do」輸入框中輸入代辦事項的標題
2. 在「description」文字框中輸入詳細描述（可選）
3. 點擊 **add** 按鈕新增代辦事項
4. 點擊任一代辦事項列可展開/收合描述內容
5. 勾選左側的 checkbox 標記完成狀態
6. 點擊右側紅色 **delete** 按鈕刪除該代辦事項

## 專案結構

```
Web-Programming-Course-To-Do-List/
├── src/
│   ├── App.tsx          # 主要應用程式邏輯
│   ├── App.css          # 應用程式樣式
│   ├── main.tsx         # 應用程式入口
│   └── assets/          # 靜態資源
├── public/              # 公開資源
├── index.html           # HTML 模板
├── package.json         # 專案設定與相依套件
├── vite.config.ts       # Vite 設定
├── tsconfig.json        # TypeScript 設定
└── prompt.md            # 開發 Prompt 文件
```

## 開發資訊

### 開發時間
- **實際開發時間**：約 1~1.5 小時完成

### Prompt 生成方式
本專案的開發 Prompt（見 [prompt.md](prompt.md)）是透過 **ChatGPT 5.2** 將以下原始需求內容轉換而成：

> 這是一個只有前端的網頁應用程式代辦清單（To Do List）的初始畫面
> * 第一列是標題 To-Do List
> * 第二列是文字輸入框以及用來新增代辦事項按鈕（文字顯示 add）。文字輸入框在使用者輸入之前，預設顯示內容為英文字 New To-Do
> * 第三列是代辦事項的描述內容（description）。使用者輸入之前，預設顯示內容為英文字 description
> * 第四列以下是按下按鈕 add 後新增的代辦事項。每一行只顯示標題，使用者點選該列代辦事項時，下方會彈出極度淺灰色底（與新增的代辦事項顏色做區隔）的延伸區域並顯示描述內容。每一行最左邊有 checkbox 供使用者點選，當使用者勾選並 delete 之後，便能移除代辦事項。

透過 AI 輔助，將簡單的功能描述轉換成詳細的技術規格文件，大幅提升開發效率。

## 技術棧

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS (原生)
- **Linting**: ESLint

## 其他指令

```bash
# 建置生產版本
npm run build

# 預覽生產版本
npm run preview

# 執行 ESLint 檢查
npm run lint
```

## 授權

本專案僅供學習與教學使用。

---

# To-Do List Web Application

A clean and user-friendly frontend-only To-Do List web application built with React + TypeScript + Vite.

## Application Preview

![To-Do List Initial Screen](to-do-list.png)

## Features

- ✅ Add to-do items (with title and description)
- ✅ Expand/collapse to-do item descriptions
- ✅ Mark items as completed
- ✅ Delete to-do items
- ✅ Input validation (title cannot be empty)
- ✅ Pure frontend implementation with in-memory data storage
- ✅ Clean and beautiful UI design (beige background, rounded cards, red delete button)

## Quick Start

### Prerequisites

- Node.js (version 16 or higher recommended)
- npm or yarn

### Installation Steps

1. **Clone or download this project**
   ```bash
   git clone <repository-url>
   cd Web-Programming-Course-To-Do-List
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   After the development server starts, open the displayed local URL in your browser (usually `http://localhost:5173`)

### How to Use

1. Enter the to-do item title in the "New To-Do" input field
2. Enter a detailed description in the "description" text area (optional)
3. Click the **add** button to add the to-do item
4. Click on any to-do item row to expand/collapse its description
5. Check the checkbox on the left to mark the completion status
6. Click the red **delete** button on the right to remove the to-do item

## Project Structure

```
Web-Programming-Course-To-Do-List/
├── src/
│   ├── App.tsx          # Main application logic
│   ├── App.css          # Application styles
│   ├── main.tsx         # Application entry point
│   └── assets/          # Static resources
├── public/              # Public resources
├── index.html           # HTML template
├── package.json         # Project configuration and dependencies
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
└── prompt.md            # Development prompt document
```

## Development Information

### Development Time
- **Actual Development Time**: Approximately 1~1.5 hours

### Prompt Generation Method
The development prompt for this project (see [prompt.md](prompt.md)) was converted through **ChatGPT 5.2** from the following original requirements:

> This is a frontend-only web application To-Do List initial screen
> * First row is the title "To-Do List"
> * Second row has a text input box and a button to add to-do items (displaying "add"). Before user input, the text input box displays the default English text "New To-Do"
> * Third row is for the to-do item description content. Before user input, it displays the default English text "description"
> * Fourth row and below show the to-do items added after clicking the "add" button. Each row only displays the title. When users click on a to-do item row, an extended area with a very light gray background (to distinguish from the added to-do items) will pop up below showing the description content. Each row has a checkbox on the far left for users to check. When users check it and click delete, the to-do item can be removed.

Through AI assistance, simple functional descriptions were transformed into detailed technical specification documents, greatly improving development efficiency.

## Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: CSS (Native)
- **Linting**: ESLint

## Other Commands

```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint check
npm run lint
```

## License

This project is for learning and educational purposes only.
