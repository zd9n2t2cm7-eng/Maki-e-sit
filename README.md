# 柏舟

蒔繪職人柏舟（hakushew）的作品網站。工作室名稱是アトリエ二畳城。

純靜態網頁，沒有建置步驟。日文、英文、繁體中文的對照在 [TRANSLATIONS.md](TRANSLATIONS.md)。英文與繁體中文已由柏舟於 2026-12-11 確認。

## 新增一件作品

1. 打開 `data/works.json`，照裡面的格式加一筆。越上面的作品，頁面上越先出現。
2. 標題、尺寸、技法、說明都要有 `ja`、`en`、`zh-Hant`。
3. 還沒有照片時，`"images"` 保持 `[]`。頁面會顯示灰色框和「写真準備中」。
4. 有照片時，先用下面的指令壓縮，再把印出的文字貼進 `images`。

最後一筆的後面不要多加逗號。

## 壓縮照片

需要 [ImageMagick](https://imagemagick.org/)（有 `magick` 或 `convert` 即可）。請用 JPEG 或 PNG。

```sh
./scripts/compress-photos.sh 原始照片.jpg
```

成品寫進 `images/`：長邊最多 2000px 的 JPEG 與 WebP；寬度夠大時另存 1600px 與 800px。頁面會依螢幕選較小的檔，並延遲載入。指令會去掉照片裡的位置資訊。

原始大圖可以放在 `originals/`。這個資料夾不會被上傳。

## 翻譯在哪

- 頁面上的固定文字：`ja/`、`en/`、`zh-hant/`
- 作品文字：`data/works.json`
- 翻譯對照：`TRANSLATIONS.md`

## 委託表單

收件網址只寫在 `js/site.js` 的 `FORM_ENDPOINT`。要改成 FormSubmit 的隨機別名時，只改那一行。

第一次有人送出時，FormSubmit 會寄一封確認信，點開之後才開始收信。表單保留它的驗證，沒有關掉 captcha。

## 在自己的電腦上看

```sh
python3 -m http.server 8000
```

瀏覽器打開 http://localhost:8000/

公開網址跟儲存庫名稱走。儲存庫若改名，網頁裡的路徑不用改。現在是 https://zd9n2t2cm7-eng.github.io/Maki-e-sit/
