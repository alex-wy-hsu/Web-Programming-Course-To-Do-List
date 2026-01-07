你是一位前端工程師，請實作一個「純前端」To-Do List 網頁應用程式（無後端）。

#技術限制

純前端即可（可用 React/Vite 或原生 HTML/CSS/JS；但請在專案內能直接 npm install + npm run dev 啟動）

不使用後端、不依賴資料庫

資料僅存在記憶體即可（可選配 localStorage 持久化，但不要阻礙基本功能）

#UI/版面需求（以附圖風格為準）

頁面背景：偏米色/淡奶油色；主要內容置中

第一列：置中大標題 “To-Do List”（字粗、黑色）

第二列：一個單行文字輸入框 + 一個按鈕

輸入框 placeholder：“New To-Do”

按鈕文字：“add”

第三列：一個多行 textarea 作為描述輸入

placeholder：“description”

第四列以下：顯示新增的代辦清單（每筆一行）

每行內容：最左 checkbox + 標題文字 + 最右 delete 按鈕（紅色膠囊）

每行視覺：白底、圓角、淡灰邊框（整體風格和附圖一致）

delete 按鈕文字固定顯示：“delete”

#互動/行為規格（請照這些「判定標準」做）

新增

使用者輸入 title（第二列）與 description（第三列）後，按 add 會新增一筆 todo。

若 title 為空或只有空白：

不新增

在 title 輸入框下方顯示一行錯誤訊息（例如：Title is required），並在使用者開始輸入後消失。

列表顯示

列表每行「只顯示 title」，不直接顯示 description。

展開/收合 description

使用者「點選某一行 todo（非 delete 按鈕、非 checkbox）」時：

該行下方展開一個延伸區塊

延伸區塊背景為極度淺灰色，用來與白色的 todo 行做區隔

區塊內顯示該 todo 的 description（可換行顯示）

再點一次同一行要收合。

同一時間只允許展開一筆（點另一筆則切換展開對象）。

勾選完成

checkbox 可切換完成/未完成狀態

完成狀態建議視覺：title 變淡、加刪除線（但不要改到版面）

刪除

按 delete 會刪除該筆 todo（無論是否勾選都能刪）

刪除後如果該筆正展開，展開狀態要正確更新（不要留下空白展開區）

事件避免誤觸

點 delete 不應觸發展開/收合

點 checkbox 不應觸發展開/收合

#資料結構建議（可改，但要等效）

Todo: { id, title, description, completed }

UI state: expandedTodoId（控制展開哪一筆）

#交付內容

提供可跑的專案（含 package.json）

清楚的 README：如何安裝、如何啟動、基本使用方式

CSS/樣式盡量貼近附圖（圓角、淡灰線、紅色 delete 膠囊、置中排版、米色背景）