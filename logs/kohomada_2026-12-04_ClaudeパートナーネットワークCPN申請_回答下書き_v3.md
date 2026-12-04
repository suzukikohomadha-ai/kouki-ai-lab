# Claude Partner Network（CPN）申請 ― 回答下書き v3（Draft・未提出）

- 事業：株式会社コホマダ（AI・DX事業／業務自動化）
- 作成日：2026-12-04　前版：v2（同日）
- 状態：**Draft（社長のご承認前）**。フォームの送信は社長ご自身で行ってください。
- v1→v2：社長の回答（人数・申請者名・実績・協業形態の一任）を反映
- v2→v3：アオイの監査（HUMAN REVIEW REQUIRED）を受け、実績・LGPDの書き方を実態に合わせて控えめに修正。Claude APIの社内テスト実績を追記

---

## 1. 社長の回答と、そこから出てくる注意点

| 項目 | 社長の回答 [ユーザー提供情報] | 注意点 |
|---|---|---|
| 人数 | 役員・業務委託を含めて10名以上 | 条件の原文は「10 or more **employees**」。業務委託の方が「従業員」に数えられるかは、ページに説明がありません [未確認]。**実態どおりに「役員・業務委託を含む」と書く**のをおすすめします（数え方を盛ると、審査で確認されたときに信用を失うリスクがあるため） |
| 申請者 | 鈴木光輝 | ローマ字表記・役職・メールは要確認（下の回答案では仮で入れています） |
| 実績 | ブックオフ、ブラジルの企業など | 下の2点を参照 |

**実績の書き方について（重要）**

1. **社名を出すには、各社の了解が要ります**（取引先との守秘義務・NDAのため）。了解が取れるまでは社名を出しません。なお「日本の大手リユース小売」と書くと、業界内でほぼ1社に特定できてしまうため、**"a Japanese retail company" まで抽象化**しました。
2. **オフィスの記録上、案件の段階は次のとおりです**（基準：office/state.js のタスク記録）。
   - ブックオフ案件（T9）：進行中・進捗20%。詳しい現状は記録なし
   - ブラジルの船舶検査会社の案件（T11系列）：ディスカバリーコールの準備まで完了（2026-07-28）。その後の進み具合は記録なし
   
   - ブラジル案件は、オフィスの記録では「担当が社内の別の方に移った」状態です
   
   このため、回答案では「導入済み」とは書かず、段階をそのまま書いています。また、**どちらの案件もClaudeを使った記録がない**ため、Claudeの導入事例と誤解されないように "not yet a Claude deployment" と添えています。実態が違えば教えてください。書き換えます。

---

## 2. 協業の形のおすすめ（社長からの一任分）

**おすすめ：「①導入コンサル＋②自動化の構築・運用」を中心にして、「③日本⇔海外（特にブラジル）」を強みとして打ち出す**

理由：
- 申請条件の3つ目「コンサル・導入支援・運用代行」に、①②がそのまま当てはまります
- ②（n8n等での業務自動化の設計・構築）は、社内にすでに設計・運用の積み重ねがあります（logs/のn8n関連資料。n8n上の共通Claude API基盤も実機テスト済み）
- ③は他のパートナーと差がつくポイントです。日本と南米をまたぐ案件を持つパートナーは多くないと考えられます [推測]。ただしブラジル案件はまだ提案段階で、LGPDも社内での論点整理（現地弁護士の確認前）にとどまるため、**強みとして控えめに書いています**
- 一方で③だけを前面に出すと、実績がまだ準備段階に見えるので、①②を主にするのがバランスが良いと判断しました

---

## 3. 回答案（英語・フォームに貼り付け用）

フォームの実際の項目は、こちらの環境から表示できませんでした。よくある項目を想定しています。違う項目があれば教えてください。

**Company name**
KOHOMADA Inc.（株式会社コホマダ）［英文社名の正式表記は要確認。ドメインは "kohomadha" で綴りが異なるため、登記・サイトの表記に合わせる］

**Website**
https://kohomadha.com/

**Headquarters country**
Japan

**Number of employees**
> 10+ (including officers and contractors)

（選択式の場合は「10–49」等の該当する区分を選択。注意点は1章を参照）

**Contact name / Title / Email**
Koki Suzuki［ローマ字表記は要確認］ / COO［出典：kohomada-business-context。要確認］ / ［社長のメールアドレス］

**Company description**
> KOHOMADA is a Japan-based cross-border business support company. We help Japanese companies expand overseas and help international companies enter the Japanese market, combining market research, business development, marketing, and AI/DX implementation services.

**Services offered to customers**
> We offer:
> - AI adoption consulting: identifying high-impact use cases and designing practical AI adoption plans
> - Implementation and managed services: building and operating AI-powered workflow automations (e.g., n8n-based workflows integrating AI models with business tools), with human-approval steps built in
> - Cross-border AI projects: supporting companies operating between Japan and overseas markets, including Brazil, in coordination with local legal counsel on data-protection requirements (e.g., LGPD)

**How would you like to work together? / Partnership focus**
> Our primary focus is Claude implementation and managed automation services for companies in Japan. Our differentiator is cross-border delivery: we support projects between Japan and overseas markets, including Latin America (Brazil). As a partner, we would like to access enablement and technical resources, follow Anthropic's best practices for safe deployment, and bring Claude to customers in Japan and in cross-border settings.

**How do you use Claude today?**
> We use Claude internally for research, document drafting, and designing automation workflows, with human review and approval before any external action. We have also built and tested a shared Claude API module for our n8n automation workflows. We plan to deliver Claude-based solutions to our clients, including AI-assisted research, document workflows, and business process automation.

**Customer examples / current engagements**
> - A Japanese retail company: AI/DX project in progress (not yet a Claude deployment)
> - A marine inspection company in Brazil: proposal stage — we prepared a discovery agenda and a draft automation design for inspection-report workflows (not yet a Claude deployment)

（社名を出す了解が取れた場合のみ社名に置き換え。ブックオフ案件が契約済みか提案・協議段階か、ブラジル案件でコールを実施したかを確認のうえ、表現を実態に合わせる）

**Target customers**
> Small and mid-sized businesses and enterprises in Japan; international companies entering the Japanese market; Japanese companies expanding overseas.

---

## 4. 監査結果

- アオイ（品質監査）：v2 は **HUMAN REVIEW REQUIRED**。必須の修正4点（ブラジル案件の段階・ブックオフ案件の匿名化・Claude導入事例と誤解されないこと・LGPDの書き方）と、推奨の修正は v3 に反映済み。
- 残りは下の承認事項（社長にしか決められないこと）です。

## 5. 人間の承認が必要な事項

- フォームの**送信は社長ご自身で**（対外提出：approval-policy.md）
- 「役員・業務委託を含めて10名以上」という書き方で申請してよいか（選択式で区分を選ぶ場合も、自由記述欄があれば同じ注記を入れる）
- 実績に**社名を出すか**（出す場合は各社の了解を先に取る）
- 申請者のローマ字表記・役職・メールアドレス

## 6. 残っている確認事項

- [要確認] 英文社名の正式表記
- [要確認] ブックオフ案件：契約済みか提案段階か／NDA・守秘条項の有無／Claudeを使ったか
- [要確認] ブラジル案件：ディスカバリーコールを実施したか（現担当の方への確認が必要）
- [未確認] フォームの実際の入力項目（画面で見えた項目名を教えていただければ合わせます）
- [未確認] 日本が提供地域に含まれているか。https://www.anthropic.com/legal/supported-regions で最終確認するのがおすすめです
