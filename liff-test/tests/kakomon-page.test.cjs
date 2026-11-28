'use strict';
// 過去問まとめページ（/kakomon）：作り方・試し用と本番の違い・色の使い方・記録の書き方。
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
let mod;
const load = async () => (mod = mod || (await import(require('node:url').pathToFileURL(path.join(root, 'scripts', 'build-kakomon.mjs')).href)));
const release = JSON.parse(fs.readFileSync(path.join(root, 'ep-release.json'), 'utf8'));
const dataOf = html => JSON.parse(/var DATA = (\{.*\});\n/.exec(html)[1]);

test('kakomon: build works, 第1〜12回の問題・全選択肢・正解番号が JSON に入る', async () => {
  const { buildKakomon } = await load();
  const { html, eps } = buildKakomon({ prod: false });
  const d = dataOf(html);
  const ns = d.eps.map(e => e.n);
  for (let n = 1; n <= 12; n++) assert.ok(ns.includes(n), `第${n}回が入っている`);
  for (const e of d.eps) {
    assert.ok(e.kk.stem && e.kk.items.length >= 2 && e.kk.items.every(i => i.t));
    assert.ok(Number.isInteger(e.kk.answer) && e.kk.answer >= 1 && e.kk.answer <= e.kk.buttons.length);
    assert.equal(e.kk.lines.length, e.kk.items.length);
    assert.match(e.label, /\S/);
  }
  assert.equal(d.parts.length, 5);
  assert.equal(eps.length, d.eps.length);
  assert.ok(html.includes('これまでの過去問') && html.includes('図解と3問で出た過去問を、まとめて解き直せます。'));
  assert.ok(html.includes('全41回の放送にあわせて、1問ずつ増えていきます。') && html.includes('href="/roadmap"'));
  assert.ok(html.includes('第2回からは、LINEかメールの登録（無料）で解けます。'));
});

test('kakomon: 朱入れが入る（第1回の拘禁刑）', async () => {
  const { buildKakomon } = await load();
  const d = dataOf(buildKakomon({ prod: false }).html);
  const e1 = d.eps.find(e => e.n === 1);
  assert.ok(e1.kk.items.some(i => i.r && i.r.some(a => a.mark === '拘禁刑')));
});

test('kakomon: 本番の型は ep-release の prod の回だけ・本番の LIFF ID・Umami 入り・試し用の仕掛け無し', async () => {
  const { buildKakomon } = await load();
  const cfg = await import(require('node:url').pathToFileURL(path.join(root, 'scripts', 'ep-config.mjs')).href);
  const p = buildKakomon({ prod: true });
  assert.deepEqual(dataOf(p.html).eps.map(e => e.n), release.prod);
  assert.ok(p.html.includes(cfg.LIFF_ID.prod) && !p.html.includes(cfg.LIFF_ID.test));
  assert.ok(p.html.includes('cloud.umami.is/script.js'));
  assert.ok(p.html.includes('/login?next=/kakomon'));
  for (const w of ["qs.get('today')", 'mihon = qs', "qs.get('demo')", 'TEST_START']) assert.ok(!p.html.includes(w), '本番に ' + w + ' が無い');
  const t = buildKakomon({ prod: false });
  assert.ok(t.html.includes("qs.get('today')") && t.html.includes("qs.get('mihon')") && t.html.includes("qs.get('demo')"));
  assert.ok(t.html.includes(cfg.LIFF_ID.test) && !t.html.includes('cloud.umami.is'));
  assert.ok(dataOf(t.html).eps.length >= p.eps.length);
});

test('kakomon: インラインの JS は文法が通り、記録は ep と同じ書き方（takken2027-kako 上書き＋TakkenProgress.set）', async () => {
  const { buildKakomon } = await load();
  for (const prod of [false, true]) {
    const h = buildKakomon({ prod }).html;
    const m = h.match(/<script>([\s\S]*?)<\/script>\s*<\/body>/);
    assert.doesNotThrow(() => new Function(m[1]));
    assert.ok(h.includes("'takken2027-kako'") && h.includes("TakkenProgress.set('kako', String(n), v)"));
    assert.ok(h.includes('"/progress-sync.js"') || h.includes("'/progress-sync.js'"));
    assert.match(h, /TakkenProgress\.init\(\{liffId: LIFF_ID, cookieHint: true, onChange: onSync\}\)/);
    assert.ok(h.includes('takken2027-mail') && h.includes('OPEN_ALL'));
    assert.ok(h.includes('takken2027-kakomon-last') && h.includes('random') && h.includes('#ep-'));
  }
});

test('kakomon: ライムは正解・済みの状態だけ（不正解・まだには使わない）', async () => {
  const { buildKakomon } = await load();
  const css = buildKakomon({ prod: false }).html.match(/<style>([\s\S]*?)<\/style>/)[1].replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = css.split('}').map(r => r.trim()).filter(Boolean);
  for (const r of rules) {
    if (!/lime/.test(r.replace(/--lime[-a-z]*:\s*#[0-9A-Fa-f]+;?/g, ''))) continue;
    const sel = r.split('{')[0].trim();
    if (sel === ':root') continue;
    assert.ok(/\.st1|\.qres\.ok/.test(sel), 'ライムの規則は正解の印・正解の結果だけ：' + sel);
  }
  assert.ok(!/\.st2[^{}]*\{[^}]*(lime|red|#f00|#e5|#d00)/i.test(css), '不正解の印にライム・赤を使わない');
  assert.ok(!/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(buildKakomon({ prod: false }).html.replace(/<script>[\s\S]*?<\/script>/, '')), '絵文字なし');
});

test('kakomon: 漏れの番人は、朱入れの語が本文に1回でなければ止まる', async () => {
  const { collectEps, verifyEps, loadRoadmap } = await load();
  const bad = { 2: { 1: [{ mark: '存在しない語' }] } };
  assert.throws(() => collectEps({ only: [2], shuireData: bad }), /ちょうど1回|回/);
  const eps = collectEps({ only: [2] });
  eps[0].kk.stem = '';
  assert.throws(() => verifyEps(eps), /問題文/);
  assert.ok(loadRoadmap().eps.length >= 41);
});
