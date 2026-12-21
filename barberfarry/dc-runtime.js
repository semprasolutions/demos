// Minimal runtime for the exported Barber Farry demo: renders the design's template with React.
(function () {
  var h = React.createElement;
  window.DCLogic = class extends React.Component {
    render() { return this.constructor.__tpl(this.renderVals()); }
  };
  var EV = { onclick: 'onClick', onchange: 'onChange', oninput: 'onInput', onsubmit: 'onSubmit', onkeydown: 'onKeyDown', onmouseenter: 'onMouseEnter', onmouseleave: 'onMouseLeave', onfocus: 'onFocus', onblur: 'onBlur', onscroll: 'onScroll' };
  var REN = { 'class': 'className', 'for': 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', autocomplete: 'autoComplete', inputmode: 'inputMode', srcset: 'srcSet', playsinline: 'playsInline', autoplay: 'autoPlay', crossorigin: 'crossOrigin', enterkeyhint: 'enterKeyHint', colspan: 'colSpan', rowspan: 'rowSpan', referrerpolicy: 'referrerPolicy' };
  var BOOL = { muted: 1, loop: 1, autoPlay: 1, playsInline: 1, disabled: 1, checked: 1, required: 1, hidden: 1, readOnly: 1, open: 1 };
  var HOLE = /\{\{([^}]*)\}\}/g, WHOLE = /^\{\{([^}]*)\}\}$/;
  function get(s, p) {
    p = p.trim();
    if (p === 'true') return true; if (p === 'false') return false;
    var v = s, ks = p.split('.');
    for (var i = 0; i < ks.length; i++) { if (v == null) return undefined; v = v[ks[i]]; }
    return v;
  }
  function interp(str, s) {
    var m = str.match(WHOLE); if (m) return get(s, m[1]);
    return str.replace(HOLE, function (_, p) { var v = get(s, p); return v == null || v === false ? '' : String(v); });
  }
  function camel(k) { return k.indexOf('--') === 0 ? k : k.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  function styleObj(str) {
    var o = {}, depth = 0, buf = '', parts = [];
    for (var i = 0; i < str.length; i++) {
      var c = str[i];
      if (c === '(') depth++; else if (c === ')') depth--;
      if (c === ';' && depth === 0) { parts.push(buf); buf = ''; } else buf += c;
    }
    parts.push(buf);
    parts.forEach(function (p) { var i = p.indexOf(':'); if (i < 0) return; var k = p.slice(0, i).trim(), v = p.slice(i + 1).trim(); if (k && v) o[camel(k)] = v; });
    return o;
  }
  function flat(a, out) { a.forEach(function (x) { if (Array.isArray(x)) flat(x, out); else if (x != null && x !== false) out.push(x); }); return out; }
  function compile(node) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      if (t.indexOf('{{') < 0) return function () { return t; };
      return function (s) { return t.replace(HOLE, function (_, p) { var v = get(s, p); return v == null || v === false ? '' : String(v); }); };
    }
    if (node.nodeType !== 1) return null;
    var tag = node.namespaceURI === 'http://www.w3.org/2000/svg' ? node.localName : node.localName.toLowerCase();
    var kids = Array.prototype.map.call(node.childNodes, compile).filter(Boolean);
    var run = function (s) { return flat(kids.map(function (k) { return k(s); }), []); };
    if (tag === 'sc-if') { var cond = node.getAttribute('value'); return function (s) { return interp(cond, s) ? run(s) : null; }; }
    if (tag === 'sc-for') {
      var list = node.getAttribute('list'), as = node.getAttribute('as');
      return function (s) {
        return (interp(list, s) || []).map(function (it, i) { var sc = Object.create(s); sc[as] = it; return h.apply(null, [React.Fragment, { key: i }].concat(run(sc))); });
      };
    }
    var attrs = Array.prototype.filter.call(node.attributes, function (a) { return a.name.indexOf('hint-') !== 0; }).map(function (a) { return [a.name, a.value]; });
    return function (s) {
      var props = {};
      attrs.forEach(function (a) {
        var n = a[0], v = interp(a[1], s);
        if (EV[n] || n.indexOf('on') === 0 && n.length > 2 && !REN[n]) { if (typeof v === 'function') props[EV[n] || n] = v; return; }
        if (n === 'ref') { if (typeof v === 'function') props.ref = v; return; }
        if (n === 'style') { props.style = styleObj(v == null ? '' : String(v)); return; }
        n = REN[n] || n;
        if (BOOL[n]) { if (v === false || v == null || v === 'false') return; props[n] = true; return; }
        if (v == null) return;
        props[n] = v;
      });
      return h.apply(null, [tag, props].concat(run(s)));
    };
  }
  window.dcCompile = function (html) {
    var doc = new DOMParser().parseFromString('<!doctype html><body>' + html, 'text/html');
    var kids = Array.prototype.map.call(doc.body.childNodes, compile).filter(Boolean);
    return function (s) { return h.apply(null, [React.Fragment, null].concat(flat(kids.map(function (k) { return k(s); }), []))); };
  };
})();
