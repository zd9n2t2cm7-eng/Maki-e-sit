# 翻譯

英文與繁體中文已由柏舟於 2026-12-11 確認。

柏舟、hakushew、アトリエ二畳城是已經決定的名字。英文頁的工作室讀音是 Atelier Nijōujō。

改文字的地方：

- 頁面上的固定句子：`ja/`、`en/`、`zh-hant/` 裡的 HTML
- 每件作品的標題、尺寸、技法、說明：`data/works.json`
- 改完請同步改本檔，避免對照表和頁面不一樣

作品標題在日文、英文、繁體中文都用同一句日文。尺寸寫成 a × b × c mm。說明和技法在柏舟確認前，英文頁與繁中頁先顯示日文。尚未確認的譯文在文末。

## 全站固定文字

| 項目 | 在哪裡 | 日文 | English | 繁體中文 |
| --- | --- | --- | --- | --- |
| 標誌 | 全站頁首 | 柏舟 | 柏舟 | 柏舟 |
| 羅馬拼音 | 全站頁首 | hakushew | hakushew | hakushew |
| 工作室 | 頁首、頁尾、關於頁 | アトリエ二畳城 | アトリエ二畳城 | アトリエ二畳城 |
| 工作室讀音 | 英文頁首與關於頁 | （沒有這一行） | Atelier Nijōujō | （沒有這一行） |
| 跳至內文 | 鍵盤用的隱藏連結 | 本文へ | Skip to content | 跳至內文 |
| 導覽：作品 | 頁首 | 作品 | Works | 作品 |
| 導覽：關於 | 頁首 | プロフィール | About | 關於 |
| 導覽：委託 | 頁首 | ご依頼 | Commission | 委託 |
| 頁尾 | 全站 | 柏舟 · アトリエ二畳城 | 柏舟 · アトリエ二畳城 | 柏舟 · アトリエ二畳城 |
| 照片空框 | 作品頁 | 写真準備中 | Photo in preparation | 照片準備中 |
| 上一張 | 多張照片時 | 前の写真 | Previous photo | 上一張照片 |
| 下一張 | 多張照片時 | 次の写真 | Next photo | 下一張照片 |
| 第幾張 | 多張照片時 | 写真 {n} | Photo {n} | 照片 {n} |
| 尺寸標籤 | 作品頁 | サイズ | Size | 尺寸 |
| 技法標籤 | 作品頁 | 技法 | Technique | 技法 |
| 作品讀取失敗 | 作品頁 | 作品を読み込めませんでした。 | The works could not be loaded. | 作品無法讀取。 |
| 還沒有作品 | 作品頁 | 作品はまだ登録されていません。 | No works yet. | 尚未加入作品。 |
| 需要 JavaScript（作品） | 作品頁 | 作品の表示には JavaScript が必要です。 | JavaScript is needed to show the works. | 需要 JavaScript 才能顯示作品。 |
| 關於：第一段標題 | 關於頁 | 紹介 | Introduction | 簡介 |
| 關於：第一段占位 | 關於頁 | ここに紹介文を書きます。 | The introduction will go here. | 在這裡寫簡介。 |
| 關於：第二段標題 | 關於頁 | 経歴 | Career | 經歷 |
| 關於：第二段占位 | 關於頁 | ここに経歴を書きます。 | Career history will go here. | 在這裡寫經歷。 |
| 親自回覆 | 委託頁 | ご依頼には柏舟が直接お返事します。 | 柏舟 replies to each inquiry personally. | 柏舟會親自回覆。 |
| 需要 JavaScript（表單） | 委託頁 | フォームの送信には JavaScript が必要です。 | JavaScript is needed to send this form. | 需要 JavaScript 才能送出。 |
| 送出按鈕 | 委託頁 | 送信する | Send | 送出 |
| 信件主旨 _subject | 委託頁 | 柏舟ウェブサイトからのご依頼 | Commission inquiry for 柏舟 | 柏舟網站的委託洽詢 |
| 感謝頁標題 | thanks.html | 送信しました | Thank you | 已送出 |
| 感謝頁內文 | thanks.html | 柏舟より直接ご連絡します。 | 柏舟 will reply personally. | 柏舟會親自回覆。 |
| 回到作品 | thanks.html | 作品へ戻る | Back to works | 回到作品 |
| 表單：name | 委託頁 | お名前 | Name | 姓名 |
| 表單：email | 委託頁 | メールアドレス | Email | 電子郵件 |
| 表單：request | 委託頁 | ご依頼の内容 | What would you like to commission? | 想委託的內容 |
| 表單：budget_and_timeline | 委託頁 | ご予算・時期（任意） | Budget and timeline (optional) | 預算與時間（選填） |
| 表單：reference_link | 委託頁 | 参考リンク（任意） | Reference link (optional) | 參考連結（選填） |
| 標題列 index | index.html | 柏舟（hakushew）— 作品｜アトリエ二畳城 | 柏舟 (hakushew) — Works｜アトリエ二畳城 | 柏舟（hakushew）— 作品｜アトリエ二畳城 |
| 簡介 index | meta description | 蒔絵職人 柏舟の作品。アトリエ二畳城。 | Works by 柏舟 (hakushew). アトリエ二畳城. | 蒔繪職人柏舟的作品。アトリエ二畳城。 |
| 標題列 about | about.html | 柏舟（hakushew）— プロフィール｜アトリエ二畳城 | 柏舟 (hakushew) — About｜アトリエ二畳城 | 柏舟（hakushew）— 關於｜アトリエ二畳城 |
| 簡介 about | meta description | 柏舟。アトリエ二畳城。 | About 柏舟. アトリエ二畳城. | 關於柏舟。アトリエ二畳城。 |
| 標題列 commission | commission.html | 柏舟（hakushew）— ご依頼｜アトリエ二畳城 | 柏舟 (hakushew) — Commission｜アトリエ二畳城 | 柏舟（hakushew）— 委託｜アトリエ二畳城 |
| 簡介 commission | meta description | 蒔絵のご依頼。柏舟が直接お返事します。 | Commission a piece from 柏舟. 柏舟 replies personally. | 委託蒔繪。柏舟會親自回覆。 |
| 標題列 thanks | thanks.html | 柏舟（hakushew）— 送信しました｜アトリエ二畳城 | 柏舟 (hakushew) — Thank you｜アトリエ二畳城 | 柏舟（hakushew）— 已送出｜アトリエ二畳城 |
| 簡介 thanks | meta description | ご依頼を受け付けました。柏舟が直接ご連絡します。 | Your message has been sent. 柏舟 will reply personally. | 委託已送出。柏舟會親自回覆。 |

## 待確認

以下英文與繁體中文尚未經柏舟確認。不要放到 `/en/` 或 `/zh-hant/` 頁面上。頁面仍顯示對應的日文說明與日文技法。

技法用字：

| 日文 | English | 繁體中文 |
| --- | --- | --- |
| 研ぎ出し蒔絵 | Togidashi maki-e | 研出蒔繪 |
| 平蒔絵 | Hira maki-e | 平蒔繪 |
| 高蒔絵 | Taka maki-e | 高蒔繪 |
| 乾漆 | Kanshitsu (dry lacquer) | 乾漆 |
| 手捻り | Hand-built | 手捏 |
| 厚貝象嵌 | Thick-shell inlay | 厚貝鑲嵌 |

### 椿想

- 尺寸：180 × 110 × 100 mm
- 技法：研ぎ出し蒔絵、平蒔絵、高蒔絵
- English 技法：Togidashi maki-e, Hira maki-e, Taka maki-e
- 繁中技法：研出蒔繪、平蒔繪、高蒔繪
- 日文說明：もし椿は考える事が出来れば，「私の顔はどんな感じですか」，をイメージして作りました
- English：Imagining a camellia that could think, wondering, "What does my face look like?"
- 繁中：如果山茶花會思考，它會想：「我的臉是什麼模樣？」以此為意象而作。

### 草の群れ

- 尺寸：260 × 260 × 350 mm
- 技法：乾漆、手捻り
- English 技法：Kanshitsu (dry lacquer), Hand-built
- 繁中技法：乾漆、手捏
- 日文說明：雑草群れが風と舞うと，集合生命体に見え、命の舞いをイメージしたモノ
- English：When wild grasses dance together in the wind, they look like a single collective life. A piece imagining that dance of life.
- 繁中：一叢雜草隨風起舞時，看起來就像一個集合的生命體。這件作品想像的是生命之舞。

### 金繡

- 尺寸：210 × 210 × 26 mm
- 技法：厚貝象嵌、研ぎ出し蒔絵
- English 技法：Thick-shell inlay, Togidashi maki-e
- 繁中技法：厚貝鑲嵌、研出蒔繪
- 日文說明：銀杏が木漏れ日に色んな角度から反射する色，秋日和のワンシーンですね
- English：The colors of ginkgo leaves catching sunlight through the trees from every angle, one scene from a clear autumn day.
- 繁中：銀杏在樹隙灑下的陽光中，從各個角度映出的色彩，是秋日晴天裡的一幕。

### 椿千年

- 尺寸：310 × 200 × 210 mm
- 技法：研ぎ出し蒔絵
- English 技法：Togidashi maki-e
- 繁中技法：研出蒔繪
- 日文說明：椿に記憶が有れば，千年後に若い自分の記憶はどんなモノなのか
- English：If a camellia had memory, how would it remember its younger self a thousand years later?
- 繁中：如果山茶花有記憶，千年之後，它會怎樣記得年輕時的自己？

### 蝸

- 尺寸：61 × 61 × 80 mm
- 技法：研ぎ出し蒔絵
- English 技法：Togidashi maki-e
- 繁中技法：研出蒔繪
- 日文說明：生命に赤、生命の選択肢に唐草、生命の結果にオリーブ。その三要素で作られた一品です
- English：Red for life, arabesque scrolls for life's choices, olives for life's fruits. A piece made from these three elements.
- 繁中：以紅色象徵生命，唐草象徵生命的選擇，橄欖象徵生命的結果，由這三個元素構成的一件作品。

### 秋映

- 尺寸：60 × 60 × 80 mm
- 技法：研ぎ出し蒔絵、平蒔絵
- English 技法：Togidashi maki-e, Hira maki-e
- 繁中技法：研出蒔繪、平蒔繪
- 日文說明：粛々とする秋にも生が有る隅っこを
- English：A small corner where life remains, even in the quiet solemnity of autumn.
- 繁中：即使在肅靜的秋天，角落裡仍有生命。

### 草の舟

- 尺寸：350 × 300 × 200 mm
- 技法：乾漆
- English 技法：Kanshitsu (dry lacquer)
- 繁中技法：乾漆
- 日文說明：草群れを乗せ，遠くへ
- English：Carrying the grasses, far away.
- 繁中：載著一叢草，駛向遠方。

### 名残

- 尺寸：160 × 160 × 60 mm
- 技法：厚貝象嵌、平蒔絵
- English 技法：Thick-shell inlay, Hira maki-e
- 繁中技法：厚貝鑲嵌、平蒔繪
- 日文說明：美しいものが惜しみ無く最後まで美しく有れこそ、名残で候
- English：For beautiful things to stay fully beautiful to the very end, that is nagori.
- 繁中：美的事物毫不保留地美到最後一刻，這便是「名殘」。

### 萩

- 尺寸：55 × 55 × 70 mm
- 技法：研ぎ出し蒔絵
- English 技法：Togidashi maki-e
- 繁中技法：研出蒔繪
- 日文說明：萩を可愛らしく纏う姿
- English：Gently dressed in bush clover.
- 繁中：可愛地披著萩花的模樣。

### 眩

- 尺寸：110 × 110 × 15 mm
- 沒有技法，也沒有說明。頁面上不顯示這兩行。沒有待確認的譯文。
