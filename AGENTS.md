# terraria-guide — Agent Instructions

テラリア（Terraria, PC 版 1.4 系）の初心者向け入門ガイド。静的な HTML だけで、ビルドは無い。
5回に分けて、1ステップずつ進める作り。読み手は個人（身近な人）で、URL を渡して読んでもらう。
GitHub Pages で配信するため、URL を知っていれば誰でも読める（検索には出さない設定）。

## 構成

```
index.html        目次（5回のカード。進み具合を表示）
session-1..5.html 各回。<section class="step"> が1ステップ、末尾に .check のチェック欄
style.css         全ページ共通（明暗の両対応）
app.js            チェックの保存と、ページ内ナビ。localStorage だけを使い、通信しない
images/           スクリーンショット10枚（幅1000px以下）。出典は images/README.md
```

- 画像ファイルが無いときは、`<figure class="shot">` の点線の枠が出る（`onerror` で `.missing` を付ける）。
- 進み具合の保存キーは `terraria-guide-v2`。チェックの `data-k` は `s<回>-<ステップ><記号>` の形で、
  目次のカードが `s<回>-` の接頭辞で数える。キーを変えると、保存済みの記録が外れる。
- 各ページに `<meta name="robots" content="noindex">` が付いている（検索に出さない）。

## 見る・直す

- 見る: `index.html` をブラウザで開く（サーバー不要）。
- 公開: GitHub Pages（`main` の直下を配信）。URL は `https://nevrs.github.io/terraria-guide/`。
- 内容の事実は Terraria Wiki（terraria.wiki.gg）で確認したものだけを書く。確認できていない数字は載せない
  （資料どうしで食い違う数字は、載せずに「資料によって違う」と書く）。

## 決まり

- 本名・個人情報を書かない。
- 日本語は、非エンジニアにも読める言葉で書く。用語には英語名を小さく添える。
- 図解は SVG を HTML に直接書く（色は CSS 変数。明暗の両対応のため）。
