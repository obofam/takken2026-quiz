# -*- coding: utf-8 -*-
"""進め方ページ（7日目の診断結果 /susumekata/a〜d）を1つの型から作る。
使い方:  python scripts/build_susumekata.py   （repo の直下で）
文を変えるときは下の TYPES / 型を直してから作り直す。4ページを手で直さない。
2026-12-11 作り直し（Kei「直感的に・40〜50代の方に信頼されるページに」）。
"""
import os, sys, io

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://takken.mimiobo.com"

# ---------- 絵（100x100 の中に描く。線は水色・塗りは白） ----------
IC = {
 "ear":  '<path d="M20 58 V50 A30 30 0 0 1 80 50 V58" fill="none"/><rect x="14" y="54" width="16" height="28" rx="8"/><rect x="70" y="54" width="16" height="28" rx="8"/>',
 "ox":   '<g transform="rotate(-5 29 50)"><rect x="10" y="26" width="38" height="46" rx="8"/><circle cx="29" cy="49" r="11" fill="none"/></g><g transform="rotate(5 71 50)"><rect x="52" y="26" width="38" height="46" rx="8"/><path d="M62 40 L80 58 M80 40 L62 58" fill="none"/></g>',
 "book": '<path d="M50 32 C40 24 24 24 12 28 V74 C24 70 40 70 50 78 Z"/><path d="M50 32 C60 24 76 24 88 28 V74 C76 70 60 70 50 78 Z"/>',
 "mark": '<path d="M50 32 C40 24 24 24 12 28 V74 C24 70 40 70 50 78 Z"/><path d="M50 32 C60 24 76 24 88 28 V74 C76 70 60 70 50 78 Z"/><rect x="60" y="16" width="18" height="24" rx="4" fill="#B9EEF8"/>',
 "doc":  '<rect x="24" y="14" width="52" height="72" rx="8"/><path d="M36 34 H64 M36 48 H64 M36 62 H54" fill="none"/>',
 "docpen": '<g transform="translate(-12 0)"><rect x="24" y="14" width="52" height="72" rx="8"/><path d="M36 34 H64 M36 48 H64 M36 62 H54" fill="none"/></g><g transform="translate(78 56) rotate(35)"><rect x="-6" y="-30" width="12" height="46" rx="4"/><path d="M-6 16 L0 28 L6 16 Z"/></g>',
 "cal":  '<rect x="14" y="22" width="72" height="62" rx="10"/><path d="M14 42 H86 M32 12 V30 M68 12 V30" fill="none"/><g fill="#17C5E8" stroke="none"><circle cx="32" cy="56" r="4"/><circle cx="50" cy="56" r="4"/><circle cx="68" cy="56" r="4"/><circle cx="32" cy="70" r="4"/><circle cx="50" cy="70" r="4"/></g>',
 "talk": '<path d="M28 20 H72 A16 16 0 0 1 88 36 V52 A16 16 0 0 1 72 68 H50 L30 86 V68 H28 A16 16 0 0 1 12 52 V36 A16 16 0 0 1 28 20 Z"/><g fill="#17C5E8" stroke="none"><circle cx="36" cy="44" r="4.5"/><circle cx="50" cy="44" r="4.5"/><circle cx="64" cy="44" r="4.5"/></g>',
}
def icon(name, cls="ico"):
    return ('<svg class="%s" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#E3F8FC"/>'
            '<g transform="translate(13 13) scale(.74)" fill="#fff" stroke="#17C5E8" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round">%s</g></svg>') % (cls, IC[name])

CHECK = '<svg class="ck" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#17C5E8"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

# ---------- カード（これからの進め方） ----------
def btn(kind, href, text, ev, t):
    return '<a class="btn %s" href="%s" data-umami-event="%s" data-umami-event-type="%s">%s</a>' % (kind, href, ev, t, text)

def card_free(t):
    return ('<div class="card"><div class="card-h">%s<div><span class="chip">無料</span><p class="t">放送で学習を続ける</p></div></div>'
            '<p>毎週月曜に、新しい回を配信します。聴いた回の記録は、ロードマップに残せます。</p>'
            '<div class="btns">%s</div></div>') % (icon("ear"), btn("o", BASE + "/roadmap", "ロードマップを見る", "susumekata-roadmap", t))

def card_text(t, label, main):
    img = '<img class="shot" src="/susumekata/img/text-mihon.webp" alt="やさしいテキスト 第1回のページ" width="720" height="450" loading="lazy">' if main else ''
    return ('<div class="card%s"><div class="card-h">%s<div><span class="chip%s">%s</span><p class="t">やさしいテキスト</p></div></div>%s'
            '<p>放送を聴きながら読むことで、内容の理解を助ける教材です。</p>'
            '<p class="price">いまは早割で<b>2,480円</b>（通常 2,980円）です。</p>'
            '<div class="btns">%s%s</div></div>') % (
            ' rec' if main else '', icon("book"), ' on' if main else '', label, img,
            btn("o", BASE + "/ep/1/text", "第1回の見本を見る", "susumekata-mihon-text", t),
            btn("p", BASE + "/kounyu.html", "購入する", "susumekata-kounyu", t))

def card_youten(t):
    return ('<div class="card rec"><div class="card-h">%s<div><span class="chip on">学習経験のある方におすすめ</span><p class="t">要点まとめと問題</p></div></div>'
            '<p>出題されやすいひっかけと過去問を、テーマ別に整理した冊子です。</p>'
            '<div class="btns">%s</div></div>') % (icon("docpen"), btn("o", BASE + "/mihon/youten-1", "第1回の見本を見る", "susumekata-mihon-youten", t))

def card_navi(t):
    return ('<div class="card rec"><div class="card-h">%s<div><span class="chip on">ナビがほしい方におすすめ</span><p class="t">春の8週・夏の8週</p></div></div>'
            '<p>学習内容をこちらで決めてお届けする、8週間の配信です。</p>'
            '<p>春は週1回、夏は3日に1回、やることをお届けします。開始前にお知らせします。</p></div>') % icon("cal")

def card_bansou(t):
    return ('<div class="card rec"><div class="card-h">%s<div><span class="chip on">人に見てほしい方へ</span><p class="t">伴走</p></div></div>'
            '<p>毎週の小テストと、担当者からのアドバイスで、本試験まで伴走します。</p>'
            '<p>7月中旬に募集し、8月末ごろに開始する予定です。</p></div>') % icon("talk")

# ---------- タイプごとの中身 ----------
TYPES = {
 "a": dict(
   name="基礎・自主計画タイプ", who="はじめて学ぶ方で、計画はご自分で立てる方の進め方です。", short="基礎・自主計画",
   week=[("月", "ear",  "その週の回を聴く", "1回20分ほど。通勤や家事の時間に。"),
         ("水", "ox",   "『図解と3問』の○×3問で確認する", "図解を見てから解けます。"),
         ("土日", "book", "やさしいテキスト（または図解）を見ながら、もう一度聴く", "読みながら聴くと、内容がつながります。")],
   on=set(),
   cards=lambda t: card_free(t) + card_text(t, "宅建初学者におすすめ", True)),
 "b": dict(
   name="基礎・ナビタイプ", who="はじめて学ぶ方で、やることを決めてほしい方の進め方です。", short="基礎・ナビ",
   week=[("月", "ear",  "届いた回を聴く", "1回20分ほど。通勤や家事の時間に。"),
         ("水", "ox",   "同じ配信の『図解と3問』で、○×3問を解く", "届いた案内から、そのまま開けます。"),
         ("土日", "book", "やさしいテキスト（または図解）を見ながら、もう一度聴く", "読みながら聴くと、内容がつながります。")],
   on={"haru", "natsu"},
   cards=lambda t: card_free(t) + card_text(t, "宅建初学者におすすめ", True) + card_navi(t)),
 "c": dict(
   name="実戦・自主計画タイプ", who="学習経験のある方で、計画はご自分で立てる方の進め方です。", short="実戦・自主計画",
   week=[("月", "ear",  "その週の放送と○×3問で、知識を確認する", "1回20分ほど。覚えている所の確認に。"),
         ("水", "doc",  "過去問1選に挑戦する", "その回のテーマに沿った1問です。"),
         ("土日", "mark", "お手元のテキストや「要点まとめと問題」で、論点を復習する", "間違えた所だけで大丈夫です。")],
   on=set(),
   cards=lambda t: card_free(t) + card_youten(t) + card_text(t, "放送と一緒に読みたい方へ", False)),
 "d": dict(
   name="実戦・ナビタイプ", who="学習経験のある方で、やることを決めてほしい方の進め方です。", short="実戦・ナビ",
   week=[("月", "ear",  "届いた放送と○×3問で、知識を確認する", "1回20分ほど。覚えている所の確認に。"),
         ("水", "doc",  "過去問1選に挑戦する", "その回のテーマに沿った1問です。"),
         ("土日", "mark", "お手元のテキストで、論点を復習する", "間違えた所だけで大丈夫です。")],
   on={"haru", "natsu", "bansou"},
   cards=lambda t: card_free(t) + card_navi(t) + card_bansou(t) + card_text(t, "放送と一緒に読みたい方へ", False)),
}

# 10月までの流れ（日程は予定）
FLOW = [
 ("hoso",   "1月4日から", "放送（毎週月曜・無料）", "全41回。10月の本試験まで、毎週1回ずつ進みます。"),
 ("haru",   "4月から",    "春の8週",   "週1回、やることをお届けするナビです。"),
 ("natsu",  "7月中旬から", "夏の8週",   "3日に1回、やることをお届けするナビです。"),
 ("bansou", "8月末ごろから", "伴走",     "毎週の小テストと、担当者のアドバイス。7月中旬に募集します。"),
]

def week_html(week):
    days = ["月", "火", "水", "木", "金", "土", "日"]
    on = set()
    for d, *_ in week:
        on.update(list(d))
    strip = "".join('<span class="%s">%s</span>' % ("on" if d in on else "", d) for d in days)
    rows = "".join(
        '<li><div class="st-i">%s</div><div class="st-b"><span class="day">%s</span><p class="act">%s</p><p class="hint">%s</p></div></li>'
        % (icon(ic), ("土・日" if d == "土日" else d + "曜"), act, hint) for d, ic, act, hint in week)
    return '<div class="strip" aria-hidden="true">%s</div><ol class="steps">%s</ol>' % (strip, rows)

def flow_html(on):
    out = []
    for key, when, title, desc in FLOW:
        is_on = (key == "hoso") or (key in on)
        tag = ""
        if key != "hoso":
            tag = '<span class="tag">このタイプにおすすめ</span>' if is_on else '<span class="tag off">必要な方だけ</span>'
        out.append('<li class="%s"><p class="when">%s</p><p class="ft">%s%s</p><p class="fd">%s</p></li>'
                   % ("on" if is_on else "off", when, title, tag, desc))
    out.append('<li class="goal"><p class="when">10月</p><p class="ft">本試験</p></li>')
    return '<ol class="flow">%s</ol>' % "".join(out)

def others_html(cur):
    out = []
    for k in "abcd":
        t = TYPES[k]
        if k == cur:
            out.append('<span class="ot self"><b>%s</b>%s</span>' % (k.upper(), t["short"]))
        else:
            out.append('<a class="ot" href="/susumekata/%s"><b>%s</b>%s</a>' % (k, k.upper(), t["short"]))
    return "".join(out)

PAGE = r'''<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<script defer src="https://cloud.umami.is/script.js" data-website-id="99a5370c-5fbd-4ceb-9d35-7734d7c580ec"></script>
<title>@@U@@タイプ @@NAME@@の進め方｜耳で覚える宅建2027</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap" rel="stylesheet">
<style>
  /* 作り直すときは scripts/build_susumekata.py を直す（このファイルは作られた物） */
  :root{--cyan:#17C5E8;--cyan-d:#0A89A6;--soft:#E3F8FC;--mark:#B9EEF8;--text:#141B21;--muted:#5F6B76;--line:#E6EAEC;--sage:#A4BFA8;--lime:#F4FBD2;--lime-d:#4F6300;--shadow:0 2px 8px rgba(20,27,33,.04)}
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html{font-size:17px;-webkit-text-size-adjust:100%}
  body{font-family:"Noto Sans JP",system-ui,"Hiragino Sans","Yu Gothic",sans-serif;background:#fff;color:var(--text);line-height:1.9;border-top:6px solid var(--sage)}
  p,li{word-break:auto-phrase}
  .who,.sub,.lead,h2{text-wrap:balance}
  a{color:inherit}
  .w{max-width:640px;margin:0 auto;padding:0 20px}
  .band{padding:44px 0}
  .band.soft{background:var(--soft)}
  .over{font-size:.72rem;font-weight:700;letter-spacing:.16em;color:var(--cyan-d);text-align:center}
  h2{font-size:1.4rem;font-weight:900;line-height:1.5;text-align:center;margin:2px 0 6px}
  .sub{font-size:.9rem;color:var(--muted);text-align:center;margin-bottom:22px}

  /* いちばん上：結果 */
  .hero{background:var(--soft);padding:22px 0 38px;text-align:center}
  .brand{font-size:.8rem;font-weight:700;color:var(--muted);letter-spacing:.04em}
  .done{display:inline-block;margin:18px 0 0;background:var(--lime);color:var(--lime-d);font-size:.86rem;font-weight:700;border-radius:999px;padding:3px 16px}
  .res{font-size:.78rem;font-weight:700;letter-spacing:.16em;color:var(--cyan-d);margin-top:16px}
  .badge{width:104px;height:104px;border-radius:50%;background:#fff;border:4px solid var(--cyan);color:var(--cyan-d);font-size:3.7rem;font-weight:900;line-height:1;display:flex;align-items:center;justify-content:center;margin:10px auto 14px;box-shadow:0 6px 18px rgba(23,197,232,.18)}
  h1{font-size:1.62rem;font-weight:900;line-height:1.5}
  h1 span{display:inline-block;padding:0 6px;background:linear-gradient(transparent 62%,var(--mark) 62%)}
  .who{font-size:.95rem;margin-top:12px}
  .lead{font-size:.88rem;color:var(--muted);margin-top:4px}

  /* 1週間 */
  .strip{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:0 0 22px}
  .strip span{font-size:.82rem;font-weight:700;color:#A3ACB3;text-align:center;line-height:34px;border-radius:10px;background:#F4F6F7}
  .strip span.on{background:var(--cyan);color:#fff}
  .steps{list-style:none;position:relative}
  .steps::before{content:"";position:absolute;left:31px;top:40px;bottom:40px;border-left:4px dotted var(--mark)}
  .steps li{position:relative;display:flex;gap:16px;align-items:flex-start;padding:0 0 22px}
  .steps li:last-child{padding-bottom:0}
  .st-i{flex:none;width:64px}
  .ico{display:block;width:64px;height:64px;border-radius:50%;box-shadow:0 0 0 5px #fff}
  .st-b{flex:1;min-width:0;padding-top:2px}
  .day{display:inline-block;font-size:.78rem;font-weight:700;color:var(--cyan-d);border:1.5px solid var(--cyan);border-radius:999px;padding:0 12px;line-height:1.7;background:#fff}
  .act{font-size:1.06rem;font-weight:700;line-height:1.6;margin-top:5px}
  .hint{font-size:.86rem;color:var(--muted);line-height:1.7;margin-top:2px}
  .rest{margin-top:28px;background:#fff;border:1px solid var(--line);border-left:5px solid var(--cyan);border-radius:12px;padding:16px 18px;box-shadow:var(--shadow)}
  .rest b{display:block;font-size:1rem;font-weight:900;line-height:1.6;margin-bottom:4px}
  .rest p{font-size:.9rem;line-height:1.85}

  /* 10月までの流れ */
  .flow{list-style:none;position:relative;padding-left:34px;max-width:520px;margin:0 auto}
  .flow::before{content:"";position:absolute;left:8px;top:10px;bottom:14px;width:6px;border-radius:3px;background:var(--mark)}
  .flow li{position:relative;padding-bottom:24px}
  .flow li::before{content:"";position:absolute;left:-34px;top:7px;width:22px;height:22px;border-radius:50%;background:var(--cyan);border:4px solid #fff;box-shadow:0 0 0 2px var(--cyan)}
  .flow .when{font-size:.82rem;font-weight:700;color:var(--cyan-d);line-height:1.6}
  .flow .ft{font-size:1.1rem;font-weight:900;line-height:1.5}
  .flow .fd{font-size:.88rem;color:var(--muted);line-height:1.75;margin-top:2px}
  .tag{display:inline-block;vertical-align:middle;margin-left:8px;font-size:.7rem;font-weight:700;color:var(--cyan-d);background:#fff;border:1.5px solid var(--cyan);border-radius:999px;padding:0 9px;line-height:1.7}
  .tag.off{color:#8A949C;border-color:#D5DADD}
  .flow li.off::before{background:#fff;box-shadow:0 0 0 2px #C3CBD0}
  .flow li.off .when,.flow li.off .ft{color:#7C878F}
  .flow li.off .ft{font-size:1rem;font-weight:700}
  .flow li.goal{padding-bottom:0}
  .flow li.goal::before{background:var(--text);box-shadow:0 0 0 2px var(--text)}
  .flow li.goal .when{color:var(--text)}
  .flow li.goal .ft{font-size:1.3rem}

  /* これからの進め方（カード） */
  .card{background:#fff;border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:20px 18px;margin-bottom:14px}
  .card.rec{border:2px solid var(--cyan)}
  .card-h{display:flex;gap:14px;align-items:center;margin-bottom:10px}
  .card-h .ico{width:52px;height:52px;box-shadow:none;flex:none}
  .chip{display:inline-block;font-size:.72rem;font-weight:700;color:var(--cyan-d);border:1.5px solid var(--cyan);border-radius:999px;padding:0 10px;line-height:1.7}
  .chip.on{background:var(--cyan);color:#fff}
  .card .t{font-size:1.18rem;font-weight:900;line-height:1.5;margin-top:3px}
  .card p{font-size:.94rem;line-height:1.85}
  .card .price{margin-top:4px}
  .shot{display:block;width:100%;height:auto;aspect-ratio:16/10;border-radius:12px;border:1px solid var(--line);margin:2px 0 12px}
  .btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
  .btn{flex:1 1 100%;text-align:center;font-weight:700;font-size:.95rem;text-decoration:none;border-radius:999px;padding:11px 18px;line-height:1.5;border:1.5px solid var(--cyan)}
  .btn.p{background:var(--cyan);color:#fff}
  .btn.o{background:#fff;color:var(--cyan-d)}

  /* 番組について */
  .trust{list-style:none;display:grid;gap:14px;max-width:520px;margin:0 auto}
  .trust li{display:flex;gap:12px;align-items:flex-start;background:#fff;border-radius:14px;padding:14px 16px;box-shadow:var(--shadow)}
  .ck{flex:none;width:24px;height:24px;margin-top:4px}
  .trust b{display:block;font-size:.98rem;font-weight:700;line-height:1.65}
  .trust span{display:block;font-size:.84rem;color:var(--muted);line-height:1.7;margin-top:2px}
  .more{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 22px;margin-top:20px;font-size:.88rem}
  .more a{color:var(--cyan-d);font-weight:700;text-underline-offset:3px}

  /* しめ */
  .end{text-align:center}
  .end .say{font-size:1.06rem;font-weight:900;line-height:1.8}
  .end .say span{display:inline-block;background:linear-gradient(transparent 62%,var(--mark) 62%);padding:0 4px}
  .end .btn{display:inline-block;flex:none;margin-top:20px;padding:13px 34px;font-size:1rem}
  .end .when{font-size:.84rem;color:var(--muted);margin-top:12px}
  .others{margin-top:44px;padding-top:26px;border-top:1px solid var(--line)}
  .others p{font-size:.84rem;color:var(--muted);text-align:center;margin-bottom:10px}
  .ots{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:420px;margin:0 auto}
  .ot{display:flex;align-items:center;gap:8px;font-size:.84rem;font-weight:700;text-decoration:none;color:var(--cyan-d);border:1.5px solid var(--line);border-radius:999px;padding:6px 14px;line-height:1.5;background:#fff}
  .ot b{flex:none;font-size:1rem;font-weight:900}
  .ot.self{color:#9AA3AA;background:#F4F6F7}
  footer{padding:26px 0 40px;text-align:center;font-size:.76rem;color:var(--muted);line-height:1.8}
  @media (min-width:560px){.act{font-size:1.1rem}h2{font-size:1.5rem}.btn{flex:1 1 180px}}
</style>
</head>
<body>
<header class="hero">
  <div class="w">
    <p class="brand">耳で覚える宅建2027</p>
    <p class="done" id="done">7日間、おつかれさまでした</p>
    <p class="res">診断結果</p>
    <div class="badge" aria-hidden="true">@@U@@</div>
    <h1><span>@@NAME@@</span></h1>
    <p class="who">@@WHO@@</p>
    <p class="lead">これからの進め方を、この1ページにまとめました。</p>
  </div>
</header>

<main>
<section class="band">
  <div class="w">
    <p class="over">01 — WEEK</p>
    <h2>1週間の進め方</h2>
    <p class="sub">週に3回の例です。曜日は、ご都合に合わせてどうぞ。</p>
    @@WEEK@@
    <div class="rest"><b>止まった週は、聴くだけで大丈夫です。</b><p>学習が止まる週があっても問題ありません。その週は放送を聴くだけにして、翌週から再開してください。</p></div>
  </div>
</section>

<section class="band soft">
  <div class="w">
    <p class="over">02 — TO OCTOBER</p>
    <h2>10月の本試験までの流れ</h2>
    <p class="sub">日程は予定です。</p>
    @@FLOW@@
  </div>
</section>

<section class="band">
  <div class="w">
    <p class="over">03 — NEXT</p>
    <h2>これからの進め方</h2>
    <p class="sub">放送だけでも続けられます。必要な物だけ、足してください。</p>
    @@CARDS@@
  </div>
</section>

<section class="band soft">
  <div class="w">
    <p class="over">04 — ABOUT</p>
    <h2>この番組について</h2>
    <p class="sub">忙しい大人が、静かに淡々と学習を続けるための宅建ポッドキャストです。</p>
    <ul class="trust">
      <li>@@CHECK@@<div><b>宅地建物取引士が、台本を監修しています。</b><span>不動産の実務を18年。</span></div></li>
      <li>@@CHECK@@<div><b>内容は、法令の条文と照らし合わせて確かめています。</b><span>2027年4月に、試験の基準日（4月1日）の法令で、すべての回を確かめ直します。</span></div></li>
      <li>@@CHECK@@<div><b>急がせる言い方をしません。</b><span>「急がないと間に合わない」といった言葉は使いません。</span></div></li>
    </ul>
    <p class="more"><a href="https://www.mimiobo.com/about" target="_blank" rel="noopener" data-umami-event="susumekata-about" data-umami-event-type="@@T@@">番組について</a><a href="https://www.mimiobo.com/goukaku" target="_blank" rel="noopener" data-umami-event="susumekata-goukaku" data-umami-event-type="@@T@@">合格された方の記録</a></p>
  </div>
</section>

<section class="band end">
  <div class="w">
    <p class="say"><span>10月の本試験まで、</span><br><span>静かに、淡々と続けていきましょう。</span></p>
    <a class="btn p" href="@@BASE@@/roadmap" data-umami-event="susumekata-roadmap-end" data-umami-event-type="@@T@@">ロードマップで次の回を見る</a>
    <p class="when" data-hide-from="2027-01-04">放送は1月4日から、毎週月曜にお届けします。</p>
    <nav class="others" aria-label="ほかのタイプ">
      <p>ほかのタイプを見る</p>
      <div class="ots">@@OTHERS@@</div>
    </nav>
  </div>
</section>
</main>

<footer><div class="w">耳で覚える宅建2027<br>学習の成果を保証するものではありません。</div></footer>
<script>
(function(){
  /* メールの登録のお礼のページから来た方には「7日間、おつかれさまでした」を出さない（7日間かけていないため） */
  if(/[?&]utm_source=substack(&|$)/.test(location.search)){var d=document.getElementById('done');if(d)d.hidden=true;}
  /* 日付で消す行（日本時間） */
  var j=new Date(Date.now()+9*3600*1000),today=Date.UTC(j.getUTCFullYear(),j.getUTCMonth(),j.getUTCDate());
  document.querySelectorAll('[data-hide-from]').forEach(function(el){var p=el.getAttribute('data-hide-from').split('-');el.hidden=today>=Date.UTC(+p[0],+p[1]-1,+p[2]);});
})();
</script>
</body>
</html>
'''

def build():
    for k, t in TYPES.items():
        html = (PAGE.replace("@@U@@", k.upper()).replace("@@T@@", k).replace("@@NAME@@", t["name"])
                .replace("@@WHO@@", t["who"]).replace("@@WEEK@@", week_html(t["week"]))
                .replace("@@FLOW@@", flow_html(t["on"])).replace("@@CARDS@@", t["cards"](k))
                .replace("@@CHECK@@", CHECK).replace("@@OTHERS@@", others_html(k)).replace("@@BASE@@", BASE))
        assert "@@" not in html
        p = os.path.join(ROOT, "susumekata", k, "index.html")
        with io.open(p, "w", encoding="utf-8", newline="\n") as f:
            f.write(html)
        print("wrote", p, len(html))

if __name__ == "__main__":
    build()
