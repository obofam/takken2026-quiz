# -*- coding: utf-8 -*-
"""入口（チャネル）ごとの Umami 分析（takken.mimiobo.com ほか）。読み取りだけ。

使い方:
  python umami_channel.py --start 2026-11-11 --end 2026-12-08 --out C:/Claude/00_Inbox/ダッシュボード試作_2026-12-08/data/channel.json
  オプション: --since 2026-06-01   月ごとを取る起点（既定 2026-06-01）
              --country JP | ALL   既定 JP（日本のみ）
              --cache <path.pkl>   取得した行を一時保存（開発用。リポジトリの外に置くこと）

【取り方（2026-12-08 に確かめた）】
  共有URL（鍵なし）で /api/websites/{id}/events が読める。1行＝1回のページ表示または行動で、
  sessionId（人）・visitId（訪問）・createdAt・urlPath・urlQuery・referrerDomain・eventName を持つ。
  これを全件ページ送りで集め、visitId ごとに「最初の1行」で入口を決め、同じ訪問の中の行動を
  すべてその入口に数える（＝訪問単位）。ページをまたいだ行動も入る。
  （metrics の utmSource / query / referrer の絞り込みは「その行のURLの目印」で絞るだけなので、
    同じページの中の行動しか入口に結びつかない。attribution / sessions は共有URLでは 400 / 401。）
  UTCの罠：Umami の時刻は UTC。日付の切れ目は日本時間（+09:00）で指定し、行の createdAt も JST に直して振り分ける。
  出力JSONは公開リポジトリの外に置く（既定は 00_Inbox/ダッシュボード試作_2026-12-08/data/）。
  出力には sessionId・都市・端末などの個人に近い値は入れない（件数だけ）。
"""
import argparse
import json
import os
import pickle
import re
import sys
import time
import urllib.parse
from collections import Counter, defaultdict
from datetime import date, datetime, timedelta, timezone

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import umami_fetch as _u  # 共有URLの読み方をそのまま使う（既存ファイルは変えない）

JST = timezone(timedelta(hours=9))
HERE = os.path.dirname(os.path.abspath(__file__))
LEDGER_PATH = os.path.join(HERE, "umami_event_ledger.json")
DEFAULT_OUT = "C:/Claude/_ダッシュボード/data/channel.json"

# ---- 入口の区分（1か所）。名前は itpass_kpi.py の SRC_LABEL と近い言い方にそろえた ----
CHANNELS = [
    ("youtube_lecture", "YouTube講義", "講義の説明欄・固定コメントの専用リンク（目印 youtube / lecture）"),
    ("youtube_other", "YouTubeの固定コメント・概要", "目印 youtube のうち講義以外（pin・about・yt_prof・yt_comment・channel など）と youtube.com から"),
    ("standfm_2027", "2027の回の概要欄（ポッドキャスト全アプリ共通）", "目印 utm_source=stf（utm_medium が to2027 以外）・standfm、stand.fm から。音声の概要欄は RSS で stand.fm・Spotify・Apple・Amazon 共通"),
    ("standfm_2026", "2026の回の概要欄（ポッドキャスト全アプリ共通）", "目印 utm_source=stf かつ utm_medium=to2027（2026の回の概要欄から2027へ）"),
    ("podcast", "Spotifyなどの番組ページ", "目印 spotify・apple・amazon・podcast"),
    ("note", "note", "目印 note・note_prof、note.com から"),
    ("mail", "メルマガ", "目印 mail・substack・mail_sample、Substack・Gmail などから"),
    ("line", "LINE", "目印 line、LINE内ブラウザ（liff・line.me）から"),
    ("search", "検索", "Google・Bing・Yahoo などから"),
    ("ai", "AI", "ChatGPT・Perplexity・Gemini・Copilot などから"),
    ("kindle", "Kindle", "目印 kindle"),
    ("sns", "X・Instagramなど", "目印 x_prof・ig_prof・t.co・instagram など"),
    ("internal", "サイト内の回遊", "mimiobo・weekly・tracker・shindan・naze など自分たちのページから"),
    ("direct", "直接・目印なし", "目印も参照元もない"),
    ("other", "その他", "上のどれにも入らない"),
    ("bot", "自動の巡回らしい訪問", "同じ環境が同じ分に別の回を何本も開き、行動がep-viewだけ（detect_bots の条件）。集計の合計からは外す"),
]
CH_KEYS = [c[0] for c in CHANNELS]
CH_NAME = {c[0]: c[1] for c in CHANNELS}

AI_WORDS = ("chatgpt", "openai", "perplexity", "gemini", "copilot", "claude", "felo", "genspark", "phind", "you.com", "meta.ai")
SEARCH_WORDS = ("google.", "bing.", "yahoo.", "duckduckgo.", "ecosia.", "search.")
INTERNAL_DOMAINS = ("mimiobo.com", "www.mimiobo.com", "takken.mimiobo.com", "takken2026-quiz.vercel.app",
                    "obofam.github.io", "mimiobo-liff-test.vercel.app", "mimiobo.vercel.app")
SELF_REFERRERS = ("editor.note.com", "manager.line.biz", "cloud.umami.is", "vercel.com", "claude.ai")  # 自分の確認作業
LOCAL_HOSTS = ("localhost", "127.0.0.1", "")


def parse_q(q):
    out = {}
    for part in (q or "").replace("\n", "").split("&"):
        if "=" in part:
            k, v = part.split("=", 1)
            out[k.lower()] = urllib.parse.unquote(v).lower()
    return out


def classify(query, ref_domain):
    """訪問の最初の1行から入口を決める。"""
    q = parse_q(query)
    src = q.get("utm_source", "")
    med = q.get("utm_medium", "")
    ref = (ref_domain or "").lower()
    if src == "youtube":
        return "youtube_lecture" if med == "lecture" else "youtube_other"
    if src.startswith("yt"):
        return "youtube_other"
    if src == "stf" and med == "to2027":
        return "standfm_2026"
    if src in ("stf", "standfm") or "stand.fm" in ref:
        return "standfm_2027"
    if src in ("spotify", "apple", "amazon", "podcast", "itpass_podcast"):
        return "podcast"
    if src.startswith("note") or ref.endswith("note.com"):
        return "note"
    if src in ("mail", "substack", "mail_sample", "newsletter", "email") or "substack" in ref or "sbstck" in ref or ref.startswith("mail.") or "outlook" in ref or "ui-deref" in ref:
        return "mail"
    if src == "line" or "line.me" in ref or "liff.state" in (query or "") or "liff.state" in q:
        return "line"
    if src == "kindle":
        return "kindle"
    if any(w in src for w in AI_WORDS) or any(w in ref for w in AI_WORDS):
        return "ai"
    if src in ("x_prof", "ig_prof", "x", "twitter", "instagram", "threads", "facebook") or ref in ("t.co", "x.com", "twitter.com") or "instagram" in ref or "facebook" in ref:
        return "sns"
    if src in ("weekly", "tracker", "shindan", "naze") or ref in INTERNAL_DOMAINS:
        return "internal"
    if any(w in ref for w in SEARCH_WORDS):
        return "search"
    if "youtube.com" in ref or "youtu.be" in ref:
        return "youtube_other"
    if not src and not ref:
        return "direct"
    return "other"


# ---- 取得 ----
class Client:
    def __init__(self):
        slug = _u.SLUG
        tok = _u.get(f"https://cloud.umami.is/analytics/us/api/share/{slug}")["token"]
        self.h = {"x-umami-share-token": tok, "x-umami-share-context": slug}

    def get(self, path, **p):
        for i in range(3):
            try:
                return _u.get(f"{_u.GW}/websites/{_u.WID}/{path}?" + urllib.parse.urlencode(p), self.h)
            except Exception:
                if i == 2:
                    raise
                time.sleep(1.5)


def ms(d, end=False):
    t = datetime(d.year, d.month, d.day, tzinfo=JST)
    if end:
        t += timedelta(days=1)
    return int(t.timestamp() * 1000) - (1 if end else 0)


def fetch_rows(cl, d0, d1, country):
    """d0〜d1（JSTの日付・両端を含む）の全行をページ送りで集める。上限なし。"""
    rows, page = [], 1
    while True:
        p = dict(startAt=ms(d0), endAt=ms(d1, True), pageSize=1000, page=page)
        if country != "ALL":
            p["country"] = country
        r = cl.get("events", **p)
        rows += [dict(s=x["sessionId"], v=x["visitId"], t=x["createdAt"], h=x.get("hostname") or "", p=x.get("urlPath") or "",
                      q=x.get("urlQuery") or "", r=x.get("referrerDomain") or "", k=x.get("eventType"), n=x.get("eventName") or "",
                      b=x.get("browser") or "", o=x.get("os") or "", d=x.get("device") or "")
                 for x in r["data"]]
        if len(r["data"]) < 1000 or page * 1000 >= r["count"]:
            return rows, r["count"]
        page += 1


def to_jst(s):
    return datetime.strptime(s, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc).astimezone(JST)


# ---- 台帳 ----
def load_ledger():
    with open(LEDGER_PATH, encoding="utf-8") as f:
        return json.load(f)


def entry_of(ledger, name):
    """行動名 → 台帳の項目（stage・label・group・dest）。名前の完全一致、なければ前方一致のうち最長。"""
    if name in ledger["names"]:
        return ledger["names"][name]
    best = None
    for pre, e in ledger["prefixes"].items():
        if name.startswith(pre) and (best is None or len(pre) > len(best[0])):
            best = (pre, e)
    return best[1] if best else None


def stage_of(ledger, name):
    e = entry_of(ledger, name)
    return (e["stage"], e["label"]) if e else (None, None)


# ---- 自動の巡回らしい訪問（判断の決まり・ここ1か所）----
# 同じ環境（ブラウザ・OS・端末）の「薄い訪問」が、同じ1分（日本時間）に BOT_MIN_VISITS 件以上あり、
# しかも最初に開いたページが BOT_MIN_PAGES 種類以上なら、その分の訪問は自動の巡回とみなして外す。
# 薄い訪問＝ページ表示が2行以下で、行動は ep-view が1行だけ（ボタンもスクロールもなし）。
BOT_MIN_VISITS = 3
BOT_MIN_PAGES = 3


def detect_bots(rows):
    vs = defaultdict(list)
    for r in rows:
        vs[r["v"]].append(r)
    groups = defaultdict(list)
    for vid, v in vs.items():
        ev = [x for x in v if x["k"] == 2 and x["n"]]
        pv = [x for x in v if x["k"] == 1]
        if len(pv) > 2 or len(ev) != 1 or ev[0]["n"] != "ep-view":
            continue
        f = min(v, key=lambda x: x["t"])
        minute = to_jst(f["t"]).strftime("%Y-%m-%d %H:%M")
        groups[(f["b"], f["o"], f["d"], minute)].append((vid, f["p"]))
    bots = set()
    for g in groups.values():
        if len(g) >= BOT_MIN_VISITS and len({p for _, p in g}) >= BOT_MIN_PAGES:
            bots.update(vid for vid, _ in g)
    return bots


SET_START = date(2026, 12, 8)  # ep-ox-set（1セット解いたら送る）の数え始め（本番反映は 2026-12-08 午後）
OX_DONE_START = date(2026, 11, 20)  # ep-ox-done を送り始めた日（commit 日）。○×終了率の分母は、この日以降に開いた人


# ---- 集計 ----
def own_row(r):
    p = r["p"]
    return (r["h"] in LOCAL_HOSTS or p.startswith("/C:") or p.startswith("/宅建/") or p.startswith("text/html") or "\n" in p
            or r["r"] in SELF_REFERRERS)


def is_other_biz(p):
    return p.startswith("/itpass") or p.startswith("/itc")


def analyze(rows, ledger, d0, d1, bots=frozenset()):
    """d0〜d1（JST日付）に最初の行がある訪問を、入口ごとに数える。"""
    excl = Counter()
    visits = defaultdict(list)
    for r in rows:
        r["jt"] = to_jst(r["t"])
        visits[r["v"]].append(r)
    cats = ledger["stages"]
    chans = {k: dict(people=set(), all_people=set(), open_after=set(), set_people=set(), open_set=set(), material=0, material_people=set(), visits=0, pageviews=0, open=0, done=0, ans1=0, reg_line=0, reg_mail=0, login=0, buy=0, listen=0,
                     open_people=set(), done_people=set(), reg_people=set(), buy_people=set(), first=Counter(), buttons=Counter(),
                     stage_events=Counter()) for k in CH_KEYS}
    by_ep = defaultdict(lambda: defaultdict(lambda: [0, 0, 0]))  # [開いた, ○×を最後まで終えた, うち11/20以降に開いた]
    gn = defaultdict(lambda: [0, set()])  # (グループ, 行動名) → [回数, 人]
    first_seen = {}  # 人ごとの最初の訪問の入口（重なりをなくす）
    order = sorted(visits.values(), key=lambda v: min(x["jt"] for x in v))
    for v in order:
        v.sort(key=lambda x: x["jt"])
        f = v[0]
        if not (d0 <= f["jt"].date() <= d1):
            continue
        if any(own_row(x) for x in v[:1]):
            excl["自分の確認・ローカル"] += 1
            continue
        if is_other_biz(f["p"]):
            excl["ITパス・ITコーディネータ側"] += 1
            continue
        ch = "bot" if f["v"] in bots else classify(f["q"], f["r"])
        c = chans[ch]
        c["visits"] += 1
        sid = f["s"]
        c["all_people"].add(sid)
        if sid not in first_seen:
            first_seen[sid] = ch
            c["people"].add(sid)
        c["first"][f["p"].split("#")[0].rstrip("/") or "/"] += 1
        for x in v:
            if x["k"] == 1:
                c["pageviews"] += 1
            if x["k"] != 2 or not x["n"]:
                continue
            n = x["n"]
            st, lab = stage_of(ledger, n)
            c["stage_events"][st or "未分類"] += 1
            if n == "ep-view":
                c["open"] += 1
                c["open_people"].add(x["s"])
                m = re.match(r"^/ep/(\d+)", x["p"])
                if m:
                    by_ep[int(m.group(1))][ch][0] += 1
                    if x["jt"].date() >= OX_DONE_START:
                        by_ep[int(m.group(1))][ch][2] += 1
            elif n == "ep-ox-done":
                c["done"] += 1
                c["done_people"].add(x["s"])
                m = re.match(r"^/ep/(\d+)", x["p"])
                if m:
                    by_ep[int(m.group(1))][ch][1] += 1
            ent = entry_of(ledger, n)
            grp = ent.get("group") if ent else None
            if grp:
                gn[(grp, n)][0] += 1
                gn[(grp, n)][1].add(x["s"])
            if n == "ep-view" and x["jt"].date() >= OX_DONE_START:
                c["open_after"].add(x["s"])
            if n == "ep-view" and x["jt"].date() >= SET_START:
                c["open_set"].add(x["s"])
            if n == "ep-ox-set" and x["jt"].date() >= SET_START:
                c["set_people"].add(x["s"])
            if grp == "reg_line":
                c["reg_line"] += 1
                c["reg_people"].add(x["s"])
            elif grp == "reg_mail":
                c["reg_mail"] += 1
                c["reg_people"].add(x["s"])
            elif grp == "login":
                c["login"] += 1
            elif grp == "buy":
                c["buy"] += 1
                c["buy_people"].add(x["s"])
            elif grp == "material":
                c["material"] += 1
                c["material_people"].add(x["s"])
            elif grp == "listen":
                c["listen"] += 1
            if n not in ("ep-view", "ep-ox-done", "ep-ox-set") and st not in (None,):
                c["buttons"][lab or n] += 1
    uniq = {}
    for fld, key in (('open_people', 'open'), ('done_people', 'done'), ('reg_people', 'reg'), ('buy_people', 'buy'), ('material_people', 'material'), ('set_people', 'set'), ('open_after', 'open_after'), ('open_set', 'open_set'), ('all_people', 'any')):
        key2 = {'open_people': 'open_people', 'done_people': 'done_people', 'reg_people': 'reg_people', 'buy_people': 'buy_people', 'material_people': 'material_people', 'set_people': 'set_people', 'open_after': 'open_after_people', 'open_set': 'open_set_people', 'all_people': 'any_people'}[fld]
        u = set()
        for kk, cc in chans.items():
            if kk != 'bot':
                u |= cc[fld]
        uniq[key2] = len(u)  # 入口をまたいで重ならない人数（自動の巡回らしい訪問は除く）
    out = {}
    for k, c in chans.items():
        people = len(c["all_people"])  # その入口から1回でも来た人（別の入口でも来ていれば、そちらにも数える）
        reg = c["reg_line"] + c["reg_mail"]
        out[k] = dict(
            name=CH_NAME[k], people=people, people_first=len(c["people"]), visits=c["visits"], pageviews=c["pageviews"],
            open=c["open"], open_people=len(c["open_people"]), done=c["done"], done_people=len(c["done_people"]),
            reg_line=c["reg_line"], reg_mail=c["reg_mail"], reg=reg, reg_people=len(c["reg_people"]),
            login=c["login"], buy=c["buy"], buy_people=len(c["buy_people"]), listen=c["listen"],
            material=c["material"], material_people=len(c["material_people"]), open_after_people=len(c["open_after"]), set_people=len(c["set_people"]), open_set_people=len(c["open_set"]),
            rate_open=_r2(len(c["open_people"]), people),
            rate_done=_r2(len(c["done_people"]), len(c["open_after"])),
            rate_reg=_r2(len(c["reg_people"]), people), rate_buy=_r2(len(c["buy_people"]), people),
            first_pages=[[p, n] for p, n in c["first"].most_common(3)],
            buttons=[[b, n] for b, n in c["buttons"].most_common(5)],
            stage_events=dict(c["stage_events"]))
    groups = {}
    for (g, n), (cnt, ppl) in gn.items():
        groups.setdefault(g, {})[n] = dict(count=cnt, people=len(ppl))
    return out, {str(e): {k: v for k, v in d.items()} for e, d in by_ep.items()}, dict(excl), groups, uniq


def _cnt_vis(s, p):
    return _r2(len(s), p)


def _r(x):
    return x


def _r2(a, b):
    return round(a / b * 100, 1) if b else None


def totals(by):
    keys = ["people_first", "people", "visits", "pageviews", "open", "done", "reg_line", "reg_mail", "reg", "login", "buy", "listen", "material"]
    t = {k: sum(v[k] for kk, v in by.items() if kk != "bot") for k in keys}  # 自動の巡回らしい訪問は合計に入れない
    t["people_sum_overlap"] = t.pop("people")
    t["people"] = t["people_first"]  # 重なりなしの人数（最初の入口に1回だけ）
    return t


def period_block(rows, ledger, d0, d1, bots=frozenset()):
    by, ep, excl, groups, uniq = analyze(rows, ledger, d0, d1, bots)
    by_real = {k: v for k, v in by.items() if k != "bot"}
    b = by["bot"]
    excl = dict(excl)
    tot = totals(by)
    tot["people"] = uniq["any_people"]  # 入口をまたいで重ならない人数
    excl["自動の巡回らしい訪問（別の入口として分けて合計から外した）"] = b["visits"]
    return dict(start=d0.isoformat(), end=d1.isoformat(), by_channel=by_real, total=tot, excluded_visits=excl, by_episode=ep,
                bot=dict(visits=b["visits"], open=b["open"], people=b["people"]), groups=groups, uniq=uniq), ep


def all_events_summary(rows, ledger, d0, d1, bots=frozenset()):
    """全期間の全行動を、段ごとの合計と台帳に無い名前で出す（上限なし）。"""
    cnt = Counter()
    for r in rows:
        if r["k"] == 2 and r["n"] and d0 <= to_jst(r["t"]).date() <= d1 and not own_row(r) and r["v"] not in bots:
            cnt[r["n"]] += 1
    st = Counter()
    unknown = []
    names = {}
    for n, c in cnt.most_common():
        s, lab = stage_of(ledger, n)
        st[s or "未分類"] += c
        names[n] = dict(count=c, stage=s or "未分類", label=lab)
        if s is None:
            unknown.append([n, c])
    return dict(start=d0.isoformat(), end=d1.isoformat(), distinct_names=len(cnt), total_events=sum(cnt.values()),
                by_stage=dict(st), unknown=unknown, names=names)


def month_ranges(since, end):
    out = []
    y, m = since.year, since.month
    while date(y, m, 1) <= end:
        ny, nm = (y, m + 1) if m < 12 else (y + 1, 1)
        last = date(ny, nm, 1) - timedelta(days=1)
        out.append((y, m, date(y, m, 1), min(last, end)))
        y, m = ny, nm
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--start", required=True)
    ap.add_argument("--end", required=True)
    ap.add_argument("--out", default=DEFAULT_OUT)
    ap.add_argument("--since", default="2026-06-01")
    ap.add_argument("--country", default="JP")
    ap.add_argument("--cache", default=None)
    a = ap.parse_args()
    s0, e0 = date.fromisoformat(a.start), date.fromisoformat(a.end)
    since = date.fromisoformat(a.since)
    n = (e0 - s0).days + 1
    p1, p0 = s0 - timedelta(days=1), s0 - timedelta(days=n)
    lo = min(since, p0 - timedelta(days=n))
    ledger = load_ledger()
    if a.cache and os.path.exists(a.cache):
        rows, count = pickle.load(open(a.cache, "rb"))
    else:
        cl = Client()
        rows, count = [], 0
        for (y, m, d0, d1) in month_ranges(lo, e0):  # 月ごとに取る（取れた月の記録のため）
            r, c = fetch_rows(cl, d0, d1, a.country)
            rows += r
            count += c
        if a.cache:
            pickle.dump((rows, count), open(a.cache, "wb"))
    # 重複行（月またぎ）の除去は不要（JSTの月境界で切って取っている）
    bots = detect_bots(rows)
    vfirst = {}
    for r in rows:
        if r["v"] in bots and (r["v"] not in vfirst or r["t"] < vfirst[r["v"]]):
            vfirst[r["v"]] = r["t"]
    bot_days = dict(Counter(to_jst(t).strftime("%m-%d %H時") for t in vfirst.values()))
    main_p, main_ep = period_block(rows, ledger, s0, e0, bots)
    prev_p, _ = period_block(rows, ledger, p0, p1, bots)
    prev2_p, _ = period_block(rows, ledger, p0 - timedelta(days=n), p0 - timedelta(days=1), bots)  # さらに前の同じ長さ
    months = []
    first_month = None
    for (y, m, d0, d1) in month_ranges(since, e0):
        blk, _ = period_block(rows, ledger, d0, d1, bots)
        blk["label"] = f"{y}-{m:02d}" + ("（途中）" if d1 == e0 and (d1 + timedelta(days=1)).month == m else "")
        blk["rows"] = sum(1 for r in rows if d0 <= to_jst(r["t"]).date() <= d1)
        if blk["rows"] and first_month is None:
            first_month = blk["label"]
        months.append(blk)
    out = dict(
        meta=dict(fetched_at=datetime.now(JST).strftime("%Y-%m-%d %H:%M JST"), start=a.start, end=a.end, prev_start=p0.isoformat(), prev_end=p1.isoformat(),
                  days=n, country=("日本のみ" if a.country != "ALL" else "全体"), hosts="takken.mimiobo.com・www.mimiobo.com・takken2026-quiz.vercel.app ほか全ホスト（localhost・ローカルファイル・本人の確認作業を除く）",
                  rows_fetched=len(rows), rows_count_api=count, since=a.since, first_month_with_data=first_month,
                  method="events一覧を全件ページ送りで取得→visitIdごとに最初の行で入口を決め、同じ訪問内の行動をその入口に数える（訪問単位）",
                  note="来た人＝その入口から1回でも来た人（別の入口からも来ていれば両方に数える）。全体の来た人（total.people）は最初の入口に1回だけ数えた重なりなしの人数。行動の件数は延べ回数、人数は *_people。"),
        channels=[dict(key=k, name=nm, desc=d) for k, nm, d in CHANNELS],
        main=main_p, prev=prev_p, prev2=prev2_p, months=months, by_episode=main_ep,
        events=all_events_summary(rows, ledger, s0, e0, bots), events_all_period=all_events_summary(rows, ledger, lo, e0, bots),
        bots=dict(rule="同じ環境（ブラウザ・OS・端末）の薄い訪問が同じ1分に%d件以上、最初のページが%d種類以上" % (BOT_MIN_VISITS, BOT_MIN_PAGES), days=bot_days))
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print("wrote", a.out, "rows", len(rows), "unknown event names:", len(out["events"]["unknown"]))


if __name__ == "__main__":
    main()
