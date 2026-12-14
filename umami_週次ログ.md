# Umami 週次ログ（進捗トラッカー）

計測対象：進捗トラッカー（website-id 99a5370c）。トラッカーと○×問題集を同一IDで計測し、ホスト名／パスで分離。
流入はLINE一本のためリファラ分析は対象外。母数が小さいうちは週次の上下は誤差。傾向判断・施策は月次とあわせて行う。

2026-08-26以降、メインLP（mimiobo.vercel.app）も同一website-idで計測に入る。週次集計時はホスト名で分離すること。

2026-10-13以降、ITパスポートLP（www.mimiobo.com/itpass）も同一website-idで計測に入る（Umami無料プランのサイト上限1件のため）。ホスト名は宅建のメインHPと同じ www.mimiobo.com なので、**パスが /itpass で始まるものはITパス分**として宅建の数字から除いて読むこと。ITパスのイベント：itpass_mail_click（開講案内）、itpass_udemy_click（Udemy）。

毎週月曜、Umami「進捗トラッカー」を Last 7 days で開いて1行追記する。

| 取得日 | 期間 | Visitors(人) | Visits(回) | Views(PV) | 直帰率 | 前週比(V/V/V) | トラッカー | ○×問題集 | 一言 |
|---|---|---|---|---|---|---|---|---|---|
| 2026-06-22 | 6/15–6/22 | 3 | 3 | 4 | 67% | +100%/+100%/+100% | 2人 | 1人 | Umami計測開始週（6/22導入）。実質初日の数本＝ベースライン。前週比は母数ほぼゼロ比較で意味なし |
| 2026-06-29 | 6/22–6/29 | 37 | 42 | 71 | 71% | +100%/+100%/+100% | 31人 | 4人 | 初の本格1週間。トラッカーが31人でほぼ全部、○×問題集(/)は4人（他C:/Claude…はKeiのローカル検証）。前週比は前週が導入直後でほぼ空のため意味薄。直帰率71%は単発閲覧多めだが母数小さく誤差レンジ |
| 2026-07-05 | 6/28–7/5 | 44 | 56 | 86 | 71% | +51%/+64%/+45%（Umami表示。前週ログ実数比では+19%/+33%/+21%） | 32人 | 11人 | 2週目も増加。トラッカー32人（65%）が主役は変わらず、○×問題集(/)が4→11人に伸びたのが今週の変化点（無料サンプル分か）。iOS webview 73%＝LINE経由で整合。7/4にPV22の山。直帰率71%横ばい、母数小さく誤差レンジ |
| 2026-07-06 | 6/29–7/6 | 47 | 62 | 95 | 69% | +27%/+47%/+33%（Umami表示。前行7/5取得と期間6日重複のため実質差分は小） | 29人 | 18人 | ○×問題集(/)が11→18人と続伸（無料サンプル効果の線が濃くなる）。トラッカーは29人（55%）で主役維持だが横ばい圏。7/4・7/5にPV22の山が連続。直帰率69%・母数小さく誤差レンジ。リファラにnote.com/LINE/Gmail |
| 2026-07-13 | 7/6–7/13 | 64 | 83 | 125 | 76% | +23%/+23%/+21% | 49人 | 16人 | 3週連続の増加基調。7/9-10に山、トラッカー優勢は変わらず |
| 2026-07-20 | 7/13–7/20 | 62 | 81 | 120 | 68% | 0%/-1%/-3% | 56人(71%) | 14人(18%) | 前週64人からほぼ横ばい（誤差レンジ）。トラッカーが引き続き主役、○×問題集(/)は16人→14人で微減。直帰率も68%で横ばい |
| 2026-07-28 | 7/21–7/28 | 59 | 67 | 87 | 78% | -32%/-41%/-48% | 49人(77%) | 13人(20%) | 2週連続の横ばいから一転、記録以来最大の週次下げ幅（Umami表示の前週比）。直帰率も68%→78%に上昇。ただし母数小さく誤差レンジの可能性あり、断定は避け次週で継続確認。トラッカー主役構図(77%)は変わらず、○×問題集(/)は14人→13人でほぼ横ばい。リファラはnote.comのみ観測(8人) |
| 2026-08-03 | 7/27–8/3 | 75 | 88 | 190 | 58% | +1%/+1%/+58%（Umami表示） | 41人(55%) | 20人(27%) | 先週の最大下げ幅は1週で回復＝誤差説確定。Views+58%の主因はweekly.html（週1過去問）新設初週24人/38views。kyozai.html14人・おみくじ11人が出現＝8月リッチメニュー稼働の傍証。直帰率78%→58%に改善。hostname分離不可のためページタイトルで判別 |
| 2026-08-07 | 8/3–8/7（途中集計・5日） | 105 | 134 | 251 | 31% | 参考:先週75/88/190 | 35人 | トップ18人＋おためし33人 | ⚠️月曜レビューではなく週の途中確認（Kei依頼）。**おみくじが42人でトップ**（先週11人→約4倍）＝8月リッチメニューの主動線化。1日あたりVisitorsは10.7→21.0で約2倍。直帰率58%→31%と大幅改善。教材一覧14→27人、週1過去問24→32人、無料おためし7→33人と全面増。逆に一問一答トップ(/)は20→18人・Views31→20と唯一の減。週1問正答率は71.9%→65.1%（回答数32→43で母数増）。現在地診断は8/6公開で4人・完走率100%だがLINE導線修正が8/6のため実質これから |
| 2026-08-11 | 8/4–8/11 | 70 | 87 | 156 | 12% | +15%/+16%/+6%（Umami表示） | 58人(24%) | 21人(9%) | 週次過去最高圏を維持。weekly.html2週目24→41人=初週スパイクの反動なし・定着シグナル。おみくじ41人(8/7中間の42人と一致=8月メニュー主動線で定着)、shindan.html22人(8/6公開の現在地診断)。日次ピークは8/10(月・配信日)Visitors約42、8/9が谷。直帰率58%→12%の急変は計測仕様変化の疑いで参考扱い。リファラ=note.com 2のみ |
| 2026-08-17 | 8/10–8/17 | 133 | 168 | 319 | 20% | +4%/+2%/+2%（API実測） | 61人(26%) | トップ27人＋#sample24人 | **今週からAPI取得に切替**：UIカードが2週連続でstale値(24〜29)を返す事故→API実測=133/168/319、APIの前週値は128/313で先週記録70/156はstale読み疑い＝絶対値は段差あり・実勢は前週比+4%。weekly.html36人(24→41→36で3週目定着)・おみくじ35・shindan27・kyozai23。リファラ=note.com 3のみ。お盆週でもサイトは堅調 |
| 2026-08-24 | 8/18–8/24 | 121 | 167 | 300 | 25% | -10%/-1%/-6%（API実測） | 56人(27%) | トップ23人＋#sample18人 | API取得2週目=前週比の連続性確立(APIの前週値134/169/320が先週記録と一致)。**kyozai.html 23→41人と急伸=直前対策発売前週の事前点火**。weekly.html33人(24→41→36→33で4週目定着)。おみくじ35→18人に半減=8月限定メニュー終盤の自然減とみる。shindan14人。リファラ=note.com 3のみ。全体は小幅減だが発売導線は温まっている |
| 2026-08-28 | 8/21–8/28 | 119 | 171 | 319 | 33% | -7%/+7%/+11%（API実測） | 43人(25%) | トップ36人＋#sample14人 | ※この行は当初「2026-08-31／8/24–8/31」と記載されていたが、ファイル更新時刻が8/28で確定したため8/28取得（週の途中集計）に訂正（2026-08-31のレビュー時に判明）。**メインHP(mimiobo.vercel.app)計測1週目=13visits**。Visitors微減だがVisits/Viewsは増＝1人あたりの回遊が深まった（totaltime 15,880→36,152で倍増）。直帰率25%→33%。**kyozai_cta_chokuzen が0件**＝直前対策(8/24発売)の主計測がまだ無反応、導線露出の見直し要。新導線もmodal_cta_kyozai 1・tracker_cta_kyozai 0・buyguide_cta_kyozai 0（buyguide_open 1のみ）と初動は弱い。buyguide_cta_noteは0で正常。home系はhome_share 5・home_cta_shindan 3・home_cta_kyozai 1・home_tokushoho 1。utm_sourceはstf計8(profile 4/ep01-03 4)・line step 3・yt_prof 2・note 1・ig_prof 1でプロフ貼り替え分が着弾、x_prof/note_profは0。tracker 56→43人・weekly 33→28人・shindan 14→5人・おみくじ18→15人と主要ページは軒並み減、kyozai.html 41→38人は横ばい圏。※APIの前週値(128/160/288)は先週ログ実数(121/167/300)と数時間の期間ずれで微差
| 2026-08-31 | 8/24–8/31 | 200 | 281 | 497 | 44% | +65%/+68%/+66%（API実測） | 63人(22%) | クイズトップ25人＋#sample11人 | **記録以来の最高値・全指標で過去最大**（前週値121/167/300は8/24行の実数と完全一致＝連続性OK）。増分の正体は**www.mimiobo.com 51人の新規計上**（メインHPのドメイン移行が今週稼働）。ホスト別はクイズ95／obofam.github.io 63（＝進捗トラッカーの本番。学習記録の蓄積があるため意図的にGitHub Pages側。一本化は来期／2026-08-31 Kei確認）／www.mimiobo.com 52／mimiobo.vercel.app 18。**メインHP系は51+18=69人でトラッカー(63人)を抜き最大の入口に**。**kyozai_cta_chokuzen が0→4件で直前対策の主計測がようやく初動**（同時にkyozai_flow_chokuzen 2・home_mat_chokuzen 2・shindan_cta_chokuzen 1）。ただしLPのメルマガフォーム送信 home_mail_submit は0（home_mail_sample 2止まり）＝登録導線は未点火。新導線は tracker_cta_kyozai 1・modal_cta_kyozai 0・buyguide_cta_kyozai 0（buyguide_open 2）で依然弱い、buyguide_cta_note 0は正常。home系は home_share 5・home_tokushoho 4・home_cta_kyozai 1・home_cta_line 0（bottom 1のみ）。ページはkyozai.html 38人（41→38で横ばい圏）・weekly.html 28人（33→28）・shindan 20人（5→20と回復）・おみくじ7人（15→7で終息）。リファラはfacebook系8件が最多に見えるが、**これはbot（同日追加検証で判明・下記「botの見分け方」参照）＝実質ゼロ**。人間の流入はnote.com 3・l.instagram 2・bing 2。utmはstf 11・line 6・ig_prof 6・yt_prof 5・mail 4・standfm 3・note 2・yt_comment 2・note_prof 1・x_prof 1・mail_sample 1（snapshot集計値）。**x_prof/note_profが0を脱して初着弾**、ig_profも1→6でプロフ貼り替えが効き始めた。直帰率33%→44%は新規ホスト流入の性質差とみる（totaltime 36,152→58,364で総滞在は増）
| 2026-09-07 | 8/31–9/7 | 199 | 281 | 451 | 29% | -1%/-0%/-9%（API実測） | 76人(38%) | クイズトップ30人(うち日本26)＋#sample12人 | 先週の最高値からほぼ横ばい着地（前週値201/282/498とログ実数200/281/497が一致＝連続性OK）。Viewsだけ-9%だが**直帰率44%→29%・総滞在は平均2m46s**で、量は同じでも質は落ちていない。**構図が入れ替わった週**：メインHP 70→36人(-49%)と半減した一方、教材一覧 38→54人(+42%)・トラッカー 63→76人(+21%)・weekly 28→35人(+25%)と中の回遊ページが全面増。メインHPの減は先週がドメイン移行＋note投稿のスパイクだった反動で、今週の流入はnote.com 15/utm note 13＝**note経由に一本化**（bot facebook系は今週ゼロ）。**教材一覧の伸びの正体は utm_source=stf 27**＝stand.fmプロフィール貼り替えが最大の流入源に育った（先週11→27）。**home_mail_submit が0→2で初着弾**（home_mail_sample 3・home_mail_click 2から2件通過）、archive_kit_submit 1・mailsample_mail_submit 1も入り、LPのメルマガ導線がようやく点火。ただし**kyozai_cta_chokuzen は4→2に後退**＝直前対策(2,200円)の主計測は初動のまま伸びず、露出の見直しが要る。新導線は modal_cta_kyozai 2(0→2)・buyguide_cta_kyozai 1(0→1)・tracker_cta_kyozai 1で微増、buyguide_cta_note 0は正常。home系は home_cta_standfm 2・home_cta_line 1・home_step_line 1・home_nav_line 1で、home_share/home_tokushoho/home_cta_kyozai は0。おみくじは 7→0人で完全終息（8月限定メニューの役目終わり）。shindan 20→18人で横ばい。**9/1から週次過去問を4択化した初週**：週1問_回答 37・weekly_complete 20で、○×時代と遜色ない完走数＝形式変更による離脱は起きていない
| 2026-09-14 | 9/7–9/14 | 213 | 291 | 524 | 33% | +7%/+3%/+15%（API実測） | 78人(37%) | クイズトップ34人＋#sample23 | 前週値199/283/455は先週ログ実数199/281/451と数時間ずれの微差＝連続性OK。**Visitors・Viewsとも過去最高を更新**（8/31週の200/497を上回る）。直帰率29%→33%は微増、平均滞在2m47s→2m10s。伸びの中心は**weekly.html 35→54人(+54%)＝4択化2週目で週1問_回答37→52・weekly_complete 20→24**と形式変更が定着、shindan 18→29人(+61%)、教材一覧54→71人(+31%・流入はstf 23が最大)。メインHP 36→31人・Views -40%は横ばい〜微減で、流入は **utm line/chintai2026 18（LINE一斉配信の賃管告知）** が最大、link.sbstck.com 2＝Substack経由が初観測。**ラスト30日プログラム（9/13公開）初動は計6件**＝home_hero_last30 2・kyozai_cta_last30 3・weekly_cta_last30 1・home_mat_last30 0・promo_last30 0（kyozai_flow_last30 3・kyozai_bunya_open 0）。公開1日半の数字なので早割(9/17まで)の判断は来週。**kyozai_cta_chokuzen 2→4**で直前対策は小さく回復（kyozai_flow_chokuzen 4・shindan_cta_chokuzen 2）。一方 **home_mail_submit 2→0**、home_mail_sample/click も0＝LPメルマガ導線は先週の点火から再び無風（Substack移行でLPフォームの扱いが変わった影響か要確認）。新導線は modal_cta_kyozai 1・buyguide_cta_kyozai 2・tracker_cta_kyozai 3で微増、buyguide_cta_note 0は正常。home系は home_cta_line 2・home_cta_roadmap 2、home_share/home_cta_kyozai/home_tokushoho は0。utmは line 26（chintai2026 18・step_d14/d2/d4 7・他）・stf 25（profile 9・ep01 7・ep28 3他）・standfm 3・note_30 2・mail 2・note 2・ig_prof 1。x_prof/yt_prof/note_profは0に戻った。おみくじ0（終息済み）。リファラは note.com 12が最多、facebook系botは m.facebook 1のみ。ローカル検証パス(C:/Claude/…)3件は除外
| 2026-09-21 | 9/14–9/21 | 249 | 333 | 611 | 34% | +17%/+14%/+17%（API実測） | 89人(36%) | クイズトップ39人＋#sample12 | 前週値213/291/524は先週ログ実数と完全一致＝連続性OK。**全指標で過去最高を更新**（前記録は9/14週の213/291/524）。直帰率33%→34%は横ばいだが、**総滞在が37,814→60,399秒(+60%)とVisitorsの伸び(+17%)を大きく上回る**＝今週の本質は人数よりも滞在の深まり。**最大の変化は「ノック」系イベントの本格稼働**：knock_start 83・knock_finish 44（完走率53%）・knock_review_open 25・knock_mistakes_start 12・knock_unlock 12、併走して lock_prompt 57・section_open 50・section_unlock 11・unlock_fail 15。quiz_answer も1,615で全イベント中最多＝段階解放型の演習導線が滞在増の主因とみる（unlock_fail 15は解放条件のつまずきなので次週も監視）。ページはトラッカー 78→89人(+14%)・教材一覧 71→72人で横ばい、weekly.html 54→50人（4択化3週目・週1問_回答 52→61/weekly_complete 24→22で定着レンジ）、**shindan.html 29→12人と半減**。ホストは takken2026-quiz 171／obofam.github.io 89／www.mimiobo.com 18／**takken.mimiobo.com 6が初計上**（本試験後の一本化先）。**ラスト30日プログラムは主計測5イベント計10件**（kyozai_cta_last30 8・promo_last30 1・weekly_cta_last30 1、home_hero_last30/home_mat_last30 は0）＋shindan_cta_last30 1。早割(9/17)終了をまたいだ週で、教材一覧からの直クリックに一本化した形。**kyozai_cta_chokuzen 4→5**で直前対策は微増横ばい。新導線は **modal_cta_kyozai 1→7が最大の伸び**・buyguide_open 8・buyguide_cta_kyozai 2→3・tracker_cta_kyozai 3→2、buyguide_cta_note 0は正常。**home系イベントは全滅（home_mail_submit 2週連続0・home_share/home_cta_line/home_tokushoho もすべて0）**＝メインHPは18人来ているがCTAが1件も押されていない。LPメルマガ導線の無風はSubstack移行後3週目、フォームの扱いを要確認。**stand_fm イベント100が新規に上位入り**、utmも stf 32（profile 16・ep02 9・ep27/ep01/epnaki3 各2他）が最大でstand.fm経由が引き続き最大流入源。line 17（step_d4 5・step_d2 4・chintai2026 4・step_d14 2他）・standfm 4・yt_comment 2・note 1。リファラは note.com 4のみ（12→4）でfacebook系botはゼロ。日本比率 233/249＝94%で併記不要。ローカル検証パス(C:/Claude/…)2件とdata URLの3件は集計から除外
| 2026-09-25 | 9/18–9/25 | 236 | 334 | 559 | 29% | +10%/+18%/+2%（API実測） | 85人(36%) | クイズトップ21人＋#sample28 | ⚠️**金曜の再実行分（月曜定期の取り直し）で期間が9/21行と3日重なる**＝APIの前週値214/283/548は9/11–9/18の窓で、9/21行の実数(249/333/611)とは比較対象が別。前週比は参考扱い。直帰率37%→29%と改善、平均滞在3m15s→2m48s。**トラッカー 85人(+23%)が単独で伸び、revisit 175・stand_fm 108**＝トラッカーからstand.fmへの送客が引き続き太い。**ノック系は knock_start 130・knock_finish 69（完走率53%で先週と同水準）・knock_review_open 55・knock_mistakes_start 40**、unlock_fail 8（15→8で減）・lock_prompt 38。quiz_answer 2,539で最多。教材一覧 65人(-6%)・Views -34%、weekly.html 44人（週1問_回答 44・weekly_complete 19で定着レンジの下側）、shindan 13人で横ばい。**ラスト30日プログラム主計測5イベント計16件**（kyozai_cta_last30 13・weekly_cta_last30 2・promo_last30 1、home_hero_last30/home_mat_last30 は0）＋shindan_cta_last30 2＝教材一覧からの直クリックがさらに増（8→13）。**kyozai_cta_chokuzen 5**で直前対策は横ばい。新導線は modal_cta_kyozai 4・buyguide_cta_kyozai 1（buyguide_open 4）・tracker_cta_kyozai 4、buyguide_cta_note 0は正常。**メインHPは15人（うち日本6）でhome系イベントは home_cta_shindan 1のみ・home_mail_submit 3週連続0**＝LPのCTA無風が続く。utmは line 38（richmenu_sample 24が最大・step_d2/d4/d14 10・chintai2026 3）・stf 25（profile 10・ep30 6・ep02 4他）・note 2。**LINEリッチメニューのsample導線が今週の最大UTM**。リファラは obofam.github.io 4・note.com 2ほか少数、facebook系botゼロ。ローカル検証パス1件・data URL 4件は除外
| 2026-10-01 | 9/24–10/01 | 197 | 301 | 447 | 27% | -20%/-13%/-26%（API実測） | 71人(36%) | クイズトップ10人＋#sample40 | ⚠️木曜実行分。APIの前週値246/347/607は9/17–9/24の窓で、9/25行（9/18–9/25）とは期間が別＝前週比は参考扱い。**全指標で前週を下回った**が、直帰率28%→27%で質は維持、平均滞在3m03s→2m14s。本試験(10/18)まで3週を切り、新規流入より既存の学習者が回している形。トラッカー 71人（-24%）・revisit 142・stand_fm 92で送客は引き続き太い。**ノック系は knock_start 91・knock_finish 43（完走率47%・先週53%から微減）**・knock_review_open 37・knock_mistakes_start 27、unlock_fail 2（8→2）・lock_prompt 24。quiz_answer 2,540で最多。教材一覧 50人(-23%)・weekly 38人（週1問_回答 51・weekly_complete 21で定着レンジ）・shindan 11人。一問一答トップは10人(-62%)だが **#sample 40人は LINEリッチメニュー richmenu_sample 38 が源**＝リッチメニューのsample導線が2週連続で最大UTM。**ラスト30日プログラム主計測5イベント計11件**（kyozai_cta_last30 9・weekly_cta_last30 1・home_hero_last30 1、home_mat_last30/promo_last30 は0）＝16→11で減。**kyozai_cta_chokuzen 4**で直前対策は横ばい〜微減。新導線は modal_cta_kyozai 2・buyguide_cta_kyozai 0（buyguide_open 4）・tracker_cta_kyozai 1、buyguide_cta_note 0は正常。**メインHPは17人（うち日本12）で home_cta_line 1・home_cta_kyozai 1・home_hero_last30 1＝4週ぶりにhome系CTAが複数件動いた**（home_share/home_tokushoho は0、home_mail_submit は4週連続0）。流入は google.com 6が初めて最多リファラ＝検索流入が出始めた。utmは line 46（richmenu_sample 38・step_d2/d4/d7 6・chintai2026 1）・stf 23（profile 9・ep01 4・ep30 3他）・note 1・standfm 1。facebook系botゼロ。ローカル検証パス3件・data URL 1件は除外
| 2026-10-05 | 9/28–10/05 | 190 | 298 | 509 | 27% | -9%/-1%/+8%（API実測） | 66人(35%) | クイズトップ17人＋#sample29 | ⚠️前回は木曜(10/01)実行のため、APIの前週値208/301/472は9/21–9/28の窓で10/01行とは期間が別＝前週比は参考扱い。**人数は減ったが1人あたりは深くなった**：Views+8%・平均滞在2m32s→3m03s・直帰率26%→27%で横ばい。本試験2週前で「少数が手持ち教材を回す」直前期の形。一問一答は knock_start 134／knock_finish 64／quiz_answer 2,660 と中の動きが最大。トラッカー66人(-20%)・kyozai 49人・weekly 40人(週1問_回答45)。**直前対策CTA kyozai_cta_chokuzen 4**。**ラスト30日5イベント合計3**（kyozai_cta_last30 3、他4つは0。別途 shindan_cta_last30 1）。メインHP14人(うち日本10)：home_cta_kyozai 2・home_mail_sample 1、home_cta_line/home_share/home_tokushoho/home_mail_submit は0。modal_cta_kyozai 1・tracker_cta_kyozai 2・buyguide_cta_kyozai 0、buyguide_cta_note 0（廃止済み・正常）。UTMは line 36（richmenu_sample 27）・stf 21（profile 8・ep30/31）・ig_prof 1。ローカル検証パス(C:/Claude/…2027pass.html)・data:URL の閲覧は除外。pass2027_*／kansou_make／matsu_omikuji_draw 等の試験後ページ系イベントは公開前の検証分とみられ、実利用としては読まない |
| 2026-10-12 | 10/05–10/12 | 275 | 463 | 899 | 24% | +46%/+54%/+75%（API実測） | 99人(36%) | クイズトップ22人＋#sample43 | 前週値189/300/515は先週ログ実数190/298/509と数時間ずれの微差＝連続性OK。**Visitors・Visits・Viewsとも過去最高を大幅更新**（前記録は9/21週の249/333/611）。直帰率27%→24%、平均滞在3m06s→4m05s。本試験1週前で既存学習者の追い込みが一気に濃くなった週。**トラッカー99人(+50%)・weekly 75人(+88%・週1問_回答132/weekly_complete 42と過去最多)・教材一覧80人(+63%)・shindan 24人(+167%)** と主要ページ全面増。**新しく立ったのは30uketori.html（ラスト30日の受取ページ）の音声**＝last30_audio_play 69・last30_audio_end 53（完聴率77%）で、購入者が手元教材を回している形。一問一答は knock_start 83／knock_finish 42（完走率51%）・quiz_answer 2,497、moshi_start 37／moshi_finish 18。**直前対策CTA kyozai_cta_chokuzen 4→10**（shindan_cta_chokuzen 2）。**ラスト30日5イベント合計22**（kyozai_cta_last30 20・home_mat_last30 2、home_hero_last30/promo_last30/weekly_cta_last30 は0。別途 shindan_cta_last30 2）。メインHP10人(うち日本8)：home_mat_last30 2・home_mat_bansou 2・home_cta_line 1・home_cta_kyozai 1、home_share/home_tokushoho/home_mail_submit は0。modal_cta_kyozai 6・tracker_cta_kyozai 10・buyguide_cta_kyozai 0（buyguide_open 6）、buyguide_cta_note 0（廃止済み・正常）。UTMは line 50（richmenu_sample 38が3週連続最大・step_d14/d4 各5）・stf 26（profile 10・ep32 7他）・note 6・standfm 2・note_30/note_prof/x_prof 各1。リファラは note.com 12・google.com 3、facebook系botゼロ。otsukare/omikuji系の試験後ページイベント各1は検証分とみて読まない |
| 2026-10-20 | 10/13–10/20 | 412 | 639 | 1107 | 28% | +41%/+30%/+20%（API実測） | 66人(16%) | クイズトップ45人＋#sample23 | ⚠️火曜実行分。APIの前週値292/492/919は10/06–10/13の窓で、10/12行（275/463/899）と1日ずれ＝前週比は参考扱い。**本試験(10/18)週でVisitors 412・Views 1,107と過去最高を再更新**、直帰率24%→28%・平均滞在3m29s。**主役が交代した週**：ページ1位は **kaitou.html 140**（解答速報まとめ）＝sokuhou_link 199・kaitou_jump 128・kaitou_furikaeri_focus 47・furikaeri_result 13（自己採点ふりかえりの匿名集計、10/18以降の集計依頼の材料）。ホストも takken.mimiobo.com 6→22人に増。一方で学習ページは試験が終わって自然減：トラッカー99→66人(-37%)・教材一覧80→56人・weekly 75→37人（週1問_回答116・weekly_complete 22）・shindan 24→11人。試験前半の追い込みで quiz_answer 3,851（過去最多）・last30_audio_play 237／end 187（完聴率79%）。**試験後の受け皿ページが初稼働**：otsukare.html 20人・otsukare_to_mail2027 7・archive_mail2027_click 7・matsu_omikuji_draw 6・kansou_save 4/kansou_share 3。訂正履歴ページ teisei.html は10人。7ページカード外のページは下の「10/20週 カード外ページ」表を参照。/itpass 10はITパス分なので宅建から除く。karte.htmlは本番アクセスなし。**直前対策CTA kyozai_cta_chokuzen 10→8**。**ラスト30日5イベント合計0**（10/18以降は自動非表示で0が正常）。メインHP19人：home_plat_amazon 1のみ、home_cta_line/home_share/home_cta_kyozai/home_tokushoho/home_mail_submit は0。modal_cta_kyozai 2・buyguide_cta_kyozai 1・tracker_cta_kyozai 4、buyguide_cta_note 0（廃止済み・正常）。UTMは line 38（richmenu_sample 25が4週連続最大・step_d2/d7/d14 8）・stf 23（profile 14）・**spotify 5が初計上**（episode経由→メインHP）・note 2。リファラは google.com 21が最多（kaitou速報の検索流入）・note.com 17。ローカル検証(127.0.0.1)1件は除外 |
| 2026-12-14 | 12/07–12/14 | 158 | 233 | 680 | 28% | +37%/+52%/+109%（API実測） | 0人（旧tracker.htmlパス。2027の記録は takken.mimiobo.com の /roadmap・/ichimon 側） | クイズトップ3人＋kyozai 1人 | ※10/27〜12/7の週は自動追記が入っておらず、この行は10/20行の次。前週値115/153/326はAPIの前期間。**Viewsが倍増・平均滞在3m15s→4m56s・直帰率37%→28%**＝人数より深さが伸びた週。主役は takken.mimiobo.com 101人（/roadmap 31・/ep/1 25・/ichimon 22・/ep/1/text 16）で、ep-view 90・ichimon-answer 68・ep-ox-set 23→ep-ox-done 16。メインHP 64人（うち日本53）＝home_linedemo_howto 4・home_nav_roadmap 2・home_notice_goukaku 2、home_cta_line/home_share/home_cta_kyozai/home_tokushoho/home_mail_submit は0。教材導線は kyozai_cta_set3 4・buyguide_cta_kyozai 1、modal/tracker_cta_kyozai・kyozai_cta_chokuzen 0。ラスト30日系は全0（10/18以降の自動非表示で正常）、buyguide_cta_note 0（廃止済みで正常）。UTMは line 20（リッチメニュー）・stf 18・youtube 16（講義）・spotify 11・mail 4・kindle 3。検索 11（google 8・bing 2・yahoo 1）、AI 0。localhost/127.0.0.1 は検証分で除外 |

### 10/20週 カード外ページ（10/13–10/20・API実測）
週報の7ページカードに入っていないページ。`/stats` に `path=c.<名前>`（部分一致）で取得＝`#audio` などのハッシュ違いもまとめて1ページとして数える。kaitou/30uketoriはローカル検証分（C:/Claude/…）が1〜2件混ざるが誤差。
※ `/metrics?type=path` の値はハッシュ別の人数なので、足し合わせると重複して多く出る（30uketoriが116に見えたのはこれ）。ページの人数はこの方法で取ること。

| ページ | Visitors | Views | 中身 |
|---|---:|---:|---|
| kaitou.html | 145 | 289 | 解答速報まとめ（今週の1位） |
| 30uketori.html | 86 | 182 | ラスト30日の受取ページ（音声・PDF） |
| otsukare.html | 20 | 25 | 試験後の限定コラム |
| teisei.html | 10 | 19 | 訂正履歴 |
| archive.html | 8 | 9 | 2027メルマガ導線の着地（#mail2027） |
| matsu-omikuji.html | 7 | 8 | 試験後のおみくじ |
| kansou.html | 5 | 5 | 完走証 |
| /chintai | 2 | 3 | 賃管 |

### 8/31(月)配信の効果（2026-09-01 実測・日本のみJST）
| 日付 | 全体 | メインHP | トラッカー | クイズ |
|---|---:|---:|---:|---:|
| 8/28(金) | 20 | 1 | 10 | 10 |
| 8/29(土) | 23 | 1 | 12 | 14 |
| 8/30(日) | 21 | 3 | 11 | 13 |
| **8/31(月)** | **50** | **9** | **19** | **28** |

**全体は直前6日平均23人の +117% で記録上の最高日。** 時間帯は 12–15時が最大の山（全体18・HP7）で、HPの9人中7人がここに集中＝配信直後の流入。ブラウザは ios-webview が34で圧倒的＝LINEアプリ内ブラウザ。**LINEはリファラもUTMも付かないので、出どころの特定は「時間帯×ブラウザ」で行う。**
朝6–9時の山（11人・トラッカー6）は配信とは別で、既存リスナーの通勤前学習の習慣とみられる。**配信で新しく動いたのは昼の山のほう。**

## メルマガ読者数ログ（Kit・毎週月曜に1行追記。2026-08-28開始）

取得は `python C:\Claude\宅建\9_メルマガ\kit_subs.py`（active＝ダブルオプトイン確認済みのみを読者数として扱う）。
あわせて C:\Claude\宅建\宅建ダッシュボード.html のKPIタイル「メルマガ読者数」の数値・時点も更新する。

| 取得日 | active | 確認待ち | 配信解除 | 前週比 | 一言 |
|---|---|---|---|---|---|
| 2026-08-28 | 1 | 1 | 0 | — | 初回記録。activeはKei本人のテスト登録。確認待ち1はLPフォーム開通テスト（+lptest）。LP下部にフォーム設置・特典を段取りノートに差し替えた週 |
| 2026-08-31 | 1 | 1 | 0 | ±0 | 3日前と完全に同じ＝実質的な新規登録ゼロ。Umami側も home_mail_submit 0 で整合（LPフォームまで到達していない）。配信解除は0で増加なし。読者獲得はまだ着火前 |
| 2026-09-07 | 2 | 1 | 0 | +1 | **初めての外部登録が1件入った**（Kei本人のテスト分を除く実質1人目）。Umami側も home_mail_submit 0→2・archive_kit_submit 1・mailsample_mail_submit 1で整合＝LPフォームが機能し始めた。配信解除0で増加なし。⚠️**ただし2026-09-03にメール基盤をSubstackへ移行済み（宅建=mimiobo／ITパス=mimiipass）。今後の読者数の正はSubstack側で、Kitの数字は移行前の残数として読むこと。この表の計測元をSubstackに切り替える改修が必要（次回までにKei判断）** |
| 2026-09-14 | 2 | 1 | 0 | ±0 | 前週と同数＝新規なし・配信解除0で増加なし。Umami側も home_mail_submit 2→0 で整合。⚠️**Kitの数字はSubstack移行（9/3）前の残数。計測元のSubstack切替は2週続けて未了**＝実際の読者数はSubstack管理画面で要確認 |

## 月曜チェック追加項目（2026-08-26仕込み分・9/1から）
- メインHP（mimiobo.vercel.app）: 訪問数＋home_cta_line/home_share/home_cta_kyozai/home_tokushoho
- 新導線: modal_cta_kyozai（どの科目カード発か=section data）/ buyguide_cta_kyozai / tracker_cta_kyozai
- buyguide_cta_note は廃止済み→0が正常
- utm_source別流入（x_prof/ig_prof/yt_prof/note_prof/standfm/line）※プロフ貼り替え後から
- kyozai_cta_chokuzen 初動（直前対策の主計測）
- **ラスト30日プログラム（9/13公開・9/14発売・7,800円/早割9/17まで）の主計測**: home_hero_last30（LPお知らせ帯）/ home_mat_last30（LP教材カード）/ kyozai_cta_last30（教材一覧）/ promo_last30（トラッカー法令税タブ）/ weekly_cta_last30（今週の過去問ページ）。9/13以前は0が正常（リンク未活性）。内訳付きは kyozai_bunya_open（分野別の単品折りたたみ開封）。10/18以降は自動非表示なので0に戻る
- **検索・AIから（2026-11-29 追加）**: `umami_fetch.py` の最後の「検索・AIから」の2行（検索の合計と内訳／AI の合計と内訳）を、一言コラムに1行で書く。AI は chatgpt.com・perplexity などの参照元と utm_source。0 でも「AI 0」と書く。基準：2026-11-29 までの90日で 検索48・AI 1

## ホストの読み方（2026-08-31 確定）
- **進捗トラッカー＝`obofam.github.io/takken2026-quiz/tracker.html` が本番。** 学習記録の蓄積がこのURLに紐づくため意図的にGitHub Pages側を使っている。**「旧URLの残存」「導線の穴」と書かないこと**（8/27の週報にそう書いてあったのは誤り）。vercel版への一本化は来期。
- それ以外のページ（`/`・kyozai・weekly・shindan・omikuji）＝`takken2026-quiz.vercel.app`。
- メインHP＝`www.mimiobo.com`（本番）＋`mimiobo.vercel.app`（308でwwwへ転送）の合算。
- **LINE→トラッカーの流入にUTMは付けない**（2026-08-31 Kei判断）。クリック数はLINE側の管理画面で見られるため。週報でトラッカーの「どこから来たか」がほぼ空になるのは正常で、**計測の穴として報告しないこと**。
- `umami_snapshot.py` は上記を **ホスト＋パスのAND** で集計する（2026-08-31修正）。それ以前は `/` をホスト横断で合算しており、「一問一答問題集」にメインHPのトップが混ざって実数の約4倍（92人）に見えていた。修正後の実数は25人。

## botの見分け方（2026-08-31 追加）

新ドメイン `www.mimiobo.com` 公開後、**リファラを `facebook.com` / `m.facebook.com` に偽装したbot**が湧いている。Facebookには一切出稿も投稿もしていないので、この2つは全部bot。

2026-08-31実測での見分けポイント（8件全部が該当）:
- **国が日本以外**（US 6・SE 1・IE 1）。日本語のみのサイトなので決定的。
- 全員が直帰・滞在0秒・1PVのみ
- 着地が**メインHPのトップ `/` だけ**（他ページには一切来ない）

対して `l.instagram.com` / `ig_prof` は**日本・Instagramアプリ内ブラウザ**で本物（プロフィールリンク経由）。

**運用ルール：**
- 週報の各カードは、日本比率が9割を切ると Visitors に「うち日本 N」を赤字で併記する（`umami_snapshot.py` の `jp_note()`）。**併記が出ているページは日本の数字で読む。**
- 2026-08-31週は全体202人のうちメインHP 77人＝うち日本29人。**サイト全体の実勢は約150人**で読む。
- 週次ログの Visitors 列は生値（bot込み）のまま記録し、一言コラム側で実勢を書く。列の定義を途中で変えると前週比が壊れるため。

## 取得方法（2026-08-26からShare URL方式・APIキー不要）
`python umami_fetch.py 7` で直近7日の全数字（前週比・ホスト別・ページ別・イベント・リファラ・UTM）が一発で出る。Share URLを再発行したらスクリプト冒頭のSLUGを差し替え。

**日次・時間帯別を見るときは `python umami_nichiji.py 8 -H`**（`-H`で3時間刻み、日付指定も可）。配信やLINEの効果測定用。数字は日本のみ（bot除去）。

### ⚠️ タイムゾーンの罠（2026-08-31に実際に踏んだ）
Umamiの `/pageviews` は `unit` と `timezone` を渡しても、**返ってくる `x` がUTC**（末尾Z）。timezoneパラメータはバケットのラベルに反映されない。
これをJSTと思って読むと**9時間ズレて「増えた/減った」が逆に見える**。実際、8/31(月)の配信効果を「減っている」と誤読した。正しくは全体50人＝直前6日平均23人の+117%。
→ `umami_nichiji.py` は `/pageviews` を使わず、**JSTの範囲を startAt/endAt に直接入れて `/stats` を1コマずつ引く**。遅いが曖昧さゼロ。日次・時間別はこれ以外で出さないこと。

## 参照先の使い分け（2026-08-26確定）
- **LIVE版**＝https://takken2026-quiz.vercel.app/umami_watch.html ：開くとその場でAPI取得。月曜レビューの**読み取り元はこっち**（依存なし・常に最新）。JS描画なのでWebFetchでは空、必ずChromeで開いて数秒待つ。
- **Artifact週報**＝https://claude.ai/code/artifact/1fdd539f-a013-4358-9f04-65ae375f9535 ：`umami_snapshot.py` が数字を焼き込んだ静的スナップショット。**その週の凍結記録・人が読む用**。private artifactのため自動読み取りには不向き（Claudeからはテキスト抽出できない）＝レビューにはURLを1行貼るだけにする。
