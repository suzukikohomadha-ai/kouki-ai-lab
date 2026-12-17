## 結論（判定）

**PASS WITH CONDITIONS**

I found nothing made up. Every quote matches the verbatim excerpts in the research file. There are no prices, no 「無料」 in the posted body, the CTA promises nothing beyond the contact form, the disclaimer is there, and the 当社整理 examples are labelled. No figure has overlapping elements, overflow, or text under 28px.

The draft can move on once C1–C10 are fixed. The main problems:
- **Overstated summary:** the summary (L154) and the コホマダの視点 section (L142, L49) generalize the sources too far.
- **Figure 3 wording:** three phrases in fig03 do not match the source.
- **Effects stated as fact:** a few places present our own view as a certain result.

After fixing, save as v2, re-render fig03 (and fig05 if touched), and check the PNGs by eye. A re-audit is optional; only C1 and C4 need a quick look. The posting itself is done by 社長.

Files audited:
- /home/user/kouki-ai-lab/logs/kohomada_2026-12-14_AI・DX支援で最初に整理すべき業務フロー_note本文_v1.md
- /home/user/kouki-ai-lab/logs/kohomada_2026-12-14_AI・DX支援で最初に整理すべき業務フロー_リサーチ_v1.md
- /home/user/kouki-ai-lab/logs/note-images/workflow-first/fig01_order〜fig05_ecrs (.html / .png)

## 確認済み事実（research excerpts checked against the body）

**J-Net21 (S1)**
- These match the excerpts:
  - L43: 属人化・ブラックボックス化 and 「見える化」するツール
  - L73: ざっくり and 1枚の用紙
  - L90: 経営トップの積極的な関与
  - L94: ボトルネック and its definition
  - L110: 現状業務プロセスの正確なモデル化 and 問題点のあぶり出し
  - L134: 標準化
- One exception: L73 「四角形と矢印だけでも…作れる」 has a problem; see C9.

**日本商工会議所 (S4), L45**
- 方法の例の1番目 and 洗い出したうえで match p.12.
- 「ツールを探すよう勧めています」 simplifies the original wording, but the meaning is not distorted.

**総務省 (S3), L47 and L132**
- These match: 「業務のやり方を可視化した上で自動化範囲を定め」, 成功ポイント4, 導入前が理想だが運用中でも可, and 「定型的で大量の処理を繰り返し行う必要がある」.
- The RPA definition also matches.

**石川県 (S2)**
- These match the cited pages:
  - L57–59: the 3 steps (p.10)
  - L61: the legend (p.9)
  - L77, L82: granularity (p.10)
  - L88: 完璧が目的ではない (p.9)
  - L96: 流れの全体像・負荷の偏り・作業の重複 (p.8) and 手戻りや滞留 (p.9)
  - L112: 思い付きでツールを導入 → 管理負担増 (p.12) and なぜ 3〜5回 (p.17)
  - L118, L130: ECRS and デジタル化も改善案 (p.22)
  - L136: Can-Be and 絵に描いた餅 (p.21)

**Local-government sources (自治体向け)**
- At first mention, L47 (総務省) and L55 (石川県) say the source is for local governments.
- L150 states, as our own view (当社見解), that the approach also fits companies. That meets the requirement.

**当社整理 examples**
- Fig 1, 2 and 4 say 当社整理 in their subtitles. Fig 5 says 例は当社作成.
- The column header in the L123 table says 当社作成.
- L15 states the target reader is an editorial assumption, not a real client.

**「相談はツール選びから始まることが多い」 (L142)**
- Written as conjecture (「〜と考えられます」), as required.

**Prices and 「無料」**
- No prices anywhere in the posted body. The only 「無料」 is the 種別 field on L3, which is outside the posted range.

**CTA (L138, L159–160)**
- The wording matches WRITER_BRIEF exactly, and the CTA promises no service.

**Disclaimer**
- L175 matches the required wording and sits outside the posted range.

**Figures**
- base.css and each figure's HTML use at least 28px (headings 32–44px).
- Viewed by eye, fig01–05 have no overlapping elements, nothing cut off, and no garbled text.
- The company name and the source line do not touch.

**Overlap with sister articles**
- 「AI活用は小さく試す」 L68 has one sentence on a similar theme, but from a different source (愛媛県手引).
- 「AI導入と人材不足」 v2 L118–120 covers 業務の棚卸し in one paragraph.
- 「AIエージェントの代行範囲」 shares no sources.
- This article covers flow-writing, finding bottlenecks and ECRS in more depth. I see no real overlap.

## 推測・仮説

- L73: the J-Net21 excerpt ends with 「作れますが、」. The rest of the sentence probably adds a condition, perhaps recommending standard symbols. This is a guess; I have not checked it.

## 分析・修正条件（C1–C10）

**C1 (L154, summary, first bullet): overstated claim. Must fix.**
- The J-Net21 excerpts say nothing about doing this before choosing tools.
- 総務省 says the review can also happen during roll-out.
- So 「いずれもツールの前に〜を挙げている」 goes beyond the sources.
- Replacement: 「- 日本商工会議所の冊子はツールを探す前の『業務の見える化』『業務フローの整理』を挙げ、総務省のパンフレットは業務を可視化したうえで自動化範囲を定める流れを示している（中小機構のJ-Net21は、業務フローを属人化した業務の『見える化』ツールと位置づけている）」

**C2 (L142, second sentence): overstated claim.**
- 総務省 says the review can also happen during roll-out, so 「どれも…という順番を示していました」 is too strong.
- Replacement: 「ただ、今回見てきた公的な手引きは、いずれもツールそのものより先に、今の業務を書き出し、見直すことを重視していました（総務省のパンフレットは、見直しは導入や運用を進めながらでも可能としています）。」

**C3 (L49): an unsupported generalization, missing the local-government note.**
- Replacement: 「これらの資料には自治体向けのものも含まれますが、ツールが何であっても、最初の一歩は『今の業務の流れを書き出すこと』だと私たちは整理しています。」

**C4 (fig03_granularity.html L6–8 and PNG): wording not in the source.**
- Source p.10 says only 「粗すぎると業務の実態が把握できず、細かすぎると全体像が見えづらくなる」.
- The figure adds three phrases the source does not contain: 「課題を特定できない」, 「課題の抽出・改善の検討に向いている」 and 「作る負担も大きい」.
- Replace the three text blocks with:
  - 業務単位: 「粗すぎて、<br>業務の実態が<br>つかめない」
  - 作業単位: 「ハンドブックが<br>勧める<br>細かさ」
  - 動作単位: 「細かすぎて、<br>全体像が<br>見えにくい」
- Then re-render and check the PNG by eye.

**C5 (L132, first sentence): an effect stated as fact.**
- Replacement: 「4つの観点で見直したあとに残る作業の中から、自動化に向いたものを探すと見つけやすい、と私たちは考えています。」

**C6 (L134, first sentence): an effect stated as fact.**
- Replacement: 「一方で、例外が多い作業や、毎回判断が必要な作業は、まず手順をそろえる（S：簡単にする）ことから始めると、その後の自動化も検討しやすくなると考えられます。」

**C7 (L121, fig 5 caption): incomplete source note.**
- The → 自動化 row comes from 総務省, but the caption cites only 石川県.
- Replacement: 「キャプション：なくす・まとめる・順序を変える・簡単にするの4つの問いで見直し、残った定型作業を自動化の候補にする（石川県『BPR推進ハンドブック』p.22、総務省『自治体におけるRPA導入のすすめ』をもとに当社作成。例は当社作成）」

**C8 (L55): an unconfirmed qualifier.**
- The excerpts do not show that the handbook is for officials 「県内の」 (in the prefecture).
- Replacement: 「…（令和7年度作成）は、自治体職員向けに業務改革の進め方をまとめた手引きです。…」

**C9 (L73, second sentence): partial quote.**
- It quotes only the first half of a sentence that continues with 「〜が、」, so the meaning could be distorted.
- Unless the rest of the sentence is checked on the original page, delete 「四角形と矢印だけでも理解できる業務フローを作れる、とも書いています。」
- If it is checked and kept, add the rest of the sentence too.

**C10 (L90, second sentence): our own view stated as fact.**
- Replacement: 「担当者任せにせず、社長も一度は目を通すと、後の見直しを決めやすくなると考えられます。」

## リスク・注意点

- The contact form (https://kohomadha.com/contact/) is headed 「海外進出・日本展開のワンストップサポート」 and has a required field 「海外進出の目的・背景」. People asking about AI or DX may find it awkward to fill in. This is a brand and lead-flow risk; 社長 decides.
- The J-Net21 article is from 2019. The reference list does not say it is old, although the research file said to note it. See R5.
- The draft relies heavily on sources written for local governments. That is acceptable because the applicability is given as our own view (L150), but there are no company-facing public sources such as METI's, which returned 403.

## 推奨案（optional, not conditions）

- **R1 (L86–87):** the tips 「担当者に聞きながら」 and 「いつもの流れと例外を分けて」 have no source. Add 「（当社の考え）」 to the heading, e.g. 「### 書き出すときのコツ（当社の考え）」.
- **R2 (L45):** 「ツールを探すよう」 → 「自社に合う『標準的なツール』を見つける仕組みを活用するよう」, which is closer to the original.
- **R3 (L130):** 「つまり、AIや自動化は改善の選択肢の1つです」 → 「AIや自動化も、改善の選択肢の1つと位置づけられます」.
- **R4 (L30):** 「分からなくなりがちです」 → 「分からなくなることがあります」 (softer).
- **R5 (L164):** add 「※2019年公開の記事」 at the end of the J-Net21 reference.

## 代替案

- If C9 cannot be checked, deleting the sentence costs nothing; the rest of the paragraph still works.
- If 社長 judges the contact form unsuitable, the CTA could point to the top page (https://kohomadha.com/) instead. That changes the CTA destination, so 社長 must approve it.

## 出典

All checks were made against the verbatim excerpts in the research file (S1–S4, S2a). I had no web access, so I did not reopen the original pages (one-sentence summary below).

## 未確認事項

- The rest of the J-Net21 sentence ending 「作れますが、」 (C9).
- Whether the 石川県 handbook is aimed at officials in the prefecture only (C8).
- The METI sources (デジタルガバナンス・コード 実践の手引き, 近畿経産局, 中小企業白書): not used because of 403 errors.
- Whether the contact form suits AI/DX enquiries: 社長 decides.

## 次に必要なアクション

1. The writer applies C1–C10 to a new v2 file (do not overwrite v1) and re-renders fig03, plus fig05 if changed.
2. The writer checks the re-rendered PNGs by eye (render.js does not catch overlaps).
3. 社長 confirms:
   - (a) which of the 3 title options to use
   - (b) whether the contact form is suitable for this article, or the CTA should change
   - (c) whether to keep the conjecture on L142 as it is, or rewrite it based on real enquiry experience
   - (d) whether to keep the C9 sentence
4. Publishing on note is done by 社長 personally. Notion is updated (Phase 7) only after the fixes are done and an instruction is given.

I could not reopen the original web pages or PDFs; every check was against the excerpts in the research file. I did not edit, create or publish anything.
