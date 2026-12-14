// 回のページ（図解と3問）の build の設定。build-ep.mjs が読む。
// 材料（やさしいテキスト・流し込み材料 json）には置かない値と、第1回だけの手作りの所を、ここに集める。

// LIFF ID：本番（takken.mimiobo.com）と試し用（liff-test の Vercel プロジェクト）で違う
export const LIFF_ID = { prod: '2012583516-7vmvMorb', test: '2011606963-hH0DzETc' };

// Spotify：回ごとの住所がまだ無いので、全回とも番組の住所。
// 回ごとの住所ができたら、ここに { 2: 'https://open.spotify.com/episode/…' } と足す（材料側には書かない）。
// 足すと、その回の「聴く」ボタンは「この回を聴く（Spotify）」になり、「いまは番組のページが開きます」の注記は出なくなる。
export const SPOTIFY_SHOW = 'https://open.spotify.com/show/4UjPh6TOoRFcVUATL9IiE1?si=YPUXM29jTiGEwx5IO0ovFQ'; // 「図解と3問」用の共有リンク（2026-12-02。台帳は 1_配信運用/Spotify共有リンク台帳.md）
export const SPOTIFY_EPISODE = {
  1: 'https://open.spotify.com/episode/0hUKmbfs0MXA0Iwql6KpAd', // 2026-11-20 先行公開（stand.fm から届いた）
};

// 先行公開した回（配信日より前に音声を出した回）：回番号 → stand.fm の回の住所。
// ここに足すと、その回は配信日前でも「配信後」と同じ表示になる（「聴く」＝この回を聴く（stand.fm）、「配信は○月○日から（予定）」の注記は出ない）。
// 次に先行公開する回が出たら { 1: '…', 2: 'https://stand.fm/episodes/…' } と足して、build-ep.mjs を回し直す（材料側には書かない）。
// Spotify の回の住所（SPOTIFY_EPISODE）が入っている回は、そちらを優先する。
// 「他：」の行の Apple / Amazon を、番組ページでなくその回に向けたいときの住所（回番号 → URL）。無い回は番組ページのまま。
// Apple は https://itunes.apple.com/lookup?id=1886337945&entity=podcastEpisode&country=jp の i= の番号、Amazon は番組ページの回のリンクで分かる。
export const APPLE_EPISODE = {
  1: 'https://podcasts.apple.com/jp/podcast/id1886337945?i=1000803084241', // 2026-11-20
};
export const AMAZON_EPISODE = {
  1: 'https://music.amazon.co.jp/podcasts/79590722-f7ad-462f-bc00-a121b3affb1d/episodes/99c78f0a-a419-443d-8002-fa5ab9b3f027', // 2026-11-20
};
export const STANDFM_EPISODE = {
  1: 'https://stand.fm/episodes/6b00055673b676464a0eb4e1', // 2026-11-20 先行公開
};

// 有料版の見本（/ep/1/text）。見本ページを作るのは第1回だけ。第2回以降の「有料版の見本」の札も、この第1回の見本を指す。
export const SITE = 'https://takken.mimiobo.com';
export const TEXT_SAMPLE_PATH = '/ep/1/text';
export const TEXT_SAMPLE_IMG = '/ep/1/text/a4-p1.webp';
export const ART_PATH = '/ep/1/img/artwork2027.webp';

// Umami（本番だけ。試し用のページには入れない）
// 2つ目は、来た入口（ent・mark）と表示の種類（view）をイベントに付ける共通の部品（ep/_shared/umami-ctx.js）。トラッカーのあとに読む
export const UMAMI_SCRIPT = '<script defer src="https://cloud.umami.is/script.js" data-website-id="99a5370c-5fbd-4ceb-9d35-7734d7c580ec"></script>\n<script defer src="/ep/_shared/umami-ctx.js"></script>\n';

// 第1回にしかない言い方（見本の回）。第2回以降は出さない
export const SAMPLE_EPS = [1];

// 検索に出す回（本番だけ）。ここに無い回は noindex のまま。回を配信したら番号を足し、build-ep.mjs でその回を作り直し、sitemap.xml にも1行足す
export const SEARCH_EPS = [1];

// 登録なしの人にも、登録者と同じ続き（図の続き・今日のポイント・過去問1選）を全部開ける回。第1回だけ（第2回からは今までどおり、LINE・メールの登録で開く）。
// ここを増やす・外すだけで、その回のページの「全部開ける」が切り替わる（回の番号の決め打ちはここ1か所）。
export const OPEN_ALL_EPS = [1];

// 本編の回の数（回のページの下の固定バーで、最後の回の次を空きにする）
export const TOTAL_EPS = 41;

// 第1回は、手で作った版が本番に出ていて確認ずみ。見た目・動きを変えないため、第1回だけ昔のスマホ幅の手当て（CSS・図7の位置・図5の横スクロール箱）を使う。
// 第2回以降は、材料の _tools/sp_overrides.css と、図の幅の計算（plan_svgs と同じ）を使う。
export const LEGACY_EPS = [1];

// 「対象」の札（.target）の折り返しの区切り。第1回の前半だけ手で決めてある（それ以外は build が区切る）
export const TARGET_CHUNKS = {
  1: { 1: ['自ら売買・交換、', 'または他人の売買・交換・貸借の', '代理・媒介'] },
};

// YouTube講義を出す回。登録なしの見え方（図1枚＋○×）だけ、配信日より前に開ける（Kei 11/19）。図の続き・過去問1選・有料の部分は今までどおり配信日から。
// 第1回は閉じない回（SAMPLE_EPS）なので入れない。34〜36回は講義を出さないので入れない。
export const FREE_EARLY_EPS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 37, 38, 39, 40, 41];

// やさしいテキストを買った方にだけ、配信日より前に読める回の「最後の回」（第2回〜この回まで。第1回は最初から開いている）。Kei 11/27「予習に使うから第5回くらいまで」。
// この1か所だけが元。build-ep.mjs が、その回の ep<N>.meta.json に buyerEarly:true を書き、api/ep-text.js・api/ep-pdf.js はそれを読む（API 側に数字は持たない）。
// 回のページ側（配信日前の購入者の見え方）もここから決まる。ここに入れる回は FREE_EARLY_EPS にも入っていること（build が確かめる）。買っていない方の見え方・第6回以降は今までどおり。
export const BUYER_EARLY_MAX = 5;

// 第6回以降は、買った方には「配信日の何日前」から開くか（Kei 11/27「予習に使うので、放送の1週間前から」）。日本時間のその日の 0:00 から。
// この1か所だけが元。build-ep.mjs が ep<N>.meta.json に buyerOpen（その日の日付）を書き、api/ep-text.js・api/ep-pdf.js はそれを読む（API 側に数字は持たない）。
// 回のページ側（買った方の確認を始める日）も同じ値から決まる。買っていない方の見え方・API の返し方は変わらない。
export const BUYER_EARLY_DAYS = 7;

// 売り場（/kounyu.html）への入口のスイッチ（やさしいテキストの購入の入口）。ここ1か所で、入口をまとめて出し入れする。
// false＝入口なし（いま。売り場へのリンクは1本も無い）。true＝入口が出る（購入者には出さない）。
// 出る所：回のページ（/ep/N）の見本カードの「購入する」・見本（/ep/1/text）の「購入する」・ロードマップ・2027pass・kyozai.html。
// 開ける日の手順：このスイッチを true → node scripts/build-ep.mjs all（回のページと見本）→ node scripts/sync-prod.mjs（ロードマップ・2027pass・kyozai.html の書き換えと本番の写し）→ npm test → コミット → vercel --prod。
// 静的なページ（roadmap/index.html・2027pass.html・kyozai.html）の出し分けは scripts/uriba-switch.mjs の表が元（sync-prod.mjs が書き換える）。
export const URIBA_OPEN = true;
export const URIBA_PATH = '/kounyu.html';

// 「この3問を送る」（受験する方への共有ボタン。最初の1組を解き終えたあとの領域のいちばん下）のスイッチ。
// false＝出さない（いま。本番の build は1バイトも変わらない）。true＝全ページに出す。build-ep.mjs に --shisaku を付けたときは、この値に関係なく試し用だけに出る。
export const OKURU_OPEN = true;

// 図解と3問の改善版（scripts/ep-kaizen.mjs）を、本番（リポジトリ直下）の出力にも当てるか。いまは試し用だけ（Kei が試し用で見てから true にする）。
export const KAIZEN_PROD = true;

// やさしいテキスト（第2回・第11回の本文・見本・text-view.kz の部品）の改善版（scripts/ep-kaizen-text.mjs）を本番にも当てるか。試し用には常に当たる。
export const KAIZEN_TEXT_PROD = true;
