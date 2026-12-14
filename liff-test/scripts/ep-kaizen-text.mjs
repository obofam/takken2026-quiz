// やさしいテキスト（購入ずみの本文・見本ページ・text-view の部品）の改善版を、build の出力に当てる。build-ep.mjs が呼ぶ。
// 元は 6_有料PDF/2027教材ページ_試作/_作業/kaizen_ep.py（試作のパッチ。--shisaku）。2026-12-14 に作り元へ移した。置き換えの記録は ep-kaizen-text-data.mjs。
// 当てる回は、直しが定義されている回だけ（KAIZEN_TEXT_EPS＝第2回・第11回。見本＝第1回のテキスト）。ほかの回の本文・画面は1バイトも変えない。
// 文章・数字・語は変えない：隠す語（赤シートの札）の印・並び・たたむ動き・図の見た目だけ。
import fs from 'node:fs';
import { CSS, BUYER_CSS, SAMPLE_FIG, OPS_SAMPLE, OPS_SHEET, OPS_VIEWCSS } from './ep-kaizen-text-data.mjs';
import { KZ_JS } from './ep-kaizen-css.mjs';
import { KK_JS_EDITS } from './ep-kaizen-kk.mjs';
import { rep, rex, kzRebuild, ep2Chip, narrowFigs, styleAdd, OPS_FILE } from './ep-kaizen.mjs';

export const KAIZEN_TEXT_EPS = [2, 11];
/* 第2回・第11回の本文の置き換えは、有料の本文の断片を含むので公開リポジトリに置かない。材料の置き場（build-ep.mjs の MATERIAL と同じ）の _改善版 から読む */
let _ops;
function opsFor(ep) {
  if (!_ops) {
    if (!fs.existsSync(OPS_FILE)) throw new Error('第2回・第11回の改善版の置き換えの記録が見つからない（有料の本文の断片を含むのでリポジトリの外に置いてある）: ' + OPS_FILE);
    _ops = JSON.parse(fs.readFileSync(OPS_FILE, 'utf8'));
  }
  const o = _ops['OPS_T' + ep];
  if (!o) throw new Error('置き換えの記録に OPS_T' + ep + ' が無い: ' + OPS_FILE);
  return o;
}
const TIERS_RE = /  <section class="tiers".*?<\/section>\n\n/s;
const NWR = /(税込\d[\d,]*万(?:\d[\d,]*千?)?円|\d[\d,]*万(?:\d[\d,]*千?)?円?|\d[\d,]*千円|\d[\d,]*(?:か月|ヶ月|週間|日間|年間|か所|倍|円|％|%|年|日|人|社|回|問|分))/;
/* 見本ページは text-view を直接使うので、帯まわりの動きは常に動かす（回のページ側では window.__kzText が立つ回だけ） */
const KZ_JS_ALWAYS = KZ_JS.replace('if (window.__kzText) { fixPoint(); pdfExtras(); mergeBar(); fixCnt(); }', 'fixPoint(); pdfExtras(); mergeBar(); fixCnt();');
const len = s => [...s].length;

/* 今回の数字：値の列が長い行（10字以上）は、上＝値・下＝説明の縦2段に／数字＋単位は行をまたがない */
function markLong(html) {
  html = html.replace(/<div class="nr">(<span class="nv rs"[^>]*data-hint="([^"]*)"[^>]*>)(.*?)<\/span>/gs, (m, a, hint, c) => {
    const txt = c.replace(/<[^>]*>/g, '');
    const cls = Math.max(len(txt), len(hint)) > 9 ? 'nr nr-long' : 'nr';
    return `<div class="${cls}">${a}${c}</span>`;
  });
  return html.replace(/<span class="nk">([^<]*)<\/span>(?=<\/div>)/gs, (m, t) => {
    if (t.includes('<')) return m;
    return '<span class="nk">' + t.replace(new RegExp(NWR.source, 'g'), x => '<span style="white-space:nowrap">' + x + '</span>') + '</span>';
  });
}

/* 第1回（見本）：図7の時系列と図8の欠格の役員 */
function narrowFigsEp1(html) {
  let n = 0;
  html = html.replace(/<svg viewBox="0 0 430 126" role="img" aria-label="(聴聞の公示から処分までの間に[^"]*)">.*?<\/svg>/gs, (m, label) => { n += 1; return SAMPLE_FIG.FIG7_NEW.replace('%s', () => label); });
  const k = html.split(SAMPLE_FIG.KEKKAKU_OLD).length - 1;
  html = html.split(SAMPLE_FIG.KEKKAKU_OLD).join(SAMPLE_FIG.KEKKAKU_NEW);
  return [html, n + k];
}
const kkJs = html => { for (const [o, n, c] of KK_JS_EDITS) html = rep(html, o, n, c); return html; };
const sheetJs = html => { for (const op of OPS_SHEET) html = rep(html, op.o, op.n, op.c); return html; };
const expand = (tmpl, m) => tmpl.replace(/\\(\d)/g, (x, d) => m[+d]);

function runOps(html, ops, ctx = {}) {
  let tiers = ctx.tiers;
  for (const op of ops) {
    switch (op.t) {
      case 'rep': html = rep(html, op.o, op.n, op.c); break;
      case 'rex': html = rex(html, new RegExp(op.p, 's'), (...m) => expand(op.n, m)); break;
      case 'rexf10': html = rex(html, new RegExp(op.p, 's'), m => m.split('data-hint="公告が要る／公告は不要"').join('data-hint="要る／不要"')); break;
      case 'tiers_rep': tiers = rep(tiers, op.o, op.n, op.c); break;
      case 'tiers_insert': html = rep(html, op.o, tiers + op.buy + op.o); break;
      case 'fn':
        if (op.k === 'mark_long') html = markLong(html);
        else if (op.k === 'kz_rebuild') html = kzRebuild(html);
        else if (op.k === 'ep2_chip') html = ep2Chip(html);
        else if (op.k === 'narrow') { const [h, k] = narrowFigs(html, true); if (k !== 3) throw new Error('ep-kaizen-text: 第2回の本文の図が3つでない ' + k); html = h; }
        else if (op.k === 'narrow1') { const [h, k] = narrowFigsEp1(html); if (k !== 2) throw new Error('ep-kaizen-text: 見本の図7・図8が2つでない ' + k); html = h; }
        else if (op.k === 'kk') html = kkJs(html);
        else if (op.k === 'sheet') html = sheetJs(html);
        else if (op.k === 'style') html = styleAdd(html, op.m, CSS[op.css]);
        else if (op.k === 'head') { html = rep(html, '</head>', '<style id="kaizen">' + CSS[op.css] + '</style>\n</head>'); html = rep(html, '</body>', '<script id="kaizen">\n' + KZ_JS_ALWAYS + '\n</script>\n</body>'); }
        else throw new Error('ep-kaizen-text: 知らない処理 ' + op.k);
        break;
      default: throw new Error('ep-kaizen-text: 知らない記録 ' + op.t);
    }
  }
  return html;
}

/* 購入ずみの本文（api/_ep-text/epN.js の中身）。定義の無い回はそのまま返す */
export function kaizenTextBody(html, ep) {
  return KAIZEN_TEXT_EPS.includes(ep) ? runOps(html, opsFor(ep)) : html;
}

/* 見本ページ（ep/1/text/index.html） */
export function kaizenSample(html) {
  const m = TIERS_RE.exec(html);
  if (!m) throw new Error('ep-kaizen-text: 見本の表が見つからない');
  const tiers = m[0];
  html = html.split(tiers).join('');
  return runOps(html, OPS_SAMPLE, { tiers });
}

/* text-view の共有の部品（kz 版）：本体は変えず、別名で書く */
export function kaizenViewCss(css) {
  for (const op of OPS_VIEWCSS) css = rep(css, op.o, op.n, op.c);
  return css + BUYER_CSS;
}
export function kaizenViewJs(js) { return sheetJs(js); }
