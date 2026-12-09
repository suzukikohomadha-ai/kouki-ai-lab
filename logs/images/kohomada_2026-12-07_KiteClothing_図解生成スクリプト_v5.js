// Renders note article diagrams (HTML -> PNG) with Playwright.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const IMG = (n) => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(__dirname, 'source', 'kohomada_KiteClothing_提供写真_' + n + '.jpg')).toString('base64');
const PH = '写真：Kite Clothing提供';
const OUT = process.argv[2];

const C = { navy: '#1F3A5F', sage: '#5E8C7A', sand: '#F6F1E7', gold: '#C08A2E', ink: '#2B2B2B', mute: '#6B6B6B', line: '#D9D2C3', white: '#FFFFFF', pale: '#E7EFEA' };
const SRC = '出典：Kite Clothing公式サイト・英国Companies House（2026年12月7日確認）／図：株式会社コホマダ';

const base = (w, h, body, src = SRC) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:${w}px;height:${h}px;background:${C.sand};font-family:'IPAGothic','WenQuanYi Zen Hei',sans-serif;color:${C.ink};position:relative;overflow:hidden}
.wrap{padding:56px 64px 0}
h1{font-size:46px;color:${C.navy};letter-spacing:1px;margin-bottom:8px}
.sub{font-size:24px;color:${C.mute};margin-bottom:32px}
.src{position:absolute;left:64px;right:64px;bottom:22px;font-size:17px;color:${C.mute};border-top:1px solid ${C.line};padding-top:10px}
table{width:100%;border-collapse:collapse;font-size:27px}
th,td{padding:17px 22px;border-bottom:1px solid ${C.line};text-align:left;vertical-align:middle}
th{background:${C.navy};color:${C.white};font-weight:bold}
td.k{width:250px;font-weight:bold;color:${C.navy};background:${C.pale}}
td{background:${C.white}}
.note{font-size:19px;color:${C.mute};margin-top:14px}
.tag{display:inline-block;font-size:17px;color:${C.white};background:${C.gold};border-radius:6px;padding:2px 8px;margin-left:8px;vertical-align:middle}
</style></head><body><div class="wrap">${body}</div>${src ? `<div class="src">${src}</div>` : ''}</body></html>`;

const pages = [];

// 01 eyecatch 1280x670 with photo
pages.push(['01_アイキャッチ', 1280, 670, `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:670px;font-family:'IPAGothic',sans-serif;background:${C.navy};color:${C.white};position:relative;overflow:hidden}
.ph{position:absolute;right:0;top:0;width:600px;height:670px;background:url(${IMG('family2')}) center/cover}
.box{position:absolute;left:64px;top:70px;width:620px}
.lab{display:inline-block;background:${C.gold};color:${C.white};font-size:24px;padding:8px 16px;border-radius:6px;letter-spacing:1px}
.t1{font-size:62px;font-weight:bold;margin-top:30px;line-height:1.25}
.t2{font-size:28px;margin-top:22px;color:#DCE6EF;line-height:1.6}
.co{position:absolute;left:64px;bottom:36px;font-size:26px;font-weight:bold}
.cr{position:absolute;right:12px;bottom:8px;font-size:15px;color:#fff;text-shadow:0 0 4px #000}
</style></head><body><div class="ph"></div>
<div class="box"><span class="lab">英国発・ベビー＆子供服ブランド</span>
<div class="t1">Kite Clothing<br>のご紹介</div>
<div class="t2">オーガニックコットン製品を展開する<br>ベビー・キッズ・レディースウェア<br>日本での取扱いを検討するバイヤーの方へ</div></div>
<div class="co">株式会社コホマダ<div style="font-size:18px;font-weight:normal;margin-top:6px;color:#DCE6EF">日本国内お問い合わせの初期窓口（正規代理店ではありません）</div></div><div class="cr">${PH}</div></body></html>`, true]);

// 02 overview table
pages.push(['02_早わかり表', 1280, 1000, base(1280, 1000, `
<h1>Kite Clothing 早わかり表</h1><div class="sub">どんな会社か、ひと目でわかる基本情報</div>
<table>
<tr><td class="k">ブランド名</td><td>Kite Clothing（カイト・クロージング）</td></tr>
<tr><td class="k">運営会社</td><td>Kite Kids Ltd（英国）</td></tr>
<tr><td class="k">本社</td><td>イギリス・ドーセット州プール（海辺の町）</td></tr>
<tr><td class="k">創業</td><td>2007年（創業者の自宅の庭の小屋からスタート）</td></tr>
<tr><td class="k">商品</td><td>ベビー服・子供服（新生児〜13歳）＋ レディース</td></tr>
<tr><td class="k">素材</td><td>オーガニックコットン（GOTS認証の商品あり）・リサイクル素材 ほか</td></tr>
<tr><td class="k">生産</td><td>トルコ・インドの工場（確認した商品ページの表示より）</td></tr>
<tr><td class="k">取扱店</td><td>35か国・500店以上 <span class="tag">同社発表</span></td></tr>
<tr><td class="k">チーム</td><td>本社35人 <span class="tag">同社発表</span></td></tr>
</table>`)]);

// 03 categories with photos
const pc = (img, t, a, items, price) => `<div style="background:${C.white};border-radius:16px;overflow:hidden;box-shadow:0 2px 0 ${C.line}">
<div style="height:300px;background:url(${IMG(img)}) center ${img === 'women2' ? '22%' : '35%'}/cover"></div>
<div style="padding:20px 24px"><div style="font-size:32px;font-weight:bold;color:${C.navy}">${t}</div>
<div style="font-size:22px;color:${C.mute};margin:4px 0 12px">${a}</div>
<div style="font-size:23px;line-height:1.55">${items}</div>
<div style="font-size:23px;margin-top:10px;color:${C.gold};font-weight:bold">${price}</div></div></div>`;
pages.push(['03_カテゴリと価格帯', 1280, 1400, base(1280, 1400, `
<h1>商品カテゴリと価格帯</h1><div class="sub">赤ちゃんから大人の女性まで、家族で揃えられるラインナップ</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
${pc('baby3', 'Baby', '新生児〜24か月（早産児サイズあり）', 'ボディスーツ、スリープスーツ、ダンガリーなど', '例：ボディスーツ £19／スリープスーツ £27')}
${pc('kids5', 'Girls / Boys', '3か月〜13歳', 'トップス、ニット、ワンピースなど', '例：ワンピース £36')}
${pc('women2', 'Women', 'UKサイズ6〜20', 'シャツ、デニムワンピースなど', '例：シャツ £65／デニムワンピース £95')}
${pc('family1', '親子お揃い（Twinning）＋ 小物', 'リンクコーデ／Accessories', 'ママとお子さまのお揃い。ブランケットなどの小物も展開', '例：ブランケット £39')}
</div>
<div class="note">※写真は商品イメージです。写真の商品と価格例の商品は一致しません。<br>※価格は英国公式サイトの通常小売価格（英ポンド・2026年12月7日確認）の一例です。セール・時期により変わります。日本での卸価格・販売価格ではありません。</div>`, '出典：Kite Clothing公式サイト（2026年12月7日確認）／写真：Kite Clothing提供／図：株式会社コホマダ')]);

// 04 four strengths
const card = (n, t, d) => `<div style="background:${C.white};border-radius:16px;border-top:10px solid ${C.sage};padding:28px 26px;height:300px;box-shadow:0 2px 0 ${C.line}">
<div style="font-size:24px;color:${C.gold};font-weight:bold">${n}</div>
<div style="font-size:32px;font-weight:bold;color:${C.navy};margin:8px 0 16px;line-height:1.3">${t}</div>
<div style="font-size:23px;line-height:1.6">${d}</div></div>`;
pages.push(['04_4つの強み', 1280, 940, base(1280, 940, `
<h1>Kite Clothing 4つの強み</h1><div class="sub">売場で伝えやすい「選ばれる理由」</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px">
${card('強み 1', 'GOTS認証素材の<br>アイテム', '国際基準GOTSの認証を15年取得（同社発表）。リサイクル素材や木材パルプ由来の素材も使用')}
${card('強み 2', '作り手との<br>長い付き合い', 'どの工場とも10年以上の取引。毎年の独立監査と、年2回の工場訪問（同社発表）')}
${card('強み 3', '飛行機を使わない<br>輸送', '2022年以降、工場からの輸送は海上・陸路のみ。梱包材は100%リサイクル素材（同社発表）')}
${card('強み 4', '着心地への<br>こだわり', '3Dマネキンでのサイズ検証と着用テスト。YKKジッパー。早産児向けラインも展開（同社発表）')}
</div>`, '出典：Kite Clothing公式サイト（2026年12月7日確認）／図：株式会社コホマダ')]);

// 05 flow design -> ship
const step = (t, d, c) => `<div style="flex:1;min-width:0;background:${C.white};border-radius:14px;padding:26px 18px;text-align:center;border:3px solid ${c}">
<div style="font-size:30px;font-weight:bold;color:${c}">${t}</div><div style="font-size:22px;margin-top:14px;line-height:1.55">${d}</div></div>`;
const arrow = `<div style="font-size:48px;color:${C.gold};padding:0 8px;display:flex;align-items:center">▶</div>`;
pages.push(['05_生産から出荷まで', 1280, 720, base(1280, 720, `
<h1>デザインから出荷までの流れ</h1><div class="sub">英国でデザインし、長年のパートナー工場で生産</div>
<div style="display:flex;align-items:stretch;height:250px">
${step('① デザイン', '英国プールの<br>本社で企画', C.navy)}${arrow}
${step('② 生産', 'トルコ・インドの<br>パートナー工場<br>（10年以上の取引）', C.sage)}${arrow}
${step('③ 輸送', '工場→英国は<br>海上・陸路のみ<br>航空便ゼロ<br>（2022年〜）', C.sage)}${arrow}
${step('④ 出荷', '英国の拠点から<br>出荷', C.navy)}
</div>
<div class="note">※生産国は確認した商品ページの表示より。工場一覧は非公開。工程は同社発表による。</div>`)]);

// 06 japan market
const li = (arr) => arr.map(([h, d]) => `<div style="margin-bottom:20px"><div style="font-size:27px;font-weight:bold">${h}</div><div style="font-size:22px;color:${C.mute};margin-top:4px;line-height:1.5">${d}</div></div>`).join('');
pages.push(['06_日本市場のポイント', 1280, 1060, base(1280, 1060, `
<h1>日本で扱う場合のポイント</h1><div class="sub">期待できる点と、事前に確認したい点</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px">
<div style="background:${C.white};border-radius:16px;padding:28px 30px;border-top:12px solid ${C.sage}">
<div style="font-size:32px;font-weight:bold;color:${C.sage};margin-bottom:22px">○ 期待できる点</div>
${li([['ギフト売場と相性が良い', 'オーガニック×ベビーは出産祝いの需要に合う'], ['伝えやすいストーリー', '庭の小屋で創業／飛行機を使わない輸送'], ['差別化しやすい商品', '親子お揃いコーデ・早産児サイズ'], ['日本の取扱店は未確認（当社調べ）', '今回の調査では見つからず。Kite社に確認予定']])}
</div>
<div style="background:${C.white};border-radius:16px;padding:28px 30px;border-top:12px solid ${C.gold}">
<div style="font-size:32px;font-weight:bold;color:${C.gold};margin-bottom:22px">！ 事前に確認したい点</div>
${li([['価格', '輸送費・関税・流通コストで店頭価格が上がる可能性'], ['サイズ表記', 'UK表記 → 日本のcm表記への換算が必要'], ['季節', '秋冬物が多い。夏向けの品揃えは要確認'], ['関税・原産地', 'トルコ・インド生産。EPA適用は専門家に確認'], ['取引条件', 'MOQ・卸価格は非公開。個別にご相談']])}
</div></div>
<div class="note">※「期待できる点」はコホマダの見立てで、売れ行きを保証するものではありません。</div>`, '出典：Kite Clothing公式サイト（2026年12月7日確認）をもとに株式会社コホマダが整理')]);

// 07 contact flow
const s7 = (n, t, d, who) => `<div style="display:flex;align-items:center;background:${C.white};border-radius:14px;padding:18px 26px;margin-bottom:14px;border-left:12px solid ${who === 'kite' ? C.sage : C.navy}">
<div style="font-size:40px;font-weight:bold;color:${C.gold};width:72px">${n}</div>
<div style="flex:1"><div style="font-size:29px;font-weight:bold;color:${C.navy}">${t}</div><div style="font-size:22px;color:${C.mute};margin-top:4px">${d}</div></div>
<div style="font-size:20px;color:${C.white};background:${who === 'kite' ? C.sage : who === 'mail' ? C.gold : C.navy};border-radius:20px;padding:6px 16px;white-space:nowrap">${who === 'kite' ? 'Kite社' : who === 'both' ? 'コホマダ → Kite社' : who === 'mail' ? 'メール' : 'コホマダ（初期窓口）'}</div></div>`;
pages.push(['07_ご相談の流れ', 1280, 1060, base(1280, 1060, `
<h1>ご相談の流れ（想定）</h1><div class="sub">日本国内からのお問い合わせは、コホマダが初期窓口を担当します</div>
${s7('1', 'お問い合わせ', 'info@kite-clothing.co.uk へメールでご連絡', 'mail')}
${s7('2', 'ヒアリング', '売場の特徴・ご興味のあるカテゴリ・ご希望の数量などを伺います', 'kohomada')}
${s7('3', 'Kite社へのおつなぎ', 'ご要望を整理して、Kite社へお伝えします', 'both')}
${s7('4', '商品・条件のご案内', '商品の詳細、数量・価格・納期などの条件', 'kite')}
${s7('5', 'お取扱いの検討・ご判断', '', 'kite')}
<div style="background:${C.pale};border-radius:12px;padding:16px 22px;font-size:22px;line-height:1.6;margin-top:6px"><b>株式会社コホマダは、日本国内からのお問い合わせの初期窓口です。Kite Clothingの正規代理店ではありません。</b></div>
<div class="note">※実際の手順・条件は、Kite社のご判断によって決まります。</div>`, '図：株式会社コホマダ（2026年12月9日作成）')]);

(async () => {
  const browser = await chromium.launch();
  for (const [name, w, h, html, raw] of pages) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await page.setContent(raw ? html : html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    if (!raw) { const hh = await page.evaluate(() => Math.ceil(document.querySelector('.wrap').getBoundingClientRect().bottom) + 90); await page.setViewportSize({ width: w, height: hh }); await page.evaluate((v) => { document.body.style.height = v + 'px'; }, hh); }
    const over = await page.evaluate(() => document.body.scrollHeight > window.innerHeight + 2);
    await page.screenshot({ path: path.join(OUT, `kohomada_2026-12-07_KiteClothing_図解_${name}_v5.png`) });
    console.log(name, over ? 'OVERFLOW' : 'ok');
    await page.close();
  }
  await browser.close();
})();
