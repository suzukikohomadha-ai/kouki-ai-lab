# Claude Partner Network（CPN）申請 ― 項目別の入力ガイド v7（Draft・未提出）

- 事業：株式会社コホマダ　作成日：2026-12-04　前版：v6（同日）
- 状態：**Draft（社長のご承認前）**。入力と送信は社長ご自身で行ってください。
- v6→v7：社長から届いたフォームのスクリーンショット4枚で**実際の入力項目が分かった**ため、項目の順に作り直した。v6の英文を各項目に割り当て。
- 前提（社長判断・確定）：人数は業務委託を含む旨を書かない／実績の社名は出さない／両案件とも導入済み

凡例：✅ そのまま入力　🔽 選択肢から選ぶ（選択肢の中身はスクショでは見えないため、近いものを選ぶ）　❓ 社長にしか分からない

---

## 1. 担当者・会社情報

| 項目 | 入力内容 |
|---|---|
| First Name* | ✅ Koki（入力済み） |
| Last Name* | ✅ Suzuki（入力済み） |
| Job Title* | ✅ COO |
| Team* | 🔽 「Executive / Leadership」に近いもの（無ければ「Business Development」等） |
| Company Phone* | ❓ 会社の代表電話番号（国番号付き：+81-…） |
| Company Email* | ✅ info@kohomadha.co.jp（入力済み）※下の注1 |
| Company Legal Name* | ✅ KOHOMADHA Inc. (株式会社コホマダ) ※「Inc.」は未確認。注2 |
| Country Of Incorporation* | 🔽 Japan |
| Company Website* | ✅ https://kohomadha.com/ ※注1 |
| Registered Business Street* | ❓ 登記上の住所（番地・建物名。英語表記） |
| Registered Business City* | ❓ 市区町村（例：Shibuya-ku） |
| Registered Business State* | ❓ 都道府県（例：Tokyo） |
| Registered Business Postal Code* | ❓ 郵便番号 |
| Registered Business Country* | 🔽 Japan |
| Business Tax ID* | ❓ **法人番号（13桁）**。国税庁「法人番号公表サイト」（https://www.houjin-bangou.nta.go.jp/）で社名から検索できる [推奨対応：日本法人の Tax ID としては法人番号を入れるのが一般的と考えられるが、フォームの説明（?マーク）を確認] |
| Primary Geographic Market* | 🔽 Japan（国の選択肢が無ければ APAC / Asia Pacific） |
| Additional Markets | 🔽 Brazil（無ければ Latin America / LATAM） |

- 注1：メールのドメインは「kohomadha.**co.jp**」、ウェブサイトは「kohomadha.**com**」で異なる。両方とも実在・稼働しているか、念のため確認
- 注2：Legal Name は登記上の正式名を求める欄。英文の正式表記が無ければ「KOHOMADHA Inc. (株式会社コホマダ)」のように日本語の登記名を括弧で併記すると、照合しやすい

## 2. 会社の種類・パートナーの形

| 項目 | 入力内容 |
|---|---|
| How Would You Describe Your Company?* | 🔽 「Consultancy / Consulting」または「Systems Integrator」に近いもの（コンサル＋導入支援の会社のため） |
| Company Size* | 🔽 ❓ **実際の人数が入る区分**を選ぶ（例：10人ちょうどなら「1–10」、11人以上なら「11–50」など。区分の境目に注意） |
| What Is Your Primary Intent In Partnering With Anthropic?* | 🔽 「Services / Consulting & Implementation」に近いもの |
| How Else Would You Like To Partner With Anthropic? | 🔽 任意。「Referral / Co-sell」や「Managed services」に近いものがあれば選ぶ（無ければ空欄でOK） |

**Why Are You Interested In Partnering With Anthropic?***（英文・貼り付け用）

> KOHOMADHA is a Japan-based cross-border business support company. We help Japanese companies expand overseas and help international companies enter the Japanese market, and we deliver AI/DX consulting and workflow automation to our clients. We have deployed AI/DX and automation solutions for a Japanese retail company and a marine inspection company in Brazil.
>
> We want to help companies in Japan and in cross-border settings (especially Japan–Brazil) adopt Claude safely and effectively. Our focus is Claude implementation and managed automation services, with human-approval steps built into every workflow. As a partner, we would like to access enablement and technical resources and follow Anthropic's best practices for safe deployment.

## 3. Claudeの経験

| 項目 | 入力内容 |
|---|---|
| Do You Have Any Experience Using Claude?* | 🔽 **Yes**（社内でClaude・Claude Codeを日常的に使用。n8nからClaude APIを呼び出す共通の仕組みも実機テスト済み） |
| Have You Helped Customers Implement Claude Or Built Claude-powered Solutions?* | 🔽 ❓ **2件の導入でClaudeを使っていれば Yes、使っていなければ No**（未確認のため、社長の判断で。事実と違う方を選ばない） |
| How Would You Rate Your Organization's Experience With The Following Claude And Anthropic Solutions?* | 🔽 製品ごとに選ぶ形式と思われる。目安：Claude（アプリ）・Claude Code ＝ 経験あり（中〜上級）／Claude API ＝ 初級〜中級（社内でテスト済み）／その他（Bedrock・Vertex等の経由での利用など）＝ 経験なし |
| Primary Industries Served* | 🔽 Retail、Transportation & Logistics（Maritime があればそちら）、Professional Services（無ければ近いもの） |

## 4. 技術力・認証・公共

| 項目 | 入力内容 |
|---|---|
| Which Of The Following Technical Capabilities Does Your Organization Have?* | 🔽 実際にできるものだけ。目安：Workflow automation / AI integration・Prompt engineering / Web development（社内でWeb・3D実装の実績あり）。インフラ構築・データ基盤・MLモデル開発などは、実績がなければ選ばない |
| Which Cloud Provider Partner Programs Are You A Member Of?* | 🔽 ❓ 加入していなければ **None**（AWS・Google Cloud・Microsoftのパートナー加入の記録はなし） |
| Which Security Certifications Or Compliance Frameworks Does Your Organization Currently Hold?* | 🔽 ❓ 取得していなければ **None**（ISO 27001・SOC 2・プライバシーマーク等の取得の記録はなし） |
| Does Your Organization Hold Any Government Procurement Vehicles Or Contracts?* | 🔽 **None**（記録なし） |
| Is Your Organization A Government Entity?* | 🔽 **No** |

**Are You Working On Any Active Opportunities Involving Claude Which Require Support From Anthropic?**（任意）

- 現時点で、Anthropicの支援が要るClaude案件（金額・時期が見えているもの）の記録はない → **空欄**、または次の1文：

> Not at this time. We expect to propose Claude-based solutions to our existing AI/DX and automation clients in Japan and Brazil.

**Additional Comments/questions**（任意）

> We are bilingual (Japanese/English) and support cross-border projects between Japan and Brazil. We would appreciate information on partner enablement resources and requirements for partners based in Japan.

※「bilingual」は社長の業務実態（英語での海外案件対応）を前提にした記述。違えばこの1文を削除。

---

## 5. 監査

- v2：HUMAN REVIEW REQUIRED → v3で修正／v5：PASS WITH CONDITIONS → v6で修正
- v7：項目に合わせて再構成したため、アオイの再監査を実施（結果は下に追記）

## 6. 人間の承認が必要な事項

- 入力・**送信は社長ご自身で**（対外提出：approval-policy.md）
- Company Size の区分、「Have You Helped Customers Implement Claude」の Yes/No は事実どおりに

## 7. 社長に埋めていただく項目（❓）

1. 会社の電話番号
2. 登記上の住所（英語表記）・郵便番号
3. 法人番号（13桁）
4. 実際の人数（Company Size の区分選び）
5. 2件の導入でClaudeを使ったか
6. クラウドのパートナー加入・セキュリティ認証があるか（無ければ None）
