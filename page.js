if (window === window.top) (function () {
  var host = window.chrome.webview, last = 0, waiting = new Map(), heard = new Map();
  host.addEventListener('message', function (m) {
    var d = m.data, w;
    if (d.event !== undefined) return (heard.get(d.event) || []).forEach(function (f) { f(d.data); });
    if (!(w = waiting.get(d.id))) return;
    waiting.delete(d.id);
    if (d.error !== undefined) w[1](new Error(d.error)); else w[0](d.ok);
  });
  window.guarana = Object.freeze({
    call: function (name, arg) {
      return new Promise(function (yes, no) {
        waiting.set(++last, [yes, no]);
        host.postMessage(JSON.stringify({ id: last, name: String(name), arg: arg === undefined ? null : arg }));
      });
    },
    on: function (event, f) { heard.set(event, (heard.get(event) || []).concat(f)); }
  });
})();
