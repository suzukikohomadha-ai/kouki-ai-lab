## 結論（判定）

**PASS WITH CONDITIONS**

I found no invented statistics, systems, laws, prices or services. The JETRO p.69 counts, the AUSIT clauses and the JETRO consortium / 中小機構 descriptions all match the excerpts in the research file. There are no percentages, no 「最多」, no 「無料」 and no application status. The CTA does not imply that コホマダ provides interpretation.

Before submission, conditions C1–C11 below must be fixed. The most important are:
- **C1–C2:** a 「多数」-type wording, and the step from in-house staff data to outside hiring.
- **C3:** the medical-interpreting code also lists 権利擁護（アドボカシー）, which the article leaves out.
- **C6:** overlap with the sister article 要件定義を飛ばした海外展開.

External publication needs 社長's approval, and 社長 must do the posting.

Scope: I cannot access the web, so I checked the body only against the verbatim excerpts in the research file. I did not open the source URLs myself.

---

## 修正条件（C1〜C11）

File: `/home/user/kouki-ai-lab/logs/kohomada_2026-12-14_通訳者とコンサル_note本文_v1.md`

**C1（L50 キャプション・必須）**
- Problem: 「多くの企業が記述」 is a 「多数」-type generalization. The total number of free-text respondents is unknown.
- Before: 「語学力に加え、知識・貿易実務も多くの企業が記述（…）」
- After: 「語学力（872社）に加え、知識（515社）、貿易・実務（約500社）も記述された（ジェトロ「2025年度 海外ビジネス調査」報告書 p.69。自由記述の回答企業の総数は記載なし）」

**C2（L56・必須）**
- Problem 1: 「海外ビジネスでは〜意識されていることがうかがえます」 extends the data beyond the companies that answered.
- Problem 2: the move from in-house staff to outside hiring needs to be labelled as the company's own view.
- After: 「記述の例からは、回答企業の一部で「言葉ができること」と「仕事を進められること」が別の能力として意識されていることがうかがえます。これは社内の人材についての声ですが、当社では、外部の専門家に頼むときもこの2つを分けて考えると整理しやすいと考えています。」

**C3（L70・必須）**
- Problem: the medical-interpreting code lists both 「7. 異文化理解と文化仲介」 and 「8. 権利擁護（アドボカシー）」 (research file, S6 excerpt). Saying flatly that it is 「共通しています」 with AUSIT, which tells interpreters not to engage in advocacy, does not match the source.
- Problem: the publisher is not named in the body.
- After: 「国内でも、厚生労働省のサイトに掲載されている日本医療教育財団の医療通訳テキストでは、医療通訳者の行動規範として「役割の境界を明確にする」が挙げられ、「個人的な意見を挟んだり、相談を受けたり、代弁をしたり、助言を与えたりしないこと」と書かれています。こちらは医療通訳の分野の資料で、同じ行動規範には「権利擁護（アドボカシー）」や「文化仲介」の項目もあり、分野によって考え方には違いがあります。そのうえで、通訳者の役割の境界をはっきりさせる点は、AUSITの規定と共通しています。」

**C4（L89・必須）**
- Problem: an Australian body's rule is generalized to all interpreters.
- Before: 「メッセージを和らげたり強めたりしないことを大切にする通訳者に」
- After: 「AUSITの規定のように、メッセージを和らげたり強めたりしないことを原則とする通訳者に」
- Also on L89: change 「役割の境界を越えることになります」 to 「通訳者の役割の範囲を越えることになりかねません」.

**C5（L81）**
- Problem: AUSIT Int14 is about cases where an interpreter takes on other roles 「特別な雇用上の取り決めにより」. The article drops that condition.
- After: 「その場合について、AUSITの行動規範は、特別な雇用上の取り決めで通訳以外の役割も担うときは、いつ通訳者として動くのかを明確にし、告知なく役割を切り替えないことを求めています。」

**C6（L126・必須：姉妹記事との重複）**
- Problem: 要件定義を飛ばした海外展開 v2 (L158) uses the same 中小機構 quote (「海外展開を検討する理由や目標、現況をヒアリング」). It also makes the same point, that preparing beforehand makes the consultation go faster.
- The research file planned for 中小機構 to appear only by name, in about one line. In this draft it appears twice (L126 and L144).
- After (L126): 「コンサルタントや公的機関の専門家に相談するときは、次のような情報を先に用意しておくと、話が早く進みやすくなると当社は考えています。」
- The 中小機構 quote is removed here; L144 keeps the name.

**C7（L156 まとめ）**
- Problem: a reader may divide the counts by 3,369.
- Change the end of the bullet to: 「…も挙がっていた（自由記述に回答した企業の総数は記載なし。社内の海外展開人材についての設問）」

**C8（fig02）**
- File: `/home/user/kouki-ai-lab/logs/note-images/interpreter-vs-consultant/fig02_role-compare.html` L8
- Problem: this is a principle with an exception (Int14, and the second half of AUSIT principle 6). The 2026-12-16 lesson says the figure must then show 「（原則）」.
- Before: 「代弁・助言は担わない」
- After: 「代弁・助言は担わない（原則）」
- Re-render the PNG afterwards.

**C9（fig01）**
- File: `/home/user/kouki-ai-lab/logs/note-images/interpreter-vs-consultant/fig01_skill-gaps.html` L3
- Problem: the title shortens the source's label 「貿易・実務」 to 「実務」.
- Before: 「語学力に加え、知識・実務も課題に」
- After: 「語学力に加え、知識・貿易実務も課題に」 (18 characters)

**C10（L40）**
- Problem: 「ジェトロは毎年」 cannot be confirmed from the excerpts (only 「第24回」 can).
- After: 「ジェトロは、海外ビジネスに関心が高い日本企業を対象に、継続的にアンケート調査を行っています（2025年度で第24回）。」

**C11（L171・L172 参考文献）**
- Problem: the brief requires a publication date.
- Add 「（公開日・更新日の記載なし／確認日：2026年12月17日）」 to both entries.

---

## 確認済み事実

**1. Numbers (S2, p.69)**
- 語学力 872社, 知識 515社, 貿易・実務 約500社 and 営業 83社 match the excerpt, and 「約」 is kept.
- Both quoted examples (L52) are verbatim.
- L54 states that the question was about in-house staff and that the free-text total is not given.
- No percentages and no 「最多」 are used.

**2. Survey outline (S1, p.4)**
- 回答数3,369 (有効回収数), the November–December 2025 period, and the targets (JETRO members and service users) all match.

**3. AUSIT**
- Principle 6 (L66), the principle 4 explanation (L67) and code of conduct 7.4 (L68, L115) match the excerpts.
- L62 says it is an Australian body and not a Japanese law or official standard.

**4. JETRO food materials (L122)**
- Both quotes from S3 and the 「40分、通訳あり」 line from S4 are accurate.
- The article limits them to the food sector and online meetings.

**5. Public services**
- L76: the consortium hands-on description matches S7 (the part in quotation marks is verbatim).
- L144: the concierge description matches S7, and the 中小機構 description matches S8.
- There is no 「無料」, no application status and no price. L146 tells readers to check the official pages.

**6. CTA**
- L140 and L161–162 use exactly the wording the brief specifies.
- L150 stays within what S9 says (「海外⇄日本 双方向サポート」).
- Nothing says or implies that コホマダ provides interpretation or translation.

**7. Labelling of views**
- The consultant role (L74), the mismatches (L85) and fig02–04 are all labelled as 当社の整理.
- L30 and L85 explicitly avoid ranking either profession, and I found no disparaging wording.

**8. Sister articles**
- L109 uses 「別の記事で詳しく取り上げます」 as requested.
- The p.34/40/43/67 figures are not used.
- 要件定義 v2 (L26) states that it does not cover how to choose interpreters or consultants, so the split is consistent. The remaining overlap is C6.

**9. Other**
- The disclaimer (L180) matches the specified text and sits outside the posting range.
- The posting-range markers are present.
- There are 8 hashtags.
- The eyecatch prompt contains no text or logos.

**10. Figures (PNGs checked by eye)**
- All four figures have no overlap, no overflow and no garbled characters.
- The CSS minimum is 28px (title 44, h3 32, body text, src and brand 28, bar values 30).
- fig01 bar widths are proportional and start at 0. Using 872 = 85.0%, the others are 50.2, 48.7 and 8.1%, which is correct.
- The #C9821F in fig02 is the template's `.accent` colour, so it is allowed.

## 推測・仮説
- 「ジェトロが事務局を務める」 (L76) appears only in the research file's source table, not in the verbatim excerpt. I believe it is accurate, but I could not confirm it from the excerpt.

## リスク・注意点
- Without C3, the article misrepresents the medical-interpreting source. Under external-publication-policy §3 (body must match the linked content), this is the most serious issue.
- fig01's subtitle puts 「回答数3,369」 right next to the bars. The note in the figure mitigates this, but see the recommendations.
- The JETRO consortium's hands-on support says 「2026年度募集終了」 on its page. The body describes only what the service is (L76), but a reader could still try to apply. L146's instruction to check the official page covers this.

## 推奨案（任意）
- L38 heading: change 「語学力と並んで」 to 「語学力に加え」, since 872 and 515 are not on the same level.
- fig01 subtitle: change to 「調査全体の回答数3,369（自由記述の回答数は記載なし）」.
- fig04 source line: if C6 is not applied, add 中小機構 to it.
- L32 lead: change 「通訳翻訳者団体」 to 「海外の通訳翻訳者団体」.

## 代替案
- If 社長 thinks fig01 is too far from the article's theme, drop fig01 and keep only L42–54 as text (as noted in the draft's L188).

## 出典
Checked against the verbatim excerpts in `/home/user/kouki-ai-lab/logs/kohomada_2026-12-14_通訳者とコンサル_リサーチ_v1.md` (S1–S9). Other files used:
- `/home/user/kouki-ai-lab/logs/note-images/_template/WRITER_BRIEF.md`
- `/home/user/kouki-ai-lab/logs/note-images/_template/base.css`
- `/home/user/kouki-ai-lab/logs/kohomada_2026-12-14_要件定義を飛ばした海外展開_note本文_v2.md` (overlap check)
- `/home/user/kouki-ai-lab/logs/kohomada_2026-12-14_市場調査だけで終わらせない_note本文_v2.md` (overlap check: no interpreter content, no overlap)

## 未確認事項
- Whether the source URLs' current content still matches the excerpts. I did not check this because I have no web access.
- Whether 「ジェトロが事務局を務める」 (L76) appears on the official page.
- Whether 要件定義を飛ばした海外展開 will be published, and in what order. L109 may need to become a link or be reworded.

## 次に必要なアクション
1. The writer applies C1–C11 and saves as `_v2.md` (no overwriting), with the changes recorded at the top. Re-render fig01 and fig02.
2. If C3 or C6 are worded differently from the replacements above, send them back to me for re-audit. If the replacement wording is used as written, re-audit is not needed.
3. Items 社長 needs to confirm:
   - Whether to keep fig01.
   - Whether 「ずれ①②」 (L87–95) fit 社長's own practical experience.
   - How to handle the sister-article cross-reference (L109) depending on publication order.
   - Final approval of the whole article. Posting to note is done by 社長.
