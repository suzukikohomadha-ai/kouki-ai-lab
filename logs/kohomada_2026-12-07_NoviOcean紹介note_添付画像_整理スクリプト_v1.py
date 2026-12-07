# NoviOcean紹介note記事（入稿用本文v8）の添付画像を、記事に入れる順番どおりに番号を付けて1フォルダにまとめる
# 使い方: python3 -I このファイル <NotoSansJP.ttf> <NoviOcean提供画像(webp)のフォルダ> <出力フォルダ>
import sys, os, shutil
from PIL import Image, ImageDraw, ImageFont
FONT, DL, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
L = 'logs/'
G = L + 'kohomada_2026-10-27_NoviOcean紹介note_図解セット_v3/'
# (番号, ファイル名, 元ファイル, 種類, 入れる場所, キャプション)
ITEMS = [
 ('00', '00_見出し画像.png', L + 'kohomada_2026-10-14_NoviOcean紹介note見出し画像_v2.png', '見出し', 'noteの「見出し画像」欄（本文には入れない）', '（キャプション不要）'),
 ('01', '01_離島での活用イメージ.jpg', DL + '/noviocean-island-community-nearshore.webp', 'NoviOcean提供', '「はじめに」の最後の段落（…ご紹介することにしました。）の後', '離島での活用イメージ（コンセプト図）　画像提供：NoviOcean AB'),
 ('02', '02_MediWave850Hイメージ.jpg', DL + '/01-medi-wave-front-right-hero-photoreal.webp', 'NoviOcean提供', '「Medi Wave 850Hの仕組み」の見出しのすぐ後', 'Medi Wave 850H（イメージ図。同社によると、実際の設計は個別の協議で開示）　画像提供：NoviOcean AB'),
 ('03', '03_図1_仕組み.png', G + '図1_仕組み.png', '当社作成', '波・風・太陽の箇条書きのすぐ後', 'Medi Wave 850Hの仕組み（同社の説明に基づく模式図）'),
 ('04', '04_図2_インフラ一本化.png', G + '図2_インフラ一本化.png', '当社作成', '「2. 海の上のインフラを一つにまとめる狙い」の段落の後', 'インフラを一つにまとめる狙い（同社の考え方の模式図）'),
 ('05', '05_表1_主な数値.png', G + '表1_主な数値.png', '当社作成', '「3. 海域あたりのエネルギー量」の段落の後', '記事に出てくる主な数値と、その性格'),
 ('06', '06_開発段階図.png', L + 'kohomada_2026-10-17_NoviOcean紹介note_開発段階図_v2.png', '当社作成', '「現在の開発段階」の最初の一文の後、段階の箇条書きの前', 'NoviOceanの開発段階（同社の公開情報をもとに株式会社コホマダ作成）'),
 ('07', '07_表2_優先4用途.png', G + '表2_優先4用途.png', '当社作成', '「日本で想定される活用シーン」の最初の段落の後', '同社が優先する4つの用途'),
 ('08', '08_養殖での活用イメージ.jpg', DL + '/noviocean-offshore-fish-farm-aquaculture.webp', 'NoviOcean提供', '「水産・養殖」の見出しのすぐ後', '養殖での活用イメージ（コンセプト図）　画像提供：NoviOcean AB'),
 ('09', '09_沿岸データセンターでの活用イメージ.jpg', DL + '/noviocean-coastal-data-centre.webp', 'NoviOcean提供', '「沿岸データセンター・海水淡水化」の見出しのすぐ後', '沿岸データセンターでの活用イメージ（コンセプト図）　画像提供：NoviOcean AB'),
 ('10', '10_表3_確認ポイント.png', G + '表3_確認ポイント.png', '当社作成', '「日本で検討する際に、確認が必要なこと」の見出しのすぐ後', '日本で検討する際に、確認が必要なこと'),
 ('11', '11_図3_ご相談の流れ.png', G + '図3_ご相談の流れ.png', '当社作成', '「メールをいただいた後の流れ」のすぐ前', 'ご相談の流れ'),
]
os.makedirs(OUT, exist_ok=True)
for no, name, src, kind, where, cap in ITEMS:
    dst = os.path.join(OUT, name)
    if src.endswith('.webp'):
        Image.open(src).convert('RGB').save(dst, 'JPEG', quality=90)  # noteで確実に使えるようJPEGに変換
    else:
        shutil.copyfile(src, dst)
# 一覧表（Markdown）
with open(os.path.join(OUT, '00_はじめにお読みください_画像一覧.md'), 'w', encoding='utf-8') as f:
    f.write('# NoviOcean紹介note記事　添付画像の一覧（記事に入れる順）\n\n')
    f.write('- 対象：入稿用本文v8（logs/kohomada_2026-10-27_NoviOcean紹介note記事_入稿用本文_v8.md）\n- ファイル名の番号＝記事の上から入れる順番です。全12点（見出し1＋本文11）\n- 本文中の「▼［画像：…］」の行の位置に入れ、入れたら▼の行は消してください\n- 使わない画像：デモ機NO3の写真（実写かどうか未確認のため）、同社サイトの受賞・支援機関のロゴ、CEO写真\n\n')
    f.write('| 番号 | ファイル | 種類 | 入れる場所 | キャプション |\n|---|---|---|---|---|\n')
    for no, name, src, kind, where, cap in ITEMS:
        f.write(f'| {no} | {name} | {kind} | {where} | {cap} |\n')
# 全体が一目で分かる一覧画像（コンタクトシート）
def F(s, w='Regular'):
    x = ImageFont.truetype(FONT, s); x.set_variation_by_name(w); return x
cols, tw, th_, pad = 3, 360, 240, 28
rows = (len(ITEMS) + cols - 1) // cols
W = pad + cols * (tw + pad); H = 120 + rows * (th_ + 150) + 40
sheet = Image.new('RGB', (W, H), 'white'); d = ImageDraw.Draw(sheet)
d.text((pad, 30), 'note添付画像の一覧（記事に入れる順）', font=F(34, 'Bold'), fill=(8, 30, 58))
d.text((pad, 78), '番号順に記事の上から入れます。00は見出し画像欄へ。', font=F(20), fill=(96, 108, 122))
colors = {'見出し': (190, 120, 20), 'NoviOcean提供': (24, 128, 178), '当社作成': (8, 30, 58)}
for i, (no, name, src, kind, where, cap) in enumerate(ITEMS):
    r, c = divmod(i, cols); x = pad + c * (tw + pad); y = 120 + r * (th_ + 150)
    im = Image.open(os.path.join(OUT, name)).convert('RGB'); im.thumbnail((tw, th_))
    d.rectangle([x, y, x + tw, y + th_], fill=(240, 244, 248))
    sheet.paste(im, (x + (tw - im.width) // 2, y + (th_ - im.height) // 2))
    d.rounded_rectangle([x, y, x + 64, y + 40], radius=6, fill=colors[kind]); d.text((x + 12, y + 5), no, font=F(26, 'Bold'), fill='white')
    d.text((x, y + th_ + 10), name[3:].rsplit('.', 1)[0], font=F(20, 'Bold'), fill=(8, 30, 58))
    d.text((x, y + th_ + 40), kind, font=F(17, 'Medium'), fill=colors[kind])
    yy = y + th_ + 66; line = ''
    for ch in where:
        if d.textlength(line + ch, font=F(16)) > tw: d.text((x, yy), line, font=F(16), fill=(96, 108, 122)); yy += 22; line = ch
        else: line += ch
    d.text((x, yy), line, font=F(16), fill=(96, 108, 122))
sheet.save(os.path.join(OUT, '00_一覧（全体図）.png'), 'PNG', optimize=True)
print('ok', len(ITEMS))
