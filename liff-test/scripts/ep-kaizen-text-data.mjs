// やさしいテキスト（購入ずみ・見本）の改善版のデータ。scripts/ep-kaizen-text.mjs が読む。
// 元は 6_有料PDF/2027教材ページ_試作/_作業/kaizen_ep.py と kaizen_figs.py（試作のパッチ）。2026-12-14 に作り元へ移した。ここが正本。
// ここには公開してよい物だけ（見本＝公開ずみの中身・CSS）。第2回・第11回の本文の置き換え（OPS_T2・OPS_T11）は有料の本文の断片を含むので、リポジトリの外 6_有料PDF/やさしいテキスト_2027/_改善版/本文の置き換え.json に置く。
// OPS_*：置き換えの記録（rep＝文字列を元に1回ずつ／rex＝正規表現が1つだけ当たる）。文言・数字・語は変えず、隠す語の印・並び・たたむ動きだけを足す。
export const CSS = {
  T1: `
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

/* B6 図の中の札は角丸を小さく（ボタンの丸い形と見分ける） */
/* B10 図の題の下の副題 */
.capsub{font-size:13px;line-height:1.45}
/* B8 今回の数字：1枚の白い箱の中に、細い線で区切った行 */
.nl{gap:0;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}
.nr{display:grid;grid-template-columns:min(46%,150px) minmax(0,1fr);align-items:center;column-gap:16px;row-gap:3px;background:#fff;border:0;border-top:1px solid var(--line);border-radius:0;padding:9px 12px}
.nr:first-child{border-top:0}
.nv{font-size:18px;line-height:1.35;justify-self:start;min-width:0;max-width:100%;overflow-wrap:anywhere}
.nr .nk{font-size:14px;line-height:1.45;color:#3D444C;font-weight:700;min-width:0}
.nr.nr-long{grid-template-columns:minmax(0,1fr)}
/* S13 濃い地の上の赤シートの帯：白の細い枠でぶつからないように／帯の中の字は折らない */
.tx.sheet .rs.s-hide{box-shadow:0 0 0 1px #fff}
.tx.sheet .rs.s-hide .hv{white-space:nowrap}
.kz-arr{align-self:center;font-weight:900;color:var(--ink);font-size:16px}
/* C6 赤シート：札の中に収める／帯のある語の水色の下線は出さない */
.tag{white-space:nowrap}
.fig > .cap > span[style*="margin-left:auto"]{display:flex !important;flex-wrap:wrap;gap:6px}
.tx.sheet .tag .rs{padding:0 3px;margin:1px 0 1px 5px;line-height:1.3;border-radius:4px;vertical-align:baseline}
.tx.sheet .tag .rs .hv{font-size:11px}
.tx.sheet .mk:has(> .rs.s-hide){box-shadow:none}
.tx.sheet .rs.s-hide{min-height:28px;min-width:44px;box-sizing:border-box;padding-top:3px;padding-bottom:3px;justify-items:center;align-items:center}
.tx.sheet .rs .hv,.tx.sheet .tag .rs .hv{font-size:13px}
/* K11 赤シートがかかっている間、開いた答えには細い赤の点線の下線（また押せる印） */
.tx.sheet .rs.s-open{text-decoration:underline dotted var(--sheet);text-decoration-thickness:1.5px;text-underline-offset:4px}
/* K12 赤い所の中の白い字は14px／今回の数字の表の中は高さ34px */
.tx.sheet .rs .hv{font-size:14px}
.tx.sheet .tag .rs .hv{font-size:13px}
.tx.sheet .nr .rs.s-hide{min-height:34px}
/* K14 寄り道の本文 */
.aside p{font-size:15px;line-height:1.65;margin-top:8px}
/* K16 図6の下の補足：内側のラベルの枠を外して、小見出し＋本文に */
.tk{display:block;text-align:left}
.tk .pill.ng,.tk .pill.ok{display:block;border:0;background:transparent;box-shadow:none;padding:0;border-radius:0;margin-bottom:2px;font-weight:900;color:var(--ink)}
.tx.sheet .tk .pill.rs{display:grid;width:fit-content;margin-bottom:4px}
/* H21 罪名の並び・かっこの中は標準の太さ／図の間は24px／図6の行は1行／「罰金でも」の箱の上下4px */
.tk > span:not(.pill),.tk b{font-weight:500}
figure.fig:not(:first-child){margin-top:24px}
.rk .bars .g.part[style]{flex:0 0 44% !important}
.rk .bars .go{white-space:nowrap}
.row .tk{margin-top:4px;margin-bottom:4px}
.tk .pill .rs{margin-top:4px;margin-bottom:4px}
.fig.f10 .pill,.fig.f10 .pill *{text-decoration:none !important}
/* H22 ふつうの役員・使用人は灰色の線に（欠格の役員だけ濃い青緑） */
.pnl:first-child .team .pp:not([style*="border"]) svg{filter:grayscale(1);opacity:.6}
.tx.sheet .mk:has(> .rs.s-hide) .rs.s-hide{border-radius:4px}

/* ===== 改善版9（M1〜M10）：テキストの中（図を含む） ===== */
/* M1 文の中の赤い札：左右に外の余白3px、上下4px（上下の行に続くとき、札と札のあいだに8pxの隙間）／押せる範囲は札の上下4px */
.tx.sheet .rs:not(.pill):not(.go):not(.nv){margin:4px 3px}
.tx.sheet .tag .rs:not(.pill):not(.go):not(.nv){margin:1px 0 1px 5px}
.tx.sheet .fig :is(.cmp,.fl,.bars,.kzd-v,.kzr-h) .rs:not(.pill):not(.go):not(.nv){margin:0 3px}
.tx.sheet .rs.s-hide::before{top:-4px;bottom:-4px}
/* M2 図の中の札：高さ34px・白抜きの字15px・押せる範囲は上下3px足して40px（隣と重ならない） */
.tx.sheet .fig .pill.rs.s-hide,
.tx.sheet .fig .cmp .rs.s-hide,
.tx.sheet .fig .fl .rs.s-hide,
.tx.sheet .fig .tk .rs.s-hide,
.tx.sheet .fig .bars .rs.s-hide,
.tx.sheet .fig .way .rs.s-hide,
.tx.sheet .fig .kzr .rs.s-hide,
.tx.sheet .fig .kzd-r .rs.s-hide{min-height:34px}
.tx.sheet .fig .pill.rs.s-hide .hv,
.tx.sheet .fig .cmp .rs.s-hide .hv,
.tx.sheet .fig .fl .rs.s-hide .hv,
.tx.sheet .fig .tk .rs.s-hide .hv,
.tx.sheet .fig .bars .rs.s-hide .hv,
.tx.sheet .fig .way .rs.s-hide .hv,
.tx.sheet .fig .kzr .rs.s-hide .hv,
.tx.sheet .fig .kzd-r .rs.s-hide .hv{font-size:15px}
.tx.sheet .fig .pill.rs.s-hide::before,
.tx.sheet .fig .cmp .rs.s-hide::before,
.tx.sheet .fig .fl .rs.s-hide::before,
.tx.sheet .fig .tk .rs.s-hide::before,
.tx.sheet .fig .bars .rs.s-hide::before,
.tx.sheet .fig .way .rs.s-hide::before,
.tx.sheet .fig .kzr .rs.s-hide::before,
.tx.sheet .fig .kzd-r .rs.s-hide::before{top:-3px;bottom:-3px}
.tx.sheet .tk .pill.rs{margin-bottom:6px}
.tk .pill.ng,.tk .pill.ok{text-align:left}
/* M3 二択の札（「／」入り）：答えを出す1つの札に見えるよう、右端に白い丸囲みの「？」 */
.tx.sheet .rs.s-hide[data-hint*="／"] .hv::after{content:"?";display:inline-block;box-sizing:border-box;width:17px;height:17px;margin-left:6px;border:1.5px solid #fff;border-radius:50%;font-size:12px;font-weight:900;line-height:14px;text-align:center;vertical-align:1px}
/* M5 ひっかけあるある：赤シート中だけ、解説を閉じて「答えと解説を見る」で開く */
.hk-btn{display:none}
.tx.sheet .hk-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin-top:8px;border:2px solid var(--ink);background:var(--soft);color:var(--ink);border-radius:999px;font:inherit;font-size:15px;font-weight:900;cursor:pointer}
.hk-btn .c{display:none}
.tx.sheet .hk.hk-open .hk-btn .c{display:inline}
.tx.sheet .hk.hk-open .hk-btn .o{display:none}
.tx.sheet .hk:not(.hk-open) .hk-ans{display:none}
.hk-ans{margin-top:6px}

/* N2・N7 赤い札の最低の高さは34px（文の中・図・数字一覧で同じ）。押せる範囲は上下3pxで40px、札どうしの隙間は8px以上 */
.tx.sheet .rs.s-hide{min-height:34px;min-width:44px}
.tx.sheet .rs.s-hide::before{top:-3px;bottom:-3px}
/* N1 赤シート中は、意味のまとまりごとに行を分ける（赤シートなしでは今までどおり1続き） */
.kzl{display:inline}
.tx.sheet .kzl{display:block}
/* N5 svg の中の数字：赤シート中だけ「○万円」の形に差し替え、連動する札（または押す）で元に戻る */
.sg .sh{display:none}
.sg rect.sh{fill:#8E3B3B}
.sg text.sh{fill:#fff}
.tx.sheet .sg.sg-hide .sh{display:inline}
.tx.sheet .sg.sg-hide .sa{display:none}
.tx.sheet .sg.sg-hide{cursor:pointer}
/* N4 棒の中の札（濃い地の上）：ふだんは下線なし、赤シート中に開いたら白い点線 */
.seg .rs{box-shadow:none}
.tx.sheet .seg .rs.s-open{text-decoration-color:#fff}
.tx.sheet .fig .bar{height:auto;min-height:44px}

.tx.sheet .tk .kzl + .kzl{margin-top:2px}
/* M9 見本 図6：どの項目も、左＝条件／右＝免許を受けられる時期の2つ。補足の見出しは左ぞろえ、本文15.5px・行送り25px */
.rk .bars .g.part,.rk .bars .g.part[style]{flex:0 0 38% !important;background:#fff}
.rk .bars .go.gp{background:var(--gray);border:1.5px solid var(--gray-ink);color:var(--gray-ink);border-radius:0 6px 6px 0;white-space:normal}
.rk .bars{align-items:stretch}
.rk .bars .go{flex-wrap:wrap}
.tk{font-size:15.5px;line-height:25px}
.tk .pill.ng,.tk .pill.ok{font-size:15.5px;line-height:25px;text-align:left}
/* M10 見本の頭：導入のカードは最初2行だけ見せて「続きを読む」で開く */
.ntl.ntl-fold{padding:8px 14px 0;margin-bottom:12px}
.ntl.ntl-fold .ntl-body{position:relative;overflow:hidden}
.ntl.ntl-fold:not(.open) .ntl-body{max-height:58px}
.ntl.ntl-fold:not(.open) .ntl-body p{margin:0}
.ntl.ntl-fold:not(.open) .ntl-body::after{content:"";position:absolute;left:0;right:0;bottom:0;height:8px;background:linear-gradient(rgba(255,255,255,0),#fff)}
.ntl-more{display:flex;align-items:center;justify-content:center;width:100%;min-height:40px;margin:0;padding:0;border:0;background:transparent;color:var(--ink);font:inherit;font-size:14px;font-weight:900;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.ntl-more .t-close{display:none}
.ntl.open .ntl-more .t-open{display:none}
.ntl.open .ntl-more .t-close{display:inline}
`,
  T2: `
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

/* G16 行ごとに札が付いたので、図の頭の凡例は外す */
.fig > .cap > .lg{display:none !important}
/* A22 行の頭の札（営業保証金／保証協会） */
.fig:has(> .cap .lg) .cmp .c.a::before,.fig:has(> .cap .lg) .cmp .c.b::before{flex:0 0 100%;font-size:12px;font-weight:900;line-height:1.4;color:var(--ink)}
.fig:has(> .cap .lg) .cmp .c.a::before{content:"営業保証金"}
.fig:has(> .cap .lg) .cmp .c.b::before{content:"保証協会"}

/* B6 図の中の札は角丸を小さく（ボタンの丸い形と見分ける） */
/* B10 図の題の下の副題 */
.capsub{font-size:13px;line-height:1.45}
/* B8 今回の数字：1枚の白い箱の中に、細い線で区切った行 */
.nl{gap:0;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}
.nr{display:grid;grid-template-columns:min(46%,150px) minmax(0,1fr);align-items:center;column-gap:16px;row-gap:3px;background:#fff;border:0;border-top:1px solid var(--line);border-radius:0;padding:9px 12px}
.nr:first-child{border-top:0}
.nv{font-size:18px;line-height:1.35;justify-self:start;min-width:0;max-width:100%;overflow-wrap:anywhere}
.nr .nk{font-size:14px;line-height:1.45;color:#3D444C;font-weight:700;min-width:0}
.nr.nr-long{grid-template-columns:minmax(0,1fr)}
/* S13 濃い地の上の赤シートの帯：白の細い枠でぶつからないように／帯の中の字は折らない */
.tx.sheet .rs.s-hide{box-shadow:0 0 0 1px #fff}
.tx.sheet .rs.s-hide .hv{white-space:nowrap}
.kz-arr{align-self:center;font-weight:900;color:var(--ink);font-size:16px}
/* C6 赤シート：札の中に収める／帯のある語の水色の下線は出さない */
.tag{white-space:nowrap}
.fig > .cap > span[style*="margin-left:auto"]{display:flex !important;flex-wrap:wrap;gap:6px}
.tx.sheet .tag .rs{padding:0 3px;margin:1px 0 1px 5px;line-height:1.3;border-radius:4px;vertical-align:baseline}
.tx.sheet .tag .rs .hv{font-size:11px}
.tx.sheet .mk:has(> .rs.s-hide){box-shadow:none}
.tx.sheet .rs.s-hide{min-height:28px;min-width:44px;box-sizing:border-box;padding-top:3px;padding-bottom:3px;justify-items:center;align-items:center}
.tx.sheet .rs .hv,.tx.sheet .tag .rs .hv{font-size:13px}
/* K11 赤シートがかかっている間、開いた答えには細い赤の点線の下線（また押せる印） */
.tx.sheet .rs.s-open{text-decoration:underline dotted var(--sheet);text-decoration-thickness:1.5px;text-underline-offset:4px}
/* K12 赤い所の中の白い字は14px／今回の数字の表の中は高さ34px */
.tx.sheet .rs .hv{font-size:14px}
.tx.sheet .tag .rs .hv{font-size:13px}
.tx.sheet .nr .rs.s-hide{min-height:34px}
/* K14 寄り道の本文 */
.aside p{font-size:15px;line-height:1.65;margin-top:8px}
/* K16 図6の下の補足：内側のラベルの枠を外して、小見出し＋本文に */
.tk{display:block;text-align:left}
.tk .pill.ng,.tk .pill.ok{display:block;border:0;background:transparent;box-shadow:none;padding:0;border-radius:0;margin-bottom:2px;font-weight:900;color:var(--ink)}
.tx.sheet .tk .pill.rs{display:grid;width:fit-content;margin-bottom:4px}
/* H21 罪名の並び・かっこの中は標準の太さ／図の間は24px／図6の行は1行／「罰金でも」の箱の上下4px */
.tk > span:not(.pill),.tk b{font-weight:500}
figure.fig:not(:first-child){margin-top:24px}
.rk .bars .g.part[style]{flex:0 0 44% !important}
.rk .bars .go{white-space:nowrap}
.row .tk{margin-top:4px;margin-bottom:4px}
.tk .pill .rs{margin-top:4px;margin-bottom:4px}
.fig.f10 .pill,.fig.f10 .pill *{text-decoration:none !important}
/* H22 ふつうの役員・使用人は灰色の線に（欠格の役員だけ濃い青緑） */
.pnl:first-child .team .pp:not([style*="border"]) svg{filter:grayscale(1);opacity:.6}
.tx.sheet .mk:has(> .rs.s-hide) .rs.s-hide{border-radius:4px}

/* ===== 改善版9（M1〜M10）：テキストの中（図を含む） ===== */
/* M1 文の中の赤い札：左右に外の余白3px、上下4px（上下の行に続くとき、札と札のあいだに8pxの隙間）／押せる範囲は札の上下4px */
.tx.sheet .rs:not(.pill):not(.go):not(.nv){margin:4px 3px}
.tx.sheet .tag .rs:not(.pill):not(.go):not(.nv){margin:1px 0 1px 5px}
.tx.sheet .fig :is(.cmp,.fl,.bars,.kzd-v,.kzr-h) .rs:not(.pill):not(.go):not(.nv){margin:0 3px}
.tx.sheet .rs.s-hide::before{top:-4px;bottom:-4px}
/* M2 図の中の札：高さ34px・白抜きの字15px・押せる範囲は上下3px足して40px（隣と重ならない） */
.tx.sheet .fig .pill.rs.s-hide,
.tx.sheet .fig .cmp .rs.s-hide,
.tx.sheet .fig .fl .rs.s-hide,
.tx.sheet .fig .tk .rs.s-hide,
.tx.sheet .fig .bars .rs.s-hide,
.tx.sheet .fig .way .rs.s-hide,
.tx.sheet .fig .kzr .rs.s-hide,
.tx.sheet .fig .kzd-r .rs.s-hide{min-height:34px}
.tx.sheet .fig .pill.rs.s-hide .hv,
.tx.sheet .fig .cmp .rs.s-hide .hv,
.tx.sheet .fig .fl .rs.s-hide .hv,
.tx.sheet .fig .tk .rs.s-hide .hv,
.tx.sheet .fig .bars .rs.s-hide .hv,
.tx.sheet .fig .way .rs.s-hide .hv,
.tx.sheet .fig .kzr .rs.s-hide .hv,
.tx.sheet .fig .kzd-r .rs.s-hide .hv{font-size:15px}
.tx.sheet .fig .pill.rs.s-hide::before,
.tx.sheet .fig .cmp .rs.s-hide::before,
.tx.sheet .fig .fl .rs.s-hide::before,
.tx.sheet .fig .tk .rs.s-hide::before,
.tx.sheet .fig .bars .rs.s-hide::before,
.tx.sheet .fig .way .rs.s-hide::before,
.tx.sheet .fig .kzr .rs.s-hide::before,
.tx.sheet .fig .kzd-r .rs.s-hide::before{top:-3px;bottom:-3px}
.tx.sheet .tk .pill.rs{margin-bottom:6px}
.tk .pill.ng,.tk .pill.ok{text-align:left}
/* M3 二択の札（「／」入り）：答えを出す1つの札に見えるよう、右端に白い丸囲みの「？」 */
.tx.sheet .rs.s-hide[data-hint*="／"] .hv::after{content:"?";display:inline-block;box-sizing:border-box;width:17px;height:17px;margin-left:6px;border:1.5px solid #fff;border-radius:50%;font-size:12px;font-weight:900;line-height:14px;text-align:center;vertical-align:1px}
/* M5 ひっかけあるある：赤シート中だけ、解説を閉じて「答えと解説を見る」で開く */
.hk-btn{display:none}
.tx.sheet .hk-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin-top:8px;border:2px solid var(--ink);background:var(--soft);color:var(--ink);border-radius:999px;font:inherit;font-size:15px;font-weight:900;cursor:pointer}
.hk-btn .c{display:none}
.tx.sheet .hk.hk-open .hk-btn .c{display:inline}
.tx.sheet .hk.hk-open .hk-btn .o{display:none}
.tx.sheet .hk:not(.hk-open) .hk-ans{display:none}
.hk-ans{margin-top:6px}

/* N2・N7 赤い札の最低の高さは34px（文の中・図・数字一覧で同じ）。押せる範囲は上下3pxで40px、札どうしの隙間は8px以上 */
.tx.sheet .rs.s-hide{min-height:34px;min-width:44px}
.tx.sheet .rs.s-hide::before{top:-3px;bottom:-3px}
/* N1 赤シート中は、意味のまとまりごとに行を分ける（赤シートなしでは今までどおり1続き） */
.kzl{display:inline}
.tx.sheet .kzl{display:block}
/* N5 svg の中の数字：赤シート中だけ「○万円」の形に差し替え、連動する札（または押す）で元に戻る */
.sg .sh{display:none}
.sg rect.sh{fill:#8E3B3B}
.sg text.sh{fill:#fff}
.tx.sheet .sg.sg-hide .sh{display:inline}
.tx.sheet .sg.sg-hide .sa{display:none}
.tx.sheet .sg.sg-hide{cursor:pointer}
/* N4 棒の中の札（濃い地の上）：ふだんは下線なし、赤シート中に開いたら白い点線 */
.seg .rs{box-shadow:none}
.tx.sheet .seg .rs.s-open{text-decoration-color:#fff}
.tx.sheet .fig .bar{height:auto;min-height:44px}

/* C7 図10：「公告が要る」は濃い灰色、「公告は不要」は白地＋灰色の枠（凡例の保証協会＝濃い青緑とぶつけない） */
.fig.f10 .pill.ok{background:#3D444C;color:#fff;border:1.5px solid #3D444C}
.fig.f10 .pill.ng{background:#fff;color:#3D444C;border:1.5px solid #8A949C}
/* K15 図10：左の線と水色の縁取りを外す／補足はふつうの太さ／要否の札をいちばん強く */
.fig.f10 .c{border:0 !important;border-left:0 !important;box-shadow:none !important}
.fig.f10 .c::after,.fig.f10 .c > ::after{display:none}
.fig.f10 .ct{font-weight:500;font-size:14px}
.fig.f10 .pill{font-weight:900;font-size:15px;box-shadow:none !important}

/* N6 図10：制度名（左）・札（右）・補足は札の下 */
.fig.f10 .c{display:grid !important;grid-template-columns:6.6em minmax(0,1fr);align-items:center;column-gap:8px}
.fig.f10 .c::before{grid-column:1;grid-row:1;flex:none}
.fig.f10 .c > .pill{grid-column:2;grid-row:1;justify-self:start}
.fig.f10 .c > .ct{grid-column:2;grid-row:2;flex:none}
/* M7 第2回 図8・図9：制度名・説明は14px以上、金額は17px。手順の枠は上下7px */
.fig .cmp .c{font-size:14px;line-height:1.55}
.fig .cmp .num{font-size:17px}
.fig:has(> .cap .lg) .cmp .c.a::before,.fig:has(> .cap .lg) .cmp .c.b::before{font-size:14px}
.fig .fl .fb{font-size:14px;padding-top:7px;padding-bottom:7px}
/* M8 図9「減ったら」：共通の期限を上に1回／左＝制度名・右＝供託する人（業者・協会を最も大きく） */
.kzd{grid-column:1 / -1}
.kzd-h{font-size:15px;font-weight:700;line-height:1.6;margin:0 0 6px}
.kzd-h .num{font-size:17px}
.kzd-r{display:grid;grid-template-columns:6.6em minmax(0,1fr);align-items:center;column-gap:8px;padding:6px 10px;border-radius:8px;margin-top:4px;font-size:14px;font-weight:700}
.kzd-r.a{background:var(--soft);border-left:5px solid var(--accent)}
.kzd-r.b{background:var(--pale);border:1.5px solid var(--line);border-left:5px solid var(--ink)}
.kzd-n{font-size:14px;font-weight:900;color:var(--ink)}
.kzd-v{font-size:15px;font-weight:700;display:flex;align-items:center;flex-wrap:wrap;gap:0 2px}
.kzd-v b{font-size:22px;font-weight:900;color:var(--ink)}
.tx.sheet .kzd-v b.rs{font-size:15px}
/* M6 図7（svg の中の札） */
.tx.sheet foreignObject .rs{margin:0}
/* M8 図10：補足はすべて札の下にそろえる */
.fig.f10 .c .ct{flex:0 0 100%}
`,
  T11: `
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

/* B6 図の中の札は角丸を小さく（ボタンの丸い形と見分ける） */
/* B10 図の題の下の副題 */
.capsub{font-size:13px;line-height:1.45}
/* B8 今回の数字：1枚の白い箱の中に、細い線で区切った行 */
.nl{gap:0;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}
.nr{display:grid;grid-template-columns:min(46%,150px) minmax(0,1fr);align-items:center;column-gap:16px;row-gap:3px;background:#fff;border:0;border-top:1px solid var(--line);border-radius:0;padding:9px 12px}
.nr:first-child{border-top:0}
.nv{font-size:18px;line-height:1.35;justify-self:start;min-width:0;max-width:100%;overflow-wrap:anywhere}
.nr .nk{font-size:14px;line-height:1.45;color:#3D444C;font-weight:700;min-width:0}
.nr.nr-long{grid-template-columns:minmax(0,1fr)}
/* S13 濃い地の上の赤シートの帯：白の細い枠でぶつからないように／帯の中の字は折らない */
.tx.sheet .rs.s-hide{box-shadow:0 0 0 1px #fff}
.tx.sheet .rs.s-hide .hv{white-space:nowrap}
.kz-arr{align-self:center;font-weight:900;color:var(--ink);font-size:16px}
/* C6 赤シート：札の中に収める／帯のある語の水色の下線は出さない */
.tag{white-space:nowrap}
.fig > .cap > span[style*="margin-left:auto"]{display:flex !important;flex-wrap:wrap;gap:6px}
.tx.sheet .tag .rs{padding:0 3px;margin:1px 0 1px 5px;line-height:1.3;border-radius:4px;vertical-align:baseline}
.tx.sheet .tag .rs .hv{font-size:11px}
.tx.sheet .mk:has(> .rs.s-hide){box-shadow:none}
.tx.sheet .rs.s-hide{min-height:28px;min-width:44px;box-sizing:border-box;padding-top:3px;padding-bottom:3px;justify-items:center;align-items:center}
.tx.sheet .rs .hv,.tx.sheet .tag .rs .hv{font-size:13px}
/* K11 赤シートがかかっている間、開いた答えには細い赤の点線の下線（また押せる印） */
.tx.sheet .rs.s-open{text-decoration:underline dotted var(--sheet);text-decoration-thickness:1.5px;text-underline-offset:4px}
/* K12 赤い所の中の白い字は14px／今回の数字の表の中は高さ34px */
.tx.sheet .rs .hv{font-size:14px}
.tx.sheet .tag .rs .hv{font-size:13px}
.tx.sheet .nr .rs.s-hide{min-height:34px}
/* K14 寄り道の本文 */
.aside p{font-size:15px;line-height:1.65;margin-top:8px}
/* K16 図6の下の補足：内側のラベルの枠を外して、小見出し＋本文に */
.tk{display:block;text-align:left}
.tk .pill.ng,.tk .pill.ok{display:block;border:0;background:transparent;box-shadow:none;padding:0;border-radius:0;margin-bottom:2px;font-weight:900;color:var(--ink)}
.tx.sheet .tk .pill.rs{display:grid;width:fit-content;margin-bottom:4px}
/* H21 罪名の並び・かっこの中は標準の太さ／図の間は24px／図6の行は1行／「罰金でも」の箱の上下4px */
.tk > span:not(.pill),.tk b{font-weight:500}
figure.fig:not(:first-child){margin-top:24px}
.rk .bars .g.part[style]{flex:0 0 44% !important}
.rk .bars .go{white-space:nowrap}
.row .tk{margin-top:4px;margin-bottom:4px}
.tk .pill .rs{margin-top:4px;margin-bottom:4px}
.fig.f10 .pill,.fig.f10 .pill *{text-decoration:none !important}
/* H22 ふつうの役員・使用人は灰色の線に（欠格の役員だけ濃い青緑） */
.pnl:first-child .team .pp:not([style*="border"]) svg{filter:grayscale(1);opacity:.6}
.tx.sheet .mk:has(> .rs.s-hide) .rs.s-hide{border-radius:4px}

/* ===== 改善版9（M1〜M10）：テキストの中（図を含む） ===== */
/* M1 文の中の赤い札：左右に外の余白3px、上下4px（上下の行に続くとき、札と札のあいだに8pxの隙間）／押せる範囲は札の上下4px */
.tx.sheet .rs:not(.pill):not(.go):not(.nv){margin:4px 3px}
.tx.sheet .tag .rs:not(.pill):not(.go):not(.nv){margin:1px 0 1px 5px}
.tx.sheet .fig :is(.cmp,.fl,.bars,.kzd-v,.kzr-h) .rs:not(.pill):not(.go):not(.nv){margin:0 3px}
.tx.sheet .rs.s-hide::before{top:-4px;bottom:-4px}
/* M2 図の中の札：高さ34px・白抜きの字15px・押せる範囲は上下3px足して40px（隣と重ならない） */
.tx.sheet .fig .pill.rs.s-hide,
.tx.sheet .fig .cmp .rs.s-hide,
.tx.sheet .fig .fl .rs.s-hide,
.tx.sheet .fig .tk .rs.s-hide,
.tx.sheet .fig .bars .rs.s-hide,
.tx.sheet .fig .way .rs.s-hide,
.tx.sheet .fig .kzr .rs.s-hide,
.tx.sheet .fig .kzd-r .rs.s-hide{min-height:34px}
.tx.sheet .fig .pill.rs.s-hide .hv,
.tx.sheet .fig .cmp .rs.s-hide .hv,
.tx.sheet .fig .fl .rs.s-hide .hv,
.tx.sheet .fig .tk .rs.s-hide .hv,
.tx.sheet .fig .bars .rs.s-hide .hv,
.tx.sheet .fig .way .rs.s-hide .hv,
.tx.sheet .fig .kzr .rs.s-hide .hv,
.tx.sheet .fig .kzd-r .rs.s-hide .hv{font-size:15px}
.tx.sheet .fig .pill.rs.s-hide::before,
.tx.sheet .fig .cmp .rs.s-hide::before,
.tx.sheet .fig .fl .rs.s-hide::before,
.tx.sheet .fig .tk .rs.s-hide::before,
.tx.sheet .fig .bars .rs.s-hide::before,
.tx.sheet .fig .way .rs.s-hide::before,
.tx.sheet .fig .kzr .rs.s-hide::before,
.tx.sheet .fig .kzd-r .rs.s-hide::before{top:-3px;bottom:-3px}
.tx.sheet .tk .pill.rs{margin-bottom:6px}
.tk .pill.ng,.tk .pill.ok{text-align:left}
/* M3 二択の札（「／」入り）：答えを出す1つの札に見えるよう、右端に白い丸囲みの「？」 */
.tx.sheet .rs.s-hide[data-hint*="／"] .hv::after{content:"?";display:inline-block;box-sizing:border-box;width:17px;height:17px;margin-left:6px;border:1.5px solid #fff;border-radius:50%;font-size:12px;font-weight:900;line-height:14px;text-align:center;vertical-align:1px}
/* M5 ひっかけあるある：赤シート中だけ、解説を閉じて「答えと解説を見る」で開く */
.hk-btn{display:none}
.tx.sheet .hk-btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin-top:8px;border:2px solid var(--ink);background:var(--soft);color:var(--ink);border-radius:999px;font:inherit;font-size:15px;font-weight:900;cursor:pointer}
.hk-btn .c{display:none}
.tx.sheet .hk.hk-open .hk-btn .c{display:inline}
.tx.sheet .hk.hk-open .hk-btn .o{display:none}
.tx.sheet .hk:not(.hk-open) .hk-ans{display:none}
.hk-ans{margin-top:6px}

/* N2・N7 赤い札の最低の高さは34px（文の中・図・数字一覧で同じ）。押せる範囲は上下3pxで40px、札どうしの隙間は8px以上 */
.tx.sheet .rs.s-hide{min-height:34px;min-width:44px}
.tx.sheet .rs.s-hide::before{top:-3px;bottom:-3px}
/* N1 赤シート中は、意味のまとまりごとに行を分ける（赤シートなしでは今までどおり1続き） */
.kzl{display:inline}
.tx.sheet .kzl{display:block}
/* N5 svg の中の数字：赤シート中だけ「○万円」の形に差し替え、連動する札（または押す）で元に戻る */
.sg .sh{display:none}
.sg rect.sh{fill:#8E3B3B}
.sg text.sh{fill:#fff}
.tx.sheet .sg.sg-hide .sh{display:inline}
.tx.sheet .sg.sg-hide .sa{display:none}
.tx.sheet .sg.sg-hide{cursor:pointer}
/* N4 棒の中の札（濃い地の上）：ふだんは下線なし、赤シート中に開いたら白い点線 */
.seg .rs{box-shadow:none}
.tx.sheet .seg .rs.s-open{text-decoration-color:#fff}
.tx.sheet .fig .bar{height:auto;min-height:44px}

/* M1 第11回「今日のポイント」：赤シート中は、媒介・代理・みんな合わせてを3行に分け、札の位置を左でそろえる */
.kz3{display:inline}
.kz3r,.kz3l,.kz3v{display:inline}
.tx.sheet .kz3{display:grid;grid-template-columns:max-content max-content;column-gap:8px;row-gap:4px;align-items:center;margin-top:6px}
.tx.sheet .kz3r{display:contents}
.tx.sheet .kz3l,.tx.sheet .kz3v{display:block}
.tx.sheet .kz3 .mk{box-shadow:none}
/* M7 第11回 図2・図4：説明は15px、金額・計算結果は16px以上 */
.kzr-e{font-size:15px;line-height:1.7}
.kzr-e .kzr-l:first-child{font-size:16px;font-weight:900;color:var(--text)}
.kzr-e .g{font-size:17px}
.fig.f4 .seg{font-size:16px;line-height:1.35;padding-top:4px;padding-bottom:4px}
.fig.f4 .bar{height:auto;min-height:44px}
.fig.f4 .brow .lb{font-size:15px}
.fig.f4 .seg{white-space:nowrap;padding-left:6px;padding-right:6px;font-size:15px}
.tx.sheet .fig.f4 .seg .rs{margin:4px 1px}
.fig.f4 .seg.g{flex:0 0 41% !important;font-size:14px}
.fig.f4 .seg.g + .seg{flex:1 1 0 !important;min-width:0;font-size:14px;padding-left:4px;padding-right:4px}
`,
  HEADCSS: `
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

/* ===== 改善版（試し）：やさしいテキストの画面（購入ずみ・見本）===== */
/* R9 見出しが上の固定の帯に隠れない：帯の実際の高さ＋20px（高さは動きの側が --kz-sm に入れる） */
#text1,#text2,#numbers,#honban,#point,.qset,.sec{scroll-margin-top:var(--kz-sm,100px)}
.is-buyer #text1,.is-buyer #text2,.is-buyer #numbers,.is-buyer #honban,.is-buyer .qset{scroll-margin-top:var(--kz-sm,100px)}
/* R24 上の帯は1段：前半｜後半｜過去問1選＋右端に赤シートのスイッチ。帯の下の細い1行は、赤シートがかかっている間だけ */
.jump.kz-withsw{gap:4px}
.jump.kz-withsw .jb{flex:1 1 auto;font-size:13px;padding:0 6px;min-width:0}
.jump .sb2-lab{font-size:12px;margin-left:8px;flex:0 0 7em;width:7em;text-align:right;white-space:nowrap}
.jump .sb2{margin-left:0}
.sbar2{height:auto;min-height:26px;padding-top:2px;padding-bottom:2px;background:#EAF6F9;border-bottom:0;padding:0 16px;justify-content:center;gap:0}
.sbar2 .sb2-cnt{margin:0;flex:1 0 100%;font-size:min(14px,3.3vw);line-height:1.5;font-weight:700;color:#3D444C;white-space:nowrap;text-align:left}
.shint > span:first-child{display:none}
/* K10 帯の下：2行の間4px・下に6pxと細い下線 */
.sbar2:not(:has(.sb2-cnt.is-note)){padding-bottom:6px !important;border-bottom:1px solid #B9D3DA}
.sbar2:not(:has(.sb2-cnt.is-note)) .sb2-cnt{margin-top:4px}
/* K13 過去問1選の頭は、帯の下20〜32pxから */
#honban,.is-buyer #honban{scroll-margin-top:var(--kz-smh,100px) !important}
.sbar2.kz-off{visibility:hidden}
.sbar2:has(.sb2-cnt:empty):not(:has(.kz-numlink)){display:none}
.sbar2{flex-wrap:wrap;justify-content:flex-start;column-gap:16px;row-gap:0}
.shint{display:none !important}
.sbar2 .kz-sh{display:none;font-size:12px;line-height:1.5;color:#4F5963;margin-left:auto;white-space:nowrap}
/* 帯が3行になるので、一言は帯に出さない */
.sbar2:has(.sb2-cnt.is-note){position:static;height:auto;background:none;justify-content:space-between;align-items:center;padding:0 16px}
.sbar2 .sb2-cnt.is-note{font-size:12px;font-weight:400;line-height:1.5;color:#4F5963;text-align:right;white-space:normal}
.jb .jn{background:transparent;color:var(--ink);border:1.5px solid var(--ink)}
.jump .jb.is-cur{background:#E3F8FC;border:2px solid #0A6477;color:#0A6477;font-weight:900;box-shadow:none}
/* G19 予告の行の左に「今回の数字へ」／購入ずみは右上に「印刷用PDF」 */
.sbar2 .kz-pdf2{display:none;font-size:14px;font-weight:700;color:#0A6477;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.sbar2 .kz-pdf2{display:inline-block}
.sbar2:has(.sb2-cnt.is-note){flex-wrap:wrap;row-gap:0;justify-content:flex-start}
.sbar2 .sb2-cnt.is-note{flex:1 0 100%;text-align:right}
.sbar2 .kz-numlink{display:none;font-size:14px;font-weight:700;color:#0A6477;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.sbar2 .kz-numlink{display:inline-block}
.top .kz-pdf{margin-left:auto;margin-right:8px;font-size:12px;font-weight:700;color:#0A6477;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.is-buyer .top .smp{margin-left:0;white-space:nowrap}
.is-buyer .page>.top{flex-wrap:nowrap;gap:6px}
.is-buyer .page>.top>span:first-child{flex:1 1 auto;min-width:0;font-size:14px}
.is-buyer .top .smp{font-size:12px;padding:1px 8px}
/* G21 見本の表の見出しは折り返さない */
.tt th{white-space:nowrap}
/* B7 重なった「今日のポイント」2枚は出さない */
#point{display:none}
/* C2 買った人の見え方では、過去問1選の下の「第1回の見本」の箱ごと出さない／C3 見出しの丸数字は外す */
.is-buyer .tbox{display:none}
.is-buyer #honban>.sec-h::before{display:none}
.is-buyer #honban>.sec-h{gap:0}
/* R23 印刷用のA4版は、購入ずみではメニューの1か所だけ */
.is-buyer .pdfrow{display:none}
/* R25 購入ずみの頭：音声の所を低く */
.is-buyer .page>.listen{min-height:40px;padding:6px 16px;margin-top:8px;font-size:15px}
.is-buyer .page>.oapps{margin:4px 0 0;font-size:13px;line-height:1.5}
/* R6 ボタンの色：濃い青緑の塗り＋白い字は「LINEで受け取る」「購入する」だけ。「後半の3問も解く」は淡い水色＋濃い青緑の枠 */
.page .line-inv a.lbtn{background:#E3F8FC;color:var(--ink);border:2px solid var(--ink);font-weight:900;box-shadow:none}
.hrow[hidden]{display:none}
/* M4 赤シート中の上の固定の帯を 92px 以内に：1段目（節・赤シートを外す）48px／2段目 左＝今回の数字へ・印刷用PDF、右＝残り○か所／3段目 14px の一言。上の余白は5px（1行のときも） */
.sbar2{padding-top:5px !important}
.sbar2:not(:has(.sb2-cnt.is-note)){padding-top:5px !important;padding-bottom:5px !important}
.sbar2:has(.kz-hint):not(:has(.sb2-cnt.is-note)){padding-bottom:2px !important}
.sbar2:not(:has(.sb2-cnt.is-note)) .sb2-cnt{display:contents}
.sbar2 .kz-rest{margin-left:auto;font-size:14px;line-height:19px;font-weight:700;color:#3D444C;white-space:nowrap}
.sbar2 .kz-hint{flex:1 0 100%;margin-top:3px;font-size:14px;line-height:17px;font-weight:700;color:#3D444C;white-space:nowrap}
.sbar2 .kz-numlink,.sbar2 .kz-pdf2{line-height:19px;text-underline-offset:2px}
/* N3 帯は 90px：1段目 44px（ボタンの大きさ・字は同じ）＋ 2・3段目 46px */
:root{--navh:44px}
.jump{height:44px !important;padding-top:1px !important;padding-bottom:1px !important}
.sbar2{top:44px !important}
.sbar2:not(:has(.sb2-cnt.is-note)){padding-top:4px !important}

/* ===== 改善版（試し）：見本ページ ===== */
/* B2 違いの表：やさしいテキストの列だけ薄い水色 */
.tt th:nth-child(4),.tt td:nth-child(4){background:#E3F8FC}
/* B1 購入の1枚 */
.buycard{background:#fff;border:2px solid var(--ink);border-radius:14px;padding:18px 16px 16px;text-align:center}
.buycard h2{font-size:19px;font-weight:900;color:var(--ink);line-height:1.4}
.buycard p{font-size:15px;line-height:1.75;margin-top:6px;text-align:left}
.buycard p.price{font-weight:700;color:var(--text);font-size:16px;text-align:center}
.buycard p.price .pr-n{font-size:20px;font-weight:900}
.buycard p.price2{font-size:14px;text-align:center;margin-top:2px}
.buycard .smp-buy{margin-top:14px}
/* B3 下の登録のカード：ボタンは2つとも白地＋枠 */
.line-cta .btn{background:#fff;color:var(--ink);border:1.5px solid var(--ink)}
.buycard .smp-a4{display:flex;align-items:center;gap:12px;justify-content:center;margin-top:14px;padding-top:12px;border-top:1px solid #DCE7EB;color:var(--ink);font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:3px;text-align:left}
.buycard .smp-a4 img{width:64px;height:auto;flex:0 0 64px;border:1px solid #D5DBE0;border-radius:4px}
.line-cta .head{font-size:16px}
`
};

export const BUYER_CSS = `
/* ===== 改善版（試し）：やさしいテキストの画面（購入ずみ・見本）===== */
/* R9 見出しが上の固定の帯に隠れない：帯の実際の高さ＋20px（高さは動きの側が --kz-sm に入れる） */
#text1,#text2,#numbers,#honban,#point,.qset,.sec{scroll-margin-top:var(--kz-sm,100px)}
.is-buyer #text1,.is-buyer #text2,.is-buyer #numbers,.is-buyer #honban,.is-buyer .qset{scroll-margin-top:var(--kz-sm,100px)}
/* R24 上の帯は1段：前半｜後半｜過去問1選＋右端に赤シートのスイッチ。帯の下の細い1行は、赤シートがかかっている間だけ */
.jump.kz-withsw{gap:4px}
.jump.kz-withsw .jb{flex:1 1 auto;font-size:13px;padding:0 6px;min-width:0}
.jump .sb2-lab{font-size:12px;margin-left:8px;flex:0 0 7em;width:7em;text-align:right;white-space:nowrap}
.jump .sb2{margin-left:0}
.sbar2{height:auto;min-height:26px;padding-top:2px;padding-bottom:2px;background:#EAF6F9;border-bottom:0;padding:0 16px;justify-content:center;gap:0}
.sbar2 .sb2-cnt{margin:0;flex:1 0 100%;font-size:min(14px,3.3vw);line-height:1.5;font-weight:700;color:#3D444C;white-space:nowrap;text-align:left}
.shint > span:first-child{display:none}
/* K10 帯の下：2行の間4px・下に6pxと細い下線 */
.sbar2:not(:has(.sb2-cnt.is-note)){padding-bottom:6px !important;border-bottom:1px solid #B9D3DA}
.sbar2:not(:has(.sb2-cnt.is-note)) .sb2-cnt{margin-top:4px}
/* K13 過去問1選の頭は、帯の下20〜32pxから */
#honban,.is-buyer #honban{scroll-margin-top:var(--kz-smh,100px) !important}
.sbar2.kz-off{visibility:hidden}
.sbar2:has(.sb2-cnt:empty):not(:has(.kz-numlink)){display:none}
.sbar2{flex-wrap:wrap;justify-content:flex-start;column-gap:16px;row-gap:0}
.shint{display:none !important}
.sbar2 .kz-sh{display:none;font-size:12px;line-height:1.5;color:#4F5963;margin-left:auto;white-space:nowrap}
/* 帯が3行になるので、一言は帯に出さない */
.sbar2:has(.sb2-cnt.is-note){position:static;height:auto;background:none;justify-content:space-between;align-items:center;padding:0 16px}
.sbar2 .sb2-cnt.is-note{font-size:12px;font-weight:400;line-height:1.5;color:#4F5963;text-align:right;white-space:normal}
.jb .jn{background:transparent;color:var(--ink);border:1.5px solid var(--ink)}
.jump .jb.is-cur{background:#E3F8FC;border:2px solid #0A6477;color:#0A6477;font-weight:900;box-shadow:none}
/* G19 予告の行の左に「今回の数字へ」／購入ずみは右上に「印刷用PDF」 */
.sbar2 .kz-pdf2{display:none;font-size:14px;font-weight:700;color:#0A6477;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.sbar2 .kz-pdf2{display:inline-block}
.sbar2:has(.sb2-cnt.is-note){flex-wrap:wrap;row-gap:0;justify-content:flex-start}
.sbar2 .sb2-cnt.is-note{flex:1 0 100%;text-align:right}
.sbar2 .kz-numlink{display:none;font-size:14px;font-weight:700;color:#0A6477;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.sbar2 .kz-numlink{display:inline-block}
.top .kz-pdf{margin-left:auto;margin-right:8px;font-size:12px;font-weight:700;color:#0A6477;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
.is-buyer .top .smp{margin-left:0;white-space:nowrap}
.is-buyer .page>.top{flex-wrap:nowrap;gap:6px}
.is-buyer .page>.top>span:first-child{flex:1 1 auto;min-width:0;font-size:14px}
.is-buyer .top .smp{font-size:12px;padding:1px 8px}
/* G21 見本の表の見出しは折り返さない */
.tt th{white-space:nowrap}
/* B7 重なった「今日のポイント」2枚は出さない */
#point{display:none}
/* C2 買った人の見え方では、過去問1選の下の「第1回の見本」の箱ごと出さない／C3 見出しの丸数字は外す */
.is-buyer .tbox{display:none}
.is-buyer #honban>.sec-h::before{display:none}
.is-buyer #honban>.sec-h{gap:0}
/* R23 印刷用のA4版は、購入ずみではメニューの1か所だけ */
.is-buyer .pdfrow{display:none}
/* R25 購入ずみの頭：音声の所を低く */
.is-buyer .page>.listen{min-height:40px;padding:6px 16px;margin-top:8px;font-size:15px}
.is-buyer .page>.oapps{margin:4px 0 0;font-size:13px;line-height:1.5}
/* R6 ボタンの色：濃い青緑の塗り＋白い字は「LINEで受け取る」「購入する」だけ。「後半の3問も解く」は淡い水色＋濃い青緑の枠 */
.page .line-inv a.lbtn{background:#E3F8FC;color:var(--ink);border:2px solid var(--ink);font-weight:900;box-shadow:none}
.hrow[hidden]{display:none}
/* M4 赤シート中の上の固定の帯を 92px 以内に：1段目（節・赤シートを外す）48px／2段目 左＝今回の数字へ・印刷用PDF、右＝残り○か所／3段目 14px の一言。上の余白は5px（1行のときも） */
.sbar2{padding-top:5px !important}
.sbar2:not(:has(.sb2-cnt.is-note)){padding-top:5px !important;padding-bottom:5px !important}
.sbar2:has(.kz-hint):not(:has(.sb2-cnt.is-note)){padding-bottom:2px !important}
.sbar2:not(:has(.sb2-cnt.is-note)) .sb2-cnt{display:contents}
.sbar2 .kz-rest{margin-left:auto;font-size:14px;line-height:19px;font-weight:700;color:#3D444C;white-space:nowrap}
.sbar2 .kz-hint{flex:1 0 100%;margin-top:3px;font-size:14px;line-height:17px;font-weight:700;color:#3D444C;white-space:nowrap}
.sbar2 .kz-numlink,.sbar2 .kz-pdf2{line-height:19px;text-underline-offset:2px}
/* N3 帯は 90px：1段目 44px（ボタンの大きさ・字は同じ）＋ 2・3段目 46px */
:root{--navh:44px}
.jump{height:44px !important;padding-top:1px !important;padding-bottom:1px !important}
.sbar2{top:44px !important}
.sbar2:not(:has(.sb2-cnt.is-note)){padding-top:4px !important}
`;

export const SAMPLE_FIG = {"FIG7_NEW": "<svg viewBox=\"0 0 340 154\" role=\"img\" aria-label=\"%s\">\n        <text x=\"120\" y=\"14\" font-size=\"13\" font-weight=\"900\" fill=\"#0A6477\" text-anchor=\"middle\">聴聞の公示</text>\n        <text x=\"250\" y=\"14\" font-size=\"13\" font-weight=\"900\" fill=\"#0A6477\" text-anchor=\"middle\">処分の日</text>\n        <path d=\"M4 34 H336\" stroke=\"#C9CED3\" stroke-width=\"3\"/>\n        <rect x=\"120\" y=\"26\" width=\"130\" height=\"16\" fill=\"#B8EEF8\"/>\n        <rect x=\"6\" y=\"23\" width=\"100\" height=\"22\" rx=\"3\" fill=\"#E3F8FC\" stroke=\"#0A6477\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/>\n        <text x=\"56\" y=\"39\" font-size=\"13\" font-weight=\"900\" fill=\"#0A6477\" text-anchor=\"middle\">前60日以内</text>\n        <circle cx=\"120\" cy=\"34\" r=\"6\" fill=\"#0A6477\"/><circle cx=\"250\" cy=\"34\" r=\"6\" fill=\"#0A6477\"/>\n        <path d=\"M185 30 V50\" stroke=\"#0A6477\" stroke-width=\"2.5\"/>\n        <text x=\"185\" y=\"66\" font-size=\"13\" font-weight=\"900\" fill=\"#0A6477\" text-anchor=\"middle\">廃業届</text>\n        <text x=\"0\" y=\"101\" font-size=\"14\" font-weight=\"900\" fill=\"#111820\">取り消された人</text>\n        <rect x=\"124\" y=\"82\" width=\"212\" height=\"28\" rx=\"5\" fill=\"#F1F2F4\" stroke=\"#5A626B\" stroke-width=\"1.5\"/>\n        <text x=\"230\" y=\"101\" font-size=\"14\" font-weight=\"900\" fill=\"#3D444C\" text-anchor=\"middle\">取消しの日から5年</text>\n        <text x=\"0\" y=\"139\" font-size=\"14\" font-weight=\"900\" fill=\"#111820\">駆け込み廃業</text>\n        <rect x=\"124\" y=\"120\" width=\"212\" height=\"28\" rx=\"5\" fill=\"#F1F2F4\" stroke=\"#5A626B\" stroke-width=\"1.5\"/>\n        <text x=\"230\" y=\"139\" font-size=\"14\" font-weight=\"900\" fill=\"#3D444C\" text-anchor=\"middle\">原則、届出の日から5年</text>\n      </svg>", "KEKKAKU_OLD": "<span class=\"pp\"><svg class=\"ic\" viewBox=\"0 0 48 48\"><circle cx=\"24\" cy=\"15\" r=\"8\" fill=\"#fff\" stroke=\"#5A626B\" stroke-width=\"2.5\"/><path d=\"M9 43 C9 30 39 30 39 43\" fill=\"#fff\" stroke=\"#5A626B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/></svg><span style=\"color:var(--gray-ink)\">欠格の役員<br>（非常勤でも）</span></span>", "KEKKAKU_NEW": "<span class=\"pp\"><svg class=\"ic\" viewBox=\"0 0 48 48\"><circle cx=\"24\" cy=\"15\" r=\"8\" fill=\"#F1F2F4\" stroke=\"#3D444C\" stroke-width=\"2.5\"/><path d=\"M9 43 C9 30 39 30 39 43\" fill=\"#F1F2F4\" stroke=\"#3D444C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M32 3 L44 15 M44 3 L32 15\" stroke=\"#3D444C\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg><span style=\"color:#111820\"><b style=\"font-weight:900\">欠格の役員</b><br>（非常勤でも）</span></span>"};

export const OPS_SAMPLE = [{"t": "tiers_rep","o": "<h2><span class=\"nb\">【図解と3問】のページで</span><span class=\"nb\">見られるもの</span></h2>","n": "<h2>無料のページと、やさしいテキストのちがい</h2>","c": 1},{"t": "tiers_rep","o": "aria-label=\"図解と3問のページで見られるもの\"","n": "aria-label=\"無料のページと、やさしいテキストのちがい\"","c": 1},{"t": "tiers_insert","o": "    <div class=\"pdfrow\">\n","buy": "  <section class=\"buycard\" id=\"buycard\" aria-label=\"やさしいテキストの購入\">\n    <h2>やさしいテキスト</h2>\n    <p>全41回ぶんを、放送の順に追加していきます。図をすべて・今回の数字・赤シート・印刷用のA4版つき。</p>\n    <p class=\"price\"><span>スタート価格 </span><b class=\"pr-n\">2,480円</b><span>（税込）</span></p>\n    <p class=\"price2\">通常 2,980円（税込）。1月12日までは、どなたもスタート価格です。</p>\n    <a class=\"smp-buy\" href=\"/kounyu.html\" data-umami-event=\"text-sample-buy\" data-umami-event-ep=\"1\" data-umami-event-pos=\"bottom\">購入する</a>\n    <a class=\"smp-a4\" href=\"/ep/1/text/yasashii-text-01-a4.pdf\" target=\"_blank\" rel=\"noopener\" data-umami-event=\"text-a4-pdf\" data-umami-event-ep=\"1\"><img src=\"/ep/1/text/a4-p1.webp\" width=\"64\" height=\"90\" alt=\"\"><span>第1回のA4版（PDF）を開く</span></a>\n  </section>\n"},{"t": "rep","o": "        <div class=\"over kk-over\">チャレンジ！</div>\n","n": "","c": 1},{"t": "rep","o": "<p class=\"head\" id=\"lineHead\"><span class=\"nb\">過去問1選と図解の抜粋は、</span><span class=\"nb\">LINEかメールで</span></p>","n": "<p class=\"head\" id=\"lineHead\"><span class=\"nb\">毎週の図解と3問は、</span><span class=\"nb\">LINEかメールで届きます（無料）</span></p>","c": 1},{"t": "fn","k": "narrow1"},{"t": "rep","o": "    <p class=\"smp-prep smp-open\">第1回を、見本として公開しています。</p>\n","n": "","c": 1},{"t": "rex","p": "<thead>.*?</thead>","n": "<thead><tr><th></th><th>そのまま</th><th>無料登録</th><th>有料版</th></tr></thead>"},{"t": "rex","p": "  <nav class=\"links\" aria-label=\"ほかのページ\">.*?</nav>\\n\\n","n": ""},{"t": "rex","p": "    <div class=\"pdfrow\">.*?</div>\\n","n": ""},{"t": "rep","o": "<br><span class=\"nb\">登録無料です。</span></p>","n": "</p>","c": 1},{"t": "rep","o": ">LINEで受け取る</a>","n": ">LINEで無料登録</a>","c": 1},{"t": "rep","o": ">メールで受け取る</a>","n": ">メールで無料登録</a>","c": 1},{"t": "rex","p": "<p class=\"body\" id=\"lineBody\">.*?</p>","n": "<p class=\"body\" id=\"lineBody\"><span class=\"nb\">毎週月曜に、同じ中身が届きます。</span><span class=\"nb\">読み物「だから、そうなっているのか。」</span><span class=\"nb\">（7話のPDF）もお届けします。</span></p>"},{"t": "rex","p": "<p class=\"body\" id=\"lineGift\">.*?</p>\\n?","n": ""},{"t": "rep","o": "<span class=\"pp\"><svg class=\"ic\" viewBox=\"0 0 48 48\"><circle cx=\"24\" cy=\"15\" r=\"8\" fill=\"#F1F2F4\" stroke=\"#3D444C\" stroke-width=\"2.5\"/><path d=\"M9 43 C9 30 39 30 39 43\" fill=\"#F1F2F4\" stroke=\"#3D444C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M32 3 L44 15 M44 3 L32 15\" stroke=\"#3D444C\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg><span style=\"color:#111820\"><b style=\"font-weight:900\">欠格の役員</b><br>（非常勤でも）</span></span>","n": "<span class=\"pp\" style=\"border:2px solid #0A6477;background:#E3F8FC;border-radius:8px;padding:4px 8px;margin:0 8px\"><svg class=\"ic\" viewBox=\"0 0 48 48\"><circle cx=\"24\" cy=\"15\" r=\"8\" fill=\"#F1F2F4\" stroke=\"#3D444C\" stroke-width=\"2.5\"/><path d=\"M9 43 C9 30 39 30 39 43\" fill=\"#F1F2F4\" stroke=\"#3D444C\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><path d=\"M32 3 L44 15 M44 3 L32 15\" stroke=\"#3D444C\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></svg><span style=\"color:#111820\"><b style=\"font-weight:900\">欠格の役員</b><br>（非常勤でも）</span></span>","c": 1},{"t": "rep","o": "</svg>本人</span>\n          <span class=\"pp\">","n": "</svg>本人</span>\n          <span class=\"kz-arr\" aria-hidden=\"true\">→</span>\n          <span class=\"pp\">","c": 1},{"t": "rep","o": "</svg>法定代理人</span>","n": "</svg><span>法定代理人<small style=\"display:block\">も見る</small></span></span>","c": 1},{"t": "fn","k": "mark_long"},{"t": "rex","p": "(<p class=\"hkq\">.*?</p>)(<p>.*?</p>)(</div>)","n": "\\1<button type=\"button\" class=\"hk-btn\" aria-expanded=\"false\"><span class=\"o\">答えと解説を見る</span><span class=\"c\">答えと解説をかくす</span></button><div class=\"hk-ans\">\\2</div>\\3"},{"t": "rex","p": "<div class=\"ntl\">(.*?)</div>","n": "<div class=\"ntl ntl-fold\"><div class=\"ntl-body\">\\1</div><button type=\"button\" class=\"ntl-more\" aria-expanded=\"false\"><span class=\"t-open\">続きを読む ›</span><span class=\"t-close\">たたむ</span></button></div>"},{"t": "rep","o": "<div class=\"lb\">拘禁刑以上の刑</div>\n      <div class=\"bars\"><span class=\"g full\">刑の執行を終わった日などから5年（罪の種類は問わない）</span></div>","n": "<div class=\"lb\">拘禁刑以上の刑</div>\n      <div class=\"bars\"><span class=\"g part\">罪の種類は問わない</span><span class=\"go gp\">刑の執行を終わった日などから5年</span></div>","c": 1},{"t": "rep","o": "<div class=\"lb\">罰金の刑（特定の罪だけ）</div>\n      <div class=\"bars\"><span class=\"g full\">刑の執行を終わった日などから5年</span></div>","n": "<div class=\"lb\">罰金の刑</div>\n      <div class=\"bars\"><span class=\"g part\">特定の罪だけ</span><span class=\"go gp\">刑の執行を終わった日などから5年</span></div>","c": 1},{"t": "rep","o": "<span class=\"nb\"><span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"いる／いらない\">免許がいる</span>。</span>","n": "<span class=\"nb\"><span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"いる／いらない\" data-g=\"s-iru\">免許がいる</span>。</span>","c": 1},{"t": "rep","o": "<span class=\"pill ok rs\" role=\"button\" tabindex=\"0\" data-hint=\"いる／いらない\">免許がいる</span><span>くり返し売る</span>","n": "<span class=\"pill ok rs\" role=\"button\" tabindex=\"0\" data-hint=\"いる／いらない\" data-g=\"s-iru\">免許がいる</span><span>くり返し売る</span>","c": 1},{"t": "rep","o": "<span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"知事／大臣\">知事</span>、","n": "<span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"知事／大臣\" data-g=\"s-chiji\">知事</span>、","c": 1},{"t": "rep","o": "<span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"知事／大臣\">大臣</span>。","n": "<span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"知事／大臣\" data-g=\"s-daijin\">大臣</span>。","c": 1},{"t": "rep","o": "</svg>\n          知事の免許</div>","n": "</svg>\n          <span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"知事／大臣\" data-g=\"s-chiji\">知事</span>の免許</div>","c": 1},{"t": "rep","o": "</svg>\n          国土交通大臣の免許</div>","n": "</svg>\n          国土交通<span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"知事／大臣\" data-g=\"s-daijin\">大臣</span>の免許</div>","c": 1},{"t": "rep","o": "<span>宅建業法の違反・暴力団対策法の違反・傷害や暴行、脅迫などの暴力系の罪・<b class=\"rs\"","n": "<span><span class=\"kzl\">宅建業法の違反・暴力団対策法の違反・</span><span class=\"kzl\">傷害や暴行、脅迫などの</span><span class=\"kzl\">暴力系の罪・<b class=\"rs\"","c": 1},{"t": "rep","o": ">背任</b></span></div>","n": ">背任</b></span></span></span></div>","c": 1},{"t": "rep","o": "<span><b><span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"道○○○○\">道路交通法</span>の違反</b>などの罰金。<b><span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"控○\">控訴</span>している間</b>も（刑が確定していない）</span>","n": "<span><span class=\"kzl\"><b><span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"道○○○○\">道路交通法</span>の違反</b>などの罰金。</span><span class=\"kzl\"><b><span class=\"rs\" role=\"button\" tabindex=\"0\" data-hint=\"控○\">控訴</span>している間</b>も</span><span class=\"kzl\">（刑が確定していない）</span></span>","c": 1},{"t": "fn","k": "kk"},{"t": "fn","k": "sheet"},{"t": "fn","k": "style","m": "<template id=\"tpl-css\"><style>","css": "T1"},{"t": "fn","k": "head","css": "HEADCSS","js": "KZ"}];

export const OPS_SHEET = [{"t": "rep","o": "        items.push({el: el, html: el.innerHTML, hint: el.getAttribute('data-hint') || '', open: false});","n": "        items.push({el: el, html: el.innerHTML, hint: el.getAttribute('data-hint') || '', open: false, g: el.getAttribute('data-g') || ''});","c": 1},{"t": "rep","o": "      var hid = 0;\n      items.forEach(function (it) { if (on && !it.open) { hid += 1; } });","n": "      var hid = 0, seenG = {};\n      items.forEach(function (it) { if (on && !it.open) { if (it.g) { if (seenG[it.g]) { return; } seenG[it.g] = 1; } hid += 1; } });","c": 1},{"t": "rep","o": "    var endEl = opts.end || null, hintEl = opts.hint || null;\n","n": "    var sgs = [];\n    roots.forEach(function (root) { Array.prototype.forEach.call(root.querySelectorAll('.sg'), function (el) { var o = {el: el, g: el.getAttribute('data-g') || '', open: false}; sgs.push(o); el.addEventListener('click', function () { if (!on) { return; } var mem = items.filter(function (x) { return o.g && x.g === o.g; }); if (mem.length) { mem[0].el.click(); } else { var v = !o.open; sgs.forEach(function (q) { if (q === o || (o.g && q.g === o.g)) { q.open = v; } }); syncSg(); } }); }); });\n    function syncSg() { sgs.forEach(function (o) { var mem = items.filter(function (x) { return o.g && x.g === o.g; }); var op = mem.length ? mem.some(function (x) { return x.open; }) : o.open; o.el.classList.toggle('sg-hide', on && !op); }); }\n    var endEl = opts.end || null, hintEl = opts.hint || null;\n","c": 1},{"t": "rep","o": "      items.forEach(paint);\n      count();\n","n": "      items.forEach(paint);\n      count(); syncSg();\n","c": 1},{"t": "rep","o": "    function flip() { stopAuto(); on = !on; if (on) {","n": "    function flip() { stopAuto(); on = !on; if (on) { sgs.forEach(function (o) { o.open = false; });","c": 1},{"t": "rep","o": "        it.open = !it.open;\n        paint(it); count();","n": "        it.open = !it.open;\n        paint(it);\n        if (it.g) { items.forEach(function (x) { if (x !== it && x.g === it.g) { x.open = it.open; paint(x); } }); }\n        count(); syncSg();","c": 1},{"t": "rep","o": "      roots.forEach(function (r) { var w = r.querySelector('.tx'); if (w) { w.classList.toggle('sheet', on); } });\n","n": "      roots.forEach(function (r) { var w = r.querySelector('.tx'); if (w) { w.classList.toggle('sheet', on); } });\n      roots.forEach(function (r) { Array.prototype.forEach.call(r.querySelectorAll('.hk'), function (h) { h.classList.remove('hk-open'); var b = h.querySelector('.hk-btn'); if (b) { b.setAttribute('aria-expanded', 'false'); } }); });\n","c": 1}];

export const OPS_VIEWCSS = [{"t": "rep","o": ".is-buyer #text1,.is-buyer #text2,.is-buyer .qset{scroll-margin-top:calc(var(--navh) + 44px)}","n": "","c": 1}];

