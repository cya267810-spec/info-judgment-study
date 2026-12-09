/* 字數自我檢查：去除空白後的字元數（含標點；2026-12-09 起不顯示小標，小標不計）。
   正確值：語言具體性較高 L1–L5 = 48, 49, 48, 47, 52；較低 = 48, 49, 49, 45, 53；
   開場 34、收尾 72；每版總計 350。 */
(function () {
  var C = window.CONTENT, msgs = [], ok = true;
  var HIGH = [48, 49, 48, 47, 52], LOW = [48, 49, 49, 45, 53];
  function n(s) { return s.replace(/\s/g, '').length; }
  if (n(C.AI_OPEN) !== 34) { ok = false; msgs.push('開場 ' + n(C.AI_OPEN) + ' 字（應為 34）'); }
  if (n(C.AI_CLOSE) !== 72) { ok = false; msgs.push('收尾 ' + n(C.AI_CLOSE) + ' 字（應為 72）'); }
  Object.keys(C.VERSIONS).forEach(function (v) {
    var tot = n(C.AI_OPEN) + n(C.AI_CLOSE);
    var EXPECT = C.VERSIONS[v].concrete === 1 ? HIGH : LOW;
    C.VERSIONS[v].items.forEach(function (it, k) {
      var c = n(it.body);
      tot += c;
      if (c !== EXPECT[k]) { ok = false; msgs.push('版本 ' + v + ' L' + (k + 1) + '：' + c + ' 字（應為 ' + EXPECT[k] + '）'); }
      if (/〔L\d〕/.test(it.body)) { ok = false; msgs.push('版本 ' + v + ' L' + (k + 1) + ' 含〔L〕編碼'); }
    });
    if (tot !== 350) { ok = false; msgs.push('版本 ' + v + ' 總計 ' + tot + ' 字（應為 350）'); }
  });
  window.TEXT_CHECK = { ok: ok, messages: msgs };
  if (ok) console.log('[文本檢查] 通過：六版每項字數正確，每版 350 字。');
  else console.error('[文本檢查] 未通過：\n' + msgs.join('\n'));
})();
