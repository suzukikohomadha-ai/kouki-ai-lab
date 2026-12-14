# AI導入コストと従量課金 リサーチ（v1・Draft）

- 事業タグ：kohomada／媒体：note／マガジン：AI-DX導入／種別：無料
- slug：ai-cost-usage-billing
- 対象Notion：「AI導入のコストが「気づいたら膨らんでいた」理由―従量課金とトークン消費の読みにくさ」 https://app.notion.com/p/419040888e97813381a5c4b24985d25b
- 確認日：すべて 2026-12-14（WebFetchで取得）
- 状態：Draft（aoi-quality-auditor 監査前）
- 隣接記事との棲み分け：「『AI導入は高い』と感じる前に―人手の隠れコストと比べる」（別担当）は費用対効果・人件費比較を扱う。本記事は「従量課金の読みにくさと管理方法」に限定し、ROI・人件費比較には踏み込まない。

---

## Phase 0：現行本文の診断（5行）

1. テーマ：生成AIの従量課金・トークン課金で、利用コストが見積もりを超えやすい構造
2. 想定読者：AI導入を検討・運用中の企業（規模・役職の絞り込みなし）
3. 主張：ミスマッチは料金表より「契約条件と実際の使い方のギャップ」から生まれる。利用シーンを洗い出してから見積もりを確認すべき
4. 出典の質：すべて二次情報（ITmedia @IT 2本、The Next Web）。Gartner講演の数値（85%・86%・87%・14%・43%・25%）は報道経由のみ。Pax8の国別33%・成果連動69%は一次資料で確認できず
5. CTA：なし（問いかけで終わる）。「コホマダにも…という声が寄せられる」は根拠未確認の記述

現行プロパティ：ステータス=未着手／マガジン=AI-DX導入／種別=無料／下書き作成済み=__YES__／投稿予定日=未設定

---

## 出典表（本文・図で使う数値）

| # | 数値・事実 | 出典名 | 発行主体 | 公開日 | URL | 確認日 | 該当箇所 |
|---|---|---|---|---|---|---|---|
| S1 | 過去1年にAIへ支払った企業の49%が、想定を上回る請求・利用料を少なくとも1回経験（米国57%、スウェーデン65%） | Pax8 research finds small businesses are building AI faster than they can govern it（Q3 2026 SMB AI Pulse Report） | Pax8 | 2026-10-12 | https://pax8.com/en-us/news-post/pax8-research-finds-small-businesses-are-building-ai-faster-than-they-can-govern-it/ | 2026-12-14 | プレスリリース本文 |
| S2 | 従量課金が最も予測しにくく、エージェントやワークフローを増やすほど増える | 同上 | Pax8 | 2026-10-12 | 同上 | 2026-12-14 | 同上 |
| S3 | 調査方法：オンライン、従業員5〜499人の企業、1,150人（米400・英350・独200・スウェーデン200） | 同上 | Pax8 | 2026-10-12 | 同上 | 2026-12-14 | 調査概要 |
| S4 | Claude Sonnet 5.5：入力$2／出力$10（100万トークンあたり）。Claude Haiku 5.5：入力$0.10／出力$0.50（プロンプト10万トークン以下）、10万超は$0.50／$2.50 | Pricing | Anthropic | 更新日記載なし | https://platform.claude.com/docs/en/about-claude/pricing | 2026-12-14 | Model pricing 表 |
| S5 | Claude 4.7以降は新トークナイザーで、同じ文章でも約30%多くトークンが出る | 同上 | Anthropic | 同上 | 同上 | 2026-12-14 | Model pricing 表の下／FAQ |
| S6 | バッチAPIは入力・出力とも50%割引。キャッシュ読み出しは多くのモデルで入力単価の0.1倍（Sonnet 5.5は0.05倍＝$0.10） | 同上 | Anthropic | 同上 | 同上 | 2026-12-14 | Batch processing／Prompt caching |
| S7 | Web検索ツールは1,000回あたり$10＋トークン費用。平均的なWebページ（10kB）約2,500トークン、研究論文PDF（500kB）約125,000トークン | 同上 | Anthropic | 同上 | 同上 | 2026-12-14 | Web search tool／Web fetch tool |
| S8 | 請求は実際の月間利用量ベース | 同上 | Anthropic | 同上 | 同上 | 2026-12-14 | Billing and payment |
| S9 | GPT-5.4 mini：入力$0.75／キャッシュ入力$0.075／出力$4.50（100万トークンあたり）。GPT-6.3 Astra：短文脈（入力272K以下）入力$8／出力$40、長文脈（272K超）入力$16／出力$60 | Pricing | OpenAI | 更新日記載なし | https://developers.openai.com/api/docs/pricing | 2026-12-14 | Standard 料金表 |
| S10 | 推論（reasoning）トークンはAPIの応答に表示されないが、出力トークンとして課金される | Reasoning models | OpenAI | 更新日記載なし | https://developers.openai.com/api/docs/guides/reasoning | 2026-12-14 | 本文 |
| S11 | 英語では1トークン≒約4文字（≒3/4語）。他言語では文字・単語とトークンの関係が異なる | What are tokens and how to count them? | OpenAI（Help Center） | 更新日記載なし | https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them | 2026-12-14 | 本文 |
| S12 | Gemini 3.8 Flash：入力$0.75／出力$3.75（2026-12-31まで）→ 入力$1.50／出力$7.50（2027-01-01から）。出力価格は思考トークンを含む | Gemini Developer API pricing | Google | 更新日記載なし | https://aistudio.google.com/docs/pricing （旧URL https://ai.google.dev/gemini-api/docs/pricing から301転送） | 2026-12-14 | Gemini 3.8 Flash 表 |
| S13 | ChatGPT Business：Standardシート月$20（年払い）／$25（月払い）、Premium月$100／$125。ワークスペースに月最大$500のAPIクレジット、未使用分は請求期間末で失効。Enterpriseはトークン課金も選択可 | Business Pricing | OpenAI | 更新日記載なし | https://openai.com/api/pricing/ | 2026-12-14 | 料金表・脚注 |
| S14 | Claude API：組織・ワークスペース単位で月間の利用上限（spend limit）を設定可能。上限到達でAPIが停止 | Rate limits | Anthropic | 更新日記載なし | https://platform.claude.com/docs/en/api/rate-limits | 2026-12-14 | Spend limits 節 |
| S15 | OpenAI API：組織・プロジェクト・APIキー単位で上限を設定でき、「Enforce a hard limit」で到達時に停止。停止は即時でなく、わずかに超えることがある。アラートは通知のみ | Spend limits | OpenAI | 更新日記載なし | https://developers.openai.com/api/docs/guides/spend-limits | 2026-12-14 | 本文 |
| S16 | コホマダ問い合わせページ | お問い合わせ | 株式会社コホマダ | ― | https://kohomadha.com/contact/ | 2026-12-14 | 実在確認（フォームあり） |

### 試算（本文・図3で使用。[仮定]にもとづく計算で、実測値ではない）

前提：社員20人 × 1日10回 × 月20営業日 ＝ 月4,000回。回答は1回1,000トークン。モデルはClaude Sonnet 5.5（S4：入力$2／出力$10、キャッシュ読み出し$0.10／いずれも100万トークンあたり）。税・為替・キャッシュ書き込み費用は含めない。

| ケース | 入力（1回） | 入力費 | 出力費 | 合計（月） |
|---|---|---|---|---|
| A：短い質問だけ | 500トークン | 2M×$2＝$4 | 4M×$10＝$40 | $44 |
| B：毎回マニュアル（5万トークン）を添付 | 50,000トークン | 200M×$2＝$400 | $40 | $440 |
| C：Bと同じ資料をキャッシュで再利用（読み出し単価で計算） | 50,000トークン | 200M×$0.10＝$20 | $40 | $60（キャッシュ書き込み費用は別途） |

- 1回あたりの添付資料の量だけで、月額が約10倍（$44→$440）変わる
- 注：5万トークンが何ページ相当かは言語・トークナイザーで変わる（S5・S11）ため、本文では「ページ数」に換算しない

---

## 原文抜粋（WebFetchで確認した該当箇所）

### S1〜S3 Pax8（2026-10-12）
> "DENVER, CO (Oct. 12, 2026)"
> "Among businesses that paid for AI in the past year, 49% received at least one bill or usage charge higher than they expected. The figure rises to 57% in the United States and 65% in Sweden."
> "Usage-based charges are proving to be the hardest to forecast, and they grow as businesses build more agents and workflows."
> "The Q3 2026 survey was conducted online and fielded to 1,150 business owners ... companies employing between 5 and 499 people ... United States (n=400), United Kingdom (n=350), Germany (n=200), and Sweden (n=200)"
（※WebFetchの抜粋は文単位で取得。調査の実施期間はページに記載なし）

### S4〜S8 Anthropic Pricing
> "| Claude Sonnet 5.5 | $2 / MTok | $2.50 / MTok | $4 / MTok | $0.10 / MTok | $10 / MTok |"（列：Base input／5m cache writes／1h cache writes／Cache hits／Output）
> "| Claude Haiku 5.5 (for prompts up to 100,000 tokens) | $0.10 / MTok | ... | $0.50 / MTok |"
> "| Claude Haiku 5.5 (for prompts over 100,000 tokens) | $0.50 / MTok | ... | $2.50 / MTok |"
> "MTok: Million tokens. $5 / MTok is $5 for every million tokens."
> "Claude 4.7 and later models and Claude Mythos Preview use a newer tokenizer ... This tokenizer produces approximately 30% more tokens for the same text. The exact increase depends on the content and workload shape."
> "How many tokens the same text produces depends on the model's tokenizer, the language, and the type of content."
> "The Batch API allows asynchronous processing of large volumes of requests with a 50 percent discount on both input and output tokens."
> "Cache read (hit) | 0.1x base input price on most models"
> "On the Claude API, web search costs $10 USD per 1,000 searches, plus standard token costs for search-generated content."
> "Average webpage (10 kB): ~2,500 tokens" / "Research paper PDF (500 kB): ~125,000 tokens"
> "Billing is based on actual monthly usage."
> "For the most current pricing information, see the Claude pricing page."

### S9 OpenAI API Pricing
- gpt-5.4-mini（Standard、100万トークンあたり）：Input $0.75／Cached input $0.075／Output $4.50
- gpt-6.3-astra（Standard）：短文脈 Input $8.00／Output $40.00、長文脈 Input $16.00／Output $60.00
> "Short context: ≤272K input tokens. Long context: >272K input tokens."
（※表の行はWebFetchの仕様上そのまま転記できなかったため、取得値を整形して記録）

### S10 OpenAI Reasoning models
> "While reasoning tokens are not visible via the API, they still occupy space in the model's context window and are billed as output tokens."

### S11 OpenAI Help Center
> "Tokens are the units that OpenAI models use to process text."
> "1 token is approximately 4 characters." / "1 token is approximately three-quarters of a word."
> "other languages can have different relationships between characters, words, and tokens."
> "Input, cached input, and output tokens can have different prices."

### S12 Google Gemini API pricing（Gemini 3.8 Flash、有料Standard、100万トークンあたりUSD）
> Input price: "$0.75 through December 31, 2026. $1.50 starting January 1, 2027."
> "Output price (including thinking tokens)": "$3.75 through December 31, 2026. $7.50 starting January 1, 2027."

### S13 OpenAI Business Pricing
> Standard seat: "$20/month if billed annually. $25/month if billed monthly."
> Premium seat: "$100/month if billed annually. $125/month if billed monthly."
> "Up to $500 per month in API credits for your workspace."
> "Unused credits expire at the end of the applicable billing cycle."
> "Token-based pricing is available for Enterprise plans."
> "Enterprise and Business can purchase credits for more access"

### S14 Anthropic Rate limits
> "Spend limits set a maximum monthly cost an organization can incur for API usage."
> "You can also set your own spend limit below your tier's cap to control costs"
> "To protect workspaces in your organization from potential overuse, you can set custom spend and rate limits for each workspace."
> "Once you reach your tier's spend cap, API usage pauses until 00:00 UTC on the first day of the next month, unless you request a higher limit sooner."

### S15 OpenAI Spend limits
> "enforce a hard spend limit for your organization, an individual project, or an API key"
> "To make API responses fail after the project reaches the limit, turn on Enforce a hard limit."
> "Enforcement is not instantaneous, so recorded spend can slightly exceed the configured amount."

---

## 旧版から削除・差し替えた情報

| 旧版の記述 | 旧出典 | 対応 |
|---|---|---|
| Gartner：経営層85%がコスト削減期待、86%売上増、87%ロックイン懸念、ROI完全達成14%、43%測定不能 | ITmedia @IT（講演報道） | **削除**。gartner.com／gartner.co.jp のプレスリリース本体はWebFetchが403で確認不可。講演資料の一次情報も見つからず |
| Gartner：2027年までに新規収益の25%がクレジット課金 | 同上 | **削除**（同上。検索では「新規契約の25%超」という別表現の報道もあり、表現が揺れている） |
| Gartner：契約リスク4点・対策4ステップ | 同上 | **削除**。ただし「未使用クレジットの失効」はOpenAI公式（S13）で同種の条件を確認できたため、一般論として本文に反映 |
| Pax8：49%、米国57%、スウェーデン65% | The Next Web | **一次情報（Pax8公式発表 S1）に差し替え** |
| Pax8：ドイツ33%、成果連動価格69% | The Next Web | **削除**。Pax8公式発表に該当記述なし（69%は別設問「AIで余力が生まれた」の数値） |
| 「コホマダにも…という声が寄せられる」 | なし | **削除**（根拠未確認） |

## 矛盾・注意点
- 各社の料金ページには更新日の記載がなく、確認日（2026-12-14）時点の値として扱う。Gemini 3.8 Flashは2027-01-01に倍額へ改定予定と明記されている（記事公開時期によっては改定後になる）
- 料金はすべて米ドル。円換算は為替で変わるため本文では行わない
- Pax8の調査は米・英・独・スウェーデンの中小企業が対象で、日本企業は含まれない
- OpenAIのスペンドリミット画面の表記は、コミュニティ投稿で「アラートのみ」との報告もある。本文では公式ドキュメントの記述（S15）に限定し、「各社管理画面で設定内容を確認」と添える
