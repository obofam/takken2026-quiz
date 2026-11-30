'use strict';
// 売り場（/kounyu.html）への入口の出し分け（静的なページ）：scripts/uriba-switch.mjs。スイッチは scripts/ep-config.mjs の URIBA_OPEN。
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),prod=path.join(root,'..');
const lib=()=>import(require('node:url').pathToFileURL(path.join(root,'scripts/uriba-switch.mjs')).href);
const cfgOpen=/export const URIBA_OPEN = true;/.test(fs.readFileSync(path.join(root,'scripts/ep-config.mjs'),'utf8'));
const plain=h=>h.replace(/<[^>]+>/g,'').replace(/\s+/g,'');

test('uriba-switch: 本番の静的ページ（ロードマップ・2027pass・kyozai）は、スイッチ（URIBA_OPEN）どおりの形になっている',async()=>{
  const u=await lib();
  for(const [rel,names] of Object.entries(u.PAGES)){
    const cur=fs.readFileSync(path.join(prod,rel),'utf8');
    assert.equal(u.applyUriba(cur,names),cur,rel+'：スイッチと違う。node scripts/sync-prod.mjs で書き直す');
    assert.equal(/kounyu/.test(cur),cfgOpen,rel);
    for(const n of names){assert.equal((cur.match(new RegExp('<!--uriba:'+n+'-->','g'))||[]).length,1,n);assert.equal((cur.match(new RegExp('<!--/uriba:'+n+'-->','g'))||[]).length,1,n);}
  }
});
test('uriba-switch: off は入口を付ける前の文（予定・準備中が残る）／on は「予定」「準備中」が外れ、売り場へのリンクがある。値段の数字・矢印・絵文字は無い',async()=>{
  const u=await lib();
  const get=(rel,open)=>u.applyUriba(fs.readFileSync(path.join(prod,rel),'utf8'),u.PAGES[rel],open);
  const road0=get('roadmap/index.html',false),road1=get('roadmap/index.html',true);
  assert.match(road0,/やさしいテキスト（予定）/);assert.match(road0,/テキストを準備中です。/);assert.match(road0,/有料・<\/span><span class="nb">準備中/);assert.doesNotMatch(road0,/kounyu/);
  assert.doesNotMatch(road1,/やさしいテキスト（予定）|テキストを準備中です|有料・<\/span><span class="nb">準備中/);
  assert.match(road1,/href="\/ep\/1\/text"[^>]*>見本はこちら<\/a>/);assert.match(road1,/href="\/kounyu\.html"[^>]*>購入する<\/a>/);
  const pass0=get('2027pass.html',false),pass1=get('2027pass.html',true);
  assert.match(pass0,/値段は準備中です。/);assert.doesNotMatch(pass1,/値段は準備中です。/);assert.match(pass1,/href="https:\/\/takken\.mimiobo\.com\/kounyu\.html"/);
  const ky0=get('kyozai.html',false),ky1=get('kyozai.html',true);
  assert.doesNotMatch(ky0,/kounyu|id="card-text"/);assert.match(ky0,/<dd>すべてnoteでの販売です。<\/dd>/);
  assert.match(ky1,/<article class="card" id="card-text">[\s\S]*?<a class="btn" href="https:\/\/takken\.mimiobo\.com\/kounyu\.html"/);assert.doesNotMatch(ky1,/すべてnoteでの販売です/);
  // 入れ替えた所だけの文（on）に、値段・日付・矢印・絵文字を入れない
  for(const [name,r] of Object.entries(u.REGIONS)){
    const t=plain(r.on.replace(/ data-umami-event="[^"]*"/g,'').replace(/ href="[^"]*"/g,'').replace(/ style="[^"]*"/g,''));
    assert.doesNotMatch(t,/円|[0-9０-９][0-9０-９,，]|[0-9０-９]+[月日]|[→▼⇒]|[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u,name);
  }
});
test('uriba-switch: 印は1組ずつ。印が無い・重なるときは書き換えずに失敗する',async()=>{
  const u=await lib();
  assert.throws(()=>u.applyUriba('<p>x</p>',['pass-note'],true),/1組に決まらない/);
  assert.throws(()=>u.applyUriba('<!--uriba:pass-note-->a<!--/uriba:pass-note--><!--uriba:pass-note-->b<!--/uriba:pass-note-->',['pass-note'],true),/1組に決まらない/);
});
