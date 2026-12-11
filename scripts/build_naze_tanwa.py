#!/usr/bin/env python3
"""naze/index.html（全41話が1枚）から、1話1ページ naze/sNN/index.html を作る。
あわせて naze/index.html の各題を1話ページへのリンクにし、sitemap.xml に41件を足す。
標準ライブラリだけ。何度走らせても同じ結果（冪等）。"""
import html
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAZE = ROOT / "naze"
SRC = NAZE / "index.html"
TITLES = ROOT / "scripts" / "naze_tanwa_titles.json"
SITEMAP = ROOT / "sitemap.xml"
BASE = "https://takken.mimiobo.com"
SITE = "だから、そうなっているのか。"
LASTMOD = "2026-12-11"

FIELD = {"gyoho": "宅建業法", "kenri": "権利関係", "seigen": "法令上の制限と税"}
FIRST7 = {"01": "kenri", "02": "gyoho", "03": "gyoho", "04": "kenri",
          "05": "seigen", "06": "seigen", "07": "seigen"}

EXTRA_CSS = """
.tanwa{ padding-top:28px; padding-bottom:64px; }
.tw-crumb{ font-size:13px; line-height:1.6; color:var(--sub); margin:0 0 18px; }
.tw-crumb a{ color:var(--deep); }
.tw-h1{ font-weight:900; font-size:22px; line-height:1.5; margin:0 0 14px; word-break:auto-phrase; text-wrap:balance; overflow-wrap:anywhere; }
.tw-ans{ font-weight:700; font-size:16px; line-height:1.75; margin:0 0 22px; overflow-wrap:anywhere; }
.tanwa article{ margin:0 0 36px; }
.tanwa .pick, .tanwa .card{ margin-bottom:36px; }
.tanwa .card{ padding:18px; }
.tanwa .card p{ font-size:15px; line-height:1.85; margin:0; }
.tw-pn{ display:flex; flex-direction:column; gap:12px; margin:0 0 28px; }
.tw-pn a{ display:block; font-size:14px; line-height:1.7; color:var(--ink); text-decoration:none; background:#fff; border:1px solid var(--line); border-radius:12px; padding:12px 14px; overflow-wrap:anywhere; }
.tw-pn a:hover{ border-color:var(--acc); }
.tw-more{ margin:0 0 28px; font-size:14px; line-height:1.75; }
.tw-more summary{ cursor:pointer; font-weight:700; color:var(--deep); }
.tw-more ul{ list-style:none; margin:10px 0 0; padding:0; }
.tw-more li{ margin:0 0 6px; }
.tw-more a{ color:var(--ink); overflow-wrap:anywhere; }
.tw-more .cur{ color:var(--sub); }
.tw-end{ display:flex; flex-wrap:wrap; gap:10px 22px; margin:0 0 22px; font-size:15px; font-weight:700; }
.tw-brand{ font-size:12px; color:var(--sub); margin:0; }
.tw-brand a{ color:var(--sub); }
@media (min-width:900px){ .tw-h1{ font-size:28px; } .tanwa .card p{ font-size:16px; } .tanwa{ padding-top:48px; } }
"""

NORM_TL = "a.tl{ color:inherit; text-decoration:none; } a.tl:hover{ text-decoration:underline; }"


def read(p):
    return p.read_text(encoding="utf-8", newline="")


def write_lf(p, text):
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_bytes(text.replace("\r\n", "\n").encode("utf-8"))


def strip_tags(t):
    return html.unescape(re.sub(r"<[^>]+>", "", t))


def desc_from(text):
    parts = re.findall(r"[^。]*。", text)
    out = ""
    for s in parts:
        if len(out) + len(s) <= 120:
            out += s
        else:
            break
    return out or text[:120]


def main():
    src = read(SRC)
    titles = json.loads(read(TITLES))

    # --- 記事と分野 ---
    secs = [(m.start(), m.group(1)) for m in re.finditer(r'<section class="grp" id="(\w+)"', src)]
    arts = []
    for m in re.finditer(r'<article class="(?:pick|card)" id="s(\d\d)">(.*?)</article>', src, re.S):
        num = m.group(1)
        field = FIRST7.get(num)
        if field is None:
            field = [k for pos, k in secs if pos < m.start()][-1]
        arts.append((num, field, m.group(0)))
    assert len(arts) == 41 and [a[0] for a in arts] == ["%02d" % i for i in range(1, 42)]
    assert set(titles) == {a[0] for a in arts}
    assert all(f in FIELD for _, f, _ in arts)

    # --- head 部品 ---
    style_end = src.index("</style>")
    head_rest = src[src.index('<link rel="preconnect"'):style_end]
    og_image = re.search(r'<meta property="og:image" content="([^"]+)">', src).group(1)
    scripts = re.findall(r"<script>.*?</script>", src, re.S)
    hee_script = scripts[-1]
    assert ".hee" in hee_script and "fab" not in hee_script

    for idx, (num, field, art) in enumerate(arts):
        q = titles[num]
        h3 = re.search(r"<h3>.*?</h3>", art, re.S).group(0)
        ans = re.search(r'<span class="tt">(.*?)</span>', h3, re.S).group(1)
        ans = re.sub(r"</?a[^>]*>", "", ans)  # 二重に包んだあとでも元の文
        body = art.replace(h3, "", 1)
        body = re.sub(r'<div class="pick-l">.*?</div>', "", body, count=1, flags=re.S)
        body = body.replace('data-p="zenpen"', 'data-p="tanwa"')
        first_p = re.search(r"<p>(.*?)</p>", body, re.S).group(1)
        desc = desc_from(strip_tags(first_p))
        url = "%s/naze/s%s/" % (BASE, num)
        qa, da = html.escape(q), html.escape(desc)
        title = "%s｜%s" % (q, SITE)
        ld = {
            "@context": "https://schema.org", "@type": "Article",
            "headline": q, "description": desc,
            "mainEntityOfPage": {"@type": "WebPage", "@id": url},
            "inLanguage": "ja",
            "author": {"@type": "Person", "name": "松永慶", "url": "https://www.mimiobo.com/"},
            "publisher": {"@type": "Organization", "name": "耳で覚える宅建"},
        }
        ld_s = json.dumps(ld, ensure_ascii=False).replace("</", "<\\/")

        head = (
            '<!doctype html><html lang="ja"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width, initial-scale=1">'
            "<title>%s</title>"
            '<meta name="description" content="%s">'
            '<link rel="canonical" href="%s">'
            '<meta property="og:title" content="%s">'
            '<meta property="og:description" content="%s">'
            '<meta property="og:type" content="article">'
            '<meta property="og:url" content="%s">'
            '<meta property="og:image" content="%s">'
            '<meta name="twitter:card" content="summary">'
            % (html.escape(title), da, url, html.escape(title), da, url, og_image)
        )
        head += head_rest + EXTRA_CSS
        head += '</style><script type="application/ld+json">%s</script></head>' % ld_s

        fname = FIELD[field]
        crumb = '<p class="tw-crumb"><a href="/naze/">%s</a>　第%s話　%s</p>' % (SITE, num, fname)
        ans_p = '<p class="tw-ans">%s</p>' % ans

        nav = ""
        if idx > 0:
            pn, _, _ = arts[idx - 1]
            nav += '<a href="/naze/s%s/" data-umami-event="naze-tanwa-prev">← 第%s話 %s</a>' % (pn, pn, html.escape(titles[pn]))
        if idx < 40:
            nn, _, _ = arts[idx + 1]
            nav += '<a href="/naze/s%s/" data-umami-event="naze-tanwa-next">第%s話 %s →</a>' % (nn, nn, html.escape(titles[nn]))
        nav = '<nav class="tw-pn" aria-label="前後の話">%s</nav>' % nav

        lis = ""
        for n2, f2, _ in arts:
            if f2 != field:
                continue
            if n2 == num:
                lis += '<li class="cur">第%s話 %s</li>' % (n2, html.escape(titles[n2]))
            else:
                lis += '<li><a href="/naze/s%s/">第%s話 %s</a></li>' % (n2, n2, html.escape(titles[n2]))
        more = '<details class="tw-more"><summary>%sのほかの話</summary><ul>%s</ul></details>' % (fname, lis)

        end = (
            '<div class="tw-end"><a href="/naze/" data-umami-event="naze-tanwa-all">全41話を見る</a>'
            '<a href="/roadmap" data-umami-event="naze-tanwa-roadmap">学習ロードマップ</a></div>'
            '<p class="tw-brand"><a href="https://www.mimiobo.com/">耳で覚える宅建</a></p>'
        )
        page = (head + '<body><main class="wrap tanwa">' + crumb
                + '<h1 class="tw-h1">%s</h1>' % qa + ans_p + body + nav + more + end
                + "</main>" + hee_script + "</body></html>\n")
        write_lf(NAZE / ("s%s" % num) / "index.html", page)

    # --- naze/index.html：題をリンク化（冪等） ---
    def link(m):
        num, inner = m.group(1), m.group(2)
        if "<a " in inner:
            return m.group(0)
        return '<h3><span class="no">%s</span><span class="tt"><a class="tl" href="/naze/s%s/">%s</a></span></h3>' % (num, num, inner)

    new = re.sub(r'<h3><span class="no">(\d\d)</span><span class="tt">(.*?)</span></h3>', link, src)
    if NORM_TL not in new:
        nl = "\r\n" if "\r\n" in src else "\n"
        new = new.replace("</style>", NORM_TL + nl + "</style>", 1)
    if new != src:
        SRC.write_bytes(new.encode("utf-8"))

    # --- sitemap.xml（冪等） ---
    sm = read(SITEMAP)
    nl = "\r\n" if "\r\n" in sm else "\n"
    add = ""
    for num, _, _ in arts:
        loc = "%s/naze/s%s/" % (BASE, num)
        if "<loc>%s</loc>" % loc not in sm:
            add += "  <url>%s    <loc>%s</loc>%s    <lastmod>%s</lastmod>%s  </url>%s" % (nl, loc, nl, LASTMOD, nl, nl)
    if add:
        sm = sm.replace("</urlset>", add + "</urlset>")
        SITEMAP.write_bytes(sm.encode("utf-8"))
    print("done: 41 pages")


if __name__ == "__main__":
    main()
