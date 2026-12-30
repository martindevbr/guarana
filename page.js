if (window === window.top) (function () {
  var host = window.chrome.webview, last = 0, waiting = new Map(), heard = new Map();
  host.addEventListener('message', function (m) {
    var d = m.data, w;
    if (d.event !== undefined) {
      // the program closes and waits; a page that has nothing to put away says so at once
      if (d.event === 'closing' && !heard.has(d.event)) call('window.left');
      return (heard.get(d.event) || []).forEach(function (f) { f(d.data); });
    }
    if (!(w = waiting.get(d.id))) return;
    waiting.delete(d.id);
    if (d.error !== undefined) w[1](new Error(d.error)); else w[0](d.ok);
  });
  var call = function (name, arg) {
    return new Promise(function (yes, no) {
      waiting.set(++last, [yes, no]);
      host.postMessage(JSON.stringify({ id: last, name: String(name), arg: arg === undefined ? null : arg }));
    });
  };
  var own = {};
  ['drag', 'resize', 'minimize', 'maximize', 'full', 'close', 'show', 'left', 'keep'].forEach(function (n) {
    own[n] = function (x) { return call('window.' + n, x === undefined ? null : x); };
  });
  window.guarana = Object.freeze({
    call: call,
    on: function (event, f) { heard.set(event, (heard.get(event) || []).concat(f)); },
    window: Object.freeze(own)
  });
  // two signs of life for the program: the page runs scripts, and it has loaded
  call('window.alive', 'begun');
  addEventListener('load', function () { call('window.alive', 'loaded'); });
  // a file dropped where the page does not want it must not replace the page; the program gets its path
  var files = function (e) { return !e.defaultPrevented && e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') >= 0; };
  addEventListener('dragover', function (e) { if (files(e)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } });
  addEventListener('drop', function (e) {
    if (!files(e)) return;
    e.preventDefault();
    if (e.isTrusted) host.postMessageWithAdditionalObjects('drop', e.dataTransfer.files);
  });
})();
