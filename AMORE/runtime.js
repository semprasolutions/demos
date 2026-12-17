// Minimal standalone runtime for exported .dc.html pages: holes, sc-if, sc-for, events, setState.
(function () {
  var inst, tpl, root, pending = false;
  var RX = /\{\{([^}]+)\}\}/g, WHOLE = /^\s*\{\{([^}]+)\}\}\s*$/;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p) {
    if (typeof p === 'function') p = p(this.state, this.props);
    this.state = Object.assign({}, this.state, p); schedule();
  };
  DCLogic.prototype.forceUpdate = function () { schedule(); };

  function schedule() { if (!pending) { pending = true; requestAnimationFrame(function () { pending = false; render(); }); } }

  function get(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    if (/^(['"]).*\1$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.'), v, found = false;
    for (var i = 0; i < scope.length; i++) {
      if (scope[i] && parts[0] in scope[i]) { v = scope[i][parts[0]]; found = true; break; }
    }
    if (!found) return undefined;
    for (var j = 1; j < parts.length; j++) { if (v == null) return undefined; v = v[parts[j]]; }
    return v;
  }
  function interp(str, scope) {
    return str.replace(RX, function (_, p) { var v = get(p, scope); return v == null ? '' : String(v); });
  }

  function proc(node, scope, out) {
    if (node.nodeType === 3) {
      out.appendChild(document.createTextNode(node.nodeValue.indexOf('{{') > -1 ? interp(node.nodeValue, scope) : node.nodeValue));
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName, m, i;
    if (tag === 'sc-if') {
      m = WHOLE.exec(node.getAttribute('value') || '');
      if (m ? get(m[1], scope) : node.getAttribute('value')) for (i = 0; i < node.childNodes.length; i++) proc(node.childNodes[i], scope, out);
      return;
    }
    if (tag === 'sc-for') {
      m = WHOLE.exec(node.getAttribute('list') || '');
      var list = (m ? get(m[1], scope) : null) || [], as = node.getAttribute('as') || 'item';
      list.forEach(function (it, idx) {
        var f = {}; f[as] = it; f.$index = idx;
        var s = [f].concat(scope);
        for (var k = 0; k < node.childNodes.length; k++) proc(node.childNodes[k], s, out);
      });
      return;
    }
    var el = document.createElementNS(node.namespaceURI, node.localName);
    for (i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], name = a.name, val = a.value;
      if (name.indexOf('hint-') === 0) continue;
      m = WHOLE.exec(val);
      if (/^on[a-z]/.test(name) && m) {
        var fn = get(m[1], scope);
        if (typeof fn === 'function') {
          var ev = name.slice(2);
          if (ev === 'change' && (tag === 'input' || tag === 'textarea')) ev = 'input';
          (el.__h || (el.__h = {}))[ev] = fn;
        }
        continue;
      }
      if (m) {
        var v = get(m[1], scope);
        if (v === false || v == null) { if (name.indexOf('aria-') === 0) el.setAttribute(name, String(v === false ? 'false' : '')); continue; }
        el.setAttribute(name, v === true ? (name.indexOf('aria-') === 0 ? 'true' : '') : String(v));
      } else {
        el.setAttribute(name, val.indexOf('{{') > -1 ? interp(val, scope) : val);
      }
    }
    out.appendChild(el);
    for (i = 0; i < node.childNodes.length; i++) proc(node.childNodes[i], scope, el);
  }

  // Patch live DOM in place so inputs being dragged/typed and open menus survive a re-render.
  function morph(a, b) {
    var ac = Array.prototype.slice.call(a.childNodes), bc = Array.prototype.slice.call(b.childNodes), i;
    for (i = 0; i < bc.length; i++) {
      var x = ac[i], y = bc[i];
      if (!x) { a.appendChild(y); continue; }
      if (x.nodeType !== y.nodeType || (x.nodeType === 1 && x.localName !== y.localName)) { a.replaceChild(y, x); continue; }
      if (x.nodeType === 3) { if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue; continue; }
      if (x.nodeType !== 1) continue;
      Array.prototype.slice.call(x.attributes).forEach(function (at) {
        if (!y.hasAttribute(at.name) && !(at.name === 'open' && x.localName === 'details')) x.removeAttribute(at.name);
      });
      Array.prototype.slice.call(y.attributes).forEach(function (at) { if (x.getAttribute(at.name) !== at.value) x.setAttribute(at.name, at.value); });
      x.__h = y.__h;
      if (x.localName === 'input' && y.hasAttribute('value') && document.activeElement !== x && x.value !== y.getAttribute('value')) x.value = y.getAttribute('value');
      if (x.localName === 'video') continue;
      morph(x, y);
    }
    for (i = ac.length - 1; i >= bc.length; i--) a.removeChild(ac[i]);
  }

  function render() {
    var vals = inst.renderVals() || {}, frag = document.createElement('div');
    for (var i = 0; i < tpl.childNodes.length; i++) proc(tpl.childNodes[i], [vals], frag);
    if (!root.__init) { while (frag.firstChild) root.appendChild(frag.firstChild); root.__init = true; }
    else morph(root, frag);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var xdc = document.querySelector('x-dc');
    var helmet = xdc.querySelector('helmet');
    if (helmet) { while (helmet.firstElementChild) document.head.appendChild(helmet.firstElementChild); helmet.remove(); }
    tpl = document.createElement('div');
    while (xdc.firstChild) tpl.appendChild(xdc.firstChild);
    root = xdc; root.style.display = 'block';
    var sc = document.querySelector('script[data-dc-script]'), defs = JSON.parse(sc.getAttribute('data-props') || '{}'), P = {};
    Object.keys(defs).forEach(function (k) { if (k !== '$preview' && defs[k] && 'default' in defs[k]) P[k] = defs[k].default; });
    var C = new Function('DCLogic', sc.textContent + '\nreturn Component;')(DCLogic);
    inst = new C(P); if (!inst.state) inst.state = {};
    render();
    if (inst.componentDidMount) inst.componentDidMount();
    ['click', 'input', 'change'].forEach(function (t) {
      root.addEventListener(t, function (e) {
        for (var n = e.target; n && n !== root; n = n.parentNode) if (n.__h && n.__h[t]) { n.__h[t](e); return; }
      });
    });
  });
})();

// Demo-melding: knoppen die in een demo niets (mogen) doen tonen een vriendelijke melding.
(function () {
  var css = '.demo-toast{position:fixed;left:50%;bottom:96px;transform:translate(-50%,20px);opacity:0;z-index:999;max-width:min(92vw,420px);' +
    'background:#2B1E16;color:#F8F1E9;border-radius:18px;padding:16px 20px;font:15px/1.45 Jost,system-ui,sans-serif;box-shadow:0 18px 40px rgba(43,30,22,.35);' +
    'transition:opacity .25s,transform .25s;pointer-events:none}.demo-toast.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}' +
    '.demo-toast b{color:#E2CBB1;font-weight:500}.demo-toast a{color:#E2CBB1}';
  var t, timer;
  function show() {
    if (!t) {
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      t = document.createElement('div'); t.className = 'demo-toast'; t.setAttribute('role', 'status');
      t.innerHTML = '<b>Dit is een demowebsite.</b> Deze knop werkt hier niet, maar op een echte site natuurlijk wel. Gemaakt door <a href="https://semprasolutions.nl" target="_blank" rel="noopener">Sempra Solutions</a>.';
      document.body.appendChild(t);
    }
    t.classList.add('on'); clearTimeout(timer); timer = setTimeout(function () { t.classList.remove('on'); }, 3800);
  }
  function handled(n) { for (; n; n = n.parentNode) if (n.__h && n.__h.click) return true; return false; }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a,button');
    if (!el || (t && t.contains(el))) return;
    if (el.tagName === 'A') {
      var h = el.getAttribute('href') || '';
      if (/^(tel:|mailto:|https?:\/\/(wa\.me|(www\.)?instagram\.com|(www\.)?tiktok\.com|(www\.)?google\.com\/maps|maps\.google\.com))/.test(h) || (h === '#top' && !/top/i.test(el.textContent))) { e.preventDefault(); show(); }
      return;
    }
    if (!handled(el) && !el.closest('summary')) { e.preventDefault(); show(); }
  }, true);
})();
