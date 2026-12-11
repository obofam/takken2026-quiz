'use strict';
// 予告ページ（材料がまだ無い回）の言い方と、YouTube用の短い住所の転送（Kei 11/20）。
// ・YouTube講義を出す回（FREE_EARLY_EPS）は「図解と○×3問は準備中」→「音声の配信日」→「登録すると届く」の順。34〜36回（講義なし）は今までの言い方。
// ・/ep/N/yt・/ep/N/ytpin・/roadmap/yt は、既存の汎用の転送（utm_source=stf）より先に書かれていて、目印つきの住所へ行く。
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),prod=path.join(root,'..');
const read=p=>fs.readFileSync(p,'utf8');

test('yokoku page: YouTube episode says 準備中 first, then the audio date; non-YouTube episode keeps the old wording',()=>{
  for (const n of [13, 33, 41]) {
    const h=read(path.join(prod,'ep',String(n),'index.html'));
    const before=h.split('<div class="box before-only">')[1].split('</div>')[0];
    assert.match(before,/準備中です。/,`ep ${n}`);
    assert.ok(before.indexOf('準備中')<before.indexOf('音声は、'),`ep ${n}: 準備中 comes first`);
    assert.ok(before.includes('音声は、'),`ep ${n}: audio date`);
    assert.doesNotMatch(before,/LINEかメールに登録すると/,`ep ${n}: state box has no signup text`);
  }
  for (const n of [34, 35, 36]) {
    const h=read(path.join(prod,'ep',String(n),'index.html'));
    const before=h.split('<div class="box before-only">')[1].split('</div>')[0];
    assert.doesNotMatch(before,/準備中/,`ep ${n}`);
    assert.doesNotMatch(before,/音声は、/,`ep ${n}`);
  }
});

test('vercel.json: yt / ytpin / roadmap yt rules come before the generic mark rules and keep the utm values',()=>{
  const r=JSON.parse(read(path.join(prod,'vercel.json'))).redirects;
  const find=s=>r.findIndex(x=>x.source===s);
  const iYt=find('/ep/:n([0-9]+)/yt'),iPin=find('/ep/:n([0-9]+)/ytpin'),iRm=find('/roadmap/yt');
  const iGen=r.findIndex(x=>/^\/ep\/:n\(\[0-9\]\+\)\/:mark/.test(x.source)),iGenRm=r.findIndex(x=>/^\/roadmap\/:mark/.test(x.source));
  assert.ok(iYt>=0&&iPin>=0&&iRm>=0);
  assert.ok(iYt<iGen&&iPin<iGen&&iRm<iGenRm);
  assert.equal(r[iYt].destination,'/ep/:n?utm_source=youtube&utm_medium=lecture');
  assert.equal(r[iPin].destination,'/ep/:n?utm_source=youtube&utm_medium=pin');
  assert.equal(r[iRm].destination,'/roadmap?utm_source=youtube&utm_medium=lecture');
});

test('umami-ctx: utm_source=youtube is its own entrance (youtube), mark lecture / pin',()=>{
  const code=read(path.join(prod,'ep','_shared','umami-ctx.js'));
  assert.match(code,/us === 'youtube'/);
  assert.match(code,/youtube: 1/);
});

test('exits (Kei 11/20): yokoku pages and the pre-date view of early episodes carry LINE / mail / ep1 / roadmap; ep 1 and the open view get nothing added',()=>{
  const LINE='href="https://lin.ee/q7FbZoo"',MAIL='href="https://mimiobo.substack.com/subscribe"',TO1='<a href="/ep/1" data-umami-event="ep-to1"';
  for (const n of [13, 34, 41]) {
    const h=read(path.join(prod,'ep',String(n),'index.html'));
    for (const cls of ['before-only','after-only']) {
      const boxes=h.split(`<div class="box ${cls}">`).slice(1).map(x=>x.split('\n  </div>')[0]);
      assert.equal(boxes.length,2,`ep ${n} ${cls}: state box + signup box`);
      const reg=boxes[1];
      assert.ok(reg.includes(LINE)&&reg.includes(MAIL)&&reg.includes('LINEかメールに登録すると'),`ep ${n} ${cls}`);
      assert.match(reg,/data-umami-event="ep-mail"/);
      assert.ok(!reg.includes(TO1)&&!boxes[0].includes(TO1),`ep ${n} ${cls}: ep-to1 is outside the boxes`);
    }
    assert.equal(h.split(TO1).length-1,1,`ep ${n}: one link to /ep/1`);
    assert.ok(h.indexOf(TO1)<h.indexOf(LINE),`ep ${n}: ep-to1 before the LINE button`);
    assert.ok(h.includes('<p class="now">いま試せるもの</p>')&&h.includes('<a class="prow" href="/ichimon" data-umami-event="ep-ichimon"'),`ep ${n}: now section + ichimon`);
    assert.doesNotMatch(h,/第1回の「図解と3問」（見本）を見る/);
    assert.match(h,/href="\/roadmap"/);
    assert.doesNotMatch(h,/kounyu/);
  }
  for (const n of [2, 5, 9]) {
    for (const base of [prod,path.join(prod,'liff-test')]) {
      const h=read(path.join(base,'ep',String(n),'index.html'));
      assert.equal(h.split(TO1).length-1,1,`ep ${n}`);
      assert.match(h,/\.early-to1\{display:none\}/);
      assert.match(h,/\.ep-early \.early-to1\{display:block/);
      assert.ok(h.indexOf('class="early-to1"')>h.indexOf('class="line-card only-a"'),'ep-to1 sits in the LINE/mail card');
    }
  }
  for (const f of [path.join(prod,'ep/1/index.html'),path.join(root,'ep/1/index.html')]) {
    const h=read(f);
    assert.doesNotMatch(h,/early-to1|ep-to1/);
  }
});
