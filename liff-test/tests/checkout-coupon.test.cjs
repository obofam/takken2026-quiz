'use strict';
// クーポン（売り場の ?code= → /api/checkout の body.code → Stripe の discounts）。Stripe と Supabase は呼ばない。
const {test,beforeEach,after}=require('node:test');
const assert=require('node:assert/strict');
const s=require('../lib/server');
const stripeLib=require('../lib/stripe');
const checkoutApi=require('../api/checkout');
const originalFetch=global.fetch,originalEnv={...process.env};
const user='12345678-1234-4123-8123-123456789abc';
beforeEach(()=>{
  Object.assign(process.env,{SESSION_SECRET:'test-secret-at-least-thirty-two-bytes-long',SUPABASE_URL:'https://test.supabase.co',SUPABASE_SECRET_KEY:'sb_secret_test_only',START_PRICE_OPEN_UNTIL:'2099-01-01T00:00:00+09:00'});
  delete process.env.CHECKOUT_RETURN_PATH;delete process.env.SHOW_ALL_PRODUCTS;
  stripeLib.setClient(null);
  global.fetch=async url=>{const u=new URL(url);let data;
    if(u.pathname==='/rest/v1/allowlist')data=[{provider:'email'}];
    else if(u.pathname==='/rest/v1/identities')data=[{user_id:user}];
    else if(u.pathname==='/rest/v1/entitlements')data=[];
    else if(u.pathname==='/rest/v1/users')data=[{created_at:'2020-01-01T00:00:00Z'}];
    else assert.fail('unexpected query '+u.pathname);
    return {ok:true,status:200,json:async()=>data};};
});
after(()=>{global.fetch=originalFetch;process.env=originalEnv;stripeLib.setClient(null);});
function response(){const headers={};return {code:0,data:null,headers,setHeader(k,v){headers[k]=v;},getHeader(k){return headers[k];},status(n){this.code=n;return this;},json(d){this.data=d;return this;}};}
const cookie=()=>s.COOKIE+'='+s.sign({purpose:'session',userId:user,provider:'email',subject:'tester@example.com',exp:Date.now()/1000+600});
const request=body=>({method:'POST',url:'/api/checkout',headers:{host:'localhost:3000',origin:'http://localhost:3000','content-type':'application/json','x-mimiobo-user':user,cookie:cookie()},body});
function fake({promo,reject=false}={}){
  const calls=[],codes=[];
  return {calls,codes,
    prices:{list:async()=>({data:[{id:'price_start'}]})},
    promotionCodes:{list:async p=>{codes.push(p);return {data:promo?[promo]:[]};}},
    checkout:{sessions:{create:async p=>{calls.push(p);if(reject&&p.discounts)throw Object.assign(new Error('coupon not applicable'),{name:'StripeError'});return {url:'https://checkout.stripe.com/c/pay/cs_test_abc'};}}}};
}
const live={id:'promo_abc',code:'LINE500',active:true,expires_at:Math.floor(Date.now()/1000)+3600,coupon:{id:'c1',valid:true}};

test('a live code is applied as discounts and noted in metadata',async()=>{
  const f=fake({promo:live});stripeLib.setClient(f);
  const res=response();await checkoutApi(request({product:'text',code:'LINE500'}),res);
  assert.equal(res.code,200);
  assert.deepEqual(f.codes[0],{code:'LINE500',active:true,limit:1});
  assert.deepEqual(f.calls[0].discounts,[{promotion_code:'promo_abc'}]);
  assert.equal(f.calls[0].metadata.coupon,'LINE500');
  assert.equal(f.calls[0].metadata.price_kind,'start');
});
test('no code, a malformed code, an unknown code, an expired or invalid coupon: no discounts and Stripe is not asked for malformed ones',async()=>{
  for(const [body,promo,asked] of [
    [{product:'text'},null,false],
    [{product:'text',code:'LINE 500;'},null,false],
    [{product:'text',code:12345},null,false],
    [{product:'text',code:'NOPE1'},null,true],
    [{product:'text',code:'LINE500'},{...live,expires_at:Math.floor(Date.now()/1000)-1},true],
    [{product:'text',code:'LINE500'},{...live,coupon:{id:'c1',valid:false}},true]]){
    const f=fake({promo});stripeLib.setClient(f);
    const res=response();await checkoutApi(request(body),res);
    assert.equal(res.code,200,JSON.stringify(body));
    assert.equal(f.calls[0].discounts,undefined,JSON.stringify(body));
    assert.equal(f.calls[0].metadata.coupon,undefined);
    assert.equal(f.codes.length>0,asked,JSON.stringify(body));
  }
});
test('if Stripe refuses the discount, the checkout opens again without it',async()=>{
  const f=fake({promo:live,reject:true});stripeLib.setClient(f);
  const res=response();await checkoutApi(request({product:'text',code:'LINE500'}),res);
  assert.equal(res.code,200);
  assert.equal(f.calls.length,2);
  assert.equal(f.calls[1].discounts,undefined);
  assert.equal(f.calls[1].metadata.coupon,undefined);
});
