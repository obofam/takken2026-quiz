// 図解と3問（回のページ）の改善版の CSS と動き。scripts/ep-kaizen.mjs が読む。
// 元は 6_有料PDF/2027教材ページ_試作/_作業/kaizen_ep.py（試作のパッチ）。ここが作り元の正本になった（2026-12-14）。手で直すときはこのファイルを直す。
// KZ_JS の tick だけ、元と違う：やさしいテキストの帯まわりの動き（fixPoint・pdfExtras・mergeBar・fixCnt）は、text-view.kz を使う回（window.__kzText が立つ回）だけ動かす。
export const FIG_CSS = `
/* ===== 改善版（試し）：図の中 ===== */
/* A3 図の番号：節の番号（濃い丸）と見分けがつくよう、白地＋濃い青緑の線＋一回り小さい丸 */
.fig > .cap > .n{background:#fff;color:var(--ink);border:1.5px solid var(--ink);width:22px;height:22px;flex:0 0 22px;font-size:12px;line-height:1;top:0}
/* A5 図の下の灰色の注記：地の字はふつうの太さ、強調の語だけ太字 */
.chip,.small,.note1{font-weight:500}
.chip b,.small b,.note1 b{font-weight:900}
.stp .no{font-size:12px;background:#E3F8FC;color:var(--ink);border:1px solid #9ADDEC;border-radius:6px;padding:0 8px}
/* A21 第11回の表：右の列が枠にくっつかない */
.kz{grid-template-columns:minmax(0,1.45fr) minmax(0,1.1fr) minmax(0,.85fr) minmax(0,1.25fr)}
.kz > div:nth-child(4n){padding-right:12px}
.kz > div:nth-child(4n+2){padding-right:6px}
.kz > div:nth-child(4n+3){padding-left:12px;padding-right:2px}
/* G13 第11回の図3：媒介の帯は50%（左ぞろえ）、代理は100% */
.fig .brow .bw[style]{display:grid !important;grid-template-columns:1fr 1fr !important}
.fig .brow .bw > .bar{grid-column:1;width:100%}
/* G15 図の中の説明の字は14px以上・行間1.6、ふつうの太さ（数字・期限・結論の語だけ太字）。寄り道の本文は絵の下まで横幅を使う */
.chip,.small,.note1,.pnl .m{font-size:15px;line-height:1.6;font-weight:500}
/* K3 計算の枠の中の式は16px・行の高さ25px／K9 税込額は少し大きく／K17 図の中の字は14px以上 */
.stp{font-size:16px;line-height:25px}
.brow .lb small{font-size:15px;margin-top:4px;white-space:nowrap}
.cmp .c::before,.cmp .k,.fig .st span{font-size:14px}
.fig .nl,.brow .lb{font-size:15px}
.chip b,.small b,.note1 b,.pnl .m b{font-weight:900}
.aside{display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:10px;row-gap:0}
.aside > div{display:contents}
.aside svg{grid-column:1;grid-row:1 / 3;width:44px;height:44px;margin-top:2px}
.aside .l{grid-column:2;grid-row:1;align-self:end}
.aside h3{grid-column:2;grid-row:2}
.aside p{grid-column:1 / -1}
/* G12 今日のポイント：地の文はふつうの太さ、色つきの下線の語だけ太字 */
.key{font-weight:500}
.key .l{font-weight:900}
.key .mk,.key b{font-weight:900}
/* G14 第11回の図2：価格帯ごとの3段（上＝価格帯と式、下＝例） */
.kz{display:block !important;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:#fff}
.kz > div.kzr{display:block !important;flex-direction:row !important;padding:8px 12px !important;border:0 !important;border-top:1px solid var(--line) !important}
.kz > div.kzr:first-child{border-top:0 !important}
.kz .kzr-h{display:flex;justify-content:space-between;align-items:center;gap:10px}
.kzr-p{font-size:15px;font-weight:900}
.kzr-h .f{font-size:17px;font-weight:900;color:var(--ink);white-space:nowrap}
.kzr-e{margin-top:2px;font-size:14px;line-height:1.6;color:var(--sub);font-weight:700}
.kzr-e .g{font-size:14px;color:var(--text);font-weight:900}
.kzr-e .kzr-l{display:block}
/* R11 第11回の図1：段の中の途中の行はふつうの太さ、結論の式だけ太字 */
.stp{font-weight:500}
.stp .h,.stp .res,.stp .res b{font-weight:900}
/* R17 図の中の札：濃い塗りはボタン専用。札は「淡い水色の地＋濃い青緑の字」、対になる側は「白地＋灰色の枠＋灰色の字」（角丸6px） */
.fig .pill,.fig .tag{border-radius:6px}
.fig .pill.ok,.fig .tag.on{background:#E3F8FC;color:var(--ink);border:1px solid #9ADDEC}
.fig .pill.ng,.fig .tag.off{background:#fff;color:#5A626B;border:1.5px solid #8A949C}
`;

export const EP2_FIG_CSS = `
/* G16 行ごとに札が付いたので、図の頭の凡例は外す */
.fig > .cap > .lg{display:none !important}
/* A22 行の頭の札（営業保証金／保証協会） */
.fig:has(> .cap .lg) .cmp .c.a::before,.fig:has(> .cap .lg) .cmp .c.b::before{flex:0 0 100%;font-size:12px;font-weight:900;line-height:1.4;color:var(--ink)}
.fig:has(> .cap .lg) .cmp .c.a::before{content:"営業保証金"}
.fig:has(> .cap .lg) .cmp .c.b::before{content:"保証協会"}
`;

export const PAGE_CSS = `
/* R7 登録ずみの画面だけの注記（既存の注記と同じ14px・色・左寄せ） */
.reg-note{display:none;font-size:14px;line-height:1.65;color:#3D444C;text-align:left;margin:6px 0 4px}
body.is-friend:not(.is-buyer) .reg-note{display:block}
/* ===== 改善版（試し）：図解と3問のページ ===== */
/* A1 上の帯：不透明の白＋下に細い線。いま見ている節を強調 */
.jump{background:#fff;border-bottom:1px solid #C6DCE3}
.jb.is-cur{background:var(--soft);color:var(--ink);box-shadow:inset 0 -3px 0 var(--ink)}
/* A2 いちばん上：音声番組＝白地＋水色の枠＋再生の印。上の箱まわりの余白を詰める */
.listen{display:flex;align-items:center;justify-content:center;gap:8px;background:#fff;color:var(--ink);border:2px solid var(--sky);padding:9px 16px}
.listen svg{flex:none;width:18px;height:18px}
.page>.title{margin-top:8px}
.page>.listen{margin-top:10px}
.page>.oapps{margin-top:2px}
/* A4 ○×の記号：同じ線の太さ・同じ色の丸とバツ */
.oxg{display:inline-block;width:1.05em;height:1.05em;vertical-align:-.16em;margin:0 .04em}
.sec-h .oxg{width:1.1em;height:1.1em}
.jb .oxg{width:1.05em;height:1.05em}
/* R1・R2 登録の箱（図の下・過去問1選）：中身を見せて、LINE＝濃い塗り／メール＝白地＋枠 */
.page .next-box.only-a{background:#fff;border:1.5px solid #BFE3EC;border-radius:14px;padding:14px 14px 10px;text-align:left}
.page>#honban .next-box.only-a{background:var(--soft);border:0;padding:16px 14px 10px}
.page .next-box p.rg-src,.page .next-box p.rg-h{text-align:left}
.rg-src{margin:0 0 10px;font-size:14.5px;line-height:1.7;font-weight:700;color:var(--text)}
.rg-sub{margin:0 0 8px;font-size:12.5px;line-height:1.5;color:#4F5963}
.page .next-box p.rg-sub{text-align:left}
.rg-h{margin:0 0 6px;font-size:14px;line-height:1.5;font-weight:900;color:var(--ink)}
.rg-list{list-style:none;margin:0 0 12px;padding:0}
.rg-list li{display:flex;gap:8px;align-items:flex-start;padding:3px 0;font-size:14px;line-height:1.65;color:var(--text)}
.rg-list li svg{flex:none;width:15px;height:15px;margin-top:4px;color:var(--ink)}
.rg-list li span{min-width:0}
.rg-same{margin:8px 0 0;font-size:12px;line-height:1.6;color:#4F5963;text-align:center}
.page .next-box .lbtns{margin-top:0}
.page .next-box .lbtns a[data-umami-event="ep-line"]{background:var(--ink);color:#fff}
.page .next-box .lbtns a[data-umami-event="ep-mail"]{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
#zukai-next>p.login-line,.page>#honban .next-box .login-line{display:block;margin:4px 0 0;text-align:center;font-size:13px}
.jtag{margin-left:4px;font-size:10px;font-weight:700;line-height:1;padding:2px 4px;border:1px solid var(--ink);border-radius:6px;color:var(--ink);background:#fff;white-space:nowrap}
#kirokuBox{display:none !important}
/* S1 3問のあと・未登録：淡い地の小さい1枚 */
#oxRoad{background:#F3FAFC;border-radius:12px;padding:8px 14px;margin:12px 0 24px}
#zukai-next>p.rg-same{text-align:center}
#oxRoad .nxs{margin:0}
#oxRoad .nxl{display:block;padding:8px 0}
#oxRoad .nxl.nxl-rec{display:inline;padding:0;margin-left:6px}
.nbk{white-space:nowrap}
.rg-src{white-space:nowrap}

.kz-qhint{margin:-2px 0 8px;font-size:13px;line-height:1.5;color:#4F5963}
.hrow[hidden]{display:none}
.page .line-inv a.lbtn{background:#E3F8FC;color:var(--ink);border:2px solid var(--ink);font-weight:900;box-shadow:none}
#zukai,#maru,#honban,.qset{scroll-margin-top:var(--kz-sm,72px)}
.epnav .enb{font-size:14px}

/* ===== 改善版4：未登録・3問のあと・登録ずみ ===== */
/* G1 ページの頭：音声のボタンは高さ40px（購入ずみと同じ形）／題の下の小さい登録リンク */
.page>.listen{min-height:40px;padding:6px 16px;margin-top:8px;font-size:15px}
.page>.oapps{margin:4px 0 0;font-size:13px;line-height:1.5}
.reg-top{margin:8px 0 0;font-size:15px;font-weight:900;line-height:1.5}
.reg-top .rt1{display:block;font-size:15px;font-weight:500;color:var(--text)}
.reg-top a{display:inline-flex;align-items:center;min-height:36px;color:var(--ink);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.top-login a{font-size:13px}
/* G2 図の下の登録の囲み：図1の枠と区切る */
#zukai-next{background:#F3FAFC !important;border:0 !important;border-top:1px solid #BFE3EC !important;border-radius:12px;margin-top:20px}
.page .next-box p.rg-h1{font-size:17px;font-weight:900;line-height:1.5;color:var(--ink);margin:0 0 4px}
/* H2 未登録の頭の音声：枠なしの文字リンク1行 */
.qres .zk{display:none}
body.is-friend .qres .zk,body.is-buyer .qres .zk{display:block}
.aud{margin:8px 0 0;font-size:14px;line-height:1.7;color:#3D444C;text-align:left}
.aud .aud-l,.aud .aud-k{display:block}
.aud .aud-k{white-space:nowrap;font-size:min(14px,3.6vw)}
body.is-friend:not(.is-buyer) .aud{display:none}
.jb .jn{background:transparent;color:var(--ink);border:1.5px solid var(--ink)}
body.is-buyer .page>.listen,body.is-buyer .page>.oapps{display:none}
.pnote.haishin{text-align:left;padding:0}
.aud a{color:var(--ink);font-weight:700;text-decoration:underline;text-underline-offset:3px}
body:not(.is-friend) .page>.listen,body:not(.is-friend) .page>.oapps{display:none}
body:not(.is-friend):not(.is-buyer) .pnote.haishin{margin:0;font-size:12.5px;line-height:1.5}
/* H3 登録の囲みの内側の余白16px・ボタンの下の字との間10px */
.page .next-box.only-a{padding:16px !important}
.page .next-box .rg-same{margin-top:10px}
.page .next-box p.rg-src2{text-align:left}
.rg-src2{margin:2px 0 0;font-size:15px;font-weight:900;color:var(--text)}
.rg-list2 li{font-size:13.5px;color:#4F5963}
.page .next-box .rg-same{font-size:14px}
.page .next-box .login-line,#zukai-next>p.login-line,.page>#honban .next-box .login-line{font-size:15px}
.page .next-box .login-line a{display:inline-block;padding:8px 0}
.rg-sub.rg-sub2{font-size:13px;font-weight:900;color:var(--ink);margin:8px 0 4px}
/* H8 登録ずみの「後半の3問も解く」は濃い青緑の塗り＋白字 */
body.is-friend .page .line-inv a.lbtn,body.is-buyer .page .line-inv a.lbtn{background:var(--ink);color:#fff;border-color:var(--ink)}
/* H11 1問まちがいの細い案内 */
.tnote{display:block;padding:10px 14px}
.tnote .tn-h{display:block;font-size:15px;font-weight:900;color:var(--text)}
.tnote .tn-b{display:block;margin-top:2px;font-size:14px;line-height:1.6}
/* G5 未登録のやさしいテキストの1枚は小さく */
.tsmall{margin-top:28px;padding:0 4px}
.tsmall .ts-t{margin:0;font-size:16px;font-weight:900;color:var(--text)}
.tsmall .ts-d{margin:2px 0 0;font-size:14px;line-height:1.6;color:#3D444C}
.tsmall a{display:inline-flex;align-items:center;min-height:44px;color:var(--ink);font-weight:700;font-size:14px;text-decoration:underline;text-underline-offset:3px}
body:not(.is-friend):not(.is-buyer) .tbox{display:none}
/* G6 3問のあと・未登録の記録の1枚／「後半の3問も解く」は白地＋枠（登録ずみは今の淡い水色のまま） */
#oxRoad .ox-h{margin:0;font-size:17px;font-weight:900;line-height:1.5;color:var(--text)}
#oxRoad .ox-s{margin:2px 0 8px;font-size:15px;line-height:1.6;color:#3D444C}
#oxRoad .ox-btn{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 22px;background:var(--ink);color:#fff;border-radius:999px;font-weight:900;font-size:15px;text-decoration:none}
#oxRoad .nxl{display:block;margin-top:6px}
#oxRoad .lbtns a.lbtn{display:flex}
#oxRoad .lbtns a[data-umami-event="ep-line"]{background:var(--ink);color:#fff}
#oxRoad .lbtns a[data-umami-event="ep-mail"]{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--ink)}
body:not(.is-friend):not(.is-buyer) .page .line-inv a.lbtn{background:#fff}
#q1 .score + #oxRoad{margin-top:12px}
/* G7 登録ずみ：「3問済」＋大きい数字＋進み具合の線 */
#oxNext{background:#fff;border-radius:12px;padding:10px 14px}
#oxNext .nxs{display:flex;align-items:baseline;flex-wrap:wrap;gap:0 6px;color:var(--text)}
#oxNext .oc-l{flex:1 0 100%;font-size:14px;font-weight:700}
#oxNext .oc-n{font-size:28px;font-weight:900;line-height:1.1;color:var(--ink)}
#oxNext .oc-t{font-size:14px;color:#4F5963}
#oxNext .oc-bar{flex:1 0 100%;height:6px;border-radius:3px;background:#E3F8FC;overflow:hidden;margin-top:6px}
#oxNext .oc-bar i{display:block;height:100%;background:var(--ink)}
#oxNext #oxNextLink{display:block;margin-top:4px}
#oxNext #oxNextLink[hidden]{display:none}
/* G12 今日のポイント：地の文はふつうの太さ */
.core p{font-weight:500}
.core p .mk,.core p b{font-weight:900}
/* A8 いちばん下の登録カードは出さない（配信前の「第1回を見る」だけ残す） */
.line-card.only-a{background:none;border:0;padding:0;margin-top:0}
/* A11 フッターは中央ぞろえ */
.foot{text-align:center}
/* A12 下の固定バー：押せる高さ44px以上 */
.epnav .enb{min-height:44px}
.epnav .enb.top{position:relative;min-height:44px;border:0;padding:0 14px}
.epnav .enb.top::before{display:none}
.epnav .enb.top::after{content:"";position:absolute;left:0;right:0;top:5px;bottom:5px;border:1px solid #D9DDE1;border-radius:999px;pointer-events:none}
/* A13 ○×：選んだ誤答は濃い灰色の枠＋灰色の地、正しい方にライムのチェック。赤は使わない */
.page .pill.chosen.is-ng:disabled{background:#E6E8EA;border:2px solid #3D444C;color:#3D444C}
.page .qres .verdict{font-size:17px;color:#1F2A33}
.page .qres.ng .verdict{color:#3D444C}
.page .qres.ok .verdict{color:var(--lime-dark)}
.page .qbtns .pill{position:relative}
.page .qbtns .pill .sm1{position:absolute;right:12px;top:50%;margin-top:-12px}
.qres .answer .oxg{width:1em;height:1em;vertical-align:-.15em}
/* A14 結果の行：「もう一度」を右端へ */
.page .score .pill.ghost{margin-left:auto}
/* A15 3問のあと・未登録：記録を残す */
.nx .nxl-rec{margin-left:8px;font-weight:700}
/* A17・A18 細い案内の1枚 */
.gsum .nk,.tnote .nk{display:inline-block}
.gsum,.tnote{display:flex;flex-wrap:wrap;align-items:center;gap:0 12px;background:#fff;border:1px solid var(--line);border-radius:12px;padding:6px 12px;font-size:14px;line-height:1.65;color:#3D444C}
.gsum a,.tnote a{display:inline-flex;align-items:center;min-height:44px;color:var(--ink);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.tnote{margin-top:12px}
`;

export const KK_CSS = `
/* A19 過去問1選：選択肢の区切り・答えのチェック・結果・解説 */
.kk-item{margin:0 0 10px}
.kk-item + .kk-item{border-top:1px solid #DCE7EB;padding-top:10px}
.kk-btns .pill{position:relative}
.kk-btns .pill .kk-chk{position:absolute;right:6px;top:50%;margin-top:-10px;width:20px;height:20px;border-radius:50%;background:#D6F034;color:#4F6300;display:grid;place-items:center}
.kk-btns .pill.is-answer{border-color:#4F6300;background:#F4FBD2}
.kk .qres .verdict{font-size:18px;line-height:1.5;color:#1F2A33}
.kk .qres .vsep{margin:0 .25em;font-weight:400;color:#5A626B}
.kk .qres.ok .verdict{color:#1F2A33}
.kk-lines li.kk-hit{background:#fff;border:1px solid #BFD4DA;border-radius:8px;padding:6px 8px;margin-left:-8px;margin-right:-8px}
.kk-more{margin:6px 0 0}
.kk-more summary{display:flex;align-items:center;min-height:44px;color:var(--ink,#0A6477);font-weight:700;font-size:14px;cursor:pointer}
.kk-more summary::marker{color:var(--ink,#0A6477)}
.kk-law{font-size:13px;color:#4F5963}
.kk-law-b{display:block;margin-top:3px;margin-left:-.5em;font-size:13px;line-height:1.5}
.kk-concl{font-weight:900}
.kk-sub{display:block;font-size:14px;font-weight:900;line-height:1.5;color:#0A6477;margin-bottom:1px}
.kk-sub.you{color:#3D444C}
/* R13 過去問1選の選択肢・解説は、文節の折り返しをやめてふつうの折り返し（行の右がそろう） */
.kk,.kk *{word-break:normal;overflow-wrap:break-word;text-wrap:wrap}
/* R14 答えたあと：結果の行に左の太い線／選んだ誤答は灰色の枠＋×／解説の正答の肢に「正答」の札 */
.kk .qres .verdict{border-left:5px solid #3D444C;padding-left:10px}
.kk .qres.ok .verdict{border-left-color:#D6F034}
.kk-btns .pill.chosen.is-wrong,.kk-btns .pill.chosen.is-wrong:disabled{border:2px solid #5A626B;background:#EEF0F2;color:#3D444C}
.kk-btns .pill .kk-x{position:absolute;right:6px;top:50%;margin-top:-9px;width:18px;height:18px;border-radius:50%;background:#5A626B;color:#fff;display:grid;place-items:center}
.kk-lines .kk-mark{flex:0 0 1.2em;min-width:0}

/* G9 問い方の太字・回答ボタンの上の1行 */
.kk-stem b{font-weight:900}
/* K7 ○×の印は番号の右下に小さく（番号は読める） */
.kk-no .kk-jg{left:auto !important;top:auto !important;right:-12px !important;bottom:-7px !important;transform:none !important;width:15px !important;height:15px !important;z-index:1}
.kk-no .kk-jg-o{border-width:2px}
.kk-no .kk-jg-x{width:14px !important;height:14px !important}
.kk-no .kk-jg-x::before,.kk-no .kk-jg-x::after{height:2px;margin-top:-1px}
/* K8 */
.kk-onair-l{border-top:1px solid #D5DBE0;margin-top:12px !important;padding-top:12px}
.kk-ask{margin:12px 0 0;font-size:13px;line-height:1.5;color:#4F5963}
/* G10 決め手の印は赤ではなく濃い青緑（赤は赤シートだけの色） */
.kk-jg-o{border-color:#0A6477 !important}
.kk-jg-x::before,.kk-jg-x::after{background:#0A6477 !important}
.kk-item .sh-mk{text-decoration-color:#0A6477 !important}
.kk-item del{text-decoration-color:#0A6477 !important}
.kk-item ins{color:#0A6477 !important}
/* G11 他の肢の解説：行ぜんたいが押せる・開閉の山形 */
.kk-more summary{list-style:none;justify-content:space-between;padding:0 4px}
.kk-more summary::-webkit-details-marker{display:none}
.kk-more summary::after{content:"";flex:none;width:9px;height:9px;border-right:2.5px solid #0A6477;border-bottom:2.5px solid #0A6477;transform:rotate(45deg);margin:-4px 6px 0 0}
.kk-more[open] summary::after{transform:rotate(-135deg);margin:4px 6px 0 0}
.kk-more .kk-close-t{display:none}
.kk-more[open] .kk-open-t{display:none}
.kk-more[open] .kk-close-t{display:inline}
/* G23 今日の放送のどこで解けるか：1つずつの行 */
.kk-onair-ls{list-style:none;margin:2px 0 0;padding:0}
.kk-onair-ls li{display:block;padding-left:1em;text-indent:-1em;font-size:14px;line-height:1.7}
.kk-onair-ls li::before{content:"・"}
.kk-badge{display:inline-block;margin-right:6px;vertical-align:1px;font-size:12px;font-weight:900;line-height:1.4;padding:0 7px;border-radius:6px;background:#fff;border:1px solid #0A6477;color:#0A6477}
`;

export const KZ_JS = `(function () {
  'use strict';
  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  /* 上の固定の帯の高さ（いま画面の上に貼りついているもの） */
  function fixedH() {
    var b = 0, j = q('#jump'), s = q('.sbar2');
    if (j && /sticky|fixed/.test(getComputedStyle(j).position)) { b = j.offsetHeight; }
    if (s && /sticky|fixed/.test(getComputedStyle(s).position) && s.offsetHeight) { b += s.offsetHeight; }
    return b;
  }
  /* R7・R9 いま見ている節の項目を強調：節の頭が「帯の下＋数px」に入ったら切り替える。いちばん下まで来たら最後の節 */
  function curNav() {
    var jb = qa('#jump .jb');
    var nb = fixedH();
    document.documentElement.style.setProperty('--kz-sm', (nb + 20) + 'px');
    var jj = q('#jump'); document.documentElement.style.setProperty('--kz-smh', ((jj && /sticky|fixed/.test(getComputedStyle(jj).position) ? jj.offsetHeight : 0) + 18) + 'px');
    if (!jb.length) { return; }
    var cur = null, last = null;
    jb.forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (h.charAt(0) !== '#') { return; }
      var t = document.getElementById(h.slice(1));
      if (!t || !t.getClientRects().length) { return; }
      last = a;
      if (t.getBoundingClientRect().top <= nb + 0.35 * window.innerHeight) { cur = a; }
    });
    var de = document.documentElement;
    if (last && window.innerHeight + window.pageYOffset >= de.scrollHeight - 2) { cur = last; }
    jb.forEach(function (a) {
      a.classList.toggle('is-cur', a === cur);
      if (a === cur) { a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); }
    });
  }
  /* A20・R12 数字＋単位は行をまたがない */
  var NW = /(税込\\d[\\d,]*万(?:\\d[\\d,]*千?)?円|\\d[\\d,]*万(?:\\d[\\d,]*千?)?円?|\\d[\\d,]*千円|\\d[\\d,]*(?:か月|ヶ月|週間|日間|年間|か所|倍|円|％|%|年|日|人|社|回|問|分))/;
  var UNIT0 = /^(?:か月|ヶ月|週間|日間|年間|か所|万|千|倍|円|％|%|年|日|人|社|回|問|分)/;
  /* S4 ○×の問題文は終わり5字ぶんが別の箱：数字が前の箱に残って単位と切れるので、数字を箱の中へ移す */
  function mergeNk() {
    qa('.qtext .nk, .exp .nk').forEach(function (nk) {
      var pv = nk.previousSibling;
      if (pv && pv.nodeType === 3 && UNIT0.test(nk.textContent)) {
        var m = /(\\d[\\d,]*)$/.exec(pv.nodeValue);
        if (m) { pv.nodeValue = pv.nodeValue.slice(0, -m[1].length); nk.insertBefore(document.createTextNode(m[1]), nk.firstChild); }
      }
    });
  }
  function nowrap(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), list = [], n;
    while ((n = w.nextNode())) {
      if (NW.test(n.nodeValue) && !(n.parentNode.closest && n.parentNode.closest('.kz-nw,script,style,button,svg'))) { list.push(n); }
    }
    list.forEach(function (t) {
      var parts = t.nodeValue.split(NW), f = document.createDocumentFragment();
      parts.forEach(function (p, i) {
        if (!p) { return; }
        if (i % 2) { var s = document.createElement('span'); s.className = 'kz-nw'; s.style.whiteSpace = 'nowrap'; s.textContent = p; f.appendChild(s); }
        else { f.appendChild(document.createTextNode(p)); }
      });
      t.parentNode.replaceChild(f, t);
    });
  }
  function nowrapAll() { mergeNk(); qa('.qres, .kk, .qtext').forEach(nowrap); }
  /* B7 今日のポイントの節は出さないので、そこへのリンクは今回の数字へ */
  function fixPoint() {
    if (!q('#numbers')) { return; }
    qa('a[href="#point"]').forEach(function (a) { a.setAttribute('href', '#numbers'); a.textContent = '今回の数字へ'; });
  }
  /* C4・R23 印刷用のA4版：購入ずみは、メニューのいちばん上の行の1か所だけ */
  function pdfExtras() {
    var pb = q('#pdfbtn') || q('.pdfbtn');
    var hc = q('#hoka .hoka-card');
    if (pb && hc && document.body.classList.contains('is-buyer') && !q('#pdfRow')) {
      var a = document.createElement('a');
      a.className = 'hrow'; a.id = 'pdfRow'; a.href = '#pdfbtn';
      a.innerHTML = '<span class="hico" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/></svg></span><span class="hrow-m"><span class="hrow-t">印刷用のA4版（PDF）</span><span class="hrow-d">印刷して手元で使う方へ</span></span>';
      a.addEventListener('click', function (e) { e.preventDefault(); pb.click(); });
      hc.insertBefore(a, hc.firstChild);
    }
  }
  /* R24 上の帯を1段に：赤シートのスイッチを、節の3つの右端へ。帯の下の細い1行には「かくれている N・押すと出ます」だけ（R10） */
  function mergeBar() {
    var j = q('#jump'), sb = q('.sbar2');
    if (!j || !sb) { return; }
    var lab = q('.sb2-lab', sb), sw = q('.sb2', sb);
    if (lab && sw && lab.parentNode === sb) { j.appendChild(lab); j.appendChild(sw); j.classList.add('kz-withsw'); }
  }
  function fixCnt() {
    var c = q('.sb2-cnt');
    if (!c) { return; }
    var m = /^かくれている (\\d+)(?:・.*)?$/.exec(c.textContent);
    if (m) {
      window.__kzTot = Math.max(window.__kzTot || 0, +m[1]);
      /* M4 2段目の右に「残り○か所」・3段目に一言（14px） */
      c.innerHTML = '<span class="kz-rest">残り' + m[1] + 'か所</span><span class="kz-hint">' + (+m[1] > 0 ? (+m[1] < window.__kzTot ? 'もう一度押すと、またかくれます' : '赤い所を押すと答えが出ます') : 'すべて開いています') + '</span>';
    }
    if (c.classList.contains('is-note') && c.textContent.indexOf('赤シートは') < 0) { c.textContent = '赤シートは、最後まで読むと自動でかかります。'; }
    /* G17 かかっている間、スイッチの左の字は「外す」 */
    var sw = q('.sb2'), lab = q('.sb2-lab');
    if (sw && lab) { var t = sw.getAttribute('aria-checked') === 'true' ? '赤シートを外す' : '赤シート'; if (lab.textContent !== t) { lab.textContent = t; } }
    /* G19 予告の行の左に「今回の数字へ」 */
    var sb = q('.sbar2');
    if (sb && q('#numbers') && !q('.kz-numlink', sb)) {
      var a = document.createElement('a'); a.className = 'kz-numlink'; a.href = '#numbers'; a.textContent = '今回の数字へ ›'; sb.insertBefore(a, sb.firstChild);
    }
    /* H24 「今回の数字へ ›」の右に「印刷用PDF ›」（同じ行）。赤シートの案内は次の行の右がわ */
    var pb2 = q('#pdfbtn');
    if (sb && pb2 && q('.kz-numlink', sb) && !q('.kz-pdf2', sb)) {
      var b2 = document.createElement('a'); b2.className = 'kz-pdf2'; b2.href = '#pdfbtn'; b2.textContent = '印刷用PDF ›';
      b2.addEventListener('click', function (e) { e.preventDefault(); pb2.click(); });
      sb.insertBefore(b2, q('.kz-numlink', sb).nextSibling);
    }
    /* J9 赤シートがかかっている間の一言は、リンクの右（入らなければ次の行）に小さく */
    if (sb && q('.kz-numlink', sb) && !q('.kz-sh', sb)) {
      var sh = document.createElement('span'); sh.className = 'kz-sh'; sh.textContent = 'もう一度押すと、またかくれます。';
      sb.insertBefore(sh, q('.sb2-cnt', sb));
    }
    /* S9 過去問1選の節に入ったら、細い行は出さない（場所はそのまま・見えなくする） */
    var h = q('#honban');
    if (sb && h && h.getClientRects().length) {
      sb.classList.toggle('kz-off', h.getBoundingClientRect().top <= fixedH() + 0.35 * window.innerHeight);
    }
  }
  /* R8 最新の回へ：下の固定バーからメニューの行へ */
  function latestRow() {
    var r = q('#latestRow');
    if (!r || r.getAttribute('data-done')) { return; }
    r.setAttribute('data-done', '1');
    var n = new Date(), t = n.getFullYear() * 10000 + (n.getMonth() + 1) * 100 + n.getDate(), k = 0;
    r.getAttribute('data-eps').split(',').forEach(function (p) { var x = p.split(':'); if (+x[1] <= t && +x[0] > k) { k = +x[0]; } });
    if (k && k !== +r.getAttribute('data-cur')) { r.href = '/ep/' + k; var d = q('.hrow-d', r); if (d) { d.textContent = '第' + k + '回'; } r.hidden = false; }
  }
  /* R5・R20 3問のあと：前半の結果の行と「後半の3問も解く」のすぐ下に固定（後半が開いても下へ流さない） */
  function placeNx() {
    var inv = q('#q1 .line-inv');
    if (!inv || !inv.parentNode) { return; }
    var road = document.getElementById('oxRoad'), nxt = document.getElementById('oxNext');
    if (road && road.parentNode !== inv.parentNode || (road && road.nextElementSibling !== inv)) { inv.parentNode.insertBefore(road, inv); }
    if (nxt && inv.nextElementSibling !== nxt) { inv.parentNode.insertBefore(nxt, inv.nextSibling); }
  }
  /* R15 前半の見出しの下の一言（後半が開いたら外す） */
  function qHint() {
    var q1 = q('#q1'), q2 = q('#q2');
    if (!q1 || !q2) { return; }
    var lab = q('.qset-label', q1), h = q('.kz-qhint', q1);
    if (!lab) { return; }
    if (q2.hidden) {
      if (!h) { h = document.createElement('p'); h.className = 'kz-qhint'; h.textContent = '答えると、後半の3問も開きます。'; lab.parentNode.insertBefore(h, lab.nextSibling); }
    } else if (h) {
      h.parentNode.removeChild(h);
      /* H9 後半の見出しそのものを止まり先にして、レイアウトが落ち着くまで数回合わせ直す */
      var stop = function () { try { var t = q('.qset-label', q2) || q2; window.scrollTo({top: Math.max(0, t.getBoundingClientRect().top + window.pageYOffset - fixedH() - 16), behavior: 'auto'}); } catch (e) {} };
      requestAnimationFrame(stop); setTimeout(stop, 250); setTimeout(stop, 700);
    }
  }
  /* R25 購入ずみの配信前の注記は1行 */
  function haishin() {
    if (!document.body.classList.contains('is-buyer')) { return; }
    var e = q('.pnote.haishin .nk');
    if (e && e.textContent === 'この回の配信は') { e.textContent = '配信は'; }
  }
  /* M5・M10 図やテキストの中（Shadow DOM）のボタン：ひっかけの「答えと解説を見る」／見本の導入「続きを読む」 */
  document.addEventListener('click', function (e) {
    var p = e.composedPath ? e.composedPath() : [];
    for (var i = 0; i < p.length; i += 1) {
      var el = p[i];
      if (!el || !el.classList) { continue; }
      if (el.classList.contains('hk-btn')) {
        var hk = el.closest('.hk');
        if (hk) { hk.classList.toggle('hk-open'); el.setAttribute('aria-expanded', hk.classList.contains('hk-open') ? 'true' : 'false'); }
        return;
      }
      if (el.classList.contains('ntl-more')) {
        var nt = el.closest('.ntl');
        if (nt) { nt.classList.toggle('open'); el.setAttribute('aria-expanded', nt.classList.contains('open') ? 'true' : 'false'); }
        return;
      }
    }
  });
  function tick() { nowrapAll(); if (window.__kzText) { fixPoint(); pdfExtras(); mergeBar(); fixCnt(); } latestRow(); placeNx(); qHint(); curNav(); }
  var sched = false;
  function sch() {
    if (sched) { return; }
    sched = true;
    requestAnimationFrame(function () { sched = false; try { tick(); } catch (e) { try { console.warn(e); } catch (_) {} } });
  }
  try { new MutationObserver(sch).observe(document.body, {childList: true, subtree: true}); } catch (_) {}
  window.addEventListener('scroll', function () { try { curNav(); } catch (e) {} sch(); }, {passive: true});
  window.addEventListener('resize', sch);
  sch();
})();`;

