// 自動生成：liff-test/scripts/sync-prod.mjs。直さない（正本は liff-test 側）。
'use strict';
const s=require('./_lib/server');
module.exports=s.endpoint(['POST'],async(req,res)=>{
  s.mutation(req);const address=s.email(req.body.email);
  if(!await s.allowed('email',address))s.fail(403,'not_allowed');
  let linkToken;
  if(req.body.link===true)linkToken=await s.ticket((await s.session(req)).userId,'email',address);
  else if(req.body.link!==undefined&&req.body.link!==false)s.fail(400,'invalid_link');
  // Explicit callback for both hosted and local flows; never fall back to Site URL.
  // 戻り先（next）はメールのリンク自体に載せる：別のブラウザ（メールアプリ内など）で開いても戻れる。許可リスト外は黙って無視。
  const next=req.body.next;
  const redirect=s.origin(req)+'/auth-callback.html'+(typeof next==='string'&&/^(\/ep\/\d{1,3}|\/roadmap|\/kounyu\.html|\/ichimon|\/mondai\/(?:(?:[1-9]|[12][0-9]|3[0-9]|h[1-3]|gyoho|kenri|horei)\/(?:marubatsu|kakomon))?|\/matome|\/kakomon|\/youten\/(?:1[3-9]|2[0-7]))$/.test(next)?'?next='+encodeURIComponent(next):'');
  await s.supabase('/auth/v1/otp?redirect_to='+encodeURIComponent(redirect),{method:'POST',body:{email:address,create_user:true}});
  if(linkToken)s.setCookie(req,res,'mimiobo_email_flow',s.sign({purpose:'email',email:address,linkToken,exp:Math.floor(Date.now()/1000)+600}),600);
  else s.setCookie(req,res,'mimiobo_email_flow','',0);
  return res.status(200).json({ok:true});
});
