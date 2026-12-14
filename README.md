![Coverage](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/yellowsoar/small_school_renaissance/badges/coverage.json)

<!-- START doctoc generated TOC please keep comment here to allow auto update -->
<!-- DON'T EDIT THIS SECTION, INSTEAD RE-RUN doctoc TO UPDATE -->

- [關於這個專案](#%E9%97%9C%E6%96%BC%E9%80%99%E5%80%8B%E5%B0%88%E6%A1%88)
  - [現況](#%E7%8F%BE%E6%B3%81)
  - [緣起](#%E7%B7%A3%E8%B5%B7)
  - [終局](#%E7%B5%82%E5%B1%80)
- [如何貢獻](#%E5%A6%82%E4%BD%95%E8%B2%A2%E7%8D%BB)
- [網頁前端](#%E7%B6%B2%E9%A0%81%E5%89%8D%E7%AB%AF)

<!-- END doctoc generated TOC please keep comment here to allow auto update -->

## 關於這個專案

### 現況

搜羅、爬梳和預處理對「國民小學廢校預警」有意義的「開放資料」和「能爬取到的公開資料」中...

### 緣起

明錡與 [chewei][people_chewei] 在[台灣零時政府第陸拾陸次友愛青年黑客松][g0v_66_hackathon]提出了[廢校預警][g0v_md_note]專案，希望透過「學校就學人口變化趨勢推測」的方式做到廢校預警。

### 終局

待補...

## 如何貢獻

- 這個專案目前還沒進入到資料分析與視覺化的實作階段
- 盡量使用 bash 指令與 GNU project 指令
- 除非有不可替代性，否則維持第一項原則
- 資料處理管線（Data Pipeline）需要 **Python 3**（`scripts/` 下的 CSV 解析、SHA-256 完整性驗證、JSON 清單操作均使用 Python3）
- `scripts/dump_schools_stat.sh` 與 `scripts/dump_schools_faraway.sh` 預設走正式模式。上游有檔案但 [`scripts/data-checksums.json`](scripts/data-checksums.json) 缺少有效的 SHA-256 時，會在下載前停止；校驗不符時不會轉檔或發佈該年度檔案。轉檔只讀取當次已驗證的來源，不使用先前留下的檔案。管線不會寫入校驗清單。
- 本機探索須明確設定 `CHECKSUM_DISCOVERY=1`。此模式只從暫存檔列印待驗證的候選雜湊，不產生正式輸出，也不寫入校驗清單。`CHECKSUM_UPDATE=1` 不再支援。
- 新增或更新清單時，請先確認正式來源，並透過獨立可信的管道取得或驗證 SHA-256，再以 `<資料目錄>/<檔名>.<副檔名>` 為鍵提交審查。當次下載算出的候選雜湊不是獨立證據。目前清單為空，補上經審核的校驗值前，正式模式遇到可下載檔案就會停止。網站建置使用獨立的校驗流程，不受影響。
- 盡量把資料處理成「機器可讀」的 `.csv` 檔案  
  👉 所以不寫程式把抓好的資料丟進 Excel 或是 BI 系統也能分析
- 未來在分析學區與人口的時候，預計會使用到 geospatial 相關技術，所以會使用下列社群的資源與技術成果
  - [OGC][gis_ogc]
  - [OSGeo][gis_osgeo]
  - [OSM][gis_osm]

## 網頁前端

互動地圖的前端放在 [`web/`](web/)，是一個 Vite + React 的專案，把學校點位與 114–130 學年度的學生人數推估畫成熱區圖與分級點位圖。

```bash
cd web
npm install
npm run dev
```

- 資料集 `113-107.csv` **不進版控**：`web/scripts/fetch-data.js` 會在 `dev` / `build` 前自動下載到 `web/public/data/`，來源可用 `DATA_OWNER`、`DATA_BRANCH` 等環境變數切換，說明見 [`web/.env.example`](web/.env.example)。
- 推估值以 113 與 107 學年度的變化趨勢外推，未計入遷徙、新生兒數與學區調整，**僅供風險排序參考，非廢校預測**。這段說明也顯示在畫面上。
- 篩選條件會同步到網址（`?year=120&county=南投縣&tier=closed`），可以把特定畫面直接貼給別人；點開學校則會看到該校 114–130 的完整推估曲線。
- CI 由 [`.github/workflows/ci.yml`](.github/workflows/ci.yml) 在 push 與 pull request 上跑 lint 與測試；push 到 `main` 時再由 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 建置並發布到 GitHub Pages。
- 詳細說明（技術棧、目錄結構、與原版 `docs/index.html` 的差異）見 [`web/README.md`](web/README.md)。

根目錄維持原本的 bash / uv 資料處理流程，前端不影響 `scripts/` 的使用方式。

[g0v_66_hackathon]: https://g0v.hackmd.io/@jothon/g0v-hackath66n/
[g0v_md_note]: https://g0v.hackmd.io/TG6CtrxyRdudWawzTXfPiw
[gis_ogc]: https://www.ogc.org
[gis_osgeo]: https://www.osgeo.org
[gis_osm]: https://www.openstreetmap.org/
[people_chewei]: https://github.com/cheweiliu
