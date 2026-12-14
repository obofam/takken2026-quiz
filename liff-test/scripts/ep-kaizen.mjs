// 図解と3問（回のページ）の改善版を、build の出力に当てる。build-ep.mjs が、index.html・tsuzuki.html・line-full.js を作ったあとに呼ぶ。
// 元は 6_有料PDF/2027教材ページ_試作/_作業/kaizen_ep.py（第2回・第11回だけに後から当てていたパッチ）。2026-12-14 に、全回の作り元へ移した。
// 当て方：文字列の置き換え（元に1回ずつ当たらなければ失敗＝作りが変わったら気づく）。タグを除いた中身の文言は、言い方の直しのほかは変えない。
// 第1回（登録なしでも全部開ける回）は作りが違うので、言い方（「続き」→「抜粋」・ボタンの名前）だけ当てる。kaizenIndex1。
// CSS と動きの本体は ep-kaizen-css.mjs、過去問1選の動きの置き換え一覧は ep-kaizen-kk.mjs。
import { FIG_CSS, EP2_FIG_CSS, PAGE_CSS, KK_CSS, KZ_JS } from './ep-kaizen-css.mjs';
import { KK_JS_EDITS } from './ep-kaizen-kk.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/* 有料の本文の断片を含む置き換えの記録は、公開リポジトリの外（材料の置き場。build-ep.mjs の MATERIAL と同じ）に置く */
export const OPS_FILE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '6_有料PDF', 'やさしいテキスト_2027', '_改善版', '本文の置き換え.json');

const OXO = '<svg class="oxg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/></svg>';
const OXX = '<svg class="oxg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
const CHECK16 = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const CHK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/* ---------- 小さい道具（元の rep・rex と同じ：当たった数が違えば失敗） ---------- */
const count = (s, sub) => s.split(sub).length - 1;
export function rep(s, old, neu, n = 1) {
  const c = count(s, old);
  if (c !== n) throw new Error(`ep-kaizen: 当たった数が違う ${c}≠${n}: ${old.slice(0, 80)}`);
  return s.split(old).join(neu);
}
export function rex(s, re, f) {
  const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g');
  const c = (s.match(g) || []).length;
  if (c !== 1) throw new Error(`ep-kaizen: 正規表現の当たりが1つでない ${c}: ${re.source.slice(0, 80)}`);
  return s.replace(re, typeof f === 'function' ? f : () => f);
}
function mustSearch(s, re, what) {
  const m = re.exec(s);
  if (!m) throw new Error('ep-kaizen: 見つからない ' + what);
  return m;
}

/* ---------- 図の中（無料の続き・index の図1）の回ごとの直し：該当の図がある回にだけ当たる ---------- */
const ST = 'style="width:100%;max-width:400px;height:auto;display:block;margin:0 auto"';
function figIcons(svg) { return svg.match(/<svg x="[^"]*" y="[^"]*"[^>]*>.*?<\/svg>/gs) || []; }
function figMove(icon, x, y) { return icon.replace(/^<svg x="[^"]*" y="[^"]*"/, () => `<svg x="${x}" y="${y}"`); }
function fig2(svg, label) {
  const ic = figIcons(svg);
  if (ic.length !== 5) throw new Error('ep-kaizen: 第2回の図2の小さい絵が5つでない ' + ic.length);
  return `<svg ${ST} viewBox="0 0 340 178" role="img" aria-label="${label}">
      ${ic[0]}
      <text x="36" y="21" font-size="14" font-weight="900" fill="#111820">本店</text>
      <text x="80" y="23" font-size="18" font-weight="900" fill="#0A6477">1,000万円</text>
      ${ic[1]}
      <text x="36" y="52" font-size="14" font-weight="900" fill="#111820">支店</text>
      <text x="80" y="54" font-size="18" font-weight="900" fill="#0A6477">500万円</text>
      ${ic[2]}
      <text x="36" y="83" font-size="14" font-weight="900" fill="#111820">支店</text>
      <text x="80" y="85" font-size="18" font-weight="900" fill="#0A6477">500万円</text>
      <path d="M184 16 L232 44 M184 47 H232 M184 78 L232 50" fill="none" stroke="#0A6477" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M229 40 L240 47 L229 54 Z" fill="#0A6477"/>
      ${figMove(ic[3], 248, 6)}
      <text x="279" y="84" font-size="14" font-weight="900" fill="#111820" text-anchor="middle">本店のもよりの</text>
      <text x="279" y="102" font-size="14" font-weight="900" fill="#111820" text-anchor="middle">供託所に、まとめて</text>
      <path d="M0 116 H340" stroke="#D5DADF" stroke-width="1"/>
      <text x="0" y="136" font-size="13" font-weight="700" fill="#3D444C">本店と支店2つなら</text>
      <text x="0" y="153" font-size="14" font-weight="700" fill="#3D444C">1,000＋500×2</text>
      <text x="0" y="173" font-size="18" font-weight="900" fill="#0A6477">＝2,000万円</text>
      <rect x="170" y="130" width="168" height="40" rx="8" fill="#F1F2F4" stroke="#5A626B" stroke-width="1.5" stroke-dasharray="4 3"/>
      ${figMove(ic[4], 176, 136)}
      <text x="208" y="147" font-size="13" font-weight="900" fill="#5A626B">支店のもよりには</text>
      <text x="208" y="163" font-size="13" font-weight="900" fill="#5A626B">預けない</text>
    </svg>`;
}
/* 第2回の有料の図3：行の字などの材料は有料の本文の断片なので、リポジトリの外（_改善版/本文の置き換え.json の FIG3）から読む */
let _fig3;
function fig3Data() {
  if (!_fig3) {
    if (!fs.existsSync(OPS_FILE)) throw new Error('ep-kaizen: 第2回の有料の図3の材料が見つからない（有料の本文の断片を含むのでリポジトリの外に置いてある）: ' + OPS_FILE);
    _fig3 = JSON.parse(fs.readFileSync(OPS_FILE, 'utf8')).FIG3;
    if (!_fig3) throw new Error('ep-kaizen: 置き換えの記録に FIG3 が無い: ' + OPS_FILE);
  }
  return _fig3;
}
function fig3(svg, label) {
  const { rows, top } = fig3Data();
  const out = [`<svg ${ST} viewBox="0 0 340 164" role="img" aria-label="${label}">`,
    `<text x="250" y="12" font-size="13" font-weight="700" fill="#3D444C" text-anchor="middle">${top}</text>`,
    '<path d="M250 17 V164" stroke="#0A6477" stroke-width="1.5" stroke-dasharray="4 3"/>'];
  rows.forEach(([name, w, lack, pct, amt, note], k) => {
    const y = 22 + k * 48;
    out.push(`<text x="0" y="${y + 13}" font-size="14" font-weight="900" fill="#111820">${name}</text>`);
    if (note) out.push(`<text x="340" y="${y + 13}" font-size="13" font-weight="700" fill="#3D444C" text-anchor="end">${note}</text>`);
    out.push(`<rect x="0" y="${y + 20}" width="${w}" height="20" rx="4" fill="#0A6477"/>`);
    if (lack) out.push(`<rect x="${w}" y="${y + 20}" width="${lack}" height="20" rx="4" fill="#fff" stroke="#5A626B" stroke-width="1.5" stroke-dasharray="3 2"/>`);
    out.push(`<text x="8" y="${y + 35}" font-size="13" font-weight="900" fill="#fff">${pct}</text>`);
    out.push(`<text x="258" y="${y + 36}" font-size="15" font-weight="900" fill="#0A6477">${amt}</text>`);
  });
  out.push('</svg>');
  return out.join('\n      ');
}
function fig7(svg, label) {
  return `<svg ${ST} viewBox="0 0 340 150" role="img" aria-label="${label}">
      <text x="0" y="14" font-size="14" font-weight="900" fill="#111820">A社　供託所に預けた</text>
      <rect x="0" y="22" width="250" height="18" rx="4" fill="#17C5E8"/>
      <text x="258" y="37" font-size="16" font-weight="900" fill="#0A6477">1,000万円</text>
      <text x="0" y="66" font-size="14" font-weight="900" fill="#111820">B社　保証協会に納めた</text>
      <rect x="1" y="74" width="249" height="18" rx="4" fill="#fff" stroke="#0A6477" stroke-width="1.5" stroke-dasharray="4 3"/>
      <rect x="1" y="74" width="15" height="18" rx="4" fill="#0A6477" stroke="#0A6477" stroke-width="1.5"/>
      <text x="24" y="89" font-size="16" font-weight="900" fill="#0A6477">60万円</text>
      <text x="258" y="88" font-size="13" font-weight="900" fill="#0A6477">範囲は同じ</text>
      <path d="M200 20 V96" stroke="#111820" stroke-width="2.5"/>
      <circle cx="200" cy="20" r="4.5" fill="#111820"/>
      <path d="M200 96 V104" stroke="#111820" stroke-width="2.5"/>
      <text x="200" y="120" font-size="14" font-weight="900" fill="#111820" text-anchor="middle">お客さんの損　800万円</text>
      <text x="170" y="142" font-size="14" font-weight="900" fill="#0A6477" text-anchor="middle">どちらも、還付を受けられる範囲（1,000万円まで）</text>
    </svg>`;
}
const FIG_RULES = [['本店1,000万円、支店ごとに500万円。', fig2], ['A社は供託所に1,000万円、B社は保証協会に60万円', fig7]];
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/* 横に動かす幅584pxの図を、スマホ幅に収まる形に組み直す。(html, 直した数) */
export function narrowFigs(html, paid = false) {
  let n = 0;
  /* paid＝購入ずみの本文（第2回）：有料の図3も組み直す。公開ページ（未登録・登録ずみ）では使わない */
  const rules = paid ? [FIG_RULES[0], [fig3Data().head, fig3], FIG_RULES[1]] : FIG_RULES;
  for (const [head, fn] of rules) {
    const re = new RegExp('<svg style="width:584px;max-width:none;height:auto" viewBox="[^"]*" width="100%" role="img" aria-label="(' + escRe(head) + '[^"]*)">.*?\\n    </svg>', 'gs');
    html = html.replace(re, (all, label) => { n += 1; return fn(all, label); });
  }
  return [html, n];
}

/* 第2回の図1の灰色の補足を、条件ごとの2行に */
const CHIP2 = /<div class="chip" style="flex:1\.4">免許から<b class="nw">3か月<\/b>以内に届出がなければ催告。催告が届いて<b class="nw">1か月<\/b>以内になければ、取消しが<b>できる<\/b>（義務ではない）<\/div>/g;
const CHIP3 = /<div class="chip" style="flex:1\.4">免許から(<b class="nw rs"[^>]*>3か月<\/b>)以内に届出がなければ催告。催告が届いて(<b class="nw rs"[^>]*>1か月<\/b>)以内になければ、取消しが(<b class="rs"[^>]*>できる<\/b>)（義務ではない）<\/div>/g;
export function ep2Chip(html) {
  html = html.replace(CHIP2, () => '<div class="chip" style="flex:1.4"><div><span class="nw">免許から3か月以内に届出がなければ</span></div><div><span class="nw">→ <b>催告</b></span></div><div><span class="nw">催告から1か月以内になければ</span></div><div><span class="nw">→ <span class="nw">取消しが<b>できる</b></span>（義務ではない）</span></div></div>');
  html = html.replace(CHIP3, (m, a, b, c) => '<div class="chip" style="flex:1.4"><div><span class="nw">免許から' + a + '以内に届出がなければ</span></div><div><span class="nw">→ 催告</span></div><div><span class="nw">催告から' + b + '以内になければ</span></div><div><span class="nw">→ 取消しが' + c + '（義務ではない）</span></div></div>');
  return html;
}

/* 第11回の図2の4列の表を価格帯ごとの3段に・図3の棒の上の字に96万円・192万円を足す */
export function kzRebuild(html) {
  html = html.replace(/<div class="kz">\s*(.*?)\n    <\/div>\n  <\/figure>/gs, (all, inner) => {
    const rows = [...inner.matchAll(/<div>([^<]*?)<small>([^<]*)<\/small><\/div><div>(.*?)<\/div><div class="g">(.*?)<\/div><div class="g">(.*?)<\/div>/gs)];
    if (rows.length !== 3) return all;
    const out = rows.map(([, a, b, c, d, e]) => `<div class="kzr"><div class="kzr-h"><span class="kzr-p">${a.trim()}</span>${c}</div><div class="kzr-e"><span class="kzr-l">${b.trim()}</span><span class="kzr-l">税抜 <span class="g">${d}</span> → 税込 <span class="g">${e}</span></span></div></div>`).join('');
    return '<div class="kz">' + out + '</div>\n  </figure>';
  });
  html = html.split('<div class="lb">媒介<small>税込105万6千円</small></div>').join('<div class="lb">媒介　96万円<small>（税込105万6千円）</small></div>');
  html = html.split('<div class="lb">代理<small>税込211万2千円</small></div>').join('<div class="lb">代理　192万円<small>（税込211万2千円）</small></div>');
  return html;
}

/* ---------- CSS をページに足す ---------- */
function figCssFor(ep) { return FIG_CSS + '\n/* H12 無料のページの図は丸数字を外す（飛んで見えるため）。題だけで見せる */\n.fig > .cap > .n{display:none}\n.fig > .cap,.page.p2 .fig > .cap{padding-left:0 !important;min-height:0}\n' + (ep === 2 ? EP2_FIG_CSS : ''); }
export function styleAdd(html, markerAfter, css) {
  const i = html.indexOf(markerAfter);
  if (i < 0) throw new Error('ep-kaizen: 目印が無い ' + markerAfter);
  const j = html.indexOf('</style>', i);
  if (j < 0) throw new Error('ep-kaizen: </style> が無い');
  return html.slice(0, j) + css + html.slice(j);
}
export function addHeadBody(html, css, js) {
  html = rep(html, '</head>', '<style id="kaizen">' + css + '</style>\n</head>');
  html = rep(html, '</body>', '<script id="kaizen">\n' + js + '\n</script>\n</body>');
  return html;
}

/* 無料の続き（tsuzuki.html）の図の題。1つめ（図の上に出ている図）を除いて、最大4つ。登録の箱の一覧に並べる */
function figTitles(tsuzuki) {
  const re = /<div class="cap"><span class="n">(\d+)<\/span>([^<]*)/g;
  const parts = tsuzuki.split('data-slot="cards2"');
  const front = [...parts[0].matchAll(re)];
  const back = parts.length > 1 ? [...parts[1].matchAll(re)] : [];
  const f = front.filter(m => m[1] !== '1').map(m => m[2].trim());
  const b = back.map(m => m[2].trim());
  let ttl = (f.slice(0, 2).length + b.slice(0, 2).length === 4) ? f.slice(0, 2).concat(b.slice(0, 2)) : f.concat(b).slice(0, 4);
  ttl = ttl.map(x => (x === '預けるとき' ? '預けるとき（保証協会に入るときは？）' : x));
  return ttl.map(x => x.replace(/\d[\d,]*(?=倍|万円|千円|円|％|%|か月|週間|年|日)/g, '○'));
}
function kkSrc(lineJs) {
  const m = mustSearch(lineJs, /"year": "([^"]*)", "no": (\d+)/, '過去問の年・問');
  return `${m[1]} 問${m[2]}`;
}

/* ---------- index.html（図解と3問） ---------- */
function patchIndex(html, n, ctx) {
  html = rex(html, /<p class="pnote haishin">.*?<\/p>/s, '<p class="pnote haishin"><span class="nk">配信前は、番組のページが開きます。</span></p>');
  // 配信日前の注意書き：「図の続き」は使わない
  html = rep(html, '<span class="nk">この回の図の続きと</span><span class="nk">過去問1選は、</span>', '<span class="nk">この回の過去問1選と</span><span class="nk">図解の抜粋は、</span>');
  // 上の左の日付・音声番組のボタン
  html = rex(html, /<div class="top"><span>第\d+回　(\d{4}年\d+月\d+日（.）)予定<\/span>/, (m, d) => `<div class="top"><span>${d}配信予定</span>`);
  html = rep(html, `" data-umami-event-ep="${n}">音声番組を聴く（Spotify）</a>`,
    `" data-umami-event-ep="${n}"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.8l-10-6.5A1 1 0 0 0 8 5.5z"/></svg>音声番組を聴く（Spotify）</a>`);
  // ○×
  html = rep(html, '<span class="jn">2</span>○×3問</a>', '<span class="jn">2</span><span>' + OXO + OXX + '3問</span></a>');
  html = rep(html, '<h2 class="sec-h">○×3問</h2>', '<h2 class="sec-h"><span>' + OXO + OXX + '3問</span></h2>');
  // 図解の下：登録の箱（過去問1選と図解の抜粋）
  const blk = mustSearch(html, /<div class="next-box only-a" id="zukai-next">.*?<\/p><\/div>/s, '図解の下の登録の箱')[0];
  const aLine = mustSearch(blk, /<a href="https:\/\/lin\.ee\/[^"]*"[^>]*>LINE<\/a>/, 'LINEのリンク')[0];
  const aMail = mustSearch(blk, /<a href="https:\/\/mimiobo\.substack\.com\/subscribe"[^>]*>メール<\/a>/, 'メールのリンク')[0];
  const login = mustSearch(blk, /<p class="login-line">.*?<\/p>/s, '登録済の入口')[0];
  const btn = (a, label) => a.replace('<a ', '<a class="lbtn" ').split('>LINE</a>').join('>' + label + '</a>').split('>メール</a>').join('>' + label + '</a>');
  const lis = figTitles(ctx.tsuzuki).map(t => `<li>${LOCK}<span>${t}</span></li>`).join('');
  const neu = '<div class="next-box only-a" id="zukai-next"><p class="rg-h rg-h1">無料登録で、過去問1選と図解の抜粋</p><p class="rg-sub"><span class="nk">図解は、</span><span class="nk">やさしいテキスト（有料）からの抜粋です。</span></p><ul class="rg-list">' + lis + '</ul>'
    + '<div class="lbtns">' + btn(aLine, 'LINEで無料登録') + btn(aMail, 'メールで無料登録') + '</div><p class="rg-same"><span class="nk">3問の記録が残ります。</span><span class="nk">毎週月曜に、新しい回をお届けします。</span></p>' + login + '</div>';
  html = html.split(blk).join(neu);
  // 過去問1選：出どころ・あわせてお届けするもの・ボタン
  const m2 = mustSearch(html, /<div class="next-box only-a"><p><span class="nk">LINEかメールに登録すると.*?<\/p>(<div class="lbtns">.*?<\/div>)(<p class="login-line">.*?<\/p>)<\/div>/s, '過去問1選の登録の箱');
  const src = kkSrc(ctx.lineJs);
  const rows = ['やさしいテキストの図解（抜粋）', '読み物「だから、そうなっているのか。」<span class="nbk">（7話のPDF）</span>'];
  const chk = rows.map(t => `<li>${CHK}<span>${t}</span></li>`).join('');
  const neu2 = `<div class="next-box only-a"><p class="rg-h rg-h1">無料登録で、この回の過去問を解く</p><p class="rg-src2">${src}</p><p class="rg-sub rg-sub2">あわせてお届けするもの</p><ul class="rg-list rg-list2">${chk}</ul>`
    + m2[1].split('>LINEで受け取る<').join('>LINEで無料登録<').split('>メールで受け取る<').join('>メールで無料登録<') + '<p class="rg-same"><span class="nk">3問の記録が残ります。</span><span class="nk">毎週月曜に、新しい回をお届けします。</span></p>' + m2[2] + '</div>';
  html = html.split(m2[0]).join(neu2);
  // テキストの札・MENU
  html = rep(html, '<span class="tlab">有料版の見本</span>', '<span class="tlab">有料のテキスト</span>');
  html = rep(html, '<h2 class="hoka-h">MENU</h2>', '<h2 class="hoka-h">メニュー</h2>');
  // 次の回は、メニューのいちばん上の行へ
  const nxt = mustSearch(html, /(<div class="nx" id="oxNext" data-total="\d+" hidden><p class="nxs" id="oxCount"><\/p>)<a class="nxl" href="(\/ep\/\d+)" (data-umami-event="ep-ox-next" data-umami-event-ep="\d+")>次は (第\d+回)　(.*?)<\/a><p class="nxs">(.*?)<\/p><\/div>/s, '次の回のリンク');
  const nlink = `<a class="nxl" id="oxNextLink" hidden href="${nxt[2]}" ${nxt[3]}>次の回：${nxt[4]} ${nxt[5]} ›</a>`;
  html = html.split(nxt[0]).join(nxt[1] + nlink + '</div>');
  const arrowRow = '<span class="hico" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
  const nrow = `<a class="hrow" id="nextRow" hidden href="${nxt[2]}" ${nxt[3]}>${arrowRow}<span class="hrow-m"><span class="hrow-t">次の回：${nxt[4]} ${nxt[5]}</span><span class="hrow-d">${nxt[6]}配信予定</span></span></a>\n      `;
  const epsAttr = mustSearch(html, /id="navLatest"[^>]*data-eps="([^"]*)"/, '最新回の属性')[1];
  const latest = `<a class="hrow" id="latestRow" hidden href="/ep/${n}" data-cur="${n}" data-eps="${epsAttr}" data-umami-event="ep-nav" data-umami-event-to="latest" data-umami-event-ep="${n}">${arrowRow}<span class="hrow-m"><span class="hrow-t">最新の回へ</span><span class="hrow-d"></span></span></a>\n      `;
  const regrow = `<a class="hrow only-a" id="regRow" href="#honban" data-umami-event="ep-menu-reg" data-umami-event-ep="${n}"><span class="hico" aria-hidden="true">` + LOCK.replace('<svg ', '<svg width="20" height="20" ') + '</span><span class="hrow-m"><span class="hrow-t">LINEかメールで無料登録</span><span class="hrow-d">過去問1選・図解の抜粋・読み物</span></span></a>\n      ';
  html = rep(html, '<div class="hoka-card">\n      ', '<div class="hoka-card">\n      ' + regrow + nrow + latest);
  // 去年の放送が2行つづく回
  html = html.replace(/<span class="hrow-t">去年の放送を聴く<\/span><span class="hrow-d">([^<]*?)サクッと復習・([^<]*)<\/span>/g, (m, a, b) => `<span class="hrow-t">去年の放送を聴く（サクッと復習）</span><span class="hrow-d">${a}${b}</span>`);
  // 下の固定バーは3つ
  html = rex(html, /<a class="enb top latest" id="navLatest".*?>最新回へ<\/a>/s, '');
  // 未登録のときだけ、やさしいテキストの1枚は小さく
  html = rep(html, '    <div class="tbox">', `    <div class="tsmall only-a"><p class="ts-t">やさしいテキスト</p><p class="ts-d">放送を聴きながら見られるテキスト（有料）。</p><a href="/ep/1/text" data-umami-event="ep-text" data-umami-event-ep="${n}">第1回の見本を見る ›</a></div>\n    <div class="tbox">`);
  // ページの頭：登録の小さい1行・「登録済の方はこちら」だけ残す
  html = rex(html, /無料ページ（(<a [^>]*>登録済の方はこちら<\/a>)）/, (m, a) => a);
  html = rep(html, '  <a class="listen" href=', `  <p class="reg-top only-a"><span class="rt1">図解1枚と○×3問は、このまますぐできます。</span><a href="#zukai-next" data-umami-event="ep-top-reg" data-umami-event-ep="${n}">無料登録で、過去問1選と図解の抜粋 ›</a></p>\n  <p class="aud">__AUD__</p>\n  <a class="listen" href=`);
  const lm = mustSearch(html, /<a class="listen" href="([^"]*)"([^>]*)>/, '音声ボタン');
  const ap = mustSearch(html, /<p class="oapps">他：(.*?)<\/p>/s, '他のアプリ');
  const aud = `<span class="aud-l">▶ 音声番組を聴く：</span><span class="aud-k"><a href="${lm[1]}"${lm[2]}>Spotify</a> / ${ap[1]}</span>`;
  html = html.split('__AUD__').join(aud);
  // メニューの説明：かっこの中で切れない
  html = html.replace(/(<span class="hrow-d">[^<]*?)（(2026年・[^）]*)）/g, (m, a, b) => `${a}<br><span class="nbk">${b}</span>`);
  // 上の帯の「3 過去問1選」に小さな札
  html = rep(html, '<span class="jn">3</span>過去問1選</a>', '<span class="jn">3</span>過去問1選<span class="jtag only-a">登録</span></a>');
  // 3問のあと・未登録：記録を残す
  html = rep(html, '<p class="nxs">この回に「3問済」の印がつきました。</p><a class="nxl" href="/roadmap"',
    '<p class="ox-h">この3問の記録を残す</p><p class="ox-s">いまは、この端末にだけ残ります。無料登録すると、機種を変えても記録が残ります。同じ登録で、この回の過去問1選も解けます。</p><div class="lbtns">' + btn(aLine, 'LINEで無料登録') + btn(aMail, 'メールで無料登録') + '</div><a class="nxl" href="/roadmap"');
  html = rep(html, `data-umami-event="ep-ox-roadmap" data-umami-event-ep="${n}">学習ロードマップで見る</a>`, `data-umami-event="ep-ox-roadmap" data-umami-event-ep="${n}">学習ロードマップを見る</a>`);
  // 登録ずみの画面だけ：図解の節の頭に注記を1行
  if (count(html, '<div class="half-h">前半') === 1) {
    html = rex(html, /(<div class="half-h">前半[^<]*<\/div>)/s, (m, a) => a + '\n  <p class="reg-note">ここの図解は、やさしいテキストからの抜粋です。</p>');
  }
  if (!html.includes('class="reg-note"')) throw new Error('ep-kaizen: reg-note が入らなかった');
  // いちばん下の登録カードは出さない
  html = rex(html, /(<div class="line-card only-a">)\s*<p>.*?<\/p>\s*<p class="lnote">.*?<\/p>\s*<div class="lcta">.*?<\/div>\s*(<p class="early-to1">.*?<\/p>)\s*<\/div>/s, (m, a, b) => `${a}\n    ${b}\n  </div>`);
  // JS：○×の記号・答えのチェック・Q番号
  html = rep(html, '<button type="button" class="pill" data-v="1" aria-label="○（正しい）">○</button>', `<button type="button" class="pill" data-v="1" aria-label="○（正しい）">' + '${OXO}' + '</button>`);
  html = rep(html, '<button type="button" class="pill" data-v="0" aria-label="×（誤り）">×</button>', `<button type="button" class="pill" data-v="0" aria-label="×（誤り）">' + '${OXX}' + '</button>`);
  html = rep(html, "'<p class=\"answer\">正しい答え　' + (q.a ? '○' : '×') + '</p>' +", `'<p class="answer">正しい答え　' + (q.a ? '${OXO}' : '${OXX}') + '</p>' +`);
  html = rep(html, "'<div class=\"qhead\"><span class=\"qno\">Q' + (i + 1) + '</span>", "'<div class=\"qhead\"><span class=\"qno\">Q' + (QUIZ.slice(0, idx).reduce(function (a, s) { return a + s.questions.length; }, 0) + i + 1) + '</span>");
  html = rep(html, "          b.classList.add('chosen', ok ? 'is-ok' : 'is-ng');\n",
    "          b.classList.add('chosen', ok ? 'is-ok' : 'is-ng');\n"
    + `          if (!ok) { Array.prototype.forEach.call(btns, function (x) { if ((x.getAttribute('data-v') === '1') === q.a) { x.classList.add('is-answer'); x.insertAdjacentHTML('beforeend', '<span class="sm1 o" aria-hidden="true">${CHECK16}</span>'); } }); }\n`);
  html = rep(html, "        Array.prototype.forEach.call(btns, function (x) { x.disabled = false; x.classList.remove('chosen', 'is-ok', 'is-ng'); });",
    "        Array.prototype.forEach.call(btns, function (x) { x.disabled = false; x.classList.remove('chosen', 'is-ok', 'is-ng', 'is-answer'); var sm = x.querySelector('.sm1'); if (sm) { sm.parentNode.removeChild(sm); } });");
  // 「図解で確かめる」→「図解にもどる」
  html = rep(html, '<a href="#zukai">図解で確かめる</a>', '<a href="#zukai">図解にもどる</a>');
  // 件数の文
  html = rep(html, "p.textContent = n > 0 ? (tot + '回中 ' + n + '回') : '';", "p.innerHTML = n > 0 ? ('<span class=\"oc-l\">前半の3問を解いた回</span><span class=\"oc-n\">' + n + '回</span><span class=\"oc-t\">／全' + tot + '回</span><span class=\"oc-bar\" aria-hidden=\"true\"><i style=\"width:' + Math.min(100, Math.round(n * 1000 / (tot || 1)) / 10) + '%\"></i></span>') : '';");
  // 次の回の行を出す・細い案内
  html = rep(html, "      oxDid.next = true; nx.hidden = false; oxCount();\n",
    "      oxDid.next = true; nx.hidden = false; oxCount();\n      var nr = document.getElementById('nextRow'); if (nr) { nr.hidden = false; }\n      var nl = document.getElementById('oxNextLink'); if (nl) { nl.hidden = false; }\n");
  html = rep(html, "      cardA.setAttribute('data-umami-event', 'ep-ox-text');\n      cardA.setAttribute('data-umami-event-score', oxResult.c + '/' + oxResult.t);\n      qs.appendChild(card);\n",
    "      var tn = document.createElement('div'); tn.className = 'tnote';\n"
    + `      tn.innerHTML = '<span class="tn-h">この回の図をすべて見たい方へ</span><span class="tn-b">やさしいテキスト（有料）に収録しています。</span><a href="/ep/1/text" data-umami-event="ep-ox-text" data-umami-event-ep="${n}" data-umami-event-score="' + oxResult.c + '/' + oxResult.t + '">第1回の見本を見る ›</a>';\n`
    + "      qs.appendChild(tn);\n"
    + "      var nx2 = document.getElementById('oxNext'); if (nx2) { nx2.hidden = false; oxCount(); }\n");
  return html;
}

export function kaizenIndex(html, n, ctx) {
  if (n === 1) return kaizenIndex1(html);
  html = patchIndex(html, n, ctx);
  if (ctx.kzText) {
    // やさしいテキストの改善版（ep-kaizen-text.mjs）を使う回：購入ずみの本文を text-view.kz で見せる。帯まわりの動き（KZ_JS）は window.__kzText が立つ回だけ
    const LOAD_OLD = "return Promise.all([loadCss('/ep/_shared/text-view.css'), loadScript('/ep/_shared/text-view.js')])";
    const LOAD_NEW = "window.__kzText = true; return Promise.all([loadCss('/ep/_shared/text-view.kz.css'), loadScript('/ep/_shared/text-view.kz.js')])";
    html = rep(html, LOAD_OLD, LOAD_NEW);
  }
  html = styleAdd(html, '<template id="nk-fig1">', figCssFor(n));
  html = narrowFigs(html)[0];
  html = ep2Chip(html);
  html = addHeadBody(html, PAGE_CSS + KK_CSS, KZ_JS);
  return html;
}

/* 第1回（登録なしでも全部開ける回）：言い方だけ。作りの直し（登録の箱・メニュー・過去問1選の見た目）は当てない */
export function kaizenIndex1(html) {
  html = rep(html, '<span class="nk">図解の続きと過去問1選は、</span>', '<span class="nk">過去問1選と図解の抜粋は、</span>');
  html = rep(html, '<span class="nk">図解の続きは、</span>', '<span class="nk">過去問1選と図解の抜粋は、</span>');
  html = rep(html, 'data-umami-event-pos="kakomon">LINEで受け取る</a>', 'data-umami-event-pos="kakomon">LINEで無料登録</a>');
  html = rep(html, 'data-umami-event-pos="kakomon">メールで受け取る</a>', 'data-umami-event-pos="kakomon">メールで無料登録</a>');
  html = rep(html, 'data-umami-event-pos="shita">LINEで受け取る</a>', 'data-umami-event-pos="shita">LINEで無料登録</a>');
  html = rep(html, 'data-umami-event-pos="shita">メールで受け取る</a>', 'data-umami-event-pos="shita">メールで無料登録</a>');
  return html;
}

/* ---------- tsuzuki.html（登録ずみの人に出る図解の続き＝抜粋） ---------- */
const GC = /<div class="gcard"><span class="gno">(\d+)<\/span><span class="gm"><span class="gt">(.*?)<\/span><span class="gn">.*?<\/span><\/span><\/span><\/div>\n?/gs;
/* base＝見本ページ（第1回）への道の頭。本番は https://takken.mimiobo.com、試し用は空（試し用の中の見本へ） */
export function kaizenTsuzuki(html, n, base = 'https://takken.mimiobo.com') {
  if (n === 1) return html;
  html = styleAdd(html, '<style data-nk="css">', figCssFor(n));
  html = kzRebuild(html);
  html = ep2Chip(html);
  if (n === 2) {
    const [h2, k] = narrowFigs(html);
    if (k !== 2) throw new Error('ep-kaizen: 第2回の無料の続きの図が2つでない ' + k);
    html = h2;
  }
  // 途中の点線の箱は出さず、並びの最後に細い1枚にまとめる
  const segs = html.split(/(?=<div data-slot="cards\d">)/);
  let lastCards = -1;
  segs.forEach((x, i) => { if (x.startsWith('<div data-slot="cards')) lastCards = i; });
  if (lastCards < 0) throw new Error('ep-kaizen: cards の枠が無い');
  const out = [];
  segs.forEach((s, si) => {
    if (s.startsWith('<div data-slot="cards')) {
      const has = (s.match(GC) || []).length > 0;
      if (has) {
        s = s.replace(GC, '');
        if (si !== lastCards) { out.push(s); return; }
        const k = s.lastIndexOf('</div>');
        const note = '<div class="gsum"><span><span class="nk">やさしいテキストには、</span><span class="nk">この回の図解がすべて載っています。</span></span>'
          + `<a href="${base}/ep/1/text" data-umami-event="ep-text" data-umami-event-ep="${n}">第1回の見本を見る ›</a></div>\n`;
        s = s.slice(0, k) + note + s.slice(k);
      }
    }
    out.push(s);
  });
  html = out.join('');
  if (html.includes('class="gcard"')) throw new Error('ep-kaizen: gcard が残った');
  return html;
}

/* ---------- line-full.js（過去問1選の動き） ---------- */
export function kaizenLineFullJs(js, n) {
  if (n === 1) return js;
  for (const [old, neu, cnt] of KK_JS_EDITS) js = rep(js, old, neu, cnt);
  return js;
}

/* 本番に書く前の、試し用の本文の言い方：index 側だけで足りる（やさしいテキストの本文は別） */
export const KAIZEN_VERSION = '2026-12-14';
