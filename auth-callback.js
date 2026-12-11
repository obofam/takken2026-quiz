'use strict';
// メールのログインの戻り先。リンクの中の確認用の値をサーバーに渡し、成功なら学習ロードマップへ、失敗なら /login?auth=<結果> へ。
(async()=>{
  let fragment=new URLSearchParams(location.hash.slice(1));
  // 戻り先はメールのリンクのクエリ（?next=）から。replaceState で消える前に読む
  const queryNext=new URLSearchParams(location.search).get('next');
  const tokenHash=fragment.get('token_hash'),accessToken=fragment.get('access_token');
  // 既定のメール文面には refresh token も入っている。保持も使用もしない。
  fragment=null;
  history.replaceState(null,'',location.pathname);
  let result='invalid_token';
  try{
    if(Boolean(tokenHash)!==Boolean(accessToken)){
      const response=await fetch('/api/email-verify',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify(accessToken?{accessToken}:{tokenHash}),signal:AbortSignal.timeout(15000)});
      result=response.ok?'ok':'failed';
    }
  }catch{result='unavailable';}
  // ログインできたら、このブラウザに印を残す（記録の同期が、ログインしていない人に問い合わせないための印。中身は入れない）
  try{if(result==='ok')localStorage.setItem('takken2027-login-hint','1');}catch{}
  // 戻り先（/ep/数字・/roadmap・/kounyu.html・/ichimon・/kakomon だけ）の優先：メールのリンクのクエリ（別のブラウザでも効く）→ このブラウザに預けた印 → 学習ロードマップ（既定）
  const OK=/^(\/ep\/\d{1,3}|\/roadmap|\/kounyu\.html|\/ichimon|\/kakomon)$/;
  let target='/roadmap';
  if(typeof queryNext==='string'&&OK.test(queryNext))target=queryNext;
  else try{
    const n=JSON.parse(localStorage.getItem('takken2027-login-next'));
    if(n&&typeof n.path==='string'&&n.expires>Date.now()&&OK.test(n.path))target=n.path;
  }catch{}
  try{localStorage.removeItem('takken2027-login-next');}catch{}
  location.replace(result==='ok'?target:'/login?auth='+encodeURIComponent(result));
})();
