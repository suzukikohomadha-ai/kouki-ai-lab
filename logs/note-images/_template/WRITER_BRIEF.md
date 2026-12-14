# note リライト担当への作業指示（共通）

正となる指示：`logs/kohomada_2026-12-14_note記事リライト用プロンプト_v1.md`（Phase 0〜5 を実行。Phase 6 の監査と Phase 7 のNotion反映は、指示があるまで行わない）。
`CLAUDE.md`（層A）と `.claude/rules/` の evidence-policy / external-publication-policy / security-policy / file-naming を守る。

## 進め方（あなたの担当範囲）
1. Notion から対象ページを fetch（読み取りのみ。**指示があるまで Notion を書き換えない**）
2. WebSearch / WebFetch で一次情報を調査。紹介記事・ブログは元資料（官公庁・機構・公式PDF）に差し替える。見つからない数値は使わない
3. 構成・本文を作成（です・ます調、無料記事 3,000〜5,000字）
4. 図解 3〜5 点を作成・書き出し
5. ファイルを保存し、短い報告を返す

## ファイル（<slug> は英小文字・ハイフンの短い名前。例：ai-after-adoption）
- リサーチ：`logs/kohomada_2026-12-14_<日本語件名>_リサーチ_v1.md`
  - 出典表：数値／出典名／発行主体／公開日／URL／確認日／該当箇所
  - **各出典について、WebFetchで実際に確認した該当箇所の原文抜粋（引用）を必ず残す**。監査担当（アオイ）はWebにアクセスできないため、この抜粋で本文と照合する
- 本文：`logs/kohomada_2026-12-14_<日本語件名>_note本文_v1.md`
  - 先頭：タイトル案3つ／想定読者／旧版からの主な変更点3つ
  - 本文中の図の位置：`【図N：内容】(logs/note-images/<slug>/figNN_xxx.png)` ＋ 次行にキャプション
  - 末尾：参考文献（一次情報優先・URL・公開日・確認日）、推奨ハッシュタグ5〜8個、免責文言（下記）、アイキャッチ画像生成プロンプト（英語＋日本語補足、文字・ロゴなし）
- 図解：`logs/note-images/<slug>/figNN_<内容>.html` → PNG

## 図解の作り方
- 各HTMLは `<link rel="stylesheet" href="../_template/base.css">` を読み込み、`<div class="fig">` の中に `.title`（結論・20字以内）／`.sub`（任意）／`.body`／`.src`（出典：発行主体「資料名」年月）／`.brand`（株式会社コホマダ）を置く
- 使えるクラス：`table`、棒グラフ（`.bar-row .bar-label .bar-track .bar(.hl) .bar-val`、幅は％で値に比例・0起点）、`.steps .step(.hl) .arrow`、`.check`。足りなければ各HTML内に `<style>` を追加してよい（濃紺 #1F3A5F／アンバー #E8A33D の2色まで、最小文字28px程度）
- 書き出し：`node logs/note-images/_template/render.js logs/note-images/<slug>`（1280×720・2倍）。`OVERFLOW` が出たら直す
- **書き出したPNGは必ず Read で開いて目視確認**（はみ出し・重なり・文字化け・数値の誤り）
- 図の数値は出典表にあるものだけ。図と本文の数値を一致させる

## CTA（問い合わせ導線）
- 公式サイト https://kohomadha.com/ を WebFetch で確認し、実在する問い合わせページURLだけを使う（確認できなければトップURL）
- 押し売りしないトーン。本文中盤に1回（軽く）、末尾に1回
- 未確認の実績件数・顧客名・成果数値は書かない。「ご相談の中で〜という声をよく聞きます」のような主観表現も、根拠がなければ「〜というケースが考えられます」に留める

## 免責文言（本文末尾にそのまま）
> 本下書きは自動生成による候補です。実際の投稿・公開前に必ずaoi-quality-auditorの監査を経てください（external-publication-policy.md）。実際の投稿・公開は鈴木さん自身が行ってください。本エージェントは投稿・公開操作を一切行っていません。

## 報告（15行以内で返す）
- slug／本文・リサーチのファイルパス／図のファイル一覧
- 一次情報に差し替えた出典、使えなかった（確認できなかった）数値
- 気になる点・未確認事項

## 文字サイズ（追記・監査指摘を反映）
- 図中の本文・注記・ステップ説明は最小28px。出典表記（.src）は24px（テンプレート既定）。長い出典は短縮し、詳細は本文の参考文献へ

## Phase 7：Notion反映（アオイ判定が PASS / PASS WITH CONDITIONS で、条件を修正し終えた後、指示があった場合のみ）
1. 修正版は上書きせず `_v2.md`（図も直したら再書き出し）。修正内容を v2 冒頭に3行で記録
2. `notion://docs/notion-flavored-markdown-spec` を fetch して記法を確認
3. 各PNGを `notion-create-file-upload` → 返ってきた upload_url に `curl -s -X POST <upload_url> -H "authorization: <返却ヘッダ値>" -F "file=@<png>"` → `file-upload://...` を得る
4. 対象ページを `replace_content` で次の構成に置き換える：
   - 先頭に callout「🟡 2026-12-14 リライト版（アオイ監査：<判定>）。投稿は社長が行う。」と残課題（人の確認が必要な点）
   - タイトル案3つ → 本文（図の位置に `<image source="file-upload://..."></image>` とキャプション） → 参考文献 → ハッシュタグ → 免責文言 → アイキャッチ用プロンプト
   - 末尾に toggle「旧版（2026-12-14 リライト前）」を作り、その中に旧本文をそのまま入れる
5. プロパティ：ステータス=進行中（タイトル Name は変えない）
6. fetch して画像が表示されているか確認し、ページURLを報告
