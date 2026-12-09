# 素材台帳（asset manifest）

使用するすべての外部素材（画像・アイコン・フォント・参考資料）をここに記録します。
`scripts/generate-asset-manifest.mjs` で `assets/` 配下を棚卸しし、この台帳と突き合わせられます。

| ファイル名 | 種類 | 入手元 | 作者 | ライセンス | 商用利用 | 加工可否 | クレジット表記 | 入手日 | 使用箇所 | 確認状況 |
|---|---|---|---|---|---|---|---|---|---|---|
| Noto Sans JP（400/500/700/900） | フォント | npm `@fontsource/noto-sans-jp`@5.x | Google Inc. | SIL Open Font License 1.1（パッケージ同梱LICENSEで確認） | 可 | 可（フォント自体の再配布時はOFL条件に従う） | 不要 | 2026-12-09 | projects/NOTE-MAG-HEADER（noteマガジンヘッダー3枚） | 確認済み |

図形・イラストはすべてSVGで自作（外部画像素材なし）。素材を追加するたびに1行ずつ記録してください。
