/* 第4回 過去問1選（LINEの中で開いた人だけに、ep/4/index.html が読み込む） */
(function () {
  'use strict';
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; });
  };
  var KK = {"year": "令和4年", "no": 29, "revised": true, "stem": "宅地建物取引士に関する次の記述のうち、宅地建物取引業法の規定によれば、誤っているものはどれか。", "items": [{"m": "1", "t": "宅地建物取引士は、拘禁刑以上の刑に処せられた場合、刑に処せられた日から30日以内に、その旨を宅地建物取引士の登録を受けた都道府県知事に届け出なければならない。", "ok": true, "r": [{"mark": "30日以内"}]}, {"m": "2", "t": "宅地建物取引士は、業務に関して事務禁止の処分を受けた場合、速やかに、宅地建物取引士証をその交付を受けた都道府県知事に提出しなければならず、これを怠った場合には罰則の適用を受けることがある。", "ok": true, "r": [{"mark": "提出しなければならず"}]}, {"m": "3", "t": "宅地建物取引士は、有効期間の満了日が到来する宅地建物取引士証を更新する場合、国土交通大臣が指定する講習を受講しなければならず、また、当該宅地建物取引士証の有効期間は5年である。", "ok": false, "r": [{"del": "国土交通大臣", "to": "登録をしている都道府県知事"}]}, {"m": "4", "t": "宅地建物取引士は、宅地建物取引士の信用を害するような行為をしてはならず、信用を害するような行為には、宅地建物取引士の職務に必ずしも直接関係しない行為や私的な行為も含まれる。", "ok": true, "r": [{"mark": "私的な行為"}]}], "buttons": ["1", "2", "3", "4"], "answer": 3, "lines": [{"m": "1", "t": "正しい。欠格事由に当たるに至ったら本人が30日以内に届出（法21条2号、18条1項6号）。"}, {"m": "2", "t": "正しい。事務禁止は返納ではなく提出で、違反は10万円以下の過料（法22条の2第7項、86条）。"}, {"m": "3", "t": "誤り。更新の講習は登録をしている都道府県知事が指定するもの（法22条の3第2項、22条の2第2項）。有効期間5年は正しい（法22条の2第3項）。"}, {"m": "4", "t": "正しい。信用失墜行為の禁止（法15条の2）。私的な行為も含むのは運用上の解釈（条文外）。"}], "onair": "第3回と第4回で解ける（肢1は第3回、肢2・3・4は第4回）"};
  /* 朱入れ（試し用）：答えたあと、選択肢の本文に赤を重ねる（mark＝決め手の語に赤い下線／del＝誤りの語に赤い取り消し線＋正しい言い方を小さい赤字で）。本文の字は変えない */
  function shuireHtml(it) {
    var t = it.t, list = [];
    it.r.forEach(function (a) {
      var w = a.mark || a.del, i = t.indexOf(w);
      if (i >= 0) { list.push({i: i, w: w, a: a}); }
    });
    list.sort(function (x, y) { return x.i - y.i; });
    var out = '', pos = 0;
    list.forEach(function (x) {
      var a = x.a;
      out += esc(t.slice(pos, x.i));
      out += a.mark ? '<span class="sh-mk">' + esc(a.mark) + '</span>' : '<span class="sh-g" role="group" aria-label="' + esc('誤り「' + a.del + '」。正しくは「' + a.to + '」') + '"><del>' + esc(a.del) + '</del><ins aria-hidden="true">' + esc(a.to) + '</ins></span>';
      pos = x.i + x.w.length;
    });
    return out + esc(t.slice(pos));
  }
  /* 過去問を解いた結果を、回ごとに記録に残す（1=正解、2=不正解。解き直したら上書き）。端末の takken2027-kako に書き、ログインしている人はサーバーにも置く */
  var KAKO_EP = '4';
  function saveKako(ok) {
    var v = ok ? 1 : 2;
    try {
      var o = {};
      try { o = JSON.parse(localStorage.getItem('takken2027-kako') || '{}'); } catch (_) { o = {}; }
      if (!o || typeof o !== 'object' || Array.isArray(o)) { o = {}; }
      o[KAKO_EP] = v;
      localStorage.setItem('takken2027-kako', JSON.stringify(o));
    } catch (_) {}
    try { if (window.TakkenProgress) { window.TakkenProgress.set('kako', KAKO_EP, v); } } catch (_) {}
  }
  var STATES = ['', '○', '×', '？'];
  var STATE_NAMES = ['空白', '○', '×', '？'];
  function buildKakomon(k) {
    var box = document.createElement('div');
    box.className = 'kk';
    var marks = k.items.map(function () { return 0; });
    var items = k.items.map(function (it, i) {
      return '<div class="kk-item">' +
        '<span class="kk-mark">' + esc(it.m) + '</span><span>' + esc(it.t) + '</span></div>';
    }).join('');
    var wide = k.buttons.some(function (b) { return b.length > 1; });
    var btnHtml = k.buttons.map(function (b, i) {
      return '<button type="button" class="pill" data-n="' + (i + 1) + '">' + esc(b) + '</button>';
    }).join('');
    var askT = /誤っているもの/.test(k.stem) ? '誤っているものを1つ選ぶ' : (/正しいもの/.test(k.stem) ? '正しいものを1つ選ぶ' : '');
    box.innerHTML =
      '<div class="qcard">' +
      '<span class="kk-src">' + esc(k.year + ' 問' + k.no + (k.revised ? '（改題）' : '')) + '</span>' +
      '<p class="kk-stem">' + esc(k.stem).replace(/(誤っているもの|正しいもの)/, '<b>$1</b>') + '</p>' +
      '<div>' +
      items +
      (askT ? '<p class="kk-ask">' + askT + '</p>' : '') + '<div class="kk-btns' + (wide ? ' wide' : '') + '">' + btnHtml + '</div>' +
      '<div class="qres" hidden aria-live="polite"></div>' +
      '<div class="kk-again" hidden><button type="button" class="pill ghost">もう一度</button></div>' +
      '</div>' +
      '</div>';
    var dms = box.querySelectorAll('.kk-item .dm');
    var btns = box.querySelectorAll('.kk-btns .pill');
    var tspans = box.querySelectorAll('.kk-item > span:last-child');
    var kkNums = box.querySelectorAll('.kk-item > .kk-mark');
    function shuire(on) {
      Array.prototype.forEach.call(tspans, function (s, i) {
        var it = k.items[i];
        if (it.r) { s.innerHTML = on ? shuireHtml(it) : esc(it.t); }
        var mk = kkNums[i];
        if (mk) {
          mk.innerHTML = on
            ? '<span class="kk-no">' + esc(it.m) + '<span class="kk-jg ' + (it.ok ? 'kk-jg-o' : 'kk-jg-x') + '" aria-hidden="true"></span><span class="kk-sr">（' + (it.ok ? '正しい' : '誤り') + '）</span></span>'
            : esc(it.m);
        }
      });
    }
    var res = box.querySelector('.qres');
    var again = box.querySelector('.kk-again');
    function refresh() {
      Array.prototype.forEach.call(dms, function (d, i) {
        d.textContent = STATES[marks[i]];
        d.setAttribute('aria-label', '選択肢' + k.items[i].m + 'の下書きの印。いまは' + STATE_NAMES[marks[i]]);
      });
    }
    Array.prototype.forEach.call(dms, function (d, i) {
      d.addEventListener('click', function () { marks[i] = (marks[i] + 1) % STATES.length; refresh(); });
    });
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        var ok = (parseInt(b.getAttribute('data-n'), 10) === k.answer);
        saveKako(ok);
        Array.prototype.forEach.call(btns, function (x) { x.disabled = true; });
        b.classList.add('chosen');
        if (!ok) { b.classList.add('is-wrong'); b.insertAdjacentHTML('beforeend', '<span class="kk-x" aria-hidden="true"><svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></span>'); }
        Array.prototype.forEach.call(btns, function (x) { if (parseInt(x.getAttribute('data-n'), 10) === k.answer) { x.classList.add('is-answer'); x.insertAdjacentHTML('beforeend', '<span class="kk-chk" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>'); } });
        var ansM = String(k.buttons[k.answer - 1]);
        var lawify = function (h) { return h.replace(/（((?:法|施行令|施行規則|告示|民法|借地借家法|区分所有法)[^）]*)）。/g, '。<span class="kk-law kk-law-b">（$1）</span>').replace(/（((?:法|施行令|施行規則|告示|民法|借地借家法|区分所有法)[^）]*)）/g, '<span class="kk-law">（$1）</span>'); };
        var chM = String(k.buttons[parseInt(b.getAttribute('data-n'), 10) - 1]);
        var liOf = function (l) { var m = String(l.m); var sub = m === ansM ? '<span class="kk-sub">' + esc(m) + 'が正答</span>' : (m === chM ? '<span class="kk-sub you">あなたの回答 ' + esc(m) + '</span>' : ''); return '<li' + (m === ansM ? ' class="kk-hit"' : '') + '>' + (sub ? '' : '<span class="kk-mark">' + esc(m) + '</span>') + '<span>' + sub + lawify(esc(l.t)).replace(/^(正しい|誤り)。/, '<b class="kk-concl">この記述は$1。</b>') + '</span></li>'; };
        var lines = k.lines.filter(function (l) { return String(l.m) === ansM; }).map(liOf).join('') + k.lines.filter(function (l) { var m = String(l.m); return m === chM && m !== ansM; }).map(liOf).join('');
        var restL = k.lines.filter(function (l) { var m = String(l.m); return m !== ansM && m !== chM; }).map(liOf).join('');
        var more = restL ? '<details class="kk-more"><summary><span class="kk-open-t">他の肢の解説を見る</span><span class="kk-close-t">他の肢の解説を閉じる</span></summary><ul class="kk-lines">' + restL + '</ul></details>' : '';
        res.className = 'qres ' + (ok ? 'ok' : 'ng');
        res.innerHTML =
          '<p class="verdict">' + (ok ? '正解' : '不正解<span class="vsep">／</span>正答 ' + esc(ansM)) + '</p>' +
          '<ul class="kk-lines">' + lines + '</ul>' + more +
          (k.tail ? '<p class="kk-tail">' + esc(k.tail) + '</p>' : '') +
          '<p class="kk-onair-l">今日の放送のどこで解けるか</p>' +
          '<div class="kk-onair">' + (function (t) { var m = /^(.*?)（(.*)）(。?)$/.exec(t); if (!m) { return esc(t); } return esc(m[1]) + '<ul class="kk-onair-ls">' + m[2].split('／').map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; })(k.onair) + '</div>';
        res.hidden = false; shuire(true);
        again.hidden = false;
        refresh();
      });
    });
    again.querySelector('button').addEventListener('click', function () {
      Array.prototype.forEach.call(btns, function (x) { x.disabled = false; x.classList.remove('chosen', 'is-answer', 'is-wrong'); var c2 = x.querySelector('.kk-x'); if (c2) { c2.parentNode.removeChild(c2); } var c = x.querySelector('.kk-chk'); if (c) { c.parentNode.removeChild(c); } });
      res.hidden = true; res.innerHTML = ''; again.hidden = true; shuire(false);
      marks = marks.map(function () { return 0; });
      refresh();
      box.scrollIntoView({block: 'nearest'});
    });
    refresh();
    return box;
  }
  var holder = document.getElementById('kkBox');
  if (holder) { holder.appendChild(buildKakomon(KK)); }
})();
