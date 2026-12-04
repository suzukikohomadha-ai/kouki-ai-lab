# Claude Partner Network（CPN）申請 ― 回答下書き v6（Draft・未提出）

- 事業：株式会社コホマダ（AI・DX事業／業務自動化）
- 作成日：2026-12-04　前版：v5（同日）
- 状態：**Draft（社長のご承認前）**。フォームの送信は社長ご自身で行ってください。
- 版の経緯：v1 想定項目で作成 → v2 社長回答を反映 → v3 アオイ監査（HUMAN REVIEW REQUIRED）を反映 → v4 申請者情報・英文社名（KOHOMADHA）を社長回答で確定 → v5 人数・社名非公開・両案件「導入済み」を社長回答で反映 → **v6 アオイ再監査（PASS WITH CONDITIONS）の必須4点を反映**

---

## 1. 申請条件と、社長のご判断（2026-12-04）

出典：https://claude.com/ja/form/cpn-partner-application（Anthropic公式／確認日 2026-12-04）

| 申請条件（原文） | 社長のご判断・状況 |
|---|---|
| Be a registered business with 10 or more employees | [ユーザー提供情報] 役員・業務委託を含めて10名以上。**社長判断で「10+」とだけ記載**（業務委託を含む旨は書かない） |
| Operate in a supported region | 日本。提供地域に含まれるかは https://www.anthropic.com/legal/supported-regions で最終確認するのがおすすめ [未確認] |
| Offer consulting, implementation, or managed services to customers | AI・DX導入支援／業務自動化の構築・運用で該当 |

**実績（2件）について**
- **社名は出さない**（社長判断）。業種だけで書く
- **両案件とも「導入済み」**[ユーザー提供情報・2026-12-04]。オフィスの以前の記録（ブックオフ案件は進捗20%、ブラジル案件は提案段階）とは違いますが、社長の最新のご回答を優先して更新しました
- **Claudeを使った導入かどうかは未確認**のため、Claudeの導入事例とは書かず、技術名には触れていません
- ブラジル案件の導入範囲（何を導入したか）も未確認のため、「自動化の仕組みを導入」とだけ書いています

[未確認] フォームの入力項目そのものは、こちらの環境では表示できませんでした。下の回答案は、よくある項目を想定しています。

---

## 2. 協業の形のおすすめ（社長からの一任分）

**「①導入コンサル＋②自動化の構築・運用」を中心にして、「③日本⇔海外（ブラジル）」を強みとして添える**

- ①②は、申請条件の「コンサル・導入支援・運用代行」にそのまま当てはまる
- ②は、社内にn8nでの設計・運用の積み重ねがあり、n8n上でClaude APIを呼び出す共通の仕組みも実機テスト済み
- ③は日本とブラジルの両方で導入実績があり、他のパートナーと差がつくポイント [推測]

---

## 3. 回答案（英語・フォームに貼り付け用）

**Company name**
KOHOMADHA Inc.（「Inc.」の部分は未確認。正式な英文表記が別にあれば合わせる）

**Website**
https://kohomadha.com/

**Headquarters country**
Japan

**Number of employees**
> 10+

（選択式の場合は「10–49」など、該当する区分を選ぶ）

**Contact name / Title / Email**
Koki Suzuki / COO / kohomadha.suzuki@gmail.com

**Company description**
> KOHOMADHA is a Japan-based cross-border business support company. We help Japanese companies expand overseas and help international companies enter the Japanese market, combining market research, business development, marketing, and AI/DX implementation services.

**Services offered to customers**
> We offer:
> - AI adoption consulting: identifying high-impact use cases and designing practical AI adoption plans
> - Implementation and managed services: building and operating AI-powered workflow automations (e.g., n8n-based workflows integrating AI models with business tools), with human-approval steps built in
> - Cross-border AI projects: supporting companies operating between Japan and overseas markets, including Brazil, working with local legal counsel where needed on data-protection requirements (e.g., LGPD)

**How would you like to work together? / Partnership focus**
> Our primary focus is Claude implementation and managed automation services for companies in Japan. Our differentiator is cross-border delivery: we support projects between Japan and overseas markets, including Latin America (Brazil). As a partner, we would like to access enablement and technical resources, follow Anthropic's best practices for safe deployment, and bring Claude to customers in Japan and in cross-border settings.

**How do you use Claude today?**
> We use Claude internally for research, document drafting, and designing automation workflows, with human review and approval before any external action. We have also built and tested a shared Claude API module for our n8n automation workflows. We plan to deliver Claude-based solutions to our clients, including AI-assisted research, document workflows, and business process automation.

**Customer examples**
> - A Japanese retail company: AI/DX solution deployed
> - A marine inspection company in Brazil: automation solution deployed

**Target customers**
> Small and mid-sized businesses and enterprises in Japan; international companies entering the Japanese market; Japanese companies expanding overseas.

---

## 4. 監査結果

- v2：アオイ **HUMAN REVIEW REQUIRED** → v3で修正
- v5：アオイ **PASS WITH CONDITIONS** → 必須4点（社名の綴りを統一／「Inc.」は未確認と明記／1節の古い記述を更新／LGPDの書き方を「必要に応じて現地弁護士と」に変更）を v6 で反映済み
- 監査での推奨に合わせて、ブラジル案件の導入範囲は「automation solution deployed」と控えめに書いた

## 5. 人間の承認が必要な事項

- フォームの**送信は社長ご自身で**（対外提出：approval-policy.md）
- 人数は「10+」とだけ記載する（社長判断・確定）。条件の原文は "10 or more employees" のため、審査で雇用形態を聞かれた場合は実態どおり答える前提
- 実績に社名は出さない（社長判断・確定）

## 6. 残っている確認事項

- [要確認] 英文社名の「Inc.」が正式な表記か
- [要確認] 両案件の導入でClaudeを使ったか（使っていれば "Claude-based" と書けて、説得力が上がる）
- [未確認] フォームの実際の入力項目
- [未確認] 日本が提供地域に含まれているか
