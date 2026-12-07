// Renders note article diagrams (HTML -> PNG) with Playwright.
const { chromium } = require('playwright');
const path = require('path');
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

// 01 eyecatch 1280x670
pages.push(['01_アイキャッチ', 1280, 670, `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1280px;height:670px;font-family:'IPAGothic',sans-serif;background:${C.navy};color:${C.white};position:relative;overflow:hidden}
.wave{position:absolute;left:0;right:0;bottom:0;height:210px}
.box{position:absolute;left:80px;top:78px;right:80px}
.lab{display:inline-block;background:${C.gold};color:${C.white};font-size:26px;padding:8px 18px;border-radius:6px;letter-spacing:2px}
.t1{font-size:70px;font-weight:bold;margin-top:34px;line-height:1.25}
.t2{font-size:34px;margin-top:22px;color:#DCE6EF;line-height:1.5}
.co{position:absolute;right:80px;bottom:40px;font-size:26px;color:${C.navy};font-weight:bold}
</style></head><body>
<svg class="wave" viewBox="0 0 1280 210" preserveAspectRatio="none"><path d="M0 70 C 220 10, 420 130, 640 70 S 1060 10, 1280 70 L1280 210 L0 210 Z" fill="${C.sage}"/><path d="M0 120 C 260 70, 460 170, 700 115 S 1080 70, 1280 115 L1280 210 L0 210 Z" fill="${C.sand}"/></svg>
<div class="box"><span class="lab">英国発・オーガニック子供服ブランド</span>
<div class="t1">Kite Clothing のご紹介</div>
<div class="t2">GOTS認証素材のアイテムを揃えるベビー・キッズ・レディースウェア<br>日本での取扱いを検討するバイヤーの方へ</div></div>
<div class="co">株式会社コホマダ</div></body></html>`, true]);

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

// 03 categories & price
pages.push(['03_カテゴリと価格帯', 1280, 960, base(1280, 960, `
<h1>商品カテゴリと価格帯</h1><div class="sub">赤ちゃんから大人の女性まで、家族で揃えられるラインナップ</div>
<table>
<tr><th style="width:230px">カテゴリ</th><th style="width:220px">対象</th><th>主な商品</th><th style="width:400px">価格例（通常）</th></tr>
<tr><td class="k">Baby</td><td>新生児〜24か月<br><span style="font-size:20px;color:${C.mute}">早産児サイズあり</span></td><td>ボディスーツ<br>スリープスーツ<br>ダンガリー</td><td>ボディスーツ £19<br>スリープスーツ £27</td></tr>
<tr><td class="k">Girls / Boys</td><td>3か月〜13歳</td><td>トップス<br>ニット<br>ワンピース</td><td>ワンピース £36</td></tr>
<tr><td class="k">Women</td><td>UKサイズ6〜20</td><td>シャツ<br>デニムワンピース</td><td>シャツ £65<br>デニムワンピース £95</td></tr>
<tr><td class="k">Accessories</td><td>–</td><td>ブランケットなどの小物</td><td>小物 £10〜<br>ブランケット £39</td></tr>
</table>
<div class="note">※英国公式サイトの小売価格（英ポンド・2026年12月7日確認）の一例です。セール・時期により変わります。日本での卸価格・販売価格ではありません。<br>※親子お揃いの「Twinning」コレクションもあります。</div>`)]);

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
</div>`)]);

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
${step('④ 出荷', 'プールの拠点から<br>出荷', C.navy)}
</div>
<div class="note">※生産国は確認した商品ページの表示より。工場一覧は非公開。工程は同社発表による。</div>`)]);

// 06 japan market
const li = (arr) => arr.map(([h, d]) => `<div style="margin-bottom:20px"><div style="font-size:27px;font-weight:bold">${h}</div><div style="font-size:22px;color:${C.mute};margin-top:4px;line-height:1.5">${d}</div></div>`).join('');
pages.push(['06_日本市場のポイント', 1280, 1060, base(1280, 1060, `
<h1>日本で扱う場合のポイント</h1><div class="sub">期待できる点と、事前に確認したい点</div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:28px">
<div style="background:${C.white};border-radius:16px;padding:28px 30px;border-top:12px solid ${C.sage}">
<div style="font-size:32px;font-weight:bold;color:${C.sage};margin-bottom:22px">○ 期待できる点</div>
${li([['ギフト売場と相性が良い', 'オーガニック×ベビーは出産祝いの需要に合う'], ['伝えやすいストーリー', '庭の小屋で創業／飛行機を使わない輸送'], ['差別化しやすい商品', '親子お揃いコーデ・早産児サイズ'], ['日本での展開はこれから（当社調べ）', '日本の取扱店は今回の調査で確認できず']])}
</div>
<div style="background:${C.white};border-radius:16px;padding:28px 30px;border-top:12px solid ${C.gold}">
<div style="font-size:32px;font-weight:bold;color:${C.gold};margin-bottom:22px">！ 事前に確認したい点</div>
${li([['価格', '輸送費・関税・流通コストで店頭価格が上がる可能性'], ['サイズ表記', 'UK表記 → 日本のcm表記への換算が必要'], ['季節', '秋冬物が多い。夏向けの品揃えは要確認'], ['関税・原産地', 'トルコ・インド生産。EPA適用は専門家に確認'], ['取引条件', 'MOQ・卸価格は非公開。個別にご相談']])}
</div></div>
<div class="note">※「期待できる点」はコホマダの見立てで、売れ行きを保証するものではありません。</div>`, '出典：Kite Clothing公式サイト（2026年12月7日確認）をもとに株式会社コホマダが整理')]);

// 07 flow to handling
const s7 = (n, t, d) => `<div style="display:flex;align-items:center;background:${C.white};border-radius:14px;padding:20px 26px;margin-bottom:14px;border-left:12px solid ${C.navy}">
<div style="font-size:40px;font-weight:bold;color:${C.gold};width:80px">${n}</div>
<div><div style="font-size:30px;font-weight:bold;color:${C.navy}">${t}</div><div style="font-size:22px;color:${C.mute};margin-top:4px">${d}</div></div></div>`;
pages.push(['07_ご相談の流れ', 1280, 1060, base(1280, 1060, `
<h1>ご相談の流れ（想定）</h1><div class="sub">まずはお気軽にご相談ください</div>
${s7('1', 'お問い合わせ', 'note記事末尾の窓口からご連絡')}
${s7('2', 'ヒアリング', '売場の特徴・ご興味のあるカテゴリ・ご希望の数量を伺います')}
${s7('3', '商品のご案内', '商品の詳細と、サンプル対応の可否を確認してご案内')}
${s7('4', '条件のご相談', '数量・価格・納期などを確認')}
${s7('5', 'お取扱いの検討・ご判断', '')}
<div class="note">※当社とKite社の関係：【要ヒアリング①に合わせて記載】<br>※実際の手順・条件は、Kite社との協議によって決まります。</div>`, '図：株式会社コホマダ（2026年12月7日作成）')]);

(async () => {
  const browser = await chromium.launch();
  for (const [name, w, h, html, raw] of pages) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await page.setContent(raw ? html : html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    if (!raw) { const hh = await page.evaluate(() => Math.ceil(document.querySelector('.wrap').getBoundingClientRect().bottom) + 90); await page.setViewportSize({ width: w, height: hh }); await page.evaluate((v) => { document.body.style.height = v + 'px'; }, hh); }
    const over = await page.evaluate(() => document.body.scrollHeight > window.innerHeight + 2);
    await page.screenshot({ path: path.join(OUT, `kohomada_2026-12-07_KiteClothing_図解_${name}_v2.png`) });
    console.log(name, over ? 'OVERFLOW' : 'ok');
    await page.close();
  }
  await browser.close();
})();
