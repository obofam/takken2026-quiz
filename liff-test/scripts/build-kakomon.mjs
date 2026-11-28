// 過去問まとめページ（/kakomon）を作る。
// 使い方：node scripts/build-kakomon.mjs          → 試し用 liff-test/kakomon/index.html（材料のある回を全部。?today=・?mihon=・?demo= あり）
//         node scripts/build-kakomon.mjs --prod   → 本番 7_クイズと進捗トラッカー/kakomon/index.html（ep-release.json の prod の回だけ・本番の LIFF ID・Umami 入り・?today 等なし）
// 材料（読むだけ）：6_有料PDF/やさしいテキスト_2027/第NN回_流し込み材料.json の kakomon／liff-test/ep-kakomon-shuire.json／roadmap/index.html の EPS・PARTS。
// 型：liff-test/templates/kakomon-index.html。過去問を解く部分は templates/ep-line-full.js と同じ動き。
// 漏れの番人：各回で、問題文・全部の選択肢がページの JSON に入っていること、正解番号があること、朱入れの語が選択肢の本文にちょうど1回あることを確かめ、違えば止める。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as CFG from './ep-config.mjs';
import { TEST_ROOT, PROD_ROOT, MATERIAL, shuireFor, loadShuire, readRelease } from './build-ep.mjs'; // shuireFor＝build-ep.mjs の朱入れの読み方そのまま（検査込み）

const readText = p => fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
const readJson = p => JSON.parse(readText(p));
const pad2 = n => String(n).padStart(2, '0');

/* 下の kakomonJs は build-ep.mjs の kakomonJs()（595行あたり）と同じ変換を写したもの（export されていないため） */
const kakomonJs = (k, shuire) => {
  const items = k.items.map(it => (shuire && shuire[it.m] ? { m: it.m, t: it.t, ok: !!it.ok, r: shuire[it.m] } : { m: it.m, t: it.t, ok: !!it.ok }));
  const lines = k.items.map(it => ({ m: it.m, t: (it.ok ? '正しい。' : '誤り。') + it.why }));
  const buttons = k.buttons || (k.kosu ? ['1 一つ', '2 二つ', '3 三つ', '4 四つ'] : ['1', '2', '3', '4']);
  const out = { year: k.year, no: k.no, revised: !!k.revised, stem: k.stem, items, buttons, answer: k.answer, lines, onair: k.onair };
  let tail = k.tail;
  if (!tail && k.kosu) {
    const n = k.items.filter(it => it.ok).length;
    tail = `正しいものは ${k.items.filter(it => it.ok).map(it => it.m).join('・')} の${'〇一二三四'[n]}つ。`;
  }
  if (tail) out.tail = tail;
  return out;
};

/* ロードマップの EPS（回番号・配信日・題・分野）と PARTS */
export function loadRoadmap(file = path.join(PROD_ROOT, 'roadmap', 'index.html')) {
  const h = readText(file);
  const grab = name => {
    const m = new RegExp('var ' + name + ' = (\\[.*\\]);').exec(h);
    if (!m) throw new Error('roadmap/index.html に var ' + name + ' が見つからない');
    return JSON.parse(m[1]);
  };
  return { eps: grab('EPS').filter(e => e.kind === '本編' && e.n > 0), parts: grab('PARTS').map(p => p[0]) };
}

const dateNum = s => {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s);
  if (!m) throw new Error('配信日の形が違う: ' + s);
  return +m[1] * 10000 + +m[2] * 100 + +m[3];
};

/* 材料のある回を集める。only（回番号の配列）があればその回だけ */
export function collectEps({ only, material = MATERIAL, roadmap = loadRoadmap(), shuireData = loadShuire() } = {}) {
  const eps = [];
  for (let n = 1; n <= CFG.TOTAL_EPS; n++) {
    if (only && !only.includes(n)) continue;
    const f = path.join(material, `第${pad2(n)}回_流し込み材料.json`);
    if (!fs.existsSync(f)) continue;
    const k = readJson(f).kakomon;
    if (!k) continue;
    const r = roadmap.eps.find(e => e.n === n);
    if (!r) throw new Error(`第${n}回：ロードマップの EPS に無い`);
    const label = r.title.includes('──') ? r.title.split('──').slice(1).join('──').trim() : r.title;
    eps.push({ n, d: dateNum(r.d), label, part: r.part, kk: kakomonJs(k, shuireFor(n, k, shuireData)) });
  }
  return eps;
}

/* 漏れの番人：作った回の中身を材料と突き合わせる */
export function verifyEps(eps, material = MATERIAL, shuireData = loadShuire()) {
  for (const e of eps) {
    const ctx = `第${e.n}回`;
    const src = readJson(path.join(material, `第${pad2(e.n)}回_流し込み材料.json`)).kakomon;
    const k = e.kk;
    if (!k.stem || k.stem !== src.stem) throw new Error(ctx + '：問題文が入っていない');
    if (!k.items.length || k.items.length !== src.items.length) throw new Error(ctx + '：選択肢の数が材料と違う');
    src.items.forEach((s, i) => {
      if (k.items[i].m !== s.m || k.items[i].t !== s.t || !k.items[i].t) throw new Error(`${ctx}：選択肢 ${s.m} の本文が入っていない`);
      if (!k.lines[i] || !k.lines[i].t.startsWith(s.ok ? '正しい。' : '誤り。')) throw new Error(`${ctx}：選択肢 ${s.m} の解説が入っていない`);
    });
    if (!Number.isInteger(k.answer) || k.answer < 1 || k.answer > k.buttons.length) throw new Error(ctx + '：正解番号が無い・範囲外');
    if (!k.year || !k.no) throw new Error(ctx + '：出典（年・問）が無い');
    const d = shuireData[String(e.n)];
    if (d) {
      for (const [no, arr] of Object.entries(d)) {
        const it = k.items.find(x => x.m === no);
        for (const a of arr) {
          const w = a.mark || a.del;
          if (it.t.split(w).length - 1 !== 1) throw new Error(`${ctx}：朱入れの語「${w}」が選択肢 ${no} の本文にちょうど1回ではない`);
        }
        if (!it.r) throw new Error(`${ctx}：選択肢 ${no} の朱入れがページに入っていない`);
      }
    }
  }
}

const jsJson = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const TEST_ONLY_JS = `
  /*TEST_START*/
  /* 試し用だけ：?mihon=touroku で登録者として表示／?today=YYYY-MM-DD で日付を上書き／?demo=1 で仮の記録（端末に何も無いときだけ） */
  mihon = qs.get('mihon');
  var tm = /^(\\d{4})-(\\d\\d)-(\\d\\d)$/.exec(qs.get('today') || '');
  if (tm) { forcedToday = +tm[1] * 10000 + +tm[2] * 100 + +tm[3]; }
  if (qs.get('demo') === '1' && !Object.keys(readKako()).length) { try { localStorage.setItem(K_KAKO, JSON.stringify({'1': 1, '2': 2, '3': 1, '4': 2, '6': 1})); } catch (_) {} }
  /*TEST_END*/`;

/* 1ページぶんを組む（書かない）。{ html, eps } */
export function buildKakomon({ prod = false, release = readRelease(), material = MATERIAL, roadmap = loadRoadmap(), shuireData = loadShuire(), templateFile = path.join(TEST_ROOT, 'templates', 'kakomon-index.html') } = {}) {
  const eps = collectEps({ only: prod ? release.prod : undefined, material, roadmap, shuireData });
  if (!eps.length) throw new Error('過去問の材料のある回が1つも無い');
  verifyEps(eps, material, shuireData);
  const data = { eps, parts: roadmap.parts };
  let html = readText(templateFile);
  const fill = {
    UMAMI: prod ? CFG.UMAMI_SCRIPT : '',
    LOGIN_HREF: prod ? '/login?next=/kakomon' : '/account.html',
    TOTAL_EPS: String(CFG.TOTAL_EPS),
    DATA: jsJson(data),
    LIFF_ID: prod ? CFG.LIFF_ID.prod : CFG.LIFF_ID.test,
    OPEN_ALL: CFG.OPEN_ALL_EPS.includes(1) ? 'true' : 'false',
    TEST_ONLY: prod ? '' : TEST_ONLY_JS,
  };
  for (const [k, v] of Object.entries(fill)) html = html.split(`{{${k}}}`).join(v);
  const left = /\{\{[A-Z_]+\}\}/.exec(html);
  if (left) throw new Error('差し込みの残り: ' + left[0]);
  /* 読み戻し：ページの JSON が作ったとおりか */
  const m = /var DATA = (\{.*\});\n/.exec(html);
  if (!m) throw new Error('ページの DATA が見つからない');
  if (JSON.stringify(JSON.parse(m[1])) !== JSON.stringify(data)) throw new Error('ページの DATA が作ったものと違う');
  return { html, eps };
}

export function main(argv) {
  const prod = argv.includes('--prod');
  const { html, eps } = buildKakomon({ prod });
  const out = path.join(prod ? PROD_ROOT : TEST_ROOT, 'kakomon', 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`${prod ? '本番' : '試し用'}：${out}（第${eps.map(e => e.n).join('・')}回の ${eps.length} 問）`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
