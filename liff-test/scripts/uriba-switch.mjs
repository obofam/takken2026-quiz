// 売り場への入口の出し分け（静的なページ用）。スイッチは ep-config.mjs の URIBA_OPEN（1か所）。
// 対象：roadmap/index.html・2027pass.html・kyozai.html（build を通らない、リポジトリ直下のページ）。
// ページの中に <!--uriba:名前-->…<!--/uriba:名前--> の印があり、その間の文を、スイッチに合わせて下の表の off／on に書き換える。
// 書き換えは sync-prod.mjs が行う（node scripts/sync-prod.mjs。--check でずれの確認）。off の文は、入口を付ける前のページの文そのまま。
// 入口には値段の数字・日付を書かない（売り場側で出す）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { URIBA_OPEN, URIBA_PATH } from './ep-config.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const prod = path.resolve(here, '..', '..');
const BUY = 'https://takken.mimiobo.com' + URIBA_PATH;

export const REGIONS = {
  'road-text': {
    off: '<li><b><span class="nb">やさしいテキスト（予定）</span></b><span><span class="nb">聴きながら見て、</span><span class="nb">覚えるべき数字も確認できる。</span><span class="nb">理解を深めるための</span><span class="nb">テキストを準備中です。</span><a href="/ep/1/text" data-umami-event="roadmap-text-sample">見本はこちら</a></span></li>',
    on: `<li><b><span class="nb">やさしいテキスト</span></b><span><span class="nb">聴きながら見て、</span><span class="nb">覚えるべき数字も確認できる。</span><span class="nb">理解を深めるためのテキストです。</span><a href="/ep/1/text" data-umami-event="roadmap-text-sample">見本はこちら</a><span class="nb">　</span><a href="${URIBA_PATH}" data-umami-event="roadmap-text-buy">購入する</a></span></li>`,
  },
  'road-thead': {
    off: '<small><span class="nb">有料・</span><span class="nb">準備中</span></small>',
    on: '<small><span class="nb">有料</span></small>',
  },
  'pass-note': {
    off: '<p class="pills-note">値段は準備中です。始まるときに、LINEとメールでお知らせします。</p>',
    on: `<p class="pills-note">やさしいテキストは、売り場で購入できます。ほかの値段は、始まるときに、LINEとメールでお知らせします。</p>\n      <p style="text-align:center;margin-top:14px"><a class="btn-outline" href="${BUY}" data-umami-event="pass2027_kounyu_click">やさしいテキストの売り場</a></p>`,
  },
  'kyozai-faq': {
    off: '<dd>すべてnoteでの販売です。</dd>',
    on: '<dd>noteと、やさしいテキストの売り場でできます。</dd>',
  },
  'kyozai-text': {
    off: '',
    on: `\n<!-- やさしいテキスト（売り場 ${URIBA_PATH}） -->\n<article class="card" id="card-text">\n  <span class="over">TEXT</span>\n  <h2>やさしいテキスト</h2>\n  <p class="for">放送を聴きながら、見て確かめたい方へ</p>\n  <p class="desc">図をすべて・今回の数字・赤シートつき。放送に合わせて、毎週増えていきます。</p>\n  <a class="btn" href="${BUY}" data-umami-event="kyozai_cta_text">購入する（売り場へ）</a>\n  <p class="center" style="margin:12px 0 0"><a class="tlink" href="/ep/1/text" data-umami-event="kyozai_text_sample">第1回の見本を見る</a></p>\n</article>\n`,
  },
};

// どのページにどの印があるか（リポジトリ直下からの道）
export const PAGES = {
  'roadmap/index.html': ['road-text', 'road-thead'],
  '2027pass.html': ['pass-note'],
  'kyozai.html': ['kyozai-text', 'kyozai-faq'],
};

export function applyUriba(html, names, open = URIBA_OPEN) {
  let out = html;
  for (const name of names) {
    const open1 = `<!--uriba:${name}-->`, close1 = `<!--/uriba:${name}-->`;
    const i = out.indexOf(open1), j = out.indexOf(close1);
    if (i < 0 || j < i || out.indexOf(open1, i + 1) >= 0) throw new Error(`uriba-switch: 印 ${name} が1組に決まらない`);
    out = out.slice(0, i + open1.length) + (open ? REGIONS[name].on : REGIONS[name].off) + out.slice(j);
  }
  return out;
}

// sync-prod.mjs 用：{ 絶対パス → 書き換え後の全文 }
export function expectedStatic(open = URIBA_OPEN) {
  const m = new Map();
  for (const [rel, names] of Object.entries(PAGES)) {
    const file = path.join(prod, rel);
    m.set(file, applyUriba(fs.readFileSync(file, 'utf8'), names, open));
  }
  return m;
}
