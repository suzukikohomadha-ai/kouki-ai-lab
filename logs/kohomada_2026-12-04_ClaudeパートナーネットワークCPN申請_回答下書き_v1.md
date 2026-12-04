# Claude Partner Network（CPN）申請 ― 回答下書き v1（Draft・未提出）

- 事業：株式会社コホマダ（AI・DX事業／業務自動化）
- 作成日：2026-12-04　作成：秘書アイ（レン担当範囲を代行整理）
- 状態：**Draft（社長のご承認・事実確認前）**。送信は社長ご自身で行ってください。

---

## 1. 申請ページで確認できた事実

出典：https://claude.com/ja/form/cpn-partner-application（Anthropic公式／確認日 2026-12-04）

[確認済み事実] 申請資格として、ページに次の3条件が明記されています。

| 条件（原文） | コホマダの状況 |
|---|---|
| Be a registered business with 10 or more employees | **[要ヒアリング] 従業員数が未確認。ここが最大の論点** |
| Operate in a supported region | [確認済み事実に近い] 日本はClaudeの提供地域に含まれる想定。正式には https://www.anthropic.com/legal/supported-regions で要確認 |
| Offer consulting, implementation, or managed services to customers | [推奨対応] AI・DX支援／n8n業務自動化の受託実績があれば該当しうる。実績の有無は [要ヒアリング] |

[確認済み事実] ページには「Claude上で製品を作る（サービス提供ではない）場合は Claude API から始めてください」とも書かれています。

[未確認] フォームの入力項目そのものは、こちらの環境からは表示できませんでした（JavaScriptで描画されるフォームで、外部の読み込み元がこちらからのアクセスを拒否）。そのため、下の回答案は**パートナー申請フォームでよく聞かれる項目を想定して用意したもの**です。実際の項目と違えば、画面の項目名を教えていただければ合わせて直します。
[未確認] 特典・費用・審査期間はページに記載がありません。

---

## 2. 申請前に社長に確認したいこと

1. **従業員数**（役員・業務委託を含めるかどうかも。10名未満の場合は条件を満たさない可能性が高いため、申請するかどうかを先にご判断ください）
2. 申請者として登録する**担当者名・役職・メールアドレス**（COOとして申請するか、代表者名義か）
3. **Claude（またはAI）を使った顧客向け支援の実績**（件数・業種・内容。社名は出せる範囲で。出せなければ匿名で）
4. 会社の**所在地・設立年**（公式サイト https://kohomadha.com/ の記載と揃えます）
5. 想定する**協業の形**（下の候補から選択／複数可）
   1. 顧客企業へのClaude導入コンサル・実装（受託）
   2. Claudeを使った業務自動化の構築・保守（マネージドサービス）
   3. 日本進出する海外企業／海外展開する日本企業へのAI導入支援

---

## 3. 回答案（英語・フォームに貼り付け用）

`[ ]` の箇所は確認後に埋めます。実績や数値は、確認できたもの以外は書いていません。

**Company name**
KOHOMADA Inc.（株式会社コホマダ）[英文社名の正式表記は要確認]

**Website**
https://kohomadha.com/

**Headquarters country**
Japan

**Number of employees**
[要ヒアリング]

**Contact name / Title / Email**
[要ヒアリング] / COO / [要ヒアリング]

**Company description（会社概要）**
> KOHOMADA is a Japan-based cross-border business support company. We help Japanese companies expand overseas and help international companies enter the Japanese market, combining market research, business development, marketing, and AI/DX implementation services.

**Services offered to customers（提供サービス）**
> - AI/DX consulting: identifying use cases and designing AI adoption plans for SMEs
> - Workflow automation: designing, building, and operating automations (e.g., n8n-based workflows) that integrate AI models with business tools
> - Market research and go-to-market support for cross-border expansion (Japan ⇄ overseas)

**How do you use / plan to use Claude?**
> We use Claude internally for research, document drafting, and building automation workflows, with human approval steps for any external action. We plan to deliver Claude-based solutions to clients — including AI-assisted research, document workflows, and business process automation — with a focus on SMEs in Japan and companies entering the Japanese market.

[注] 「社内で使っている」部分は、このリポジトリでの運用（Claude Code・n8n設計等）から事実と判断しています。**顧客向けにClaudeを導入した実績があれば、ここに具体的に追記すると説得力が上がります**（ない場合は "plan to" のままにし、実績があるようには書きません）。

**Target industries / customers**
> Small and mid-sized businesses in Japan; international companies entering the Japanese market; Japanese companies expanding overseas.

**Why do you want to join / How would you like to work together?**
> We want to help Japanese SMEs and cross-border companies adopt Claude safely and effectively. As a partner, we hope to access enablement resources and best practices, and to work with Anthropic on bringing Claude to customers in Japan — especially bilingual and cross-border use cases.

**Customer examples / references**
[要ヒアリング]（実績が無い場合は空欄、または "Early stage – currently delivering pilots" など事実に合う表現に）

---

## 4. 人間の承認が必要な事項

- フォームの**送信は社長ご自身で**行ってください（対外提出：approval-policy.md）
- 従業員数が10名未満の場合に申請するかどうかのご判断
- 顧客名・実績を記載する場合、その顧客の了解の有無（security-policy.md）

## 5. 次の一手

上の「2. 確認したいこと」の1〜5を教えていただければ、空欄を埋めたv2を作り、アオイの監査を通してから最終版をお渡しします。
