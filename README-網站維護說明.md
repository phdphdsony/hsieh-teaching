# 謝松霖教學網站 — 網站維護說明

**財務金融遠距教學示範網站｜國立清華大學經濟學系**

> **🌐 線上網址：https://phdphdsony.github.io/hsieh-teaching/**
> 部署於 GitHub Pages（倉庫：`phdphdsony/hsieh-teaching`，main 分支）。更新流程：本地修改 → `git add -A && git commit -m "說明" && git push` → 約 1–2 分鐘後網站自動更新。

本資料夾為完整之靜態網站（純 HTML / CSS / JavaScript），不需任何資料庫或後端程式，可直接部署至學校伺服器、GitHub Pages 或任何虛擬主機。

---

## 一、網站結構

```
教學網站/
├── index.html               首頁（課程卡片、公告、教師簡介摘要）
├── about.html               教師簡介（學歷、研究領域、教學理念、聯絡資訊）
├── courses.html             課程總覽（五門課程一覽表＋自學流程說明）
├── research.html            研究成果（研究領域、ORCID 連結、著作列表區）
├── resources.html           自學資源（B 站影片彙整、財金資料網站、書單）
├── courses/                 五門課程頁
│   ├── investments.html         投資學（Bodie, Kane & Marcus 10e）
│   ├── corporate-finance.html   公司理財（Ross, Westerfield & Jaffe 11e）
│   ├── derivatives.html         衍生性金融商品（Hull OFOD 11e，另附進階大綱）
│   ├── risk-management.html     金融風險管理（Hull RMFI 5e，含保險與退休金專章）
│   └── accounting.html          會計學（Marshall, McManus & Viele 12e）
├── quizzes/                 五門課之線上自我測驗頁
├── img/teacher.jpg          教師照片
├── css/style.css            全站樣式
├── js/main.js               導覽列互動
├── js/quiz-engine.js        測驗批改引擎
├── js/quiz-data-*.js        各課程測驗題庫（10 題／課）
├── materials/               教材 PDF（對外開放下載）
│   └── <課程>/              syllabus.pdf、slides/（10 份投影片）、exercises/（3 份習題卷）
└── latex-src/               所有教材之 LaTeX 原始檔（可修改後重新編譯）
```

## 二、日常維護

### 1. 修改公告
編輯 `index.html`，找到「最新公告」區塊，複製一組 `<div class="announce-item">…</div>` 並修改日期與內容即可。

### 2. 修改課程教材
1. 編輯 `latex-src/<課程>/slides/` 或 `exercises/` 內對應的 `.tex` 檔；
2. 編譯兩次：`pdflatex 檔名.tex`（執行兩次，目錄才會更新）；
3. 將產生的 `.pdf` 複製到 `materials/<課程>/` 對應資料夾（**檔名必須與課程頁面連結一致**）；
4. 若投影片檔名改變，須同步更新 `courses/<課程>.html` 內的連結。

教學大綱原始檔在 `latex-src/syllabi/`，編譯後複製為 `materials/<課程>/syllabus.pdf`。

### 3. 修改測驗題目
編輯 `js/quiz-data-<課程>.js`：每題為一組
```js
{ q: "題目", options: ["A", "B", "C", "D"], answer: 0, explain: "詳解" }
```
`answer` 為正確選項的編號（0=A、1=B、2=C、3=D）。增刪題目數量不限，引擎會自動適配。

### 4. 更新教師資訊 / 新增著作
- 教師資訊：`about.html`
- 教師照片：`img/teacher.jpg`（348×348 正方形照片，以圓形裁切顯示；更換照片時直接取代此檔即可，建議保持正方形比例）
- 研究著作：`research.html` 的「代表著作」區塊，每篇論文複製一組 `<div class="material-item">…</div>` 修改內容即可
- 聯絡信箱：`about.html`「聯絡資訊」區塊（目前顯示 s111072801@m111.nthu.edu.tw 與 sharesonyisme@gmail.com）

## 三、部署方式

- **學校伺服器：** 將整個 `教學網站/` 資料夾以 FTP / SFTP 上傳即可，網站根目錄指向本資料夾。
- **GitHub Pages：** 建立儲存庫後上傳全部檔案，於 Settings → Pages 選擇分支即完成。
- **本地預覽：** 在本資料夾執行 `python3 -m http.server 8000`，瀏覽器開啟 `http://localhost:8000`。

## 四、版權與使用注意

- 網站上的教學大綱、投影片講義與習題卷皆為本站原創 LaTeX 教材（依據各指定教科書內容重新編寫），可自由散佈。
- 各課程「指定教材」為國際出版品（McGraw-Hill、Pearson、Wiley），請勿將原書 PDF 上傳至公開網站；出版社隨書投影片（PPT）請於校內教學系統（如 Moodle）內使用。
- 外連教學影片來自嗶哩嗶哩（Bilibili），連結失效時請至 B 站搜尋同主題課程替換（課程頁面 → 自學教學影片區）。

## 五、課程與教材對照

| 課程 | 教材 | 投影片 | 習題卷 | 測驗題庫 |
|---|---|---|---|---|
| 投資學 | Bodie, Kane & Marcus, *Investments* 10e | 10 單元 | 3 卷 | 10 題 |
| 公司理財 | Ross, Westerfield & Jaffe, *Corporate Finance* 11e | 10 單元 | 3 卷 | 10 題 |
| 衍生性金融商品 | Hull, *Options, Futures, and Other Derivatives* 11e | 10 單元 | 3 卷 | 10 題 |
| 金融風險管理 | Hull, *Risk Management and Financial Institutions* 5e | 10 單元 | 3 卷 | 10 題 |
| 會計學 | Marshall, McManus & Viele, *Accounting* 12e | 10 單元 | 3 卷 | 10 題 |

教材編譯環境：TeX Live（pdflatex），樣式範本見 `latex-src/_template/`。
