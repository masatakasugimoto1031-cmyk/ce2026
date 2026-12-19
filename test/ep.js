/* 試験用の受け口への切り替え（?ep=test で切り替え、?ep=off で戻す）。
   行き先は config.js の testEndpoint だけ（URLで任意の行き先を指定させない）。 */
(function(){
  var C = window.CE_CONFIG = window.CE_CONFIG || { endpoint: '' };
  try {
    var q = new URLSearchParams(location.search).get('ep');
    if (q === 'off') sessionStorage.removeItem('ce_ep');
    else if (q === 'test' && C.testEndpoint) sessionStorage.setItem('ce_ep', '1');
    if (sessionStorage.getItem('ce_ep') === '1' && C.testEndpoint) {
      C.prodEndpoint = C.endpoint; C.endpoint = C.testEndpoint; C.test = true;
      document.addEventListener('DOMContentLoaded', function(){
        var b = document.createElement('div');
        b.textContent = '試験用の受け口に接続中（本番ではありません）。戻すときはURLの末尾に ?ep=off';
        b.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:999;background:#b00020;color:#fff;text-align:center;padding:6px;font-size:14px';
        document.body.appendChild(b);
      });
    }
  } catch (x) {}
})();
