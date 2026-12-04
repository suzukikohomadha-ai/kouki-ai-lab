# Claude Partner Network（CPN）申請 ― 回答下書き v2（Draft・未提出）

- 事業：株式会社コホマダ（AI・DX事業／業務自動化）
- 作成日：2026-12-04　前版：v1（同日）
- 状態：**Draft（社長のご承認前）**。フォームの送信は社長ご自身で行ってください。
- v1からの変更：社長の回答（人数・申請者名・実績・協業形態の一任）を反映

---

## 1. 社長の回答と、そこから出てくる注意点

| 項目 | 社長の回答 [ユーザー提供情報] | 注意点 |
|---|---|---|
| 人数 | 役員・業務委託を含めて10名以上 | 条件の原文は「10 or more **employees**」。業務委託の方が「従業員」に数えられるかは、ページに説明がありません [未確認]。**実態どおりに「役員・業務委託を含む」と書く**のをおすすめします（数え方を盛ると、審査で確認されたときに信用を失うリスクがあるため） |
| 申請者 | 鈴木光輝 | ローマ字表記・役職・メールは要確認（下の回答案では仮で入れています） |
| 実績 | ブックオフ、ブラジルの企業など | 下の2点を参照 |

**実績の書き方について（重要）**

1. **社名を出すには、各社の了解が要ります**（security-policy.md）。特にブックオフコーポレーションは上場企業なので、了解なしに社名を出すのは避けた方が安全です。了解が取れるまでは、「日本の大手リユース小売企業」「ブラジルの船舶検査会社」のように**業種で書く**案にしました。
2. **オフィスの記録上、案件の段階は次のとおりです**（基準：office/state.js のタスク記録）。
   - ブックオフ案件（T9）：進行中・進捗20%。詳しい現状は記録なし
   - ブラジルの船舶検査会社の案件（T11系列）：ディスカバリーコールの準備まで完了（2026-07-28）。その後の進み具合は記録なし
   
   このため、回答案では「導入済み」とは書かず、**「進行中の案件（engagement）」**としています。どちらかで導入・納品まで終わっていて、その中でClaudeを使っていれば、そう書き換えると説得力が上がります。教えてください。

---

## 2. 協業の形のおすすめ（社長からの一任分）

**おすすめ：「①導入コンサル＋②自動化の構築・運用」を中心にして、「③日本⇔海外（特にブラジル）」を強みとして打ち出す**

理由：
- 申請条件の3つ目「コンサル・導入支援・運用代行」に、①②がそのまま当てはまります
- ②（n8n等での業務自動化の設計・構築）は、社内にすでに設計・運用の積み重ねがあります（logs/のn8n関連資料）
- ③は他のパートナーと差がつくポイントです。日本と南米をまたぐ案件（ブラジル案件、LGPD対応の論点整理の経験）を持つパートナーは多くないと考えられます [推測]
- 一方で③だけを前面に出すと、実績がまだ準備段階に見えるので、①②を主にするのがバランスが良いと判断しました

---

## 3. 回答案（英語・フォームに貼り付け用）

フォームの実際の項目は、こちらの環境から表示できませんでした。よくある項目を想定しています。違う項目があれば教えてください。

**Company name**
KOHOMADA Inc.（株式会社コホマダ）［英文社名の正式表記は要確認］

**Website**
https://kohomadha.com/

**Headquarters country**
Japan

**Number of employees**
> 10+ (including officers and contractors)

（選択式の場合は「10–49」等の該当する区分を選択。注意点は1章を参照）

**Contact name / Title / Email**
Koki Suzuki［ローマ字表記は要確認］ / COO［要確認］ / ［社長のメールアドレス］

**Company description**
> KOHOMADA is a Japan-based cross-border business support company. We help Japanese companies expand overseas and help international companies enter the Japanese market, combining market research, business development, marketing, and AI/DX implementation services.

**Services offered to customers**
> - AI adoption consulting: identifying high-impact use cases and designing practical AI adoption plans
> - Implementation and managed services: building and operating AI-powered workflow automations (e.g., n8n-based workflows integrating AI models with business tools), with human-approval steps built in
> - Cross-border AI projects: supporting companies operating between Japan and overseas markets, including Brazil, with attention to local data-protection requirements such as Brazil's LGPD

**How would you like to work together? / Partnership focus**
> Our primary focus is Claude implementation and managed automation services for companies in Japan. Our differentiator is cross-border delivery: we support projects between Japan and overseas markets, including Latin America (Brazil). As a partner, we would like to access enablement and technical resources, follow Anthropic's best practices for safe deployment, and bring Claude to customers in Japan and in cross-border settings.

**How do you use Claude today?**
> We use Claude internally for research, document drafting, and designing automation workflows, with human review and approval before any external action. We plan to deliver Claude-based solutions to our clients, including AI-assisted research, document workflows, and business process automation.

**Customer examples / current engagements**
> - A major Japanese retail company in the reuse/second-hand sector: AI/DX engagement in progress
> - A marine inspection company in Brazil: discovery and solution design for automating inspection reporting workflows

（社名を出す了解が取れた場合のみ、社名に置き換え。導入・納品まで終わっていれば "in progress" を実態に合わせて修正）

**Target customers**
> Small and mid-sized businesses and enterprises in Japan; international companies entering the Japanese market; Japanese companies expanding overseas.

---

## 4. 人間の承認が必要な事項

- フォームの**送信は社長ご自身で**（対外提出：approval-policy.md）
- 「役員・業務委託を含めて10名以上」という書き方で申請してよいか
- 実績に**社名を出すか**（出す場合は各社の了解を先に取る）
- 申請者のローマ字表記・役職・メールアドレス

## 5. 残っている確認事項

- [要確認] 英文社名の正式表記
- [要確認] ブックオフ案件・ブラジル案件で、Claudeを実際に使ったか／どこまで進んだか
- [未確認] フォームの実際の入力項目（画面で見えた項目名を教えていただければ合わせます）
- [未確認] 日本が提供地域に含まれているか。https://www.anthropic.com/legal/supported-regions で最終確認するのがおすすめです
