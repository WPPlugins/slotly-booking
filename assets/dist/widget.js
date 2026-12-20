(() => {
  // node_modules/preact/dist/preact.mjs
  var n, t, r, u, i, f, o, e, l, c, a, s, h = /* @__PURE__ */ Symbol.for("pv"), p = {}, y = [], v = /^m(i|n|o|s|text|space)$/, w = Array.isArray, d = y.slice, _ = Object.assign;
  function g(n2) {
    n2 && n2.parentNode && n2.remove();
  }
  function k(n2, t4, r3) {
    var u3, i3, f4, o4 = {}, e3 = arguments.length;
    for (f4 in t4) f4 == "key" ? u3 = t4[f4] : f4 == "ref" && typeof n2 != "function" ? i3 = t4[f4] : o4[f4] = t4[f4];
    return e3 > 2 && (o4.children = e3 > 3 ? d.call(arguments, 2) : r3), m(n2, o4, u3, i3, null);
  }
  function m(r3, u3, i3, f4, o4) {
    var e3 = { type: r3, props: u3, key: i3, ref: f4, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o4 || ++t, __i: -1, __u: 0 };
    return !o4 && n.vnode && n.vnode(e3), e3;
  }
  function $(n2) {
    return n2.children;
  }
  function x(n2, t4) {
    this.props = n2, this.context = t4, this.__g = 0;
  }
  function S(n2, t4) {
    if (t4 == null) return n2.__ && S(n2.__, n2.__i + 1);
    for (var r3; t4 < n2.__k.length; t4++) if ((r3 = n2.__k[t4]) && r3.__e) return r3.__e;
    return typeof n2.type != "function" || n2.props.__P ? null : S(n2);
  }
  function C(t4) {
    var r3, u3 = t4.__v, i3 = u3.__e, f4 = [], o4 = [], e3 = t4.__P;
    e3 && ((r3 = _({ constructor: h }, u3)).__v = u3.__v + 1, n.vnode && n.vnode(r3), z(e3, r3, u3, t4.__n, e3.namespaceURI, 32 & u3.__u ? [i3] : null, f4, i3 || S(u3), 32 & u3.__u, o4), r3.__v = u3.__v, r3.__.__k[r3.__i] = r3, E(f4, r3, o4), u3.__ = u3.__e = null, r3.__e != i3 && j(r3));
  }
  function j(n2) {
    if ((n2 = n2.__) && n2.__c && !n2.props.__P) return n2.__e = null, n2.__k.some(function(t4) {
      return t4 && (n2.__e = t4.__e);
    }), j(n2);
  }
  function L(t4) {
    (8 & t4.__g || (t4.__g |= 8, u.push(t4), f++)) && i == n.debounceRendering || ((i = n.debounceRendering) || queueMicrotask)(H);
  }
  function H() {
    try {
      for (var n2, t4 = 1; u.length; ) u.length > t4 && u.sort(o), n2 = u.shift(), t4 = u.length, 8 & n2.__g && C(n2);
    } finally {
      (f = u.length) && (i || queueMicrotask)(H);
    }
  }
  function I(n2, t4, r3, u3, i3, f4, o4, e3, l3, c3, a4) {
    var s3, h3, v3, w3, d3, _3, g3 = u3.__k || y, k3 = t4.length;
    for (l3 = q(r3, t4, g3, l3, k3), s3 = 0; s3 < k3; s3++) (v3 = r3.__k[s3]) != null && (h3 = ~v3.__i && g3[v3.__i] || p, v3.__i = s3, _3 = z(n2, v3, h3, i3, f4, o4, e3, l3, c3, a4), w3 = v3.__e, (h3.ref != v3.ref || 8 & h3.__u) && (h3.ref && G(h3.ref, null, v3, h3), v3.ref && a4.push(v3.ref, v3.__c || w3, v3)), d3 = d3 || w3, 4 & v3.__u ? (l3 = A(v3, l3, n2, !h3.__v), h3.__e && (h3.__e = null)) : typeof v3.type == "function" && _3 !== void 0 ? l3 = _3 : w3 && (l3 = w3.nextSibling), v3.__u &= -21);
    return r3.__e = d3, l3;
  }
  function q(n2, t4, r3, u3, i3) {
    var f4, o4, e3, l3, c3, a4, s3, p3, y3, v3 = r3.length, d3 = v3, _3 = 0, g3 = 0, k3 = n2.__k = Array(i3);
    for (f4 = 0; f4 < i3; f4++) (o4 = t4[f4]) != null && typeof o4 != "boolean" && typeof o4 != "function" ? (typeof o4 != "object" || o4.constructor === String ? o4 = k3[f4] = m(null, o4) : w(o4) ? o4 = k3[f4] = m($, { children: o4 }) : o4.constructor === h && o4.__b ? o4 = k3[f4] = m(o4.type, o4.props, o4.key, o4.ref, o4.__v) : k3[f4] = o4, l3 = f4 + _3, o4.__ = n2, o4.__b = n2.__b + 1, e3 = null, ~(c3 = o4.__i = P(o4, r3, l3, d3)) && (d3--, (e3 = r3[c3]) && (e3.__u |= 2)), e3 && e3.__v ? (o4.__u |= 16, c3 == l3 - 1 ? _3-- : c3 == l3 + 1 ? _3++ : c3 != l3 && (c3 > l3 ? _3-- : _3++, g3 = 1)) : (~c3 || (i3 > v3 ? _3-- : i3 < v3 && _3++), typeof o4.type != "function" && (o4.__u |= 4))) : k3[f4] = null;
    if (g3) {
      for (a4 = [], s3 = [], f4 = 0; f4 < i3; f4++) if ((o4 = k3[f4]) && 16 & o4.__u) {
        for (_3 = 0, p3 = a4.length; _3 < p3; ) a4[y3 = _3 + p3 >> 1] < o4.__i ? _3 = y3 + 1 : p3 = y3;
        a4[_3] = o4.__i, s3[f4] = _3 + 1;
      }
      for (_3 = a4.length; f4--; ) s3[f4] && (s3[f4] == _3 ? _3-- : k3[f4].__u |= 4);
    }
    if (d3) for (f4 = 0; f4 < v3; f4++) !(e3 = r3[f4]) || 2 & e3.__u || (e3.__e == u3 && (u3 = S(e3)), J(e3, e3));
    return u3;
  }
  function A(n2, t4, r3, u3) {
    var i3, f4, o4, e3;
    if (typeof n2.type == "function") {
      if (n2.props.__P) return t4;
      if (i3 = n2.__k) for (f4 = 0; f4 < i3.length; f4++) i3[f4] && (i3[f4].__ = n2, t4 = A(i3[f4], t4, r3, !1));
      return t4;
    }
    for (t4 && !t4.parentNode && (t4 = S(n2)) && !t4.parentNode && (t4 = null), o4 = n2.__e, e3 = t4; e3 && e3.nodeType == 8; ) e3 = e3.nextSibling;
    for (o4 != e3 && (!u3 && r3.moveBefore && o4.parentNode ? r3.moveBefore(o4, t4) : r3.insertBefore(o4, t4 || null)), t4 = o4; (t4 = t4 && t4.nextSibling) && t4.nodeType == 8 && !t4.data.startsWith("$s"); ) ;
    return t4;
  }
  function P(n2, t4, r3, u3) {
    var i3, f4 = n2.key, o4 = n2.type, e3 = t4[r3], l3 = e3 && !(2 & e3.__u);
    if (e3 === null && f4 == null || l3 && f4 == e3.key && o4 == e3.type) return r3;
    if (u3 > (l3 ? 1 : 0)) {
      for (i3 = r3 - 1; i3 >= 0; i3--) if ((e3 = t4[i3]) && !(2 & e3.__u) && f4 == e3.key && o4 == e3.type) return i3;
      for (i3 = r3 + 1; i3 < t4.length; i3++) if ((e3 = t4[i3]) && !(2 & e3.__u) && f4 == e3.key && o4 == e3.type) return i3;
    }
    return -1;
  }
  function T(n2, t4, r3) {
    r3 == null && (r3 = ""), t4[0] == "-" ? n2.setProperty(t4, r3) : n2[t4] = r3;
  }
  function N(n2, t4, r3, u3, i3) {
    var f4, o4;
    if (t4 == "style") if (typeof r3 == "string") n2.style.cssText = r3;
    else {
      if (typeof u3 == "string" && (n2.style.cssText = u3 = ""), u3) for (t4 in u3) r3 && t4 in r3 || T(n2.style, t4);
      if (r3) for (t4 in r3) u3 && r3[t4] == u3[t4] || T(n2.style, t4, r3[t4]);
    }
    else if (t4[0] == "o" && t4[1] == "n") typeof r3 != "function" && (r3 = null), typeof u3 != "function" && (u3 = null), (n2.__e || (n2.__e = {}))[t4] = r3, r3 && u3 || (o4 = a[t4] || (a[t4] = V(t4)), (n2.__a || (n2.__a = {}))[t4] = c, f4 = t4 != (t4 = t4.replace(l, "$1")), (t4 = t4.slice(2))[0] < "a" && (t4 = t4.toLowerCase()), r3 ? n2.addEventListener(t4, o4, f4) : n2.removeEventListener(t4, o4, f4));
    else {
      if (i3 == "http://www.w3.org/2000/svg") t4 = t4.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if (t4 != "width" && t4 != "height" && t4 != "href" && t4 != "list" && t4 != "form" && t4 != "tabIndex" && t4 != "download" && t4 != "rowSpan" && t4 != "colSpan" && t4 != "role" && t4 != "popover" && t4 in n2) try {
        return void (n2[t4] = r3 ?? "");
      } catch {
      }
      if (typeof r3 == "function") return;
      r3 == null || r3 === !1 && t4[4] != "-" ? n2.removeAttribute(t4) : n2.setAttribute(t4, t4 == "popover" && r3 == 1 ? "" : r3);
    }
  }
  function V(t4) {
    return function(r3) {
      var u3 = this.__e;
      if (u3) {
        if (u3 = u3[t4], r3[e] == null) r3[e] = c++;
        else if (r3[e] < this.__a[t4]) return;
        return u3(n.event ? n.event(r3) : r3);
      }
    };
  }
  function z(t4, r3, u3, i3, f4, o4, e3, l3, c3, a4) {
    var s3, p3, v3, d3, k3, b2, m3, M, C3, j2, L2, H2, q2, A3, O, P2, T3, N2, V2 = r3.type;
    if (r3.constructor !== h) return null;
    128 & u3.__u && (c3 = 32 & u3.__u, s3 = u3.__c.__z) && (r3.__u |= c3, p3 = o4 = [], s3.nodeType == 8 ? l3 = B(s3, o4) : o4.push(s3), l3 = o4[0] || l3), (s3 = n.__b) && s3(r3);
    n: if (typeof V2 == "function") {
      v3 = e3.length;
      try {
        if (M = r3.props, C3 = (s3 = V2.prototype) && s3.render, j2 = (s3 = V2.contextType) && i3[s3.__c], L2 = s3 ? j2 ? j2.props.value : s3.__ : i3, (d3 = u3.__c) ? (r3.__c = d3, 2 & d3.__g && (d3.__g |= 1)) : (C3 ? r3.__c = d3 = new V2(M, L2) : (r3.__c = d3 = new x(M, L2), d3.constructor = V2, d3.render = K), j2 && j2.sub(d3), d3.state || (d3.state = {}), d3.__n = i3, d3.__g |= 8, d3.__h = [], d3.__k = []), C3 && (d3.__s || (d3.__s = d3.state), V2.getDerivedStateFromProps && (d3.__s == d3.state && (d3.__s = _({}, d3.__s)), _(d3.__s, V2.getDerivedStateFromProps(M, d3.__s)))), k3 = d3.props, b2 = d3.state, d3.__v = r3, u3.__c) {
          if (M !== k3 && C3 && !V2.getDerivedStateFromProps && d3.componentWillReceiveProps && d3.componentWillReceiveProps(M, L2), r3.__v == u3.__v && !(8 & d3.__g) || !(4 & d3.__g) && d3.shouldComponentUpdate && d3.shouldComponentUpdate(M, d3.__s, L2) === !1) {
            r3.__v != u3.__v && (d3.props = M, d3.state = d3.__s, d3.__g &= -9), r3.__e = u3.__e, r3.__k = u3.__k, r3.__k.some(function(n2) {
              n2 && (n2.__ = r3);
            }), y.push.apply(d3.__h, d3.__k), d3.__k = [], d3.__h.length && e3.push(d3), l3 = S(u3);
            break n;
          }
          d3.componentWillUpdate && d3.componentWillUpdate(M, d3.__s, L2), C3 && d3.componentDidUpdate && d3.__h.push(function() {
            d3.componentDidUpdate(k3, b2, m3);
          });
        } else C3 && !V2.getDerivedStateFromProps && d3.componentWillMount && d3.componentWillMount(), C3 && d3.componentDidMount && d3.__h.push(d3.componentDidMount);
        d3.context = L2, d3.props = M, d3.__P = t4, d3.__g &= -5, H2 = n.__r, q2 = C3 ? 25 : 0;
        do
          d3.__g &= -9, H2 && H2(r3), s3 = d3.render(d3.props, d3.state = d3.__s, d3.context);
        while (8 & d3.__g && ++q2 < 25);
        C3 && (y.push.apply(d3.__h, d3.__k), d3.__k = []), d3.state = d3.__s, d3.getChildContext && (i3 = _({}, i3, d3.getChildContext())), C3 && u3.__c && d3.getSnapshotBeforeUpdate && (m3 = d3.getSnapshotBeforeUpdate(k3, b2)), A3 = s3 && s3.type === $ && s3.key == null ? s3.props.children : s3, M.__P && (s3 = l3, f4 = (t4 = M.__P).namespaceURI, c3 = o4 = null, u3.props && u3.props.__P != t4 && (u3.__k.some(function(n2) {
          n2 && J(n2, n2);
        }), u3.__k = null), l3 = u3.__k ? S(u3, 0) : null), l3 = I(t4, w(A3) ? A3 : [A3], r3, u3, i3, f4, o4, e3, l3, c3, a4), M.__P && (r3.__e = null, l3 = s3), r3.__u &= -161, p3 && p3.some(g), d3.__h.length && e3.push(d3), 1 & d3.__g && (d3.__g &= -4);
      } catch (t5) {
        if (e3.length = v3, r3.__v = null, c3 || o4) if (t5 && t5.then) {
          if (r3.__u |= 128 | c3, o4) {
            for (~(T3 = o4.indexOf(l3 || void 0)) || (T3 = o4.length); (N2 = o4[T3 - 1]) && N2.nodeType == 8; ) T3--;
            for (; T3 < o4.length; T3++) if (N2 = o4[T3]) if (o4[T3] = null, O) {
              if (N2 == P2) break;
            } else {
              if (N2.nodeType != 8) break;
              N2.data.startsWith("$s") && (P2 = B(O = N2));
            }
          }
          if (!O) {
            for (; l3 && l3.nodeType == 8 && l3.nextSibling; ) l3 = l3.nextSibling;
            O = l3;
          }
          (s3 = B(O = r3.__c.__z || (r3.__c.__z = O))) ? (r3.__e = O, l3 = s3) : r3.__e = l3, l3 = l3 && l3.nextSibling;
        } else o4 && o4.some(g);
        else r3.__e = u3.__e;
        r3.__k || (r3.__k = u3.__k || []), t5 && t5.then || D(r3), n.__e(t5, r3, u3);
      }
    } else l3 = r3.__e = F(u3.__e, r3, u3, i3, f4, o4, e3, c3, a4, t4);
    return (s3 = n.diffed) && s3(r3), l3;
  }
  function B(n2, t4) {
    if (n2 && n2.nodeType == 8 && n2.data.startsWith("$s")) for (var r3 = 1; n2 = n2.nextSibling; ) {
      if (n2.nodeType == 8) {
        if (n2.data.startsWith("$s")) r3++;
        else if (n2.data.startsWith("/$s") && !--r3) return n2;
      }
      t4 && t4.push(n2);
    }
  }
  function D(n2) {
    n2 && (n2.__c && (n2.__c.__g |= 4), n2.__k && n2.__k.some(D));
  }
  function E(t4, r3, u3) {
    for (var i3 = 0; i3 < u3.length; ) G(u3[i3++], u3[i3++], u3[i3++]);
    n.__c && n.__c(r3, t4), t4.some(function(r4) {
      try {
        t4 = r4.__h, r4.__h = [], t4.some(function(n2) {
          n2.call(r4);
        });
      } catch (t5) {
        n.__e(t5, r4.__v);
      }
    });
  }
  function F(t4, r3, u3, i3, f4, o4, e3, l3, c3, a4) {
    var s3, h3, y3, _3, k3, b2, m3, M, $2 = u3.props || p, x2 = r3.props, C3 = r3.type;
    if (C3 == "svg" ? f4 = "http://www.w3.org/2000/svg" : C3 == "math" ? f4 = "http://www.w3.org/1998/Math/MathML" : f4 || (f4 = "http://www.w3.org/1999/xhtml"), o4) {
      for (s3 = 0; s3 < o4.length; s3++) if ((k3 = o4[s3]) && (C3 ? k3.localName == C3 : k3.nodeType == 3)) {
        t4 = k3, o4[s3] = null;
        break;
      }
    }
    if (!t4) {
      if (M = a4.ownerDocument || document, !C3) return M.createTextNode(x2);
      t4 = M.createElementNS(f4, C3, x2.is ? x2 : a4), l3 && (n.__m && n.__m(r3, o4), l3 = !1), o4 = null;
    }
    if (C3) {
      if (a4 = C3 == "template" && t4.content || t4, o4 = C3 == "textarea" && x2.defaultValue != null ? null : o4 && d.call(a4.childNodes), !l3 && o4) for ($2 = {}, s3 = 0; s3 < t4.attributes.length; s3++) $2[(k3 = t4.attributes[s3]).name] = k3.value;
      for (s3 in $2) k3 = $2[s3], s3 == "dangerouslySetInnerHTML" ? y3 = k3 : s3 == "children" || s3 in x2 || s3 == "value" && "defaultValue" in x2 || s3 == "checked" && "defaultChecked" in x2 || N(t4, s3, null, k3, f4);
      for (s3 in x2) k3 = x2[s3], s3 == "children" ? _3 = k3 : s3 == "dangerouslySetInnerHTML" ? h3 = k3 : s3 == "value" ? b2 = k3 : s3 == "checked" ? m3 = k3 : l3 && typeof k3 != "function" || $2[s3] === k3 || N(t4, s3, k3, $2[s3], f4);
      h3 ? (l3 || y3 && (h3.__html == y3.__html || h3.__html == t4.innerHTML) || (t4.innerHTML = h3.__html), r3.__k = []) : (y3 && (t4.textContent = ""), (C3 == "foreignObject" || f4 == "http://www.w3.org/1998/Math/MathML" && v.test(C3)) && (f4 = "http://www.w3.org/1999/xhtml"), I(a4, w(_3) ? _3 : [_3], r3, u3, i3, f4, o4, e3, o4 ? o4[0] : u3.__k && S(u3, 0), l3, c3), o4 && o4.some(g)), l3 && C3 != "textarea" || (s3 = "value", C3 == "progress" && b2 == null ? t4.removeAttribute(s3) : b2 == null || b2 === t4[s3] && (C3 != "progress" || b2) || N(t4, s3, b2, $2[s3], f4), s3 = "checked", m3 != null && m3 != t4[s3] && N(t4, s3, m3, $2[s3], f4));
    } else $2 === x2 || l3 && t4.data == x2 || (t4.data = x2);
    return t4;
  }
  function G(t4, r3, u3, i3) {
    try {
      typeof t4 == "function" ? r3 ? r3.__x = t4(r3) || 1 : i3 && (i3 = i3.__c || i3.__e) && (r3 = i3.__x) && (i3.__x = null, typeof r3 == "function" ? r3() : t4(null)) : t4.current = r3;
    } catch (t5) {
      n.__e(t5, u3);
    }
  }
  function J(t4, r3, u3) {
    var i3, f4, o4, e3;
    if (n.unmount && n.unmount(t4), !(i3 = t4.ref) || i3.current && i3.current != t4.__e || G(i3, null, r3, t4), i3 = t4.__c) {
      if (i3.componentWillUnmount) try {
        i3.componentWillUnmount();
      } catch (t5) {
        n.__e(t5, r3);
      }
      i3.__P = i3.__n = null;
    }
    if (i3 = t4.__k) for (e3 = 0; e3 < i3.length; e3++) i3[e3] && J(i3[e3], r3, typeof t4.type != "function" || u3 && !t4.props.__P);
    !u3 && (i3 = t4.__c) && (i3 = i3.__z) && (f4 = B(i3, o4 = [])) && (i3 == t4.__e && o4.some(g), g(f4), g(i3)), u3 || g(t4.__e), t4.__e = t4.__c = t4.__ = null;
  }
  function K(n2, t4, r3) {
    return this.constructor(n2, r3);
  }
  function Q(t4, r3) {
    var u3, i3, f4, o4;
    n.__ && n.__(t4, r3), r3.nodeType == 9 && (r3 = r3.documentElement), i3 = (u3 = t4 && 32 & t4.__u) ? null : r3.__k, r3.__k = m($, { children: [t4] }), f4 = [], o4 = [], z(r3, r3.__k, i3 || p, p, r3.namespaceURI, i3 ? null : r3.firstChild ? d.call(r3.childNodes) : null, f4, i3 ? i3.__e : r3.firstChild, u3, o4), E(f4, r3.__k, o4), r3.__k.props.children = null;
  }
  n = { __e: function(n2, t4, r3, u3) {
    for (var i3, o4, e3; t4 = t4.__; ) if ((i3 = t4.__c) && !(1 & i3.__g)) {
      i3.__g |= 4;
      try {
        if ((e3 = (o4 = i3.constructor) && o4.getDerivedStateFromError) && i3.setState(o4.getDerivedStateFromError(n2)), i3.componentDidCatch && (i3.componentDidCatch(n2, u3 || {}), e3 = 1), e3 && 8 & i3.__g) return void (i3.__g |= 2);
      } catch (t5) {
        n2 = t5;
      }
    }
    throw f = 0, n2;
  } }, t = 0, r = function(n2) {
    return n2 != null && n2.constructor === h;
  }, x.prototype.setState = function(n2, t4) {
    var r3 = this.__s;
    r3 && r3 != this.state || (r3 = this.__s = _({}, this.state)), typeof n2 == "function" && (n2 = n2(_({}, r3), this.props)), n2 && (_(r3, n2), this.__v && (t4 && this.__k.push(t4), L(this)));
  }, x.prototype.forceUpdate = function(n2) {
    this.__v && (this.__g |= 4, n2 && this.__h.push(n2), L(this));
  }, x.prototype.render = $, u = [], f = 0, o = function(n2, t4) {
    return n2.__v.__b - t4.__v.__b;
  }, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

  // node_modules/preact/hooks/dist/hooks.mjs
  var t2, r2, u2, i2, o2 = Object.is, f2 = 0, c2 = [], e2 = [], a2 = n, v2 = a2.__b, l2 = a2.__r, m2 = a2.diffed, h2 = a2.__c, s2 = a2.unmount, p2 = a2.__;
  function y2(n2, t4) {
    a2.__h && a2.__h(r2, n2, f2 || t4), f2 = 0;
    var u3 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n2 >= u3.__.length && u3.__.push({}), u3.__[n2];
  }
  function d2(n2) {
    return f2 = 1, _2(G2, n2);
  }
  function _2(n2, u3, i3) {
    var f4 = y2(t2++, 2);
    if (f4.t = n2, !f4.__c && (f4.__ = [i3 ? i3(u3) : G2(void 0, u3), function(n3) {
      var t4 = (f4.__N || f4.__)[0], r3 = f4.t(t4, n3);
      o2(t4, r3) || (f4.__N = [r3, f4.__[1]], f4.__c.setState({}));
    }], f4.__c = r2, !r2.__f)) {
      r2.__f = !0;
      var c3 = r2.shouldComponentUpdate;
      r2.shouldComponentUpdate = function(n3, t4, r3) {
        var u4 = this.__H;
        if (!u4) return !0;
        var i4 = !1, f5 = this.props != n3;
        if (u4.__.some(function(n4) {
          n4.__N && (i4 = !0, o2(n4.__[0], n4.__N[0]) || (f5 = !0));
        }), c3) {
          var e3 = c3.call(this, n3, t4, r3);
          return i4 ? e3 || f5 : e3;
        }
        return !i4 || f5;
      };
    }
    return f4.__;
  }
  function A2(n2, u3) {
    var i3 = y2(t2++, 3);
    !a2.__s && E2(i3.__H, u3) && (i3.__P = !0, i3.__ = n2, i3.u = u3, r2.__H.__h.push(i3));
  }
  function T2(n2) {
    return f2 = 5, w2(function() {
      return { current: n2 };
    }, []);
  }
  function w2(n2, r3) {
    var u3 = y2(t2++, 7);
    return E2(u3.__H, r3) && (u3.__ = n2(), u3.__H = r3), u3.__;
  }
  function b(n2, t4) {
    return f2 = 8, w2(function() {
      return n2;
    }, t4);
  }
  function g2() {
    var n2;
    do {
      for (; n2 = e2.shift(); ) try {
        C2(n2);
      } catch (t5) {
        a2.__e(t5, { __: (n2 = n2.__P) && n2.__v });
      }
      for (; n2 = c2.shift(); ) {
        var t4 = n2.__H;
        if (n2.__P && t4) try {
          t4.__h.some(C2), t4.__h.some(D2), t4.__h = [];
        } catch (r3) {
          t4.__h = [], a2.__e(r3, n2.__v);
        }
      }
    } while (e2.length);
  }
  a2.__b = function(n2) {
    r2 = null, v2 && v2(n2);
  }, a2.__ = function(n2, t4) {
    n2 && t4.__k && t4.__k.__m && (n2.__m = t4.__k.__m), p2 && p2(n2, t4);
  }, a2.__r = function(n2) {
    l2 && l2(n2), t2 = 0;
    var i3 = (r2 = n2.__c).__H;
    i3 && (u2 == r2 ? r2.__h = [] : (i3.__h.some(C2), i3.__h.some(D2), t2 = 0), i3.__h = [], i3.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })), u2 = r2;
  }, a2.diffed = function(n2) {
    m2 && m2(n2);
    var t4 = n2.__c;
    t4 && t4.__H && (t4.__H.__h.length && B2(c2.push(t4)), t4.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u);
    })), u2 = r2 = null;
  }, a2.__c = function(n2, t4) {
    t4.some(function(n3) {
      try {
        n3.__h.some(C2), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || D2(n4);
        });
      } catch (t5) {
        n3.__h = [function() {
          throw t5;
        }];
      }
    }), h2 && h2(n2, t4);
  }, a2.unmount = function(n2) {
    s2 && s2(n2);
    var t4, r3, u3 = n2.__c;
    u3 && u3.__H && (u3.__H.__.some(function(u4) {
      try {
        if (u4.__P && u4.__c) {
          if (r3 === void 0) {
            for (r3 = n2.__; r3 && (!r3.__c || !r3.__c.__P); ) r3 = r3.__;
            r3 = r3 && r3.__c;
          }
          u4.__P = r3, B2(e2.push(u4));
        } else C2(u4);
      } catch (n3) {
        t4 = n3;
      }
    }), u3.__H = void 0, t4 && a2.__e(t4, u3.__v));
  };
  var k2 = typeof requestAnimationFrame == "function";
  function z2(n2) {
    var t4, r3 = function() {
      clearTimeout(u3), k2 && cancelAnimationFrame(t4), setTimeout(n2);
    }, u3 = setTimeout(r3, 35);
    k2 && (t4 = requestAnimationFrame(r3));
  }
  function B2(n2) {
    n2 != 1 && i2 == a2.requestAnimationFrame || ((i2 = a2.requestAnimationFrame) || z2)(g2);
  }
  function C2(n2) {
    var t4 = r2, u3 = n2.__c;
    typeof u3 == "function" && (n2.__c = void 0, u3()), r2 = t4;
  }
  function D2(n2) {
    var t4 = r2;
    n2.__c = n2.__(), r2 = t4;
  }
  function E2(n2, t4) {
    return !n2 || n2.length != t4.length || t4.some(function(t5, r3) {
      return !o2(t5, n2[r3]);
    });
  }
  function G2(n2, t4) {
    return typeof t4 == "function" ? t4(n2) : t4;
  }

  // assets/src/widget/api.js
  var ApiError = class extends Error {
    constructor(code, status, data = {}) {
      super(code), this.code = code, this.status = status, this.data = data;
    }
  };
  function createApi(base, store) {
    let token = null, tokenExpires = 0;
    try {
      let saved = JSON.parse(store?.get("bdvb_tok") || "null");
      saved && saved.expires * 1e3 > Date.now() && (token = saved.token, tokenExpires = saved.expires);
    } catch {
    }
    let pendingToken = null, cache = /* @__PURE__ */ new Map();
    async function send(path, { method = "GET", body, auth = !1, retried = !1, keepalive = !1 } = {}) {
      let headers = { Accept: "application/json" };
      body !== void 0 && (headers["Content-Type"] = "application/json"), auth && (headers["X-BDVB-Token"] = await ensureToken());
      let res;
      try {
        res = await fetch(base + path, {
          method,
          headers,
          body: body !== void 0 ? JSON.stringify(body) : void 0,
          credentials: "same-origin",
          keepalive
        });
      } catch {
        throw new ApiError("network", 0);
      }
      let data = await res.json().catch(() => ({}));
      if (res.status === 401 && auth && data.code === "bdvb_token" && !retried)
        return token = null, send(path, { method, body, auth, retried: !0 });
      if (!res.ok) throw new ApiError(data.code || "http", res.status, data.data || {});
      return data;
    }
    async function ensureToken() {
      return token && Date.now() / 1e3 < tokenExpires - 60 ? token : (pendingToken || (pendingToken = send("session", { method: "POST" }).then((d3) => (token = d3.token, tokenExpires = d3.expires, store?.set("bdvb_tok", JSON.stringify({ token, expires: tokenExpires })), token)).finally(() => {
        pendingToken = null;
      })), pendingToken);
    }
    function get(path, ttlMs = 3e4) {
      let hit = cache.get(path);
      if (hit && Date.now() - hit.at < ttlMs) return hit.promise;
      let promise = send(path).catch((e3) => {
        throw cache.delete(path), e3;
      });
      return cache.set(path, { at: Date.now(), promise }), promise;
    }
    let q2 = encodeURIComponent, extra = (o4 = {}) => ["option", "clinician", "clinic"].filter((k3) => o4[k3]).map((k3) => `&${k3}=${q2(o4[k3])}`).join("");
    return {
      services: () => get("services"),
      // pick: { option, clinician } (clinician 'any' or a person's slug)
      clinics: (service, pick) => get(`clinics?service=${q2(service)}${extra(pick)}`),
      slots: (service, clinic, from, to, pick) => get(`slots?service=${q2(service)}&clinic=${q2(clinic)}${from ? `&from=${q2(from)}` : ""}${to ? `&to=${q2(to)}` : ""}${extra(pick)}`),
      // People to choose from; with a service, only those who offer it, with their soonest time.
      people: (service, pick) => get(`people?service=${q2(service || "")}${extra(pick)}`),
      form: (service) => get(`services/${q2(service)}/form`),
      hold: (service, clinic, start, pick = {}) => send("holds", { method: "POST", body: { service, clinic, start, option: pick.option || "", clinician: pick.clinician || "" }, auth: !0 }),
      release: () => send("holds", { method: "DELETE", auth: !0 }),
      // keepalive: the last save still goes when the visitor closes the page.
      lead: (payload, keepalive = !1) => send("leads", { method: "POST", body: payload, auth: !0, keepalive }),
      checkout: (payload) => send("checkout", { method: "POST", body: payload, auth: !0 }),
      // Cached public GET of any path (the group form's clinics and times).
      get: (path, ttlMs) => get(path, ttlMs),
      // Anything else the steps bundle needs (credit codes, quotes, plans, vouchers).
      post: (path, body) => send(path, { method: "POST", body, auth: !0 }),
      getAuth: (path) => send(path, { auth: !0 }),
      resume: (token2, via) => send("resume", { method: "POST", body: { token: token2, via } }),
      paylink: (token2) => send("paylink", { method: "POST", body: { token: token2 } }),
      paylinkStatus: (token2) => send("paylink/status", { method: "POST", body: { token: token2 } }),
      // The "Booking confirmed" page (?booking=<ref>&key=<key>).
      thanks: (ref, key) => send("booking/thanks", { method: "POST", body: { ref, key } }),
      // Fire and forget; never blocks or breaks booking.
      event: async (payload) => {
        try {
          let headers = { "Content-Type": "application/json", "X-BDVB-Token": await ensureToken() };
          fetch(`${base}events`, { method: "POST", headers, body: JSON.stringify(payload), keepalive: !0, credentials: "same-origin" }).catch(() => {
          });
        } catch {
        }
      },
      status: (ref) => send("bookings/status", { method: "POST", body: { ref }, auth: !0 }),
      forget: (prefix) => {
        for (let key of cache.keys()) key.startsWith(prefix) && cache.delete(key);
      }
    };
  }

  // assets/src/widget/lib/i18n.js
  var strings = {};
  function setStrings(next) {
    strings = next || {};
  }
  function t3(key, vars) {
    let s3 = strings[key] ?? key;
    return vars && (s3 = s3.replace(/\{(\w+)\}/g, (m3, k3) => vars[k3] !== void 0 ? String(vars[k3]) : m3)), s3;
  }
  function parts(key) {
    let s3 = strings[key] ?? key, out = [], last = 0;
    return s3.replace(/\{(\w+)\}/g, (m3, k3, index) => (index > last && out.push(s3.slice(last, index)), out.push({ key: k3 }), last = index + m3.length, m3)), last < s3.length && out.push(s3.slice(last)), out;
  }

  // assets/src/widget/lib/autoClinic.js
  var norm = (s3) => String(s3 || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), contains = (haystack, needle) => needle && ` ${haystack} `.includes(` ${needle} `);
  function resolveClinic({ attr = "", search = "", cookie = "", rules = {}, clinics = [], pages = [] }) {
    let bySlug = new Map(clinics.map((c3) => [c3.slug, c3])), valid = (slug2) => slug2 && bySlug.has(slug2) ? slug2 : null, byName = (value) => {
      let v3 = norm(value);
      if (!v3) return null;
      let hit = clinics.find((c3) => norm(c3.name) === v3 || norm(c3.slug) === v3);
      return hit ? hit.slug : null;
    }, params = new URLSearchParams(search), first = (names2) => {
      for (let name of names2 || []) {
        let v3 = params.get(name);
        if (v3) return v3;
      }
      return "";
    }, lookup = (map, key) => {
      if (!map || !key) return null;
      if (map[key]) return valid(map[key]);
      let lower = String(key).toLowerCase();
      for (let [k3, slug2] of Object.entries(map)) if (k3.toLowerCase() === lower) return valid(slug2);
      return null;
    }, slug = valid(attr) || byName(attr);
    if (slug) return { slug, source: "shortcode" };
    let param = first(rules.params);
    if (slug = valid(param) || byName(param), slug) return { slug, source: "param" };
    let keyword = norm(first(rules.keyword_params));
    if (keyword) {
      let explicit = Object.entries(rules.keywords || {}).sort((a4, b2) => b2[0].length - a4[0].length);
      for (let [kw, target] of explicit)
        if (contains(keyword, norm(kw)) && valid(target)) return { slug: target, source: "keyword" };
      let named = [...clinics].sort((a4, b2) => b2.name.length - a4.name.length);
      for (let c3 of named)
        if (contains(keyword, norm(c3.name)) || contains(keyword, norm(c3.slug))) return { slug: c3.slug, source: "keyword" };
    }
    for (let page of pages) {
      let words = norm(decodeURIComponent(String(page || "").split(/[?#]/)[0]).replace(/\//g, " "));
      if (!words) continue;
      let explicit = Object.entries(rules.keywords || {}).sort((a4, b2) => b2[0].length - a4[0].length);
      for (let [kw, target] of explicit)
        if (contains(words, norm(kw)) && valid(target)) return { slug: target, source: "page" };
      let named = [...clinics].sort((a4, b2) => b2.name.length - a4.name.length);
      for (let c3 of named)
        if (contains(words, norm(c3.name)) || contains(words, norm(c3.slug))) return { slug: c3.slug, source: "page" };
    }
    for (let name of rules.geo_params || [])
      if (slug = lookup(rules.geo, params.get(name)), slug) return { slug, source: "geo" };
    for (let name of rules.campaign_params || [])
      if (slug = lookup(rules.campaigns, params.get(name)), slug) return { slug, source: "campaign" };
    return slug = valid(cookie), slug ? { slug, source: "cookie" } : null;
  }

  // assets/src/widget/lib/geo.js
  var rad = (d3) => d3 * Math.PI / 180;
  function milesBetween(a4, b2) {
    if (!a4 || !b2 || a4.lat == null || b2.lat == null) return null;
    let dLat = rad(b2.lat - a4.lat), dLng = rad(b2.lng - a4.lng), h3 = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a4.lat)) * Math.cos(rad(b2.lat)) * Math.sin(dLng / 2) ** 2;
    return 2 * 3958.8 * Math.asin(Math.sqrt(h3));
  }
  function nearest(items, from) {
    let best = null;
    for (let item of items) {
      let miles = milesBetween(from, item);
      miles !== null && (best === null || miles < best.miles) && (best = { item, miles });
    }
    return best;
  }
  var roundMiles = (m3) => m3 < 10 ? Math.max(1, Math.round(m3)) : Math.round(m3 / 5) * 5;

  // assets/src/widget/lib/floaters.js
  function liftFor(rect, barTop, viewW) {
    if (!rect || rect.width <= 0 || rect.height <= 0 || rect.height > 140 || rect.width > 240 || rect.width > viewW * 0.6) return 0;
    let overlap = rect.bottom - (barTop - 12);
    return overlap > 0 && rect.top < barTop + 200 ? Math.ceil(overlap) : 0;
  }
  function liftFloaters(barSelector = ".bdvb-sticky") {
    if (typeof document > "u") return () => {
    };
    let moved = /* @__PURE__ */ new Map(), scan = () => {
      let bar = document.querySelector(barSelector);
      if (!bar) return;
      let barTop = bar.getBoundingClientRect().top, viewW = window.innerWidth, seen = /* @__PURE__ */ new Set();
      for (let x2 = 4; x2 < viewW; x2 += 16)
        for (let y3 of [barTop + 8, barTop - 4])
          for (let el of document.elementsFromPoint(x2, y3))
            for (; el && el !== document.body && !seen.has(el) && (seen.add(el), !(moved.has(el) || el.closest(".bdvb-widget"))); el = el.parentElement) {
              if (getComputedStyle(el).position !== "fixed") continue;
              let up = liftFor(el.getBoundingClientRect(), barTop, viewW);
              up && (moved.set(el, [el.style.translate, el.style.transition]), el.style.transition = [el.style.transition, "translate .25s ease"].filter(Boolean).join(", "), el.style.translate = `0 -${up}px`);
              break;
            }
    }, timer = setInterval(scan, 1e3);
    return requestAnimationFrame(scan), () => {
      clearInterval(timer);
      for (let [el, [translate, transition]] of moved)
        el.style.translate = translate, el.style.transition = transition;
      moved.clear();
    };
  }

  // assets/src/widget/lib/slots.js
  var PERIODS = [
    { key: "morning", until: 12 },
    { key: "afternoon", until: 17 },
    { key: "evening", until: 24 }
  ];
  function groupByPeriod(slots) {
    let groups = PERIODS.map((p3) => ({ key: p3.key, slots: [] }));
    for (let s3 of slots) {
      let hour = parseInt(s3.time.slice(0, 2), 10), index = PERIODS.findIndex((p3) => hour < p3.until);
      groups[index].slots.push(s3);
    }
    return groups.filter((g3) => g3.slots.length > 0);
  }
  function firstAvailableDate(days2) {
    let day = (days2 || []).find((d3) => d3.available);
    return day ? day.date : null;
  }
  function withHeld(slots, held, date) {
    return !held || held.date !== date || slots.some((s3) => s3.start === held.start) ? slots : [...slots, { start: held.start, date: held.date, time: held.time }].sort((a4, b2) => a4.time.localeCompare(b2.time));
  }

  // assets/src/widget/lib/attribution.js
  function capture() {
    return {};
  }
  var pageNow = () => ({});

  // assets/src/widget/lib/tags.js
  function bootTags() {
    return { direct: !1 };
  }

  // assets/src/widget/lib/phone.js
  function toE164(input, country = "GB") {
    let raw = String(input || "").trim(), digits = raw.replace(/\D/g, "");
    if (!digits) return null;
    let intl = null;
    return raw.startsWith("+") ? intl = digits : digits.startsWith("00") && (intl = digits.slice(2)), intl !== null ? intl.startsWith("44") ? ukMobile(intl.slice(2)) : /^[1-9]\d{7,14}$/.test(intl) ? `+${intl}` : null : String(country).toUpperCase() === "GB" ? digits.startsWith("44") && digits.length === 12 ? ukMobile(digits.slice(2)) : ukMobile(digits.replace(/^0/, "")) : null;
  }
  function ukMobile(national) {
    let n2 = national.replace(/^0+/, "");
    return /^7\d{9}$/.test(n2) ? `+44${n2}` : null;
  }
  function isEmail(value) {
    let v3 = String(value || "").trim();
    return v3.length <= 190 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v3);
  }

  // assets/src/widget/lib/validate.js
  function dobValue(day, month, year, today = /* @__PURE__ */ new Date()) {
    let d3 = parseInt(day, 10), m3 = parseInt(month, 10), y3 = parseInt(year, 10);
    if (!d3 || !m3 || !y3 || String(year).length !== 4) return null;
    let date = new Date(Date.UTC(y3, m3 - 1, d3));
    return date.getUTCFullYear() !== y3 || date.getUTCMonth() !== m3 - 1 || date.getUTCDate() !== d3 || date > today || y3 < today.getUTCFullYear() - 120 ? null : `${y3}-${String(m3).padStart(2, "0")}-${String(d3).padStart(2, "0")}`;
  }
  function validateDetails(details, fields, country = "GB") {
    let errors = {};
    details.first_name.trim() || (errors.first_name = "err_first_name"), details.last_name.trim() || (errors.last_name = "err_last_name"), toE164(details.phone, country) || (errors.phone = "err_mobile"), isEmail(details.email) || (errors.email = "err_email");
    for (let f4 of fields) {
      if (f4.type === "notice") continue;
      let v3 = details.answers[f4.slug];
      if (f4.type === "date_of_birth") {
        let filled = v3 && (v3.d || v3.m || v3.y);
        (f4.required || filled) && !dobValue(v3?.d, v3?.m, v3?.y) && (errors[f4.slug] = "err_dob");
      } else f4.type === "checkbox" ? f4.required && !v3 && (errors[f4.slug] = "err_checkbox") : f4.type === "select" || f4.type === "radio" ? f4.required && !v3 && (errors[f4.slug] = "err_choice") : f4.required && !String(v3 || "").trim() && (errors[f4.slug] = "err_text");
    }
    return errors;
  }
  function totals(service, addons, selectedSlugs) {
    let now = 0, clinic = 0;
    service.pay_mode === "in_clinic" ? clinic += service.price_pence : service.pay_mode === "deposit" ? (now += service.deposit_pence, clinic += Math.max(0, service.price_pence - service.deposit_pence)) : now += service.price_pence;
    for (let a4 of addons)
      selectedSlugs.includes(a4.slug) && (a4.pay_online ? now += a4.price_pence : clinic += a4.price_pence);
    return { now, clinic, total: now + clinic };
  }

  // assets/src/widget/lib/storage.js
  var wrap = (getStore) => ({
    get(key) {
      try {
        return getStore().getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        getStore().setItem(key, value);
      } catch {
      }
    },
    remove(key) {
      try {
        getStore().removeItem(key);
      } catch {
      }
    }
  }), session = wrap(() => window.sessionStorage), local = wrap(() => window.localStorage);
  function getCookie(name) {
    try {
      let m3 = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
      return m3 ? decodeURIComponent(m3[1]) : "";
    } catch {
      return "";
    }
  }
  function setCookie(name, value, days2) {
    try {
      let expires = new Date(Date.now() + days2 * 864e5).toUTCString();
      document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
    } catch {
    }
  }

  // assets/src/widget/lib/format.js
  var SYMBOLS = { GBP: "\xA3", EUR: "\u20AC", USD: "$" };
  function money(pence, currency = "GBP") {
    let symbol = SYMBOLS[String(currency).toUpperCase()] ?? `${String(currency).toUpperCase()} `, sign = pence < 0 ? "-" : "", abs = Math.abs(pence), amount = abs % 100 === 0 ? Math.round(abs / 100).toLocaleString("en-GB") : (abs / 100).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return `${sign}${symbol}${amount}`;
  }
  function dayLabel(date, opts = {}) {
    let d3 = /* @__PURE__ */ new Date(`${date}T12:00:00Z`);
    return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC", ...opts }).format(d3);
  }
  function addDays(date, n2) {
    let d3 = /* @__PURE__ */ new Date(`${date}T12:00:00Z`);
    return d3.setUTCDate(d3.getUTCDate() + n2), d3.toISOString().slice(0, 10);
  }
  function whenLabel(slot, today, words) {
    return slot ? slot.date === today ? `${words.today} ${slot.time}` : slot.date === addDays(today, 1) ? `${words.tomorrow} ${slot.time}` : `${dayLabel(slot.date)}, ${slot.time}` : "";
  }
  function countdown(seconds) {
    let s3 = Math.max(0, Math.floor(seconds));
    return `${Math.floor(s3 / 60)}:${String(s3 % 60).padStart(2, "0")}`;
  }
  function price(pence, currency) {
    return pence === 0 ? t3("free") : money(pence, currency);
  }
  function fromPrice(prices, currency) {
    if (prices.length === 1) return price(prices[0], currency);
    let paid = prices.filter((x2) => x2 > 0);
    return paid.length ? t3("from_price", { price: money(Math.min(...paid), currency) }) : t3("free");
  }

  // assets/src/widget/lib/flows.js
  var FLOWS = {
    menu: ["service", "time", "details", "review"],
    team: ["person", "service", "time", "details", "review"]
  }, LABELS = { person: "progress_person", service: "progress_service", time: "progress_time", details: "progress_details", review: "progress_pay" };
  function styleOf(attrs = {}) {
    let flow = FLOWS[attrs.flow] ? attrs.flow : "menu", person = ["off", "chip", "required"].includes(attrs.person) ? attrs.person : "off";
    flow === "team" && (person = "required");
    let start = attrs.start === "times" && attrs.service ? "times" : "service";
    return { flow, person, start };
  }
  function stepsFor(style) {
    let steps = [...FLOWS[style.flow]];
    return style.flow === "menu" && style.person === "required" && steps.splice(steps.indexOf("time"), 0, "person"), steps;
  }
  function stepNumber(steps, step) {
    let i3 = steps.indexOf(step);
    return i3 === -1 ? steps.length + 1 : i3 + 1;
  }
  var stepLabels = (steps) => steps.map((s3) => LABELS[s3]);
  function nextStep(steps, step, skip = []) {
    for (let i3 = steps.indexOf(step) + 1; i3 < steps.length; i3++) if (!skip.includes(steps[i3])) return steps[i3];
    return null;
  }
  function prevStep(steps, step, skip = []) {
    for (let i3 = steps.indexOf(step) - 1; i3 >= 0; i3--) if (!skip.includes(steps[i3])) return steps[i3];
    return null;
  }
  function firstStep(steps, { service, person }) {
    for (let s3 of steps) {
      if (s3 === "person" && !person) return "person";
      if (s3 === "service" && !service) return "service";
      if (s3 === "time") return "time";
    }
    return "time";
  }
  function withOption(service, slug) {
    if (!service || !service.options?.length) return service;
    let o4 = service.options.find((x2) => x2.slug === slug) || service.options[0];
    return { ...service, duration_min: o4.duration_min, price_pence: o4.price_pence, deposit_pence: o4.deposit_pence, option: o4.slug, option_name: o4.name };
  }
  var lowestPrice = (s3) => s3.options?.length ? Math.min(...s3.options.map((o4) => o4.price_pence)) : s3.price_pence;
  function servicesFor(services, person) {
    return !person || !person.services ? services : services.filter((s3) => person.services.includes(s3.slug));
  }

  // assets/src/widget/lib/icons.js
  var CATEGORY_ICONS = [
    [/ecg|heart|cardio|health check/i, "heart"],
    [/blood|test|screen|vitamin|hormone/i, "drop"],
    [/\bear\b|wax|hearing/i, "ear"],
    [/driver|licen/i, "car"],
    [/emergenc|urgent|same.day/i, "clock"],
    [/consult|first step|getting started|trial|counsel|enquir/i, "chat"],
    [/\bgp\b|doctor|general practi/i, "steth"],
    [/medical|certificat/i, "clip"],
    [/inject|filler|botox|vaccin/i, "syringe"],
    [/laser|electro/i, "zap"],
    [/\bcut|styling|\bhair/i, "scissors"],
    [/colou?r|tint|highlight/i, "palette"],
    [/barber|beard|shave/i, "razor"],
    [/nail|manicure|pedicure/i, "polish"],
    [/massage/i, "hand"],
    [/physio|rehab|injur|sport/i, "activity"],
    [/cosmetic|aesthetic|skin|facial|peel|beauty|whiten/i, "sparkle"],
    [/body|nutrition|diet|wellbeing|wellness/i, "leaf"],
    [/dent|teeth|tooth|hygien|aligner|implant|filling|root.canal/i, "tooth"],
    [/treatment|procedure/i, "cross"],
    [/spine|back|posture|chiro|osteo/i, "spine"],
    [/portrait|photo|wedding|headshot/i, "camera"],
    [/family|couple|group|children|kids/i, "users"],
    [/business|corporate|career|coach/i, "case"],
    [/account|tax|book.?keep|math/i, "calc"],
    [/legal|\blaw|solicit|\bwills?\b/i, "scales"],
    [/financ|invest|pension|mortgage|planning/i, "chart"],
    [/english|reading|writing|language|lesson/i, "book"],
    [/science|chemi|biolog|\bphysics\b/i, "flask"],
    [/exam|11.?plus|entrance|tutor|school/i, "cap"],
    [/training|fitness|strength|\bgym|workout/i, "dumbbell"],
    [/therap|mind|mental|cbt|psych/i, "mind"]
  ], iconFor = (name) => (CATEGORY_ICONS.find(([re]) => re.test(name)) || [null, "bag"])[1];

  // node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
  var f3 = /* @__PURE__ */ Symbol.for("pv"), o3 = 0;
  function a3(t4, e3, n2, u3, a4, i3) {
    e3 || (e3 = {});
    var c3, l3, p3 = e3;
    if ("ref" in p3 && typeof t4 != "function") for (l3 in p3 = {}, e3) l3 == "ref" ? c3 = e3[l3] : p3[l3] = e3[l3];
    var s3 = { type: t4, props: p3, key: n2, ref: c3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f3, __v: --o3, __i: -1, __u: 0 };
    return (a4 || i3) && (s3.__source = a4, s3.__self = i3), n.vnode && n.vnode(s3), s3;
  }

  // assets/src/widget/components/ui.jsx
  function Button({ variant = "primary", loading = !1, children, class: cls = "", ...rest }) {
    return /* @__PURE__ */ a3(
      "button",
      {
        type: "button",
        class: `bdvb-btn bdvb-btn--${variant} ${loading ? "is-loading" : ""} ${cls}`,
        "aria-busy": loading ? "true" : void 0,
        ...rest,
        children: [
          loading && /* @__PURE__ */ a3("span", { class: "bdvb-spinner", "aria-hidden": "true" }),
          /* @__PURE__ */ a3("span", { class: "bdvb-btn__label", children })
        ]
      }
    );
  }
  function LinkButton({ children, ...rest }) {
    return /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", ...rest, children });
  }
  function Alert({ tone = "info", children, action }) {
    return /* @__PURE__ */ a3("div", { class: `bdvb-alert bdvb-alert--${tone}`, role: tone === "danger" ? "alert" : "status", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-alert__text", children }),
      action
    ] });
  }
  function Skeleton({ lines = 3 }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-skeleton", "aria-hidden": "true", children: Array.from({ length: lines }, (_3, i3) => /* @__PURE__ */ a3("span", { class: "bdvb-skeleton__line" }, i3)) });
  }
  function Loading({ lines }) {
    return /* @__PURE__ */ a3("div", { children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: t3("loading") }),
      /* @__PURE__ */ a3(Skeleton, { lines })
    ] });
  }
  var STEP_LABELS = ["progress_service", "progress_time", "progress_details", "progress_pay"];
  function Stepper({ n: n2, labels = STEP_LABELS }) {
    let total = labels.length;
    return /* @__PURE__ */ a3("div", { class: "bdvb-stepper", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-stepper__text", children: [
        t3("step_of", { n: n2, total }),
        /* @__PURE__ */ a3("strong", { children: t3(labels[n2 - 1] || "") })
      ] }),
      /* @__PURE__ */ a3("ol", { class: "bdvb-stepper__bar", "aria-hidden": "true", children: Array.from({ length: total }, (_3, i3) => /* @__PURE__ */ a3("li", { class: `bdvb-stepper__seg ${i3 < n2 - 1 ? "is-done" : ""} ${i3 === n2 - 1 ? "is-current" : ""}`, children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-stepper__dot", children: i3 < n2 - 1 ? /* @__PURE__ */ a3(Tick, {}) : i3 + 1 }),
        /* @__PURE__ */ a3("span", { class: "bdvb-stepper__label", children: t3(labels[i3] || "") })
      ] }, i3)) })
    ] });
  }
  var Tick = () => /* @__PURE__ */ a3("svg", { class: "bdvb-icon", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ a3("path", { d: "M20 6 9 17l-5-5", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round" }) }), Chevron = ({ dir = "right" }) => /* @__PURE__ */ a3("svg", { class: `bdvb-icon bdvb-icon--${dir}`, viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ a3("path", { d: "m9 18 6-6-6-6", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round" }) }), Pin = () => /* @__PURE__ */ a3("svg", { class: "bdvb-icon", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ a3("path", { d: "M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z", fill: "none", stroke: "currentColor", "stroke-width": "1.75" }),
    /* @__PURE__ */ a3("circle", { cx: "12", cy: "10", r: "2.5", fill: "none", stroke: "currentColor", "stroke-width": "1.75" })
  ] }), PATHS = {
    tick: "M20 6 9 17l-5-5",
    arrow: "M5 12h14M13 6l6 6-6 6",
    shield: "M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6zM9 12l2 2 4-4",
    back: "M19 12H5M11 18l-6-6 6-6",
    bag: "M6 7h12l1 13H5zM9 7a3 3 0 0 1 6 0",
    pin: "M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
    lock: "M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3",
    refresh: "M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4",
    mail: "M4 6h16v12H4zM4 7l8 6 8-6",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
    down: "m6 9 6 6 6-6",
    calendar: "M3 9h18M8 3v4M16 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    card: "M2 10h20M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z",
    spark: "M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3",
    drop: "M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11z",
    heart: "M3 12h4l2-4 3 8 2-4h7M20.4 7.6a5 5 0 0 0-8.4-2.2 5 5 0 0 0-8.4 2.2",
    ear: "M7 10a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.6M10 10a2 2 0 0 1 4 0",
    tooth: "M7 3.5c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 8 .4 2.7 1 4.5 2.3 4.5 1.5 0 1.6-4.5 4.7-4.5s3.2 4.5 4.7 4.5c1.3 0 1.9-1.8 2.3-4.5.5-3.5 2-5 2-8 0-2.5-1.5-4.5-4-4.5-2 0-3 1-5 1s-3-1-5-1z",
    sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
    spine: "M12 3v18M9 5h6M8.5 9h7M8 13h8M8.5 17h7",
    mind: "M9.5 4a4 4 0 0 0-4 4 3.5 3.5 0 0 0-1 6.5A3.5 3.5 0 0 0 9 19.5h.5V4zM14.5 4a4 4 0 0 1 4 4 3.5 3.5 0 0 1 1 6.5 3.5 3.5 0 0 1-4.5 5h-.5V4z",
    car: "M5 16h14M6 16l1.5-5h9L18 16M6 16v3M18 16v3M8 13.5h.01M16 13.5h.01M7.5 11l1-3h7l1 3",
    // Category icons for every business type (lib/icons.js picks one from the category name).
    chat: "M7.9 20A9 9 0 1 0 4 16.1L2 22z",
    steth: "M6 3v5a4 4 0 0 0 8 0V3M10 12v3a5 5 0 0 0 10 0v-2M22 11a2 2 0 1 1-4 0 2 2 0 0 1 4 0z",
    clip: "M9 3h6v3H9zM8 4.5H6V21h12V4.5h-2M9 12h6M9 16h4",
    cross: "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM12 8v8M8 12h8",
    syringe: "M18 2l4 4M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6",
    zap: "M13 2 4 14h7l-1 8 9-12h-7z",
    scissors: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12",
    palette: "M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-2a2 2 0 0 0-1.5 3.3A2 2 0 0 1 12 22zM7.5 11.5h.01M10.5 7.5h.01M15.5 8.5h.01",
    razor: "M4 5h16v4H4zM12 9v12M10 21h4",
    polish: "M10 2h4v6h-4zM8 8h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2zM6 14h12",
    hand: "M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15",
    activity: "M3 12h4l3-8 4 16 3-8h4",
    leaf: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10zM2 21c0-3 1.9-5.4 5.1-6",
    camera: "M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    users: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3",
    case: "M4 7h16v13H4zM9 7V4h6v3M4 12h16",
    calc: "M6 2h12v20H6zM9 6h6v3H9zM9 13h.01M12 13h.01M15 13h.01M9 17h.01M12 17h.01M15 17h.01",
    scales: "M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z",
    chart: "M3 20h18M4 16l5-5 4 3 7-7M15 7h5v5",
    book: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20",
    flask: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 15h9",
    cap: "M22 10 12 5 2 10l10 5zM6 12v5c3 2 9 2 12 0v-5M22 10v6",
    dumbbell: "M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"
  }, Icon = ({ name }) => /* @__PURE__ */ a3("svg", { class: "bdvb-icon", viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ a3("path", { d: PATHS[name] || "", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round" }) });
  function BackButton({ onClick, label }) {
    return /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-backbtn", onClick, "aria-label": label || t3("back"), children: [
      /* @__PURE__ */ a3(Icon, { name: "back" }),
      /* @__PURE__ */ a3("span", { class: "bdvb-backbtn__text", children: label || t3("back") })
    ] });
  }
  var Next = ({ children }) => /* @__PURE__ */ a3($, { children: [
    children,
    /* @__PURE__ */ a3("span", { class: "bdvb-btn__arrow", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "arrow" }) })
  ] });

  // assets/src/widget/components/ServiceStep.jsx
  var range = (options) => {
    let m3 = options.map((o4) => o4.duration_min), lo = Math.min(...m3), hi = Math.max(...m3);
    return lo === hi ? t3("minutes", { n: lo }) : t3("minutes_range", { from: lo, to: hi });
  };
  function ServiceStep({ services, categories, popular = [], currency, phone, onSelect, headingRef }) {
    let single = categories.length <= 1, [cat, setCat] = d2(single && categories[0]?.slug || ""), [query, setQuery] = d2(""), [all, setAll] = d2(!1), [inner, setInner] = d2(""), panel = T2(null), q2 = query.trim().toLowerCase();
    if (A2(() => {
      setInner(""), setAll(!1), cat && !single && setTimeout(() => panel.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" }), 60);
    }, [cat]), !services.length)
      return /* @__PURE__ */ a3("section", { children: [
        /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", tabIndex: -1, ref: headingRef, children: t3("service_title") }),
        /* @__PURE__ */ a3(Alert, { children: t3("service_none", { phone }) })
      ] });
    let row = (s3) => s3.options?.length ? /* @__PURE__ */ a3("li", { class: "bdvb-choice bdvb-choice--opts", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-choice__main", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-choice__title", children: s3.name }),
        /* @__PURE__ */ a3("span", { class: "bdvb-choice__meta", children: range(s3.options) })
      ] }),
      /* @__PURE__ */ a3("span", { class: "bdvb-choice__price", children: fromPrice(s3.options.map((o4) => o4.price_pence), currency) }),
      /* @__PURE__ */ a3("span", { class: "bdvb-opts", role: "group", "aria-label": t3("option_label", { service: s3.name }), children: s3.options.map((o4) => /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-opt", onClick: () => onSelect(s3.slug, o4.slug), children: [
        o4.name,
        /* @__PURE__ */ a3("span", { class: "bdvb-opt__price", children: price(o4.price_pence, currency) })
      ] }, o4.slug)) })
    ] }, s3.slug) : /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-choice bdvb-choice--row", onClick: () => onSelect(s3.slug), children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-choice__main", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-choice__title", children: s3.name }),
        /* @__PURE__ */ a3("span", { class: "bdvb-choice__meta", children: t3("minutes", { n: s3.duration_min }) })
      ] }),
      /* @__PURE__ */ a3("span", { class: "bdvb-choice__price", children: price(s3.price_pence, currency) }),
      /* @__PURE__ */ a3(Chevron, {})
    ] }) }, s3.slug), found = q2 ? services.filter((s3) => s3.name.toLowerCase().includes(q2)) : [], current = categories.find((c3) => c3.slug === cat), inCat = services.filter((s3) => s3.category === cat), innerQ = inner.trim().toLowerCase(), matched = innerQ ? inCat.filter((s3) => s3.name.toLowerCase().includes(innerQ)) : inCat, shown = all || innerQ ? matched : matched.slice(0, 6), top = popular.map((slug) => services.find((x2) => x2.slug === slug)).filter(Boolean);
    return /* @__PURE__ */ a3("section", { class: "bdvb-svc", children: [
      /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", tabIndex: -1, ref: headingRef, children: t3("service_title") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-lede", children: t3("service_lede") }),
      services.length > 8 && /* @__PURE__ */ a3("label", { class: "bdvb-searchbox", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: t3("service_search") }),
        /* @__PURE__ */ a3(Icon, { name: "search" }),
        /* @__PURE__ */ a3("input", { id: "bdvb-service-search", type: "search", value: query, placeholder: t3("service_search_all"), autocomplete: "off", onInput: (e3) => setQuery(e3.currentTarget.value) })
      ] }),
      q2 ? found.length ? /* @__PURE__ */ a3("ul", { class: "bdvb-cards bdvb-list", role: "list", children: found.map(row) }) : /* @__PURE__ */ a3("p", { class: "bdvb-muted", children: t3("service_none_found", { query }) }) : /* @__PURE__ */ a3($, { children: [
        !single && /* @__PURE__ */ a3("div", { class: "bdvb-tiles", role: "group", "aria-label": t3("service_title"), children: categories.map((c3) => {
          let items = services.filter((s3) => s3.category === c3.slug), on = c3.slug === cat;
          return /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-tile ${on ? "is-selected" : ""}`, "aria-pressed": on ? "true" : "false", onClick: () => setCat(on ? "" : c3.slug), children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-tile__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: iconFor(c3.name) }) }),
            /* @__PURE__ */ a3("span", { class: "bdvb-tile__name", children: c3.name }),
            /* @__PURE__ */ a3("span", { class: "bdvb-tile__meta", children: fromPrice(items.map(lowestPrice), currency) }),
            items.length > 1 && /* @__PURE__ */ a3("span", { class: "bdvb-tile__count", children: t3("n_services", { n: items.length }) })
          ] }, c3.slug);
        }) }),
        current && /* @__PURE__ */ a3("div", { class: "bdvb-svclist", ref: panel, children: [
          /* @__PURE__ */ a3("div", { class: "bdvb-svclist__head", children: [
            /* @__PURE__ */ a3("p", { class: "bdvb-coltitle", children: [
              current.name,
              /* @__PURE__ */ a3("span", { class: "bdvb-muted", children: [
                " \xB7 ",
                t3("n_services", { n: inCat.length })
              ] })
            ] }),
            inCat.length > 8 && /* @__PURE__ */ a3("label", { class: "bdvb-searchbox bdvb-searchbox--inner", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: t3("service_search") }),
              /* @__PURE__ */ a3(Icon, { name: "search" }),
              /* @__PURE__ */ a3("input", { type: "search", value: inner, placeholder: t3("search_in", { category: current.name }), autocomplete: "off", onInput: (e3) => setInner(e3.currentTarget.value) })
            ] })
          ] }),
          /* @__PURE__ */ a3("ul", { class: "bdvb-cards bdvb-list", role: "list", children: shown.map(row) }),
          !matched.length && /* @__PURE__ */ a3("p", { class: "bdvb-muted", children: t3("service_none_found", { query: inner }) }),
          shown.length < matched.length && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-showall", onClick: () => setAll(!0), children: [
            t3("show_all_n", { n: matched.length }),
            /* @__PURE__ */ a3(Icon, { name: "down" })
          ] })
        ] }),
        !current && top.length > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-popular", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-popular__label", children: t3("most_booked") }),
          top.map((s3) => /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-popular__item", onClick: () => onSelect(s3.slug), children: [
            s3.name,
            /* @__PURE__ */ a3("span", { children: price(lowestPrice(s3), currency) })
          ] }, s3.slug))
        ] })
      ] })
    ] });
  }

  // assets/src/widget/components/Calendar.jsx
  var monthOf = (d3) => d3.slice(0, 7), WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  function cells(month, today) {
    let iso = (d3) => d3.toISOString().slice(0, 10), monday = (d3) => {
      let x2 = new Date(d3);
      return x2.setUTCDate(x2.getUTCDate() - (x2.getUTCDay() + 6) % 7), x2;
    };
    if (today && today.slice(0, 7) === month) {
      let start = monday(/* @__PURE__ */ new Date(`${today}T12:00:00Z`));
      return Array.from({ length: 35 }, (_3, i3) => {
        let d3 = new Date(start);
        return d3.setUTCDate(d3.getUTCDate() + i3), iso(d3);
      }).map((d3) => d3 < today ? null : d3);
    }
    let first = /* @__PURE__ */ new Date(`${month}-01T12:00:00Z`), lead = (first.getUTCDay() + 6) % 7, daysIn = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate(), out = Array.from({ length: lead }, () => null);
    for (let i3 = 1; i3 <= daysIn; i3++) out.push(`${month}-${String(i3).padStart(2, "0")}`);
    return out;
  }
  var shiftMonth = (month, n2) => {
    let d3 = /* @__PURE__ */ new Date(`${month}-01T12:00:00Z`);
    return d3.setUTCMonth(d3.getUTCMonth() + n2), d3.toISOString().slice(0, 7);
  }, spanName = (a4, b2) => {
    let f4 = (m3) => new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${m3}-01T12:00:00Z`));
    return `${f4(a4)} to ${f4(b2)} ${b2.slice(0, 4)}`;
  }, monthName = (month) => new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${month}-01T12:00:00Z`));
  function Calendar({ days: days2, date, onDate, today, earliest, onMore, loadingMore }) {
    let byDate = Object.fromEntries(days2.map((d3) => [d3.date, d3])), last = days2.length ? days2[days2.length - 1].date : today, [month, setMonth] = d2(monthOf(date || today)), [dir, setDir] = d2(0), grid = T2(null);
    A2(() => {
      date && monthOf(date) !== month && setMonth(monthOf(date));
    }, [date]);
    let canPrev = month > monthOf(today), go = (n2) => {
      let next = shiftMonth(month, n2);
      n2 > 0 && month === monthOf(today) && monthOf(addDays(today, 28)) > next && (next = monthOf(addDays(today, 28))), setDir(n2), setMonth(next), n2 > 0 && onMore && `${next}-31` > last && onMore(addDays(last, 1));
    }, lastKnownMonth = monthOf(last), canNext = !!onMore || month < lastKnownMonth, onKey = (e3) => {
      let steps = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      if (!(e3.key in steps) || !date) return;
      e3.preventDefault();
      let d3 = date;
      for (let i3 = 0; i3 < 60; i3++)
        if (d3 = addDays(d3, steps[e3.key] > 0 ? 1 : -1), !(Math.abs(steps[e3.key]) === 7 && i3 < 6)) {
          if (byDate[d3]?.available) break;
          if (d3 < today || d3 > last) return;
        }
      byDate[d3]?.available && (onDate(d3), setTimeout(() => grid.current?.querySelector('[aria-pressed="true"]')?.focus(), 0));
    };
    return /* @__PURE__ */ a3("div", { class: "bdvb-cal-month", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-cal-month__head", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-cal-month__name", "aria-live": "polite", children: month === monthOf(today) && monthOf(addDays(today, 28)) !== month ? spanName(month, monthOf(addDays(today, 28))) : monthName(month) }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": t3("date_prev_month"), disabled: !canPrev, onClick: () => go(-1), children: /* @__PURE__ */ a3(Chevron, { dir: "left" }) }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": t3("date_next_month"), disabled: !canNext, onClick: () => go(1), children: /* @__PURE__ */ a3(Chevron, {}) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-cal-month__week", "aria-hidden": "true", children: WEEK.map((w3) => /* @__PURE__ */ a3("span", { children: t3(`wd_${w3.toLowerCase()}`) || w3 }, w3)) }),
      /* @__PURE__ */ a3("div", { class: `bdvb-cal-month__grid ${dir > 0 ? "is-next" : dir < 0 ? "is-prev" : ""}`, ref: grid, role: "group", "aria-label": monthName(month), onKeyDown: onKey, children: cells(month, today).map((d3, i3) => {
        if (!d3) return /* @__PURE__ */ a3("span", {}, `x${i3}`);
        let ok = !!byDate[d3]?.available, selected = d3 === date, n2 = Number(d3.slice(8)), otherMonth = d3.slice(0, 7) !== month && n2 === 1;
        return /* @__PURE__ */ a3(
          "button",
          {
            type: "button",
            class: `bdvb-cal-day ${ok ? "is-free" : ""} ${selected ? "is-selected" : ""} ${d3 === today ? "is-today" : ""} ${d3 === earliest ? "is-earliest" : ""}`,
            disabled: !ok,
            tabIndex: selected || !date && d3 === earliest ? 0 : -1,
            "aria-pressed": selected ? "true" : "false",
            "aria-label": `${new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${d3}T12:00:00Z`))}${ok ? "" : `, ${t3("date_no_times")}`}`,
            onClick: () => onDate(d3),
            children: [
              otherMonth && /* @__PURE__ */ a3("span", { class: "bdvb-cal-day__mon", children: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${d3}T12:00:00Z`)) }),
              n2
            ]
          },
          d3
        );
      }) }, month),
      loadingMore && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: t3("loading") })
    ] });
  }

  // assets/src/shared/maps.js
  async function geocode() {
    return null;
  }

  // assets/src/widget/components/CallbackForm.jsx
  function CallbackForm({ onSubmit, country = "GB" }) {
    let [name, setName] = d2(""), [phone, setPhone] = d2(""), [error, setError] = d2(""), [state, setState] = d2("idle");
    async function submit(e3) {
      if (e3.preventDefault(), !name.trim()) return setError("first_name");
      if (!toE164(phone, country)) return setError("phone");
      setError(""), setState("sending");
      try {
        await onSubmit({ first_name: name.trim(), phone }), setState("done");
      } catch {
        setState("failed");
      }
    }
    return state === "done" ? /* @__PURE__ */ a3(Alert, { tone: "success", children: t3("callback_done") }) : /* @__PURE__ */ a3("form", { class: "bdvb-callback", onSubmit: submit, noValidate: !0, children: [
      /* @__PURE__ */ a3("p", { class: "bdvb-muted", children: t3("callback_intro") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
        /* @__PURE__ */ a3("label", { class: "bdvb-label", for: "bdvb-cb-name", children: t3("first_name") }),
        /* @__PURE__ */ a3(
          "input",
          {
            id: "bdvb-cb-name",
            class: `bdvb-input ${error === "first_name" ? "has-error" : ""}`,
            autocomplete: "given-name",
            value: name,
            "aria-invalid": error === "first_name" ? "true" : void 0,
            "aria-describedby": error === "first_name" ? "bdvb-cb-name-err" : void 0,
            onInput: (e3) => setName(e3.currentTarget.value)
          }
        ),
        error === "first_name" && /* @__PURE__ */ a3("p", { class: "bdvb-error", id: "bdvb-cb-name-err", children: t3("err_first_name") })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
        /* @__PURE__ */ a3("label", { class: "bdvb-label", for: "bdvb-cb-phone", children: t3("mobile") }),
        /* @__PURE__ */ a3(
          "input",
          {
            id: "bdvb-cb-phone",
            class: `bdvb-input ${error === "phone" ? "has-error" : ""}`,
            type: "tel",
            inputMode: "tel",
            autocomplete: "tel",
            value: phone,
            "aria-invalid": error === "phone" ? "true" : void 0,
            "aria-describedby": error === "phone" ? "bdvb-cb-phone-err" : void 0,
            onInput: (e3) => setPhone(e3.currentTarget.value)
          }
        ),
        error === "phone" && /* @__PURE__ */ a3("p", { class: "bdvb-error", id: "bdvb-cb-phone-err", children: t3("err_mobile") })
      ] }),
      state === "failed" && /* @__PURE__ */ a3(Alert, { tone: "danger", children: t3("network_error") }),
      /* @__PURE__ */ a3("button", { type: "submit", class: "bdvb-btn bdvb-btn--secondary", disabled: state === "sending", children: /* @__PURE__ */ a3("span", { class: "bdvb-btn__label", children: t3("callback_send") }) })
    ] });
  }

  // assets/src/widget/components/PersonStep.jsx
  var initials = (name) => (name || "?").replace(/^(dr|mr|mrs|ms|miss)\.?\s+/i, "").split(/\s+/).map((w3) => w3[0]).slice(0, 2).join("").toUpperCase();
  function Avatar({ person }) {
    return !person || person.slug === "any" ? /* @__PURE__ */ a3("span", { class: "bdvb-pav bdvb-pav--any", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "user" }) }) : /* @__PURE__ */ a3("span", { class: "bdvb-pav", "aria-hidden": "true", children: person.photo ? /* @__PURE__ */ a3("img", { src: person.photo, alt: "", loading: "lazy" }) : initials(person.name) });
  }
  function PersonList({ people, value, onPick, today, withTimes }) {
    let words = { today: t3("today"), tomorrow: t3("tomorrow") }, rows = [{ slug: "any", name: t3("person_any"), title: t3("person_any_meta"), soonest: people.any?.soonest }, ...people.list];
    return /* @__PURE__ */ a3("ul", { class: "bdvb-cpick__list bdvb-people", role: "list", children: rows.map((p3) => {
      let on = value === p3.slug, meta = [p3.title, p3.specialism].filter(Boolean).join(" \xB7 ");
      return /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-cpick__row bdvb-person ${on ? "is-selected" : ""}`, "aria-pressed": on ? "true" : "false", onClick: () => onPick(p3), children: [
        /* @__PURE__ */ a3(Avatar, { person: p3 }),
        /* @__PURE__ */ a3("span", { class: "bdvb-cpick__main", children: [
          /* @__PURE__ */ a3("strong", { children: p3.name }),
          meta && /* @__PURE__ */ a3("span", { children: meta })
        ] }),
        withTimes && /* @__PURE__ */ a3("span", { class: `bdvb-cpick__next ${p3.soonest ? "" : "is-none"}`, children: p3.soonest ? whenLabel(p3.soonest, today, words) : t3("person_no_times") }),
        on && /* @__PURE__ */ a3(Tick, {})
      ] }) }, p3.slug);
    }) });
  }
  function PersonStep({ people, value, onPick, onBack, onRetry, today, withTimes, headingRef }) {
    return /* @__PURE__ */ a3("section", { class: "bdvb-personstep", children: [
      /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", tabIndex: -1, ref: headingRef, children: t3("person_title") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-lede", children: t3(withTimes ? "person_lede" : "person_lede_first") }),
      people.status === "loading" && /* @__PURE__ */ a3(Loading, { lines: 4 }),
      people.status === "error" && /* @__PURE__ */ a3(Alert, { tone: "danger", action: /* @__PURE__ */ a3(Button, { variant: "secondary", onClick: onRetry, children: t3("retry") }), children: t3("network_error") }),
      people.status === "ok" && /* @__PURE__ */ a3(PersonList, { people, value, onPick, today, withTimes }),
      onBack && /* @__PURE__ */ a3("div", { class: "bdvb-navbar bdvb-navbar--back", children: /* @__PURE__ */ a3(BackButton, { onClick: onBack }) })
    ] });
  }
  function WithChip({ people, value, person, open, onOpen, onPick, today }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-with", children: [
      /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-with__chip", "aria-expanded": open ? "true" : "false", onClick: onOpen, children: [
        /* @__PURE__ */ a3(Avatar, { person }),
        /* @__PURE__ */ a3("span", { class: "bdvb-with__text", children: [
          /* @__PURE__ */ a3("span", { children: t3("person_with") }),
          /* @__PURE__ */ a3("strong", { children: person && person.slug !== "any" ? person.name : t3("person_any") })
        ] }),
        /* @__PURE__ */ a3(Icon, { name: "down" })
      ] }),
      open && (people.status === "ok" ? /* @__PURE__ */ a3(PersonList, { people, value, onPick, today, withTimes: !0 }) : /* @__PURE__ */ a3(Loading, { lines: 3 }))
    ] });
  }

  // assets/src/widget/components/TimeStep.jsx
  var MAX_VISIBLE = 12, reveal = (sel) => setTimeout(() => {
    let el = document.querySelector(sel);
    el && el.getBoundingClientRect().top > window.innerHeight * 0.6 && el.scrollIntoView({ block: "start", behavior: "smooth" });
  }, 80);
  function TimeStep(props) {
    let {
      service,
      currency,
      clinics,
      clinicsStatus,
      clinic,
      onClinic,
      notice,
      userLoc,
      locating,
      locError,
      onUseLocation,
      slots,
      slotsStatus,
      date,
      onDate,
      held,
      holding,
      onSlot,
      alternatives,
      banner,
      onRetry,
      onContinue,
      onChangeService,
      canChangeService,
      today,
      windowDays,
      onCallback,
      headingRef,
      isMobile,
      onMore,
      loadingMore,
      autoPicked,
      ctaInSummary,
      onPlace,
      maps,
      backLabel,
      onOption,
      express,
      people
    } = props, [listOpen, setListOpen] = d2(!clinic), [showCallback, setShowCallback] = d2(!1), [allDates, setAllDates] = d2(!isMobile);
    A2(() => setListOpen(!clinic), [clinic?.slug]);
    let firstClinic = T2(!0);
    A2(() => {
      if (firstClinic.current) {
        firstClinic.current = !1;
        return;
      }
      clinic && reveal(".bdvb-soonest, .bdvb-picktime");
    }, [clinic?.slug]);
    let firstDate = T2(!0);
    A2(() => {
      if (firstDate.current) {
        firstDate.current = !1;
        return;
      }
      date && reveal(".bdvb-picktime__slots");
    }, [date]);
    let words = { today: t3("today"), tomorrow: t3("tomorrow") }, distance = (c3) => userLoc ? milesBetween(userLoc, c3) : null, sorted = [...clinics].sort((a4, b2) => userLoc ? (distance(a4) ?? 1e9) - (distance(b2) ?? 1e9) : a4.name.localeCompare(b2.name)), days2 = slots?.days || [], empty = slotsStatus === "ok" && !days2.some((d3) => d3.available), many = clinics.length > 1, nearestWithTimes = sorted.find((c3) => c3.slug !== clinic?.slug && c3.next_available);
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", tabIndex: -1, ref: headingRef, children: clinic || clinicsStatus !== "ok" ? t3("time_title") : t3("clinic_title") }),
      !clinic && clinicsStatus === "ok" && clinics.length > 1 && /* @__PURE__ */ a3("p", { class: "bdvb-done__sub", children: t3("clinic_choose_hint") }),
      banner && /* @__PURE__ */ a3(Alert, { tone: banner.tone, children: banner.text }),
      notice && /* @__PURE__ */ a3(Alert, { children: notice }),
      service.options?.length > 1 && /* @__PURE__ */ a3("div", { class: "bdvb-opts bdvb-opts--time", role: "group", "aria-label": t3("option_label", { service: service.name }), children: service.options.map((o4) => {
        let on = o4.slug === service.option;
        return /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-opt ${on ? "is-selected" : ""}`, "aria-pressed": on ? "true" : "false", onClick: () => onOption(o4.slug), children: [
          o4.name,
          /* @__PURE__ */ a3("span", { class: "bdvb-opt__price", children: price(o4.price_pence, currency) })
        ] }, o4.slug);
      }) }),
      clinicsStatus === "loading" && /* @__PURE__ */ a3(Loading, { lines: 3 }),
      clinicsStatus === "error" && /* @__PURE__ */ a3(Alert, { tone: "danger", action: /* @__PURE__ */ a3(Button, { variant: "secondary", onClick: onRetry, children: t3("retry") }), children: t3("network_error") }),
      clinicsStatus === "ok" && !clinics.length && /* @__PURE__ */ a3("div", { class: "bdvb-empty", children: [
        /* @__PURE__ */ a3("p", { children: t3("no_clinics", { service: service.name }) }),
        onCallback && /* @__PURE__ */ a3(CallbackForm, { onSubmit: onCallback })
      ] }),
      clinicsStatus === "ok" && clinics.length > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-block", children: [
        clinic && !listOpen && /* @__PURE__ */ a3("div", { class: "bdvb-clinic-card is-selected", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-clinic-card__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Pin, {}) }),
          /* @__PURE__ */ a3("span", { class: "bdvb-clinic-card__main", children: [
            autoPicked && many && /* @__PURE__ */ a3("span", { class: "bdvb-clinic-card__why", children: autoPicked === "nearest" ? t3("clinic_picked_nearest") : t3("clinic_picked_soonest") }),
            /* @__PURE__ */ a3("span", { class: "bdvb-choice__title", children: clinic.name }),
            /* @__PURE__ */ a3("span", { class: "bdvb-choice__meta", children: [
              clinic.postcode,
              distance(clinic) !== null && ` \xB7 ${t3("clinic_miles", { n: roundMiles(distance(clinic)) })}`
            ] }),
            clinic.next_available && /* @__PURE__ */ a3("span", { class: "bdvb-available", children: t3("clinic_next_free", { when: whenLabel(clinic.next_available, today, words) }) })
          ] }),
          many && /* @__PURE__ */ a3("span", { class: "bdvb-clinic-card__acts", children: [
            autoPicked !== "nearest" && !isMobile && /* @__PURE__ */ a3(LinkButton, { onClick: onUseLocation, "aria-busy": locating ? "true" : void 0, children: locating ? t3("clinic_locating") : t3("clinic_use_location") }),
            /* @__PURE__ */ a3(LinkButton, { onClick: () => setListOpen(!0), "aria-label": t3("clinic_change"), children: t3("change") })
          ] })
        ] }),
        people && clinic && !listOpen && /* @__PURE__ */ a3(WithChip, { people: people.list, value: people.value, person: people.person, open: people.open, onOpen: people.onOpen, onPick: people.onPick, today }),
        listOpen && /* @__PURE__ */ a3(
          ClinicPicker,
          {
            clinics: sorted,
            clinic,
            distance,
            today,
            words,
            windowDays,
            locating,
            locError,
            onUseLocation,
            onPlace,
            maps,
            onPick: (slug) => {
              onClinic(slug), setListOpen(!1);
            }
          }
        ),
        clinic && !listOpen && /* @__PURE__ */ a3("div", { class: "bdvb-block", children: [
          slotsStatus === "loading" && /* @__PURE__ */ a3(Loading, { lines: 4 }),
          slotsStatus === "error" && /* @__PURE__ */ a3(Alert, { tone: "danger", action: /* @__PURE__ */ a3(Button, { variant: "secondary", onClick: onRetry, children: t3("retry") }), children: t3("network_error") }),
          alternatives?.length > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-block", children: /* @__PURE__ */ a3("div", { class: "bdvb-chips", children: alternatives.map((s3) => /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-chip", onClick: () => onSlot(s3), children: whenLabel(s3, today, words) }, s3.start)) }) }),
          empty && /* @__PURE__ */ a3("div", { class: "bdvb-empty", children: [
            /* @__PURE__ */ a3("p", { children: t3("no_times_title", { days: days2.length, clinic: clinic.name }) }),
            nearestWithTimes && /* @__PURE__ */ a3("p", { children: [
              t3("no_times_nearest", { clinic: nearestWithTimes.name, when: whenLabel(nearestWithTimes.next_available, today, words) }),
              " ",
              /* @__PURE__ */ a3(LinkButton, { onClick: () => onClinic(nearestWithTimes.slug), children: t3("see_clinic", { clinic: nearestWithTimes.name }) })
            ] }),
            onCallback ? showCallback ? /* @__PURE__ */ a3(CallbackForm, { onSubmit: onCallback }) : /* @__PURE__ */ a3(Button, { variant: "secondary", onClick: () => setShowCallback(!0), children: t3("callback_cta") }) : null
          ] }),
          slotsStatus === "ok" && !empty && /* @__PURE__ */ a3($, { children: [
            (isMobile || express) && /* @__PURE__ */ a3(Soonest, { days: days2, held, holding, onSlot, today }),
            allDates ? /* @__PURE__ */ a3($, { children: /* @__PURE__ */ a3("div", { class: "bdvb-picktime", children: [
              /* @__PURE__ */ a3("div", { class: "bdvb-picktime__cal", children: [
                /* @__PURE__ */ a3("p", { class: "bdvb-coltitle", children: t3("select_date") }),
                /* @__PURE__ */ a3("div", { class: "bdvb-calcard", children: /* @__PURE__ */ a3(Calendar, { days: days2, date, onDate, today, earliest: slots.next_available?.date, onMore, loadingMore }) })
              ] }),
              /* @__PURE__ */ a3("div", { class: "bdvb-picktime__slots", children: [
                /* @__PURE__ */ a3("p", { class: "bdvb-coltitle", children: date ? t3("times_on", { date: dayLabel(date, { weekday: "long" }) }) : t3("select_time") }),
                (() => {
                  let n2 = (days2.find((d3) => d3.date === date)?.slots || []).length;
                  return n2 > 0 && n2 <= 3 ? /* @__PURE__ */ a3("p", { class: "bdvb-scarce", children: n2 === 1 ? t3("only_one_left") : t3("only_n_left", { n: n2 }) }) : null;
                })(),
                /* @__PURE__ */ a3(
                  SlotList,
                  {
                    slots: withHeld(days2.find((d3) => d3.date === date)?.slots || [], held, date),
                    earliest: slots.next_available?.start,
                    held,
                    holding,
                    onSlot
                  },
                  date
                )
              ] })
            ] }) }) : /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-morebtn", onClick: () => setAllDates(!0), children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-morebtn__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "calendar" }) }),
              /* @__PURE__ */ a3("span", { class: "bdvb-morebtn__text", children: t3("see_all_dates") }),
              /* @__PURE__ */ a3(Icon, { name: "down" })
            ] })
          ] })
        ] })
      ] }),
      !isMobile && clinic && /* @__PURE__ */ a3("div", { class: "bdvb-navbar", children: [
        canChangeService && /* @__PURE__ */ a3(BackButton, { onClick: onChangeService }),
        /* @__PURE__ */ a3(Button, { disabled: !held, onClick: onContinue, children: held ? /* @__PURE__ */ a3(Next, { children: t3("continue") }) : t3("sum_time_empty") })
      ] }),
      isMobile && clinicsStatus === "ok" && clinics.length > 0 && /* @__PURE__ */ a3("div", { class: `bdvb-sticky ${held ? "bdvb-sticky--choice" : "bdvb-sticky--wait"}`, children: [
        canChangeService && /* @__PURE__ */ a3(BackButton, { onClick: onChangeService, label: backLabel }),
        held && /* @__PURE__ */ a3("span", { class: "bdvb-sticky__what", children: [
          /* @__PURE__ */ a3("strong", { children: whenLabel(held, today, words) }),
          /* @__PURE__ */ a3("span", { children: [
            clinic?.name,
            " \xB7 ",
            price(service.price_pence, currency)
          ] })
        ] }),
        /* @__PURE__ */ a3(Button, { class: "bdvb-btn--cta", disabled: !held, onClick: onContinue, children: held ? /* @__PURE__ */ a3(Next, { children: t3("continue") }) : t3("sum_time_empty") })
      ] })
    ] });
  }
  function SlotList({ slots, earliest, held, holding, onSlot }) {
    let [more, setMore] = d2(!1), visible = more ? slots : slots.slice(0, MAX_VISIBLE), groups = groupByPeriod(visible);
    return /* @__PURE__ */ a3("div", { class: "bdvb-slots", children: [
      groups.map((g3) => /* @__PURE__ */ a3("div", { class: "bdvb-slot-group", children: [
        /* @__PURE__ */ a3("h3", { class: "bdvb-eyebrow", children: t3(g3.key) }),
        /* @__PURE__ */ a3("div", { class: "bdvb-chips", children: g3.slots.map((s3) => {
          let selected = held?.start === s3.start, busy = holding === s3.start;
          return /* @__PURE__ */ a3(
            "button",
            {
              type: "button",
              class: `bdvb-chip ${selected ? "is-selected" : ""}`,
              "aria-pressed": selected ? "true" : "false",
              "aria-label": selected ? t3("selected_time", { time: s3.time }) : t3("choose_time", { time: s3.time }),
              "aria-busy": busy ? "true" : void 0,
              disabled: !!holding,
              onClick: () => onSlot(s3),
              children: [
                selected && /* @__PURE__ */ a3("span", { class: "bdvb-chip__tick", "aria-hidden": "true", children: /* @__PURE__ */ a3(Tick, {}) }),
                /* @__PURE__ */ a3("span", { class: "bdvb-chip__time", children: s3.time }),
                s3.start === earliest && !selected && /* @__PURE__ */ a3("span", { class: "bdvb-badge", children: t3("earliest") })
              ]
            },
            s3.start
          );
        }) })
      ] }, g3.key)),
      slots.length > MAX_VISIBLE && !more && /* @__PURE__ */ a3(LinkButton, { onClick: () => setMore(!0), children: t3("more_times") })
    ] });
  }
  function Soonest({ days: days2, held, holding, onSlot, today }) {
    let words = { today: t3("today"), tomorrow: t3("tomorrow") }, list = [];
    for (let d3 of days2) {
      for (let s3 of d3.slots || [])
        if (list.some((x2) => x2.date === d3.date) || list.push({ ...s3, date: d3.date }), list.length >= 4) break;
      if (list.length >= 4) break;
    }
    return list.length ? /* @__PURE__ */ a3("div", { class: "bdvb-soonest", children: [
      /* @__PURE__ */ a3("p", { class: "bdvb-label-lg", children: t3("soonest_title") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-soonest__list", children: list.map((s3, i3) => {
        let selected = held?.start === s3.start;
        return /* @__PURE__ */ a3(
          "button",
          {
            type: "button",
            class: `bdvb-soon ${selected ? "is-selected" : ""}`,
            "aria-pressed": selected ? "true" : "false",
            disabled: !!holding,
            "aria-busy": holding === s3.start ? "true" : void 0,
            onClick: () => onSlot(s3),
            children: [
              i3 === 0 && /* @__PURE__ */ a3("span", { class: "bdvb-soon__tag", children: t3("earliest") }),
              /* @__PURE__ */ a3("span", { class: "bdvb-soon__day", children: whenLabel({ date: s3.date, time: "" }, today, words).replace(/,?\s*$/, "") }),
              /* @__PURE__ */ a3("strong", { class: "bdvb-soon__time", children: s3.time })
            ]
          },
          s3.start
        );
      }) })
    ] }) : null;
  }
  function ClinicPicker({ clinics, clinic, distance, today, words, windowDays, locating, locError, onUseLocation, onPlace, maps, onPick }) {
    let [q2, setQ] = d2(""), [busy, setBusy] = d2(!1), [miss, setMiss] = d2(""), n2 = q2.trim().toLowerCase(), list = n2 ? clinics.filter((c3) => c3.name.toLowerCase().includes(n2) || (c3.postcode || "").toLowerCase().replace(/\s/g, "").startsWith(n2.replace(/\s/g, ""))) : clinics;
    async function lookup(e3) {
      if (e3.preventDefault(), !n2) return;
      if (list.length === 1) return onPick(list[0].slug);
      setBusy(!0), setMiss("");
      let place = await geocode(q2, { key: maps?.key, country: maps?.country || "gb" });
      setBusy(!1), place ? onPlace({ lat: place.lat, lng: place.lng }) : setMiss(t3("locator_not_found", { q: q2 }));
    }
    return /* @__PURE__ */ a3("div", { class: "bdvb-cpick", children: [
      /* @__PURE__ */ a3("form", { class: "bdvb-cpick__bar", onSubmit: lookup, role: "search", children: [
        /* @__PURE__ */ a3("label", { class: "bdvb-searchbox", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: t3("clinic_search_label") }),
          /* @__PURE__ */ a3(Icon, { name: "search" }),
          /* @__PURE__ */ a3("input", { type: "search", value: q2, placeholder: t3("clinic_search_ph"), autocomplete: "postal-code", enterKeyHint: "search", onInput: (e3) => (setQ(e3.currentTarget.value), setMiss("")) }),
          busy && /* @__PURE__ */ a3("span", { class: "bdvb-spinner", "aria-hidden": "true" })
        ] }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-cpick__near", onClick: onUseLocation, "aria-busy": locating ? "true" : void 0, children: [
          /* @__PURE__ */ a3(Pin, {}),
          /* @__PURE__ */ a3("span", { children: locating ? t3("clinic_locating") : t3("clinic_use_location") })
        ] })
      ] }),
      locError && /* @__PURE__ */ a3(Alert, { tone: "warning", children: t3("clinic_location_denied") }),
      miss && /* @__PURE__ */ a3(Alert, { tone: "warning", children: miss }),
      n2 && !list.length && !miss && /* @__PURE__ */ a3("p", { class: "bdvb-hint bdvb-cpick__tip", children: t3("clinic_search_enter") }),
      /* @__PURE__ */ a3("ul", { class: "bdvb-cpick__list", role: "list", children: list.map((c3) => {
        let miles = distance(c3), on = clinic?.slug === c3.slug;
        return /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-cpick__row ${on ? "is-selected" : ""}`, "aria-pressed": on ? "true" : "false", onClick: () => onPick(c3.slug), children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-cpick__pin", "aria-hidden": "true", children: /* @__PURE__ */ a3(Pin, {}) }),
          /* @__PURE__ */ a3("span", { class: "bdvb-cpick__main", children: [
            /* @__PURE__ */ a3("strong", { children: c3.name }),
            /* @__PURE__ */ a3("span", { children: [
              c3.postcode,
              miles !== null && ` \xB7 ${t3("clinic_miles", { n: roundMiles(miles) })}`
            ] })
          ] }),
          /* @__PURE__ */ a3("span", { class: `bdvb-cpick__next ${c3.next_available ? "" : "is-none"}`, children: c3.next_available ? whenLabel(c3.next_available, today, words) : t3("clinic_no_times_short", { days: windowDays }) }),
          on && /* @__PURE__ */ a3(Tick, {})
        ] }) }, c3.slug);
      }) })
    ] });
  }

  // assets/src/widget/lib/countries.js
  var LIST = [
    ["GB", "44", [4, 6]],
    ["IE", "353", [2, 3, 4]],
    ["US", "1", [3, 3, 4]],
    ["CA", "1", [3, 3, 4]],
    ["AU", "61", [3, 3, 3]],
    ["NZ", "64", [2, 3, 4]],
    ["FR", "33", [1, 2, 2, 2, 2]],
    ["DE", "49", [3, 8]],
    ["ES", "34", [3, 3, 3]],
    ["IT", "39", [3, 3, 4]],
    ["PT", "351", [3, 3, 3]],
    ["NL", "31", [1, 4, 4]],
    ["BE", "32", [3, 2, 2, 2]],
    ["CH", "41", [2, 3, 2, 2]],
    ["AT", "43", [3, 7]],
    ["SE", "46", [2, 3, 2, 2]],
    ["NO", "47", [3, 2, 3]],
    ["DK", "45", [2, 2, 2, 2]],
    ["FI", "358", [2, 3, 4]],
    ["PL", "48", [3, 3, 3]],
    ["CZ", "420", [3, 3, 3]],
    ["RO", "40", [3, 3, 3]],
    ["BG", "359", [2, 3, 4]],
    ["HU", "36", [2, 3, 4]],
    ["GR", "30", [3, 3, 4]],
    ["LT", "370", [3, 5]],
    ["LV", "371", [2, 3, 3]],
    ["SK", "421", [3, 3, 3]],
    ["TR", "90", [3, 3, 4]],
    ["PK", "92", [3, 7]],
    ["IN", "91", [5, 5]],
    ["BD", "880", [4, 6]],
    ["LK", "94", [2, 3, 4]],
    ["NG", "234", [3, 3, 4]],
    ["GH", "233", [2, 3, 4]],
    ["KE", "254", [3, 6]],
    ["ZA", "27", [2, 3, 4]],
    ["AE", "971", [2, 3, 4]],
    ["SA", "966", [2, 3, 4]],
    ["QA", "974", [4, 4]],
    ["EG", "20", [3, 3, 4]],
    ["CN", "86", [3, 4, 4]],
    ["HK", "852", [4, 4]],
    ["SG", "65", [4, 4]],
    ["PH", "63", [3, 3, 4]],
    ["MY", "60", [2, 4, 4]],
    ["JP", "81", [2, 4, 4]],
    ["BR", "55", [2, 5, 4]]
  ], COUNTRIES = LIST.map(([iso, dial, groups]) => ({ iso, dial, groups })), countryOf = (iso) => COUNTRIES.find((c3) => c3.iso === iso) || COUNTRIES[0], flag = (iso) => String.fromCodePoint(...[...iso].map((ch) => 127397 + ch.charCodeAt(0))), names;
  function countryName(iso) {
    try {
      return names = names || new Intl.DisplayNames(["en-GB"], { type: "region" }), names.of(iso);
    } catch {
      return iso;
    }
  }
  var ZONES = { London: "GB", Dublin: "IE", Paris: "FR", Berlin: "DE", Madrid: "ES", Rome: "IT", Lisbon: "PT", Amsterdam: "NL", Brussels: "BE", Warsaw: "PL", Bucharest: "RO", Karachi: "PK", Kolkata: "IN", Dhaka: "BD", Lagos: "NG", Dubai: "AE", Riyadh: "SA", Istanbul: "TR", Athens: "GR", Sydney: "AU", Auckland: "NZ", Toronto: "CA", New_York: "US", Chicago: "US", Los_Angeles: "US" };
  function guessCountry(fallback = "GB") {
    let has = (iso) => COUNTRIES.some((c3) => c3.iso === iso);
    try {
      let zone = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").split("/").pop();
      if (has(ZONES[zone])) return ZONES[zone];
    } catch {
    }
    for (let l3 of navigator.languages || [navigator.language || ""]) {
      let r3 = (l3.split("-")[1] || "").toUpperCase();
      if (has(r3)) return r3;
    }
    return has(fallback) ? fallback : "GB";
  }
  function groupNational(input, iso) {
    let c3 = countryOf(iso), d3 = String(input || "").replace(/\D/g, "");
    iso !== "IT" && (d3 = d3.replace(/^0/, ""));
    let max = c3.groups.reduce((a4, b2) => a4 + b2, 0);
    d3 = d3.slice(0, max + 2);
    let out = [], i3 = 0;
    for (let g3 of c3.groups) {
      if (i3 >= d3.length) break;
      out.push(d3.slice(i3, i3 + g3)), i3 += g3;
    }
    return i3 < d3.length && out.push(d3.slice(i3)), out.join(" ");
  }
  function splitIntl(value, prefer) {
    let digits = String(value || "").replace(/\D/g, ""), hits = COUNTRIES.filter((c3) => digits.startsWith(c3.dial)).sort((a4, b2) => b2.dial.length - a4.dial.length || (a4.iso === prefer ? -1 : 1));
    return hits.length ? { iso: hits[0].iso, national: groupNational(digits.slice(hits[0].dial.length), hits[0].iso) } : null;
  }

  // assets/src/widget/components/DetailsStep.jsx
  var advance = (el) => setTimeout(() => {
    let form = el?.form;
    if (!form) return;
    let items = [...form.querySelectorAll('input:not([type=hidden]):not([tabindex="-1"]), select, textarea')].filter((x2) => !x2.disabled && x2.offsetParent !== null && x2.tagName !== "SELECT"), next = items[items.indexOf(el) + 1];
    next && !next.value && (next.focus(), next.scrollIntoView?.({ block: "center", behavior: "smooth" }));
  }, 120), BASE = [
    { id: "first_name", label: "first_name", type: "text", autocomplete: "given-name", ph: "ph_first_name" },
    { id: "last_name", label: "last_name", type: "text", autocomplete: "family-name", ph: "ph_last_name" },
    { id: "phone", label: "mobile", type: "tel", autocomplete: "tel", inputMode: "tel", ph: "ph_mobile" },
    { id: "email", label: "email", type: "email", autocomplete: "email", inputMode: "email", hint: "email_hint", ph: "ph_email" }
  ];
  function DetailsStep({ onBack, details, setDetails, form, formStatus, onRetry, onContactBlur, onFirstInput, onContinue, country, currency, hold, headingRef, isMobile }) {
    let [errors, setErrors] = d2({}), [submitted, setSubmitted] = d2(!1), summaryRef = T2(null), fields = form?.fields || [], addons = form?.addons || [], latest = T2(details);
    latest.current = details;
    let update = (patch, editing = Object.keys(patch)) => {
      let next = { ...latest.current, ...patch };
      latest.current = next, setDetails(next);
      let now = validateDetails(next, fields, country);
      setErrors((prev) => {
        let out = {};
        for (let k3 in prev) now[k3] && !editing.includes(k3) && (out[k3] = now[k3]);
        return out;
      });
    }, setAnswer = (slug, value) => update({ answers: { ...latest.current.answers, [slug]: value } }, [slug]), blurCheck = (id) => {
      let all = validateDetails(latest.current, fields, country);
      setErrors((prev) => {
        let next = { ...prev };
        return all[id] ? next[id] = all[id] : delete next[id], next;
      }), ["email", "phone", "first_name", "last_name"].includes(id) && onContactBlur();
    };
    function submit(e3) {
      e3.preventDefault(), setSubmitted(!0);
      let found = validateDetails(details, fields, country);
      if (setErrors(found), Object.keys(found).length) {
        setTimeout(() => summaryRef.current?.focus(), 0);
        return;
      }
      onContinue();
    }
    function nextOnEnter(e3) {
      let el = e3.target;
      if (e3.key !== "Enter" || el.tagName !== "INPUT" || ["checkbox", "radio", "submit"].includes(el.type)) return;
      e3.preventDefault();
      let items = [...e3.currentTarget.querySelectorAll('input:not([type=hidden]):not([tabindex="-1"]), select, textarea, button[type=submit]')].filter((x2) => !x2.disabled && x2.offsetParent !== null), next = items[items.indexOf(el) + 1];
      next && (next.focus(), next.scrollIntoView?.({ block: "center", behavior: "smooth" }));
    }
    let labelFor = (id) => {
      let base = BASE.find((b2) => b2.id === id);
      return base ? t3(base.label) : fields.find((f4) => f4.slug === id)?.label || id;
    }, errorList = Object.entries(errors);
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", tabIndex: -1, ref: headingRef, children: t3("details_title") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-lede", children: t3("details_lede") }),
      hold,
      /* @__PURE__ */ a3("form", { onSubmit: submit, noValidate: !0, onFocusIn: onFirstInput, onKeyDown: nextOnEnter, children: [
        submitted && errorList.length > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-error-summary", tabIndex: -1, ref: summaryRef, role: "alert", children: [
          /* @__PURE__ */ a3("p", { class: "bdvb-error-summary__title", children: t3("errors_title") }),
          /* @__PURE__ */ a3("ul", { children: errorList.map(([id, key]) => /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("a", { href: `#bdvb-f-${id}`, children: [
            labelFor(id),
            ": ",
            t3(key)
          ] }) }, id)) })
        ] }),
        /* @__PURE__ */ a3("p", { class: "bdvb-section-title", children: t3("section_you") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-grid-2", children: BASE.map((f4) => /* @__PURE__ */ a3("div", { class: `bdvb-field ${f4.id === "phone" || f4.id === "email" ? "bdvb-span-2" : ""}`, children: [
          /* @__PURE__ */ a3("label", { class: "bdvb-label", for: `bdvb-f-${f4.id}`, children: t3(f4.label) }),
          f4.id === "phone" ? /* @__PURE__ */ a3(PhoneField, { id: "bdvb-f-phone", details, update, country, error: errors.phone, onBlur: () => blurCheck("phone") }) : /* @__PURE__ */ a3(
            "input",
            {
              id: `bdvb-f-${f4.id}`,
              class: `bdvb-input ${errors[f4.id] ? "has-error" : ""}`,
              type: f4.type,
              inputMode: f4.inputMode,
              autocomplete: f4.autocomplete,
              placeholder: t3(f4.ph),
              enterKeyHint: "next",
              value: details[f4.id],
              "aria-invalid": errors[f4.id] ? "true" : void 0,
              "aria-describedby": [f4.hint && `bdvb-f-${f4.id}-hint`, errors[f4.id] && `bdvb-f-${f4.id}-err`].filter(Boolean).join(" ") || void 0,
              onInput: (e3) => update({ [f4.id]: e3.currentTarget.value }),
              onBlur: () => blurCheck(f4.id)
            }
          ),
          f4.hint && /* @__PURE__ */ a3("p", { class: "bdvb-hint", id: `bdvb-f-${f4.id}-hint`, children: t3(f4.hint) }),
          errors[f4.id] && /* @__PURE__ */ a3("p", { class: "bdvb-error", id: `bdvb-f-${f4.id}-err`, children: t3(errors[f4.id]) })
        ] }, f4.id)) }),
        formStatus === "loading" && /* @__PURE__ */ a3(Loading, { lines: 2 }),
        formStatus === "error" && /* @__PURE__ */ a3(Alert, { tone: "danger", action: /* @__PURE__ */ a3(Button, { variant: "secondary", onClick: onRetry, children: t3("retry") }), children: t3("network_error") }),
        fields.some((f4) => f4.type !== "notice") && /* @__PURE__ */ a3("p", { class: "bdvb-section-title", children: t3("section_appointment") }),
        fields.map((f4) => /* @__PURE__ */ a3(Question, { field: f4, value: details.answers[f4.slug], error: errors[f4.slug], onChange: (v3) => setAnswer(f4.slug, v3), onBlur: () => blurCheck(f4.slug) }, f4.slug)),
        addons.length > 0 && /* @__PURE__ */ a3("fieldset", { class: "bdvb-fieldset", children: [
          /* @__PURE__ */ a3("legend", { class: "bdvb-section-title", children: t3("addons_title") }),
          /* @__PURE__ */ a3("ul", { class: "bdvb-cards", role: "list", children: addons.map((a4) => {
            let on = details.addons.includes(a4.slug);
            return /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3(
              "button",
              {
                type: "button",
                role: "checkbox",
                "aria-checked": on ? "true" : "false",
                class: `bdvb-choice bdvb-addon ${on ? "is-selected" : ""}`,
                onClick: () => update({ addons: on ? details.addons.filter((s3) => s3 !== a4.slug) : [...details.addons, a4.slug] }),
                children: [
                  /* @__PURE__ */ a3("span", { class: "bdvb-check", "aria-hidden": "true", children: on && /* @__PURE__ */ a3(Tick, {}) }),
                  /* @__PURE__ */ a3("span", { class: "bdvb-choice__main", children: [
                    /* @__PURE__ */ a3("span", { class: "bdvb-choice__title", children: a4.name }),
                    a4.description && /* @__PURE__ */ a3("span", { class: "bdvb-choice__meta", children: a4.description }),
                    !a4.pay_online && /* @__PURE__ */ a3("span", { class: "bdvb-addon__when", children: t3("pay_in_clinic") })
                  ] }),
                  /* @__PURE__ */ a3("span", { class: "bdvb-choice__price", children: [
                    "+",
                    a4.price_display
                  ] })
                ]
              }
            ) }, a4.slug);
          }) })
        ] }),
        /* @__PURE__ */ a3("div", { class: isMobile ? "bdvb-sticky" : "bdvb-navbar", children: [
          onBack && /* @__PURE__ */ a3(BackButton, { onClick: onBack }),
          /* @__PURE__ */ a3("button", { type: "submit", class: `bdvb-btn bdvb-btn--primary ${isMobile ? "bdvb-btn--cta" : ""}`, children: /* @__PURE__ */ a3("span", { class: "bdvb-btn__label", children: /* @__PURE__ */ a3(Next, { children: t3("continue") }) }) })
        ] })
      ] })
    ] });
  }
  function Question({ field: f4, value, error, onChange, onBlur, idPrefix = "bdvb-f-" }) {
    let [pick, setPick] = d2(!1), id = `${idPrefix}${f4.slug}`, describedBy = [f4.help && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || void 0, label = /* @__PURE__ */ a3($, { children: [
      f4.label,
      !f4.required && f4.type !== "notice" && f4.type !== "checkbox" && /* @__PURE__ */ a3("span", { class: "bdvb-muted", children: [
        " ",
        t3("optional")
      ] })
    ] }), hint = f4.help && /* @__PURE__ */ a3("p", { class: "bdvb-hint", id: `${id}-hint`, children: f4.help }), err = error && /* @__PURE__ */ a3("p", { class: "bdvb-error", id: `${id}-err`, children: t3(error) });
    if (f4.type === "notice")
      return /* @__PURE__ */ a3(Alert, { children: [
        f4.label,
        f4.help ? ` ${f4.help}` : ""
      ] });
    if (f4.type === "checkbox")
      return /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
        /* @__PURE__ */ a3("label", { class: `bdvb-check-row ${error ? "has-error" : ""}`, for: id, children: [
          /* @__PURE__ */ a3(
            "input",
            {
              id,
              type: "checkbox",
              checked: !!value,
              "aria-invalid": error ? "true" : void 0,
              "aria-describedby": describedBy,
              onChange: (e3) => onChange(e3.currentTarget.checked)
            }
          ),
          /* @__PURE__ */ a3("span", { children: f4.label })
        ] }),
        hint,
        err
      ] });
    if (f4.type === "date_of_birth") {
      let v3 = value || { d: "", m: "", y: "" }, shown = [v3.d, v3.m, v3.y].filter((x2, i3) => x2 || i3 === 0).join(" / ").replace(/( \/ )+$/, ""), fromText = (raw) => {
        let iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (iso) return { d: iso[3], m: iso[2], y: iso[1] };
        let digits = raw.replace(/\D/g, "").slice(0, 8);
        return { d: digits.slice(0, 2), m: digits.slice(2, 4), y: digits.slice(4, 8) };
      }, display = (x2) => [x2.d, x2.d.length === 2 ? x2.m : "", x2.m.length === 2 ? x2.y : ""].filter(Boolean).join(" / ");
      return /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
        /* @__PURE__ */ a3("label", { class: "bdvb-label", for: id, children: label }),
        hint,
        /* @__PURE__ */ a3("div", { class: `bdvb-dobfield ${error ? "has-error" : ""}`, children: [
          /* @__PURE__ */ a3(
            "input",
            {
              id,
              class: `bdvb-input ${error ? "has-error" : ""}`,
              type: "text",
              inputMode: "numeric",
              autocomplete: "bday",
              placeholder: t3("ph_dob"),
              enterKeyHint: "next",
              value: display(v3) || shown,
              "aria-invalid": error ? "true" : void 0,
              "aria-describedby": [`${id}-dobhint`, error && `${id}-err`].filter(Boolean).join(" "),
              onInput: (e3) => {
                let next = fromText(e3.currentTarget.value);
                onChange(next), e3.currentTarget.value = display(next), next.y.length === 4 && next.d && next.m && advance(e3.currentTarget);
              },
              onBlur
            }
          ),
          /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-dobfield__cal", "aria-label": t3("dob_calendar"), "aria-expanded": pick ? "true" : "false", onClick: () => setPick(!pick), children: /* @__PURE__ */ a3(Icon, { name: "calendar" }) }),
          pick && /* @__PURE__ */ a3(
            DobPicker,
            {
              value: v3,
              onClose: () => setPick(!1),
              onPick: (d3) => {
                onChange(d3), setPick(!1);
                let el = document.getElementById(id);
                el && (el.value = display(d3), advance(el));
              }
            }
          )
        ] }),
        (() => {
          let dt = v3.y.length === 4 && v3.m && v3.d ? new Date(Date.UTC(+v3.y, +v3.m - 1, +v3.d)) : null, ok = dt && dt.getUTCDate() === +v3.d && dt < /* @__PURE__ */ new Date() && +v3.y > 1900;
          if (error) return null;
          if (!ok)
            return /* @__PURE__ */ a3("p", { class: "bdvb-hint", id: `${id}-dobhint`, children: t3("dob_hint") });
          let now = /* @__PURE__ */ new Date(), age = now.getUTCFullYear() - +v3.y - (now.getUTCMonth() + 1 < +v3.m || now.getUTCMonth() + 1 === +v3.m && now.getUTCDate() < +v3.d ? 1 : 0);
          return /* @__PURE__ */ a3("p", { class: "bdvb-dob__read", id: `${id}-dobhint`, children: [
            /* @__PURE__ */ a3(Tick, {}),
            new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(dt),
            /* @__PURE__ */ a3("span", { children: [
              "\xB7 ",
              t3("dob_age", { n: age })
            ] })
          ] });
        })(),
        err
      ] });
    }
    return f4.type === "radio" ? /* @__PURE__ */ a3("fieldset", { class: "bdvb-field bdvb-fieldset", id, "aria-describedby": describedBy, children: [
      /* @__PURE__ */ a3("legend", { class: "bdvb-label", children: label }),
      hint,
      f4.options.map((o4, i3) => /* @__PURE__ */ a3("label", { class: "bdvb-check-row", for: `${id}-${i3}`, children: [
        /* @__PURE__ */ a3("input", { id: `${id}-${i3}`, type: "radio", name: id, checked: value === o4, onChange: () => onChange(o4) }),
        /* @__PURE__ */ a3("span", { children: o4 })
      ] }, o4)),
      err
    ] }) : f4.type === "select" ? /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
      /* @__PURE__ */ a3("label", { class: "bdvb-label", for: id, children: label }),
      hint,
      /* @__PURE__ */ a3(
        "select",
        {
          id,
          class: `bdvb-input ${error ? "has-error" : ""}`,
          value: value || "",
          "aria-invalid": error ? "true" : void 0,
          "aria-describedby": describedBy,
          onChange: (e3) => onChange(e3.currentTarget.value),
          onBlur,
          children: [
            /* @__PURE__ */ a3("option", { value: "", children: t3("choose_option") }),
            f4.options.map((o4) => /* @__PURE__ */ a3("option", { value: o4, children: o4 }, o4))
          ]
        }
      ),
      err
    ] }) : /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
      /* @__PURE__ */ a3("label", { class: "bdvb-label", for: id, children: label }),
      hint,
      /* @__PURE__ */ a3(
        "input",
        {
          id,
          class: `bdvb-input ${error ? "has-error" : ""}`,
          type: "text",
          value: value || "",
          "aria-invalid": error ? "true" : void 0,
          "aria-describedby": describedBy,
          onInput: (e3) => onChange(e3.currentTarget.value),
          onBlur
        }
      ),
      err
    ] });
  }
  function PhoneField({ id, details, update, country, error, onBlur }) {
    let saved = details.phone_cc || (details.phone?.startsWith("+") ? splitIntl(details.phone, country)?.iso : null), [iso, setIso] = d2(() => saved || guessCountry(country));
    A2(() => {
      details.phone_cc && setIso(details.phone_cc);
    }, [details.phone_cc]);
    let c3 = countryOf(iso), national = details.phone_nat ?? (details.phone?.startsWith("+") ? splitIntl(details.phone, iso)?.national || "" : groupNational(details.phone, iso)), set = (raw, code = iso) => {
      if (String(raw).trim().startsWith("+")) {
        let hit = splitIntl(raw, code);
        if (hit)
          return setIso(hit.iso), set(hit.national, hit.iso);
      }
      let nat = groupNational(raw, code);
      return update({ phone: nat ? `+${countryOf(code).dial} ${nat}` : "", phone_nat: nat, phone_cc: code }), nat;
    }, typed = (e3) => {
      set(e3.currentTarget.value).replace(/\D/g, "").length >= countryOf(iso).groups.reduce((a4, b2) => a4 + b2, 0) && advance(e3.currentTarget);
    }, first = [.../* @__PURE__ */ new Set([iso, country, "GB"])], options = [...first.map(countryOf), ...COUNTRIES.filter((x2) => !first.includes(x2.iso)).sort((a4, b2) => countryName(a4.iso).localeCompare(countryName(b2.iso)))];
    return /* @__PURE__ */ a3("div", { class: `bdvb-telfield ${error ? "has-error" : ""}`, children: [
      /* @__PURE__ */ a3("label", { class: "bdvb-telfield__cc", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: t3("phone_country") }),
        /* @__PURE__ */ a3("span", { class: "bdvb-telfield__flag", "aria-hidden": "true", children: flag(iso) }),
        /* @__PURE__ */ a3("span", { "aria-hidden": "true", children: [
          "+",
          c3.dial
        ] }),
        /* @__PURE__ */ a3(Icon, { name: "down" }),
        /* @__PURE__ */ a3("select", { value: iso, onChange: (e3) => (setIso(e3.currentTarget.value), set(national, e3.currentTarget.value)), children: options.map((o4) => /* @__PURE__ */ a3("option", { value: o4.iso, children: `${flag(o4.iso)}  ${countryName(o4.iso)} (+${o4.dial})` }, o4.iso)) })
      ] }),
      /* @__PURE__ */ a3(
        "input",
        {
          id,
          class: `bdvb-input ${error ? "has-error" : ""}`,
          type: "tel",
          inputMode: "tel",
          autocomplete: "tel-national",
          placeholder: iso === "GB" ? "7700 900123" : t3("mobile"),
          enterKeyHint: "next",
          value: national,
          "aria-invalid": error ? "true" : void 0,
          "aria-describedby": error ? `${id}-err` : void 0,
          onInput: typed,
          onBlur
        }
      )
    ] });
  }
  var MONTHS = Array.from({ length: 12 }, (_3, i3) => new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(new Date(Date.UTC(2e3, i3, 1))));
  function DobPicker({ value, onPick, onClose }) {
    let now = /* @__PURE__ */ new Date(), thisYear = now.getUTCFullYear(), [y3, setY] = d2(value.y.length === 4 ? +value.y : null), [m3, setM] = d2(value.y.length === 4 && value.m ? +value.m : null), view = y3 ? m3 ? "day" : "month" : "year", ref = T2(null);
    A2(() => {
      let out = (e3) => ref.current && !ref.current.contains(e3.target) && !e3.target.closest(".bdvb-dobfield__cal") && onClose(), esc2 = (e3) => e3.key === "Escape" && onClose();
      return document.addEventListener("pointerdown", out), document.addEventListener("keydown", esc2), () => {
        document.removeEventListener("pointerdown", out), document.removeEventListener("keydown", esc2);
      };
    }, []), A2(() => {
      let list = ref.current?.querySelector(".bdvb-dobpick__grid"), cell2 = list?.querySelector(".is-on") || list?.querySelector('[data-y="1990"]');
      list && cell2 && (list.scrollTop = cell2.offsetTop - list.clientHeight / 2), ref.current?.querySelector(".is-on, .bdvb-dobpick__cell")?.focus({ preventScroll: !0 });
    }, [view]);
    let pad = (n2) => String(n2).padStart(2, "0"), cell = (label, on, click, extra = {}) => /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-dobpick__cell ${on ? "is-on" : ""}`, onClick: click, ...extra, children: label }), body;
    if (view === "year")
      body = Array.from({ length: 101 }, (_3, i3) => thisYear - i3).map((yy) => cell(yy, +value.y === yy, () => setY(yy), { key: yy, "data-y": yy }));
    else if (view === "month")
      body = MONTHS.map((name, i3) => cell(name, +value.m === i3 + 1 && +value.y === y3, () => setM(i3 + 1), { key: name, disabled: y3 === thisYear && i3 > now.getUTCMonth() }));
    else {
      let days2 = new Date(Date.UTC(y3, m3, 0)).getUTCDate(), lead = (new Date(Date.UTC(y3, m3 - 1, 1)).getUTCDay() + 6) % 7;
      body = [
        ...Array.from({ length: lead }, (_3, i3) => /* @__PURE__ */ a3("span", {}, `x${i3}`)),
        ...Array.from({ length: days2 }, (_3, i3) => i3 + 1).map(
          (d3) => cell(d3, +value.d === d3 && +value.m === m3 && +value.y === y3, () => onPick({ d: pad(d3), m: pad(m3), y: String(y3) }), { key: d3, disabled: new Date(Date.UTC(y3, m3 - 1, d3)) > now })
        )
      ];
    }
    return /* @__PURE__ */ a3("div", { class: "bdvb-dobpick", ref, role: "dialog", "aria-label": t3("dob_calendar"), children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-dobpick__head", children: [
        view !== "year" && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": t3("back"), onClick: () => view === "day" ? setM(null) : setY(null), children: /* @__PURE__ */ a3(Icon, { name: "back" }) }),
        /* @__PURE__ */ a3("strong", { children: view === "year" ? t3("dob_pick_year") : view === "month" ? y3 : `${MONTHS[m3 - 1]} ${y3}` })
      ] }),
      /* @__PURE__ */ a3("div", { class: `bdvb-dobpick__grid bdvb-dobpick__grid--${view}`, children: body })
    ] });
  }

  // assets/src/widget/lib/stripe.js
  function errorKey() {
    return "pay_failed";
  }

  // assets/src/widget/lib/turnstile.js
  function mountTurnstile() {
    return null;
  }

  // assets/src/widget/lib/lazy.js
  var pending = {}, add = (tag, attrs) => document.head.appendChild(Object.assign(document.createElement(tag), attrs));
  function loadSteps(urls, global = "BDVB_STEPS") {
    return window[global] ? Promise.resolve(window[global]) : (pending[global] || (window.BDVB_RT = { preact: { h: k, Fragment: $ }, hooks: { useCallback: b, useEffect: A2, useMemo: w2, useRef: T2, useState: d2 }, jsx: { jsx: a3, jsxs: a3, Fragment: $ }, i18n: { t: t3, parts } }, add("link", { rel: "stylesheet", href: urls.css }), pending[global] = new Promise((ok, fail) => add("script", { src: urls.js, onload: () => ok(window[global]), onerror: () => (delete pending[global], fail()) }))), pending[global]);
  }
  function Lazy({ name, urls, global = "BDVB_STEPS", ...props }) {
    let [mod, setMod] = d2(window[global]), [failed, setFailed] = d2(!1);
    A2(() => {
      mod || loadSteps(urls, global).then(setMod, () => setFailed(!0));
    }, []);
    let C3 = mod?.[name];
    return C3 ? k(C3, props) : failed ? k("p", { class: "bdvb-alert bdvb-alert--danger" }, t3("network_error")) : k(Loading, { lines: 3 });
  }

  // assets/src/widget/components/PayStep.jsx
  var confirmCard = null;
  function PayStep({ onBack, isMobile, service, clinic, held, form, details, config: config2, buildPayload, api, onCommitted, onBooked, onSlotTaken, hold, headingRef, onQuote }) {
    let [extra, setExtra] = d2({}), [quote, setQuote] = d2(null);
    A2(() => onQuote?.(null), []);
    let [full, setFull] = d2(!1), canFull = !1, fullOn = canFull && full && !quote, deposit = totals(service, form?.addons || [], details.addons), sum = { ...fullOn ? totals({ ...service, deposit_pence: service.price_pence }, form?.addons || [], details.addons) : deposit, ...quote && { now: quote.now, clinic: quote.clinic, total: quote.total, credit: quote.credit_pence } };
    A2(() => {
      quote || onQuote?.(fullOn ? { now: sum.now, clinic: sum.clinic, total: sum.total, credit_pence: 0 } : null);
    }, [fullOn]);
    let credit = creditKinds(service, config2), addons = (form?.addons || []).filter((a4) => details.addons.includes(a4.slug)), needsCard = !1, [status, setStatus] = d2(needsCard ? config2.stripe ? "loading" : "unavailable" : "ready"), [error, setError] = d2(""), mountRef = T2(null), expressRef = T2(null), stripeRef = T2(null), payRef = T2(null), [express, setExpress] = d2(!1);
    A2(() => {
      needsCard || setStatus("ready");
    }, [needsCard]);
    let botRef = T2(null), bot = T2({ token: "", widget: null });
    A2(() => {
    }, []), A2(() => {
    }, [needsCard, sum.now]), payRef.current = () => pay();
    async function pay() {
      setError("");
      let stripe, elements;
      if (needsCard) {
        if ({ stripe, elements } = stripeRef.current || {}, !stripe) return;
        let { error: invalid } = await elements.submit();
        if (invalid) return;
      }
      if (config2.turnstile && !bot.current.token) return setError(t3("bot_check"));
      setStatus("paying"), service.slug, clinic.slug, sum.now / 100, config2.currency;
      let res;
      try {
        res = await api.checkout({ ...buildPayload(), ...extra, ...fullOn && { pay: "full" }, ...config2.turnstile && { bot_token: bot.current.token } }), onCommitted(res.ref);
      } catch (e3) {
        if (setStatus("ready"), config2.turnstile && (bot.current.token = "", bot.current.widget?.reset()), e3.code === "bdvb_bot_check") return setError(t3("err_bot"));
        if (e3.code === "bdvb_slot_taken") return onSlotTaken(e3.data.alternatives || []);
        if (e3.code === "bdvb_payments_unavailable") return setStatus("unavailable");
        let k3 = `err_${e3.code}`;
        return setError(t3(e3.code === "bdvb_rate_limited" ? "rate_limited" : t3(k3) !== k3 ? k3 : "network_error"));
      }
      return res.status === "confirmed" ? onBooked(res.ref) : setStatus("unavailable");
    }
    let consent = parts("consent").map((p3, i3) => {
      if (typeof p3 == "string") return p3;
      let url = p3.key === "terms" ? config2.links.terms_url : p3.key === "privacy" ? config2.links.privacy_url : "";
      return url ? /* @__PURE__ */ a3("a", { href: url, target: "_blank", rel: "noopener", children: t3(p3.key) }, i3) : t3(p3.key);
    }), hours = config2.cancelHours || 0, notice = hours >= 48 && hours % 24 === 0 ? t3("notice_days", { n: hours / 24 }) : t3("notice_hours", { n: hours }), busy = status === "paying" || status === "confirming";
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", tabIndex: -1, ref: headingRef, children: t3("review_title") }),
      hold,
      /* @__PURE__ */ a3(OrderSummary, { service, clinic, held, addons, sum, currency: config2.currency, isMobile }),
      credit && /* @__PURE__ */ a3(Lazy, { name: "Credits", urls: config2.steps, api, config: config2, service, details, buildPayload, ...credit, onChange: (x2, q2) => (setExtra(x2), setQuote(q2), onQuote?.(q2)) }),
      canFull && !quote && status !== "unavailable" && /* @__PURE__ */ a3(Lazy, { name: "PayChoice", urls: config2.steps, full, deposit, total: deposit.total, currency: config2.currency, onChange: setFull }),
      !1,
      status === "unavailable" ? /* @__PURE__ */ a3(Alert, { tone: "warning", children: t3("pay_unavailable", { phone: config2.phone }) }) : /* @__PURE__ */ a3($, { children: [
        !1,
        !1,
        !1,
        error && /* @__PURE__ */ a3(Alert, { tone: "danger", children: error }),
        status === "confirming" && /* @__PURE__ */ a3(Alert, { children: t3("confirming") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-paynotes", children: [
          hours > 0 && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: t3("cancel_policy", { notice }) }),
          !1,
          /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: consent })
        ] }),
        /* @__PURE__ */ a3("div", { class: isMobile ? "bdvb-sticky" : "bdvb-navbar", children: [
          onBack && /* @__PURE__ */ a3(BackButton, { onClick: onBack }),
          /* @__PURE__ */ a3(Button, { class: "bdvb-btn--cta bdvb-btn--pay", onClick: pay, loading: busy, disabled: busy || status === "loading", children: busy ? t3("paying") : needsCard ? /* @__PURE__ */ a3(Next, { children: t3("pay_button", { amount: money(sum.now, config2.currency) }) }) : /* @__PURE__ */ a3(Next, { children: t3("book_button") }) })
        ] })
      ] }),
      status === "unavailable" && onBack && /* @__PURE__ */ a3("div", { class: isMobile ? "bdvb-sticky" : "bdvb-navbar", children: /* @__PURE__ */ a3(BackButton, { onClick: onBack }) })
    ] });
  }
  function creditKinds(service, config2) {
    let codeFlow = !service.plan && (!!service.gate?.credit || !!service.has_plan || (config2.services.plans || []).some((p3) => p3.services.includes(service.slug))), cash = !!config2.checkout?.cash, vouchers = !!config2.services.vouchers || cash;
    return codeFlow || vouchers ? { codeFlow, vouchers, cash } : null;
  }
  function OrderSummary({ service, clinic, held, addons, sum, currency, isMobile }) {
    return /* @__PURE__ */ a3("details", { class: "bdvb-ordersum", open: !isMobile, children: [
      /* @__PURE__ */ a3("summary", { class: "bdvb-ordersum__bar", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-ordersum__what", children: [
          /* @__PURE__ */ a3("strong", { children: service.name }),
          /* @__PURE__ */ a3("span", { children: [
            dayLabel(held.date),
            ", ",
            held.time,
            " \xB7 ",
            clinic.name
          ] })
        ] }),
        /* @__PURE__ */ a3("strong", { class: "bdvb-ordersum__total", children: money(sum.total - (sum.credit || 0), currency) }),
        /* @__PURE__ */ a3(Icon, { name: "down" })
      ] }),
      /* @__PURE__ */ a3("dl", { class: "bdvb-summary", children: [
        /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: t3("summary_service") }),
          /* @__PURE__ */ a3("dd", { children: [
            service.name,
            " ",
            /* @__PURE__ */ a3("span", { class: "bdvb-muted", children: price(service.price_pence, currency) })
          ] })
        ] }),
        /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: t3("summary_clinic") }),
          /* @__PURE__ */ a3("dd", { children: [
            clinic.name,
            /* @__PURE__ */ a3("span", { class: "bdvb-block-text bdvb-muted", children: [
              clinic.address,
              clinic.postcode ? `, ${clinic.postcode}` : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: t3("summary_when") }),
          /* @__PURE__ */ a3("dd", { children: [
            dayLabel(held.date),
            ", ",
            held.time
          ] })
        ] }),
        addons.length > 0 && /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: t3("summary_addons") }),
          /* @__PURE__ */ a3("dd", { children: addons.map((a4) => /* @__PURE__ */ a3("span", { class: "bdvb-block-text", children: [
            a4.name,
            " ",
            a4.price_display,
            " ",
            /* @__PURE__ */ a3("span", { class: "bdvb-muted", children: [
              "(",
              a4.pay_online ? t3("pay_now") : t3("pay_in_clinic"),
              ")"
            ] })
          ] }, a4.slug)) })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-summary__total", children: [
          /* @__PURE__ */ a3("dt", { children: t3("summary_total") }),
          /* @__PURE__ */ a3("dd", { children: money(sum.total, currency) })
        ] }),
        sum.credit > 0 && /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: t3("credit_label") }),
          /* @__PURE__ */ a3("dd", { children: [
            "\u2212",
            money(sum.credit, currency)
          ] })
        ] }),
        sum.now > 0 && /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: t3("summary_pay_now") }),
          /* @__PURE__ */ a3("dd", { children: money(sum.now, currency) })
        ] }),
        sum.clinic > 0 && /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("dt", { children: t3("summary_pay_clinic") }),
          /* @__PURE__ */ a3("dd", { children: money(sum.clinic, currency) })
        ] })
      ] })
    ] });
  }

  // assets/src/widget/lib/calendar.js
  var stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  function googleUrl({ title, start, end, location: location2, details }) {
    return `https://calendar.google.com/calendar/render?${new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${stamp(start)}/${stamp(end)}`, location: location2, details })}`;
  }
  function outlookUrl({ title, start, end, location: location2, details }) {
    return `https://outlook.live.com/calendar/0/deeplink/compose?${new URLSearchParams({
      path: "/calendar/action/compose",
      rru: "addevent",
      subject: title,
      startdt: new Date(start).toISOString(),
      enddt: new Date(end).toISOString(),
      location: location2,
      body: details
    })}`;
  }
  var esc = (s3) => String(s3 || "").replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
  function ics({ uid, title, start, end, location: location2, details, now = (/* @__PURE__ */ new Date()).toISOString() }) {
    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Slotly//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${uid}`,
      `DTSTAMP:${stamp(now)}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      `SUMMARY:${esc(title)}`,
      `LOCATION:${esc(location2)}`,
      `DESCRIPTION:${esc(details)}`,
      "END:VEVENT",
      "END:VCALENDAR",
      ""
    ].join(`\r
`);
  }
  function mapUrl(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  // assets/src/widget/components/Confirmation.jsx
  var POLL_MS = 1500, MAX_WAIT_MS = 2e4, FIRED_KEY = "bdvb_purchased";
  function Confirmation({ refCode, load, config: config2, headingRef, next }) {
    let [booking, setBooking] = d2(null), [slow, setSlow] = d2(!1), started = T2(Date.now());
    A2(() => {
      let alive = !0, timer, poll = async () => {
        try {
          let b2 = await load();
          if (!alive || (setBooking(b2), b2.status === "confirmed")) return;
        } catch {
        }
        if (Date.now() - started.current > MAX_WAIT_MS) {
          alive && setSlow(!0);
          return;
        }
        timer = setTimeout(poll, POLL_MS);
      };
      return poll(), () => {
        alive = !1, clearTimeout(timer);
      };
    }, [refCode]);
    let confirmed = booking?.status === "confirmed";
    if (A2(() => {
      if (!confirmed) return;
      let fired = [];
      try {
        fired = JSON.parse(local.get(FIRED_KEY) || "[]");
      } catch {
        fired = [];
      }
      if (fired.includes(booking.ref)) return;
      local.set(FIRED_KEY, JSON.stringify([...fired.slice(-20), booking.ref]));
      let value = booking.total_pence / 100, facts = { service: booking.service?.slug, service_name: booking.service?.name, clinic: booking.clinic?.slug, clinic_name: booking.clinic?.name, value, currency: booking.currency, transaction_id: booking.ref };
      try {
        window.slotlyBooking = { ref: booking.ref, value, currency: booking.currency, service: facts.service, service_name: facts.service_name, clinic: facts.clinic, clinic_name: facts.clinic_name, date: booking.date, time: booking.time };
      } catch {
      }
      try {
        window.dispatchEvent(new CustomEvent("slotly:booked", { detail: window.slotlyBooking }));
      } catch {
      }
    }, [confirmed]), A2(() => {
      (confirmed || slow) && setTimeout(() => headingRef.current?.focus(), 0);
    }, [confirmed, slow]), !booking || !confirmed && !slow)
      return /* @__PURE__ */ a3("section", { children: [
        /* @__PURE__ */ a3("p", { role: "status", children: t3("confirming") }),
        /* @__PURE__ */ a3(Loading, { lines: 3 })
      ] });
    let location2 = [booking.clinic?.name, booking.clinic?.address, booking.clinic?.postcode].filter(Boolean).join(", "), event = {
      uid: `${booking.ref}@${window.location.host}`,
      title: booking.service?.name || "",
      start: booking.start,
      end: booking.end,
      location: location2,
      details: `${t3("booked_ref")}: ${booking.ref}`
    }, downloadIcs = () => {
      let blob = new Blob([ics(event)], { type: "text/calendar;charset=utf-8" }), a4 = document.createElement("a");
      a4.href = URL.createObjectURL(blob), a4.download = `booking-${booking.ref}.ics`, document.body.appendChild(a4), a4.click(), setTimeout(() => {
        URL.revokeObjectURL(a4.href), a4.remove();
      }, 0);
    }, when = /* @__PURE__ */ new Date(`${booking.date}T12:00:00Z`), part = (o4) => new Intl.DateTimeFormat("en-GB", { ...o4, timeZone: "UTC" }).format(when);
    return /* @__PURE__ */ a3("section", { class: "bdvb-done", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-done__hero", children: [
        confirmed ? /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("div", { class: "bdvb-done__tick", "aria-hidden": "true", children: /* @__PURE__ */ a3(Tick, {}) }),
          /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", tabIndex: -1, ref: headingRef, children: booking.patient?.first ? t3("booked_title_name", { name: booking.patient.first }) : t3("booked_title") }),
          booking.email_masked && /* @__PURE__ */ a3("p", { class: "bdvb-done__sub", children: t3("booked_email", { email: booking.email_masked }) })
        ] }) : /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", tabIndex: -1, ref: headingRef, children: t3("confirming") }),
          /* @__PURE__ */ a3(Alert, { children: t3("confirm_slow") })
        ] }),
        /* @__PURE__ */ a3("p", { class: "bdvb-done__ref", children: [
          t3("booked_ref"),
          " ",
          /* @__PURE__ */ a3("strong", { children: booking.ref })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-ticket", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-ticket__date", "aria-hidden": "true", children: [
          /* @__PURE__ */ a3("span", { children: part({ weekday: "short" }) }),
          /* @__PURE__ */ a3("strong", { children: part({ day: "numeric" }) }),
          /* @__PURE__ */ a3("span", { children: part({ month: "short" }) })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-ticket__body", children: [
          /* @__PURE__ */ a3("p", { class: "bdvb-ticket__time", children: [
            dayLabel(booking.date, { weekday: "long" }),
            ", ",
            booking.time
          ] }),
          /* @__PURE__ */ a3("p", { class: "bdvb-ticket__what", children: [
            booking.service?.name,
            booking.person?.name && ` \xB7 ${t3("person_with")} ${booking.person.name}`
          ] }),
          /* @__PURE__ */ a3("p", { class: "bdvb-ticket__where", children: [
            /* @__PURE__ */ a3("strong", { children: booking.clinic?.name }),
            /* @__PURE__ */ a3("span", { children: [
              booking.clinic?.address,
              booking.clinic?.postcode ? `, ${booking.clinic.postcode}` : ""
            ] })
          ] }),
          /* @__PURE__ */ a3("a", { class: "bdvb-link", href: booking.clinic?.directions || mapUrl([booking.clinic?.address, booking.clinic?.postcode].filter(Boolean).join(", ") || location2), target: "_blank", rel: "noopener", children: [
            t3("directions"),
            " \u203A"
          ] })
        ] }),
        (booking.paid_pence > 0 || booking.clinic_pence > 0 || booking.credit_pence > 0) && /* @__PURE__ */ a3("dl", { class: "bdvb-ticket__money", children: [
          booking.credit_pence > 0 && /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("credit_label") }),
            /* @__PURE__ */ a3("dd", { children: money(booking.credit_pence, booking.currency) })
          ] }),
          booking.paid_pence > 0 && /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("paid_label") }),
            /* @__PURE__ */ a3("dd", { children: money(booking.paid_pence, booking.currency) })
          ] }),
          booking.clinic_pence > 0 && /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: t3("collect_label") }),
            /* @__PURE__ */ a3("dd", { children: money(booking.clinic_pence, booking.currency) })
          ] })
        ] })
      ] }),
      booking.patient && /* @__PURE__ */ a3("div", { class: "bdvb-done__who", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-done__avatar", "aria-hidden": "true", children: booking.patient.name.split(" ").map((w3) => w3[0]).slice(0, 2).join("") }),
        /* @__PURE__ */ a3("span", { class: "bdvb-done__whotext", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: t3("booked_for") }),
          /* @__PURE__ */ a3("strong", { children: booking.patient.name }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [booking.email_masked, booking.patient.phone].filter(Boolean).join(" \xB7 ") })
        ] })
      ] }),
      next,
      booking.manage_url && /* @__PURE__ */ a3("a", { class: `bdvb-btn ${next ? "bdvb-btn--secondary" : "bdvb-btn--primary bdvb-btn--cta"} bdvb-done__manage`, href: booking.manage_url, children: /* @__PURE__ */ a3("span", { class: "bdvb-btn__label", children: t3("manage_my_booking") }) }),
      /* @__PURE__ */ a3("div", { class: "bdvb-done__block", children: [
        /* @__PURE__ */ a3("h3", { class: "bdvb-label-lg", children: t3("add_calendar") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-cal", children: [
          /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--secondary", href: googleUrl(event), target: "_blank", rel: "noopener", children: t3("cal_google") }),
          /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-btn bdvb-btn--secondary", onClick: downloadIcs, children: t3("cal_ics") }),
          /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--secondary", href: outlookUrl(event), target: "_blank", rel: "noopener", children: t3("cal_outlook") })
        ] })
      ] }),
      booking.service?.what_to_bring && /* @__PURE__ */ a3("div", { class: "bdvb-done__block bdvb-done__bring", children: [
        /* @__PURE__ */ a3("h3", { class: "bdvb-label-lg", children: t3("what_to_bring") }),
        /* @__PURE__ */ a3("p", { children: booking.service.what_to_bring })
      ] }),
      config2.phone && /* @__PURE__ */ a3("p", { class: "bdvb-footnote", children: t3("change_booking", { phone: config2.phone }) })
    ] });
  }

  // assets/src/widget/components/HoldTimer.jsx
  function HoldTimer({ held, remaining, renewed }) {
    if (!held || remaining === null || remaining > 180 && !renewed) return null;
    let total = held.seconds || 600, p3 = Math.max(0, Math.min(100, Math.round(remaining / total * 100))), low = remaining <= 60 && !renewed;
    return /* @__PURE__ */ a3("div", { class: `bdvb-holdchip${low ? " is-low" : ""}${renewed ? " is-renewed" : ""}`, role: "timer", "aria-live": "off", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-holdchip__ring", style: `--p:${p3}`, "aria-hidden": "true", children: /* @__PURE__ */ a3("span", { children: /* @__PURE__ */ a3(Icon, { name: renewed ? "tick" : "clock" }) }) }),
      /* @__PURE__ */ a3("span", { class: "bdvb-holdchip__text", children: [
        /* @__PURE__ */ a3("strong", { children: t3("hold_yours", { time: held.time }) }),
        /* @__PURE__ */ a3("span", { children: t3(renewed ? "hold_expired" : "hold_left", { remaining: countdown(remaining) }) })
      ] })
    ] });
  }

  // assets/src/widget/components/Summary.jsx
  var days = (h3) => h3 >= 48 && h3 % 24 === 0 ? t3("n_days", { n: h3 / 24 }) : t3("n_hours", { n: h3 });
  function Summary({ service, person, clinic, held, form, details, config: config2, step, compact, onContinue, onChangeService, quote }) {
    let [open, setOpen] = d2(!1);
    if (!service && compact) return null;
    let ticks = (config2.trust || []).length > 0 && /* @__PURE__ */ a3("ul", { class: "bdvb-sum__ticks", children: config2.trust.map((x2) => /* @__PURE__ */ a3("li", { children: [
      /* @__PURE__ */ a3(Icon, { name: "tick" }),
      x2
    ] }, x2)) });
    if (!service)
      return /* @__PURE__ */ a3("aside", { class: "bdvb-sum", "aria-label": t3("sum_title"), "data-step": step, children: [
        /* @__PURE__ */ a3("h2", { class: "bdvb-sum__title", children: t3("sum_title") }),
        person && /* @__PURE__ */ a3("div", { class: "bdvb-sum__item", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-sum__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "user" }) }),
          /* @__PURE__ */ a3("span", { class: "bdvb-sum__text", children: [
            /* @__PURE__ */ a3("strong", { children: person.name }),
            person.title && /* @__PURE__ */ a3("span", { children: person.title })
          ] })
        ] }),
        [["bag", "sum_service_empty"], ["pin", "sum_clinic_empty"], ["clock", "sum_time_empty"]].map(([icon, key]) => /* @__PURE__ */ a3("div", { class: "bdvb-sum__item is-empty", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-sum__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: icon }) }),
          /* @__PURE__ */ a3("span", { class: "bdvb-sum__text", children: /* @__PURE__ */ a3("strong", { children: t3(key) }) })
        ] }, key)),
        ticks
      ] });
    let sum = { ...totals(service, form?.addons || [], details.addons || []), ...step === "review" && quote && { now: quote.now, clinic: quote.clinic, credit: quote.credit_pence } }, chosen = (form?.addons || []).filter((a4) => (details.addons || []).includes(a4.slug)), rows = /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-sum__item", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "bag" }) }),
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__text", children: [
          /* @__PURE__ */ a3("strong", { children: service.name }),
          /* @__PURE__ */ a3("span", { children: [service.option_name !== t3("minutes", { n: service.duration_min }) && service.option_name, t3("minutes", { n: service.duration_min })].filter(Boolean).join(" \xB7 ") })
        ] }),
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__price", children: [
          price(service.price_pence, config2.currency),
          onChangeService && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-sum__change", onClick: onChangeService, children: t3("change") })
        ] })
      ] }),
      chosen.map((a4) => /* @__PURE__ */ a3("div", { class: "bdvb-sum__item bdvb-sum__item--sub", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__icon", "aria-hidden": "true" }),
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__text", children: /* @__PURE__ */ a3("span", { children: a4.name }) }),
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__price", children: money(a4.price_pence, config2.currency) })
      ] }, a4.slug)),
      person && /* @__PURE__ */ a3("div", { class: "bdvb-sum__item", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "user" }) }),
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__text", children: [
          /* @__PURE__ */ a3("strong", { children: person.name }),
          person.title && /* @__PURE__ */ a3("span", { children: person.title })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: `bdvb-sum__item ${clinic ? "" : "is-empty"}`, children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "pin" }) }),
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__text", children: [
          /* @__PURE__ */ a3("strong", { children: clinic ? clinic.name : t3("sum_clinic_empty") }),
          clinic && /* @__PURE__ */ a3("span", { children: clinic.postcode })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: `bdvb-sum__item ${held ? "" : "is-empty"}`, children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "clock" }) }),
        /* @__PURE__ */ a3("span", { class: "bdvb-sum__text", children: [
          /* @__PURE__ */ a3("strong", { children: held ? `${dayLabel(held.date, { weekday: "long" })}` : t3("sum_time_empty") }),
          held && /* @__PURE__ */ a3("span", { children: held.time })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-sum__pay", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-sum__total", children: [
          /* @__PURE__ */ a3("span", { children: t3("sum_total") }),
          /* @__PURE__ */ a3("strong", { children: money(sum.total, config2.currency) })
        ] }),
        sum.credit > 0 && /* @__PURE__ */ a3("p", { class: "bdvb-sum__split", children: `${t3("credit_label")} \u2212${money(sum.credit, config2.currency)} \xB7 ${t3("summary_pay_now")} ${money(sum.now, config2.currency)}` }),
        sum.now > 0 && sum.clinic > 0 && /* @__PURE__ */ a3("p", { class: "bdvb-sum__split", children: t3("sum_split", { now: money(sum.now, config2.currency), clinic: money(sum.clinic, config2.currency) }) })
      ] }),
      onContinue && !compact && /* @__PURE__ */ a3(Button, { class: "bdvb-btn--cta", disabled: !held, onClick: onContinue, children: held ? t3("continue") : t3("sum_time_empty") }),
      !compact && ticks,
      /* @__PURE__ */ a3("p", { class: "bdvb-trustline", children: [
        /* @__PURE__ */ a3(Icon, { name: "lock" }),
        /* @__PURE__ */ a3("span", { children: [sum.now > 0 ? t3("trust_secure_short") : "", config2.cancelHours > 0 ? t3("trust_change_short", { when: days(config2.cancelHours) }) : ""].filter(Boolean).join(" \xB7 ") })
      ] })
    ] });
    return compact ? /* @__PURE__ */ a3("div", { class: `bdvb-sumbar ${open ? "is-open" : ""}`, children: [
      /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-sumbar__head", "aria-expanded": open ? "true" : "false", onClick: () => setOpen(!open), children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sumbar__what", children: [
          /* @__PURE__ */ a3("strong", { children: service.name }),
          /* @__PURE__ */ a3("span", { children: [service.option_name, person?.name, clinic?.name, held ? `${dayLabel(held.date)}, ${held.time}` : null].filter(Boolean).join(" \xB7 ") || t3("sum_title") })
        ] }),
        /* @__PURE__ */ a3("strong", { class: "bdvb-sumbar__price", children: money(sum.total, config2.currency) }),
        /* @__PURE__ */ a3(Icon, { name: "down" })
      ] }),
      open && /* @__PURE__ */ a3("div", { class: "bdvb-sumbar__body", children: rows })
    ] }) : /* @__PURE__ */ a3("aside", { class: "bdvb-sum", "aria-label": t3("sum_title"), "data-step": step, children: [
      /* @__PURE__ */ a3("h2", { class: "bdvb-sum__title", children: t3("sum_title") }),
      rows
    ] });
  }

  // assets/src/widget/App.jsx
  var STATE_KEY = "bdvb_state", urlFor = (step) => `${window.location.pathname}${window.location.search}#${step}`, COOKIE = "bdvb_clinic", EMPTY_DETAILS = { first_name: "", last_name: "", phone: "", email: "", answers: {}, addons: [] };
  function useMedia(query) {
    let get = () => typeof window.matchMedia == "function" && window.matchMedia(query).matches, [match, setMatch] = d2(get);
    return A2(() => {
      if (typeof window.matchMedia != "function") return;
      let mq = window.matchMedia(query), on = () => setMatch(mq.matches);
      return mq.addEventListener("change", on), () => mq.removeEventListener("change", on);
    }, [query]), match;
  }
  function todayIn(timezone) {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(/* @__PURE__ */ new Date());
    } catch {
      return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    }
  }
  function App({ config: config2, attrs, env = {} }) {
    let api = w2(() => env.api || createApi(config2.restUrl, session), []), isMobile = useMedia("(max-width: 767px)"), today = todayIn(config2.timezone), mem = !!env.memory, search = mem ? "" : window.location.search, params = new URLSearchParams(search), rule = !attrs.service && !attrs.category ? (config2.pageRules || []).find((r3) => r3.match && window.location.pathname.toLowerCase().includes(r3.match)) : null, onlyCategory = attrs.category || rule?.category || "", style = w2(() => styleOf({ ...attrs, service: attrs.service || rule?.service || "" }), []), steps = w2(() => stepsFor(style), []), STEP_N = (x2) => stepNumber(steps, ["gate", "plan", "gift"].includes(x2) ? "service" : x2), allServices = config2.services.services, services = onlyCategory && allServices.some((s3) => s3.category === onlyCategory) ? allServices.filter((s3) => s3.category === onlyCategory) : allServices, categories = config2.services.categories.filter((c3) => services.some((s3) => s3.category === c3.slug)), serviceBy = (slug) => services.find((s3) => s3.slug === slug || String(s3.id) === String(slug)), wantedPlan = attrs.plan || params.get("plan") || "", allPlans = [...config2.services.plans || [], ...attrs.link_plan && attrs.link_plan.slug === wantedPlan ? [attrs.link_plan] : []], linkedPlan = allPlans.find((x2) => x2.slug === wantedPlan) || null, saved = w2(() => {
      try {
        return JSON.parse(session.get(STATE_KEY) || "null") || {};
      } catch {
        return {};
      }
    }, []), lockedService = serviceBy(attrs.service)?.slug || null, redirected = mem ? "" : params.get("redirect_status") || "", giftBack = !!redirected && !!session.get("bdvb_gift"), payFailed = redirected === "failed" && !giftBack && !!session.get("bdvb_pending"), [hashStep] = d2(() => mem ? "" : payFailed ? "review" : ["person", "service", "time", "details", "review", "done"].includes(window.location.hash.slice(1)) ? window.location.hash.slice(1) : ""), resuming = !!hashStep && hashStep !== "service" && hashStep !== steps[0], savedHold = resuming && saved.held && saved.held.receivedAt + saved.held.seconds * 1e3 > Date.now() + 5e3 ? saved.held : null, initialService = lockedService || serviceBy(params.get("service") || "")?.slug || serviceBy(rule?.service || "")?.slug || (resuming ? serviceBy(saved.service || "")?.slug : null) || (linkedPlan ? serviceBy(linkedPlan.services[0])?.slug : null) || (services.length === 1 ? services[0].slug : null), attribution = w2(
      () => capture({ ...pageNow(), ...mem ? { search } : {}, storage: local }),
      []
    ), cameFrom = (() => {
      try {
        let r3 = new URL(document.referrer);
        return r3.host === window.location.host ? r3.pathname : "";
      } catch {
        return "";
      }
    })(), requested = w2(
      () => resolveClinic({
        attr: attrs.clinic,
        search,
        cookie: getCookie(COOKIE),
        rules: config2.autoClinic,
        clinics: config2.clinics,
        pages: mem ? [] : [window.location.pathname, cameFrom, attribution.landing]
      }),
      []
    );
    w2(() => {
      let source = attribution.gclid || attribution.gbraid || attribution.wbraid ? "Google Ads" : attribution.utm_source || attribution.referrer || "Direct";
      bootTags(config2.tags, config2.ads).direct;
    }, []);
    let resumeToken = params.get("bdvb_resume"), resumeStart = T2(null), resumeClinic = T2(null), returnedRef = redirected && !giftBack && !payFailed || hashStep === "done" ? session.get("bdvb_pending") : null, initialPerson = style.person === "required" ? hashStep && saved.person ? saved.person : null : resuming && saved.person || "any", firstStep2 = () => {
      if (returnedRef) return "done";
      if (config2.services.vouchers && (giftBack || attrs.gift || params.get("gift"))) return "gift";
      if (hashStep === "person" && steps.includes("person")) return "person";
      let open = firstStep(steps, { service: initialService, person: initialPerson });
      return open !== "time" ? open : (hashStep === "details" || hashStep === "review") && savedHold && savedHold.service === initialService ? hashStep : hashStep === "service" && !lockedService ? "service" : "time";
    }, [step, setStep] = d2(firstStep2), [bookingRef, setBookingRef] = d2(returnedRef), doneRef = T2(!!returnedRef), [serviceSlug, setServiceSlug] = d2(initialService), [optionSlug, setOptionSlug] = d2(resuming && saved.option || null), [personSlug, setPersonSlug] = d2(initialPerson), [personInfo, setPersonInfo] = d2(initialPerson && initialPerson !== "any" && saved.personInfo || null), [people, setPeople] = d2({ status: "idle", list: [], any: null, key: "" }), [withOpen, setWithOpen] = d2(!1), [clinicSlug, setClinicSlug] = d2(savedHold ? savedHold.clinic : null), [clinics, setClinics] = d2({ status: "idle", list: [] }), [slots, setSlots] = d2({ status: "idle", data: null }), [more, setMore] = d2({ loading: !1, done: !1 }), [date, setDate] = d2(null), [held, setHeld] = d2(savedHold), [remaining, setRemaining] = d2(null), [holding, setHolding] = d2(null), [alternatives, setAlternatives] = d2([]), [banner, setBanner] = d2(() => payFailed ? { tone: "warning", text: t3(savedHold ? "pay_not_completed" : "pay_cancelled") } : null), [renewedAt, setRenewedAt] = d2(0), [notice, setNotice] = d2(""), [autoPicked, setAutoPicked] = d2(""), [userLoc, setUserLoc] = d2(null), [locating, setLocating] = d2(!1), [locError, setLocError] = d2(!1), [details, setDetails] = d2({ ...EMPTY_DETAILS, ...saved.details || {} }), [form, setForm] = d2({ status: "idle", data: null }), [live, setLive] = d2(""), [reload, setReload] = d2(0), [gate, setGate] = d2(resuming && saved.gate || {}), [gateFor, setGateFor] = d2(null), [minStart, setMinStart] = d2(null), [payQuote, setPayQuote] = d2(null), [plans, setPlans] = d2(() => {
      let p3 = linkedPlan;
      return resuming && saved.plans || (p3 ? { [p3.services[0]]: p3.slug } : {});
    }), headingRef = T2(null), firstRender = T2(!0), leadSig = T2(""), base = withOption(serviceBy(serviceSlug), optionSlug), planList = allPlans.filter((x2) => x2.services.includes(serviceSlug)), plan = planList.find((x2) => x2.slug === plans[serviceSlug]), service = plan ? { ...base, name: plan.name, price_pence: plan.price_pence, deposit_pence: 0, pay_mode: "full", plan: plan.slug } : base, gated = !!service?.gate && !gate[serviceSlug], planAsk = (slug) => allPlans.some((x2) => x2.services.includes(slug)) && !(slug in plans), findAny = (slug) => allServices.find((x2) => x2.slug === slug), clinic = clinics.list.find((c3) => c3.slug === clinicSlug) || null, pick = { option: service?.option || "", clinician: personSlug && personSlug !== "any" ? personSlug : "" }, pickKey = `${pick.option}|${pick.clinician}`, listServices = style.flow === "team" ? servicesFor(services, personInfo) : services, listCategories = listServices === services ? categories : categories.filter((c3) => listServices.some((s3) => s3.category === c3.slug));
    A2(() => env.ready?.({ fill: (d3) => setDetails((x2) => ({ ...x2, ...d3 })) }), []), A2(() => env.onStep?.(step), [step]), A2(() => void 0, []), A2(() => {
      `${step}`, STEP_N(step);
    }, [step]), A2(() => {
      if (!resumeToken) return;
      let clean = new URL(window.location.href);
      clean.searchParams.delete("bdvb_resume"), clean.searchParams.delete("bdvb_via"), history.replaceState(history.state, "", clean.toString()), api.resume(resumeToken, params.get("bdvb_via") || "").then((r3) => {
        setDetails((d3) => ({ ...d3, first_name: r3.first_name || d3.first_name, last_name: r3.last_name || d3.last_name, email: r3.email || d3.email, phone: r3.phone || d3.phone, phone_nat: r3.phone ? void 0 : d3.phone_nat, phone_cc: r3.phone ? void 0 : d3.phone_cc })), resumeStart.current = r3.start, r3.clinic && (setClinicSlug(null), resumeClinic.current = r3.clinic), r3.service && serviceBy(r3.service) && (setServiceSlug(r3.service), setStep(steps.includes("person") && !personSlug ? "person" : "time"));
      }).catch(() => setBanner({ tone: "info", text: t3("resume_expired") }));
    }, []), A2(() => {
      if (mem) return;
      if (redirected) {
        let clean = new URL(window.location.href);
        ["payment_intent", "payment_intent_client_secret", "redirect_status"].forEach((k3) => clean.searchParams.delete(k3)), clean.hash = returnedRef ? "done" : step, history.replaceState({ ...history.state || {}, bdvb: returnedRef ? "done" : step }, "", clean.toString());
      } else history.replaceState({ ...history.state || {}, bdvb: step }, "", urlFor(step));
      let onPop = (e3) => {
        if (doneRef.current) {
          history.pushState({ ...history.state || {}, bdvb: "done" }, "", urlFor("done"));
          return;
        }
        let target = e3.state?.bdvb;
        target && setStep(target);
      };
      return window.addEventListener("popstate", onPop), () => window.removeEventListener("popstate", onPop);
    }, []);
    let goThanks = !1, [thanksFailed, setThanksFailed] = d2(!1);
    A2(() => {
      if (step !== "done" || !bookingRef || !goThanks || thanksFailed) return;
      let alive = !0, shown = Date.now();
      return api.status(bookingRef).then((d3) => {
        if (alive) {
          if (!d3.thanks_url) return setThanksFailed(!0);
          session.remove("bdvb_pending"), setTimeout(() => window.location.replace(d3.thanks_url), Math.max(0, 1300 - (Date.now() - shown)));
        }
      }).catch(() => alive && setThanksFailed(!0)), () => {
        alive = !1;
      };
    }, [step, bookingRef]), A2(() => {
      step !== "done" && ((step === "details" || step === "review") && !held && setStep(serviceSlug ? "time" : "service"), step === "time" && !serviceSlug && setStep("service"), step === "time" && !personSlug && setStep("person"), step === "time" && gated ? setStep("gate") : step === "time" && planAsk(serviceSlug) && setStep("plan"));
    }, [step, held, serviceSlug, personSlug, gated, plans]), A2(() => {
      if (firstRender.current) {
        firstRender.current = !1;
        return;
      }
      if (step === "done") return;
      let titles = { person: "person_title", service: "service_title", gate: "progress_service", plan: "plan_title", gift: "gift_title", time: "time_title", details: "details_title", review: "review_title" }, n2 = STEP_N(step);
      setLive(t3("step_announce", { n: n2, total: steps.length, title: t3(titles[step]) })), setTimeout(() => headingRef.current?.focus(), 0);
    }, [step]);
    let stickyShown = isMobile && (step === "details" || step === "time" || step === "review");
    A2(() => {
      if (!stickyShown) return;
      let root = document.documentElement, before = root.style.scrollPaddingBottom;
      root.style.scrollPaddingBottom = "96px";
      let drop = liftFloaters();
      return () => {
        root.style.scrollPaddingBottom = before, drop();
      };
    }, [stickyShown]);
    let leaveSave = T2(null);
    leaveSave.current = () => {
      doneRef.current || step === "service" || step === "person" || step === "done" || void 0;
    }, A2(() => {
      let onHide = () => document.visibilityState === "hidden" && leaveSave.current?.(), onLeave = () => leaveSave.current?.();
      return document.addEventListener("visibilitychange", onHide), window.addEventListener("pagehide", onLeave), () => {
        document.removeEventListener("visibilitychange", onHide), window.removeEventListener("pagehide", onLeave);
      };
    }, []), A2(() => {
      session.set(STATE_KEY, JSON.stringify({ service: serviceSlug, option: optionSlug, person: personSlug, personInfo, clinic: clinicSlug, details, held, gate, plans }));
    }, [serviceSlug, optionSlug, personSlug, personInfo, clinicSlug, details, held, gate, plans]);
    let serviceFirst = lockedService || steps.indexOf("service") < steps.indexOf("person"), peopleKey = step === "person" ? `${serviceFirst && serviceSlug || ""}|${serviceFirst ? pick.option : ""}|` : style.person === "chip" && step === "time" && withOpen ? `${serviceSlug}|${pick.option}|${clinicSlug || ""}` : "";
    A2(() => {
      if (!peopleKey || people.key === peopleKey) return;
      let alive = !0, [svc, option, at] = peopleKey.split("|");
      return setPeople({ status: "loading", list: [], any: null, key: peopleKey }), api.people(svc, { option, clinic: at }).then((d3) => alive && setPeople({ status: "ok", list: d3.people || [], any: d3.any || null, key: peopleKey })).catch(() => alive && setPeople({ status: "error", list: [], any: null, key: peopleKey })), () => {
        alive = !1;
      };
    }, [peopleKey, reload]), A2(() => {
      if (!serviceSlug) return;
      let alive = !0;
      return setClinics({ status: "loading", list: [] }), api.clinics(serviceSlug, pick).then((d3) => {
        if (!alive) return;
        let list = d3.clinics || [];
        if (setClinics({ status: "ok", list }), setNotice(""), list.find((c3) => c3.slug === clinicSlug)) return;
        let want = resumeClinic.current || (resuming ? saved.clinic : null) || requested?.slug;
        if (want && list.some((c3) => c3.slug === want)) return setClinicSlug(want);
        if (want) {
          let from = config2.clinics.find((c3) => c3.slug === want), near2 = from && nearest(list, from), pick3 = near2?.item || list[0];
          if (from && pick3)
            return setNotice(
              near2 ? t3("clinic_not_offered_miles", { clinic: from.name, service: serviceBy(serviceSlug).name, nearest: pick3.name, miles: roundMiles(near2.miles) }) : t3("clinic_not_offered", { clinic: from.name, service: serviceBy(serviceSlug).name, nearest: pick3.name })
            ), setClinicSlug(pick3.slug);
        }
        let withTimes = list.filter((c3) => c3.next_available), near = userLoc ? nearest(withTimes, userLoc) : null, pick2 = near?.item || (list.length === 1 ? list[0] : null);
        setAutoPicked(near ? "nearest" : ""), setClinicSlug(pick2 ? pick2.slug : null);
      }).catch(() => alive && setClinics({ status: "error", list: [] })), () => {
        alive = !1;
      };
    }, [serviceSlug, pickKey, reload]), A2(() => {
      if (!userLoc || clinics.status !== "ok") return;
      let near = nearest(clinics.list.filter((c3) => c3.next_available), userLoc);
      near && near.item.slug !== clinicSlug ? (setAutoPicked("nearest"), selectClinic(near.item.slug)) : near && setAutoPicked("nearest");
    }, [userLoc]), A2(() => {
      if (!serviceSlug || !clinicSlug) return;
      let alive = !0;
      return setSlots({ status: "loading", data: null }), setMore({ loading: !1, done: !1 }), api.slots(serviceSlug, clinicSlug, today, addDays(today, 30), pick).then((d3) => {
        if (alive && (d3 = after(d3), setSlots({ status: "ok", data: d3 }), setDate((current) => d3.days.some((x2) => x2.date === current && x2.available) ? current : firstAvailableDate(d3.days)), resumeStart.current)) {
          let want = resumeStart.current;
          resumeStart.current = null;
          let slot = d3.days.flatMap((x2) => x2.slots).find((x2) => new Date(x2.start).getTime() === new Date(want).getTime());
          slot ? holdSlot(slot) : setBanner({ tone: "info", text: t3("resume_slot_gone") });
        }
      }).catch(() => alive && setSlots({ status: "error", data: null })), () => {
        alive = !1;
      };
    }, [serviceSlug, clinicSlug, pickKey, reload, minStart]);
    let after = (d3) => minStart ? { ...d3, days: d3.days.map((x2) => (x2 = { ...x2, slots: x2.slots.filter((y3) => Date.parse(y3.start) >= Date.parse(minStart)) }, { ...x2, available: x2.slots.length > 0 })) } : d3;
    A2(() => {
      if (!serviceSlug || step === "service" || step === "time" || step === "person" || form.data?.service === serviceSlug) return;
      let alive = !0;
      return setForm({ status: "loading", data: null }), api.form(serviceSlug).then((d3) => alive && setForm({ status: "ok", data: { ...d3, addons: attrs.addons === "off" ? [] : (d3.addons || []).filter((a4) => !a4.minutes) } })).catch(() => alive && setForm({ status: "error", data: null })), () => {
        alive = !1;
      };
    }, [serviceSlug, step, reload]), A2(() => {
      if (!held || bookingRef) {
        setRemaining(null);
        return;
      }
      let expires = held.receivedAt + held.seconds * 1e3, tick = () => {
        let left = Math.round((expires - Date.now()) / 1e3);
        setRemaining(left), (left === 180 || left === 60) && setLive(t3("holding", { time: held.time, remaining: `${left / 60}:00` })), left <= 0 && (clearInterval(timer), rehold());
      };
      tick();
      let timer = setInterval(tick, 1e3);
      return () => clearInterval(timer);
    }, [held, bookingRef]);
    function goStep(next) {
      setStep(next), mem || history.pushState({ ...history.state || {}, bdvb: next }, "", urlFor(next));
    }
    let goBack = () => mem ? setStep(prevStep(steps, step)) : history.back();
    function releaseHold() {
      held && api.release().catch(() => {
      }), setHeld(null);
    }
    function selectService(slug, option = null) {
      let s3 = withOption(serviceBy(slug), option);
      s3.slug, s3.category, s3.price_pence / 100, config2.currency, releaseHold(), setAlternatives([]), setBanner(null), setServiceSlug(s3.slug), setOptionSlug(s3.option || null), setForm({ status: "idle", data: null }), setDetails((d3) => ({ ...d3, answers: {}, addons: [] })), setMinStart(null), goStep(s3.gate && !gate[s3.slug] ? "gate" : planAsk(s3.slug) ? "plan" : nextStep(steps, "service") || "time");
    }
    function answerGate(yes) {
      if (yes)
        return setGate((g3) => ({ ...g3, [serviceSlug]: "yes" })), goStep(planAsk(serviceSlug) ? "plan" : nextStep(steps, "service") || "time");
      setGateFor(serviceSlug), selectService(service.gate.service);
    }
    function bookAfter({ after: from, slot, clinic: at }) {
      doneRef.current = !1, session.remove("bdvb_pending"), setBookingRef(null), setHeld(null), setGate((g3) => ({ ...g3, [gateFor]: "booked" })), setServiceSlug(gateFor), setOptionSlug(null), setForm({ status: "idle", data: null }), setDetails((d3) => ({ ...d3, addons: [] })), setMinStart(from), at && setClinicSlug(at), slot && setDate(slot.date), setGateFor(null), goStep("time");
    }
    function selectOption(slug) {
      slug !== service?.option && (releaseHold(), setAlternatives([]), setBanner(null), setOptionSlug(slug));
    }
    function selectPerson(p3) {
      if (p3.slug !== personSlug && (releaseHold(), setAlternatives([]), setBanner(null)), setPersonSlug(p3.slug), setPersonInfo(p3.slug === "any" ? null : { slug: p3.slug, name: p3.name, title: p3.title, photo: p3.photo, services: p3.services }), setWithOpen(!1), step === "person") {
        if (nextStep(steps, "person") === "service") {
          let offered = p3.slug === "any" ? services : servicesFor(services, p3);
          return lockedService ? goStep("time") : offered.length === 1 ? (setServiceSlug(offered[0].slug), setOptionSlug(null), goStep("time")) : goStep("service");
        }
        goStep("time");
      }
    }
    let backFromTime = prevStep(steps, "time", lockedService ? ["service"] : []);
    function selectClinic(slug) {
      held && held.clinic !== slug && releaseHold(), setAlternatives([]), setBanner(null), setNotice(""), setClinicSlug(slug), mem || setCookie(COOKIE, slug, config2.autoClinic.cookie_days || 30);
    }
    function selectDate(d3) {
      setDate(d3);
    }
    async function holdSlot(s3, { auto = !1 } = {}) {
      setHolding(s3.start), setBanner(null);
      try {
        let h3 = { ...(await api.hold(serviceSlug, clinicSlug, s3.start, pick)).hold, clinic: clinicSlug, service: serviceSlug, pick: pickKey, receivedAt: Date.now() };
        return setHeld(h3), setAlternatives([]), setDate(h3.date), auto || (h3.date, h3.time, setLive(t3("selected_time", { time: h3.time }))), !0;
      } catch (e3) {
        return e3.code === "bdvb_slot_taken" ? (setHeld(null), setAlternatives(e3.data.alternatives || []), setBanner({ tone: "warning", text: t3("slot_taken") }), api.forget("slots?"), api.forget("clinics?"), setReload((n2) => n2 + 1)) : setBanner({ tone: "danger", text: t3(e3.code === "bdvb_rate_limited" ? "rate_limited" : "network_error") }), !1;
      } finally {
        setHolding(null);
      }
    }
    async function rehold() {
      if (!held) return;
      await holdSlot(held, { auto: !0 }) ? setRenewedAt(Date.now()) : setStep("time");
    }
    function contactPayload(stepName, h3 = held) {
      let dob = details.answers["date-of-birth"];
      return {
        step: stepName,
        service: serviceSlug,
        clinic: clinicSlug,
        start: h3?.start || "",
        first_name: details.first_name,
        last_name: details.last_name,
        email: isEmail(details.email) ? details.email.trim() : "",
        phone: toE164(details.phone, config2.country) ? details.phone : "",
        dob: dob ? dobValue(dob.d, dob.m, dob.y) : null,
        attribution
      };
    }
    function saveLead(stepName, h3, keepalive = !1) {
    }
    function useLocation() {
      if (!navigator.geolocation) return setLocError(!0);
      setLocating(!0), setLocError(!1), navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocating(!1), setUserLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        () => {
          setLocating(!1), setLocError(!0);
        },
        { timeout: 1e4, maximumAge: 6e5 }
      );
    }
    function buildPayload() {
      let answers = {};
      for (let [slug, v3] of Object.entries(details.answers))
        answers[slug] = v3 && typeof v3 == "object" && "d" in v3 ? dobValue(v3.d, v3.m, v3.y) || "" : v3;
      return {
        service: serviceSlug,
        option: pick.option,
        clinician: pick.clinician,
        clinic: clinicSlug,
        start: held.start,
        gate: gate[serviceSlug] || "",
        plan: plan?.slug || "",
        details: { first_name: details.first_name, last_name: details.last_name, phone: details.phone, email: details.email, answers, addons: details.addons },
        attribution
      };
    }
    function committed(ref) {
      setBookingRef(ref), session.set("bdvb_pending", ref);
    }
    function booked(ref) {
      doneRef.current = !0, setBookingRef(ref), session.remove(STATE_KEY), mem || history.replaceState({ ...history.state || {}, bdvb: "done" }, "", urlFor("done")), setStep("done");
    }
    function slotTakenAtPay(alts) {
      setHeld(null), setBookingRef(null), setAlternatives(alts), setBanner({ tone: "warning", text: t3("slot_taken") }), api.forget("slots?"), setReload((n2) => n2 + 1), setStep("time");
    }
    function loadMore(from) {
      more.loading || more.done || !slots.data || (setMore({ loading: !0, done: !1 }), api.slots(serviceSlug, clinicSlug, from, addDays(from, 30), pick).then((d3) => {
        let fresh = (after(d3).days || []).filter((x2) => x2.date >= from);
        setSlots((s3) => s3.data ? { ...s3, data: { ...s3.data, days: [...s3.data.days, ...fresh.filter((x2) => !s3.data.days.some((y3) => y3.date === x2.date))] } } : s3), setMore({ loading: !1, done: !fresh.length });
      }).catch(() => setMore({ loading: !1, done: !0 })));
    }
    let Pay = env.Pay || PayStep, holdBar = bookingRef ? null : /* @__PURE__ */ a3(HoldTimer, { held, remaining, renewed: renewedAt > 0 && Date.now() - renewedAt < 12e3 }), retry = () => {
      api.forget(""), setReload((n2) => n2 + 1);
    }, showSum = !!service && (step === "gate" || step === "plan" || step === "time" || step === "details" || step === "review" || step === "person") || (step === "service" || step === "person") && !isMobile, heldNow = held && held.clinic === clinicSlug && held.service === serviceSlug && (held.pick || "|") === pickKey ? held : null, summary = (compact) => /* @__PURE__ */ a3(Summary, { service, person: personInfo, clinic, held: heldNow, form: form.data, details, config: config2, step, quote: payQuote, compact, onContinue: null, onChangeService: step === "time" && !lockedService ? () => goStep("service") : null });
    return /* @__PURE__ */ a3("div", { class: `bdvb-app ${showSum ? "has-sum" : ""}`, "data-step": step, children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-sr", "aria-live": "polite", "aria-atomic": "true", children: live }),
      step !== "done" && /* @__PURE__ */ a3("header", { class: "bdvb-top", children: [
        step === "gift" ? /* @__PURE__ */ a3("span", {}) : /* @__PURE__ */ a3(Stepper, { n: STEP_N(step), labels: stepLabels(steps) }),
        /* @__PURE__ */ a3("span", { class: "bdvb-top__safe", children: [
          /* @__PURE__ */ a3(Icon, { name: "lock" }),
          /* @__PURE__ */ a3("span", { class: "bdvb-top__label", children: t3("secure_booking") }),
          config2.phone && /* @__PURE__ */ a3("a", { class: "bdvb-top__phone", href: `tel:${config2.phone.replace(/[^\d+]/g, "")}`, children: [
            /* @__PURE__ */ a3(Icon, { name: "phone" }),
            /* @__PURE__ */ a3("span", { children: config2.phone })
          ] })
        ] })
      ] }),
      showSum && isMobile && service && step !== "review" && summary(!0),
      /* @__PURE__ */ a3("div", { class: "bdvb-layout", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-main", children: [
          step === "person" && /* @__PURE__ */ a3(
            PersonStep,
            {
              people,
              value: personSlug,
              onPick: selectPerson,
              onBack: prevStep(steps, "person", lockedService ? ["service"] : []) ? () => goStep(prevStep(steps, "person")) : null,
              onRetry: retry,
              today,
              withTimes: !!people.key.split("|")[0],
              headingRef
            }
          ),
          step === "service" && /* @__PURE__ */ a3(ServiceStep, { services: listServices, categories: listCategories, popular: style.flow === "team" ? [] : (config2.services.popular || []).filter((slug) => services.some((x2) => x2.slug === slug)), currency: config2.currency, phone: config2.phone, onSelect: selectService, headingRef }),
          step === "gate" && service?.gate && /* @__PURE__ */ a3(
            Lazy,
            {
              name: "Gate",
              urls: config2.steps,
              service,
              need: findAny(service.gate.service),
              phone: config2.phone,
              currency: config2.currency,
              onYes: () => answerGate(!0),
              onNo: () => answerGate(!1),
              onBack: lockedService ? null : () => goStep("service"),
              headingRef
            }
          ),
          step === "service" && config2.services.vouchers && /* @__PURE__ */ a3(Lazy, { name: "GiftLink", urls: config2.steps, onOpen: () => goStep("gift") }),
          step === "gift" && /* @__PURE__ */ a3(Lazy, { name: "Gift", urls: config2.steps, config: config2, api, services: allServices, today, returned: giftBack ? redirected : "", onBack: () => goStep("service"), headingRef }),
          step === "plan" && service && /* @__PURE__ */ a3(
            Lazy,
            {
              name: "Plan",
              urls: config2.steps,
              service: base,
              plans: planList,
              chosen: plans[serviceSlug],
              currency: config2.currency,
              onPick: (slug) => (setPlans((x2) => ({ ...x2, [serviceSlug]: slug })), goStep(nextStep(steps, "service") || "time")),
              onBack: lockedService ? null : () => goStep("service"),
              headingRef
            }
          ),
          step === "time" && service && /* @__PURE__ */ a3(
            TimeStep,
            {
              service,
              currency: config2.currency,
              clinics: clinics.list,
              clinicsStatus: clinics.status,
              clinic,
              onClinic: selectClinic,
              notice,
              userLoc,
              locating,
              locError,
              onUseLocation: useLocation,
              slots: slots.data,
              slotsStatus: slots.status,
              date,
              onDate: selectDate,
              held: heldNow,
              holding,
              onSlot: (s3) => holdSlot(s3),
              alternatives,
              banner,
              onRetry: retry,
              onContinue: () => goStep("details"),
              onChangeService: () => goStep(backFromTime),
              canChangeService: !!backFromTime,
              backLabel: backFromTime === "service" ? t3("back_to_services") : t3("back"),
              onOption: selectOption,
              express: style.start === "times",
              people: style.person === "chip" ? { list: people, value: personSlug, person: personInfo, open: withOpen, onOpen: () => setWithOpen(!withOpen), onPick: selectPerson } : null,
              today,
              windowDays: slots.data?.days?.length || 14,
              autoPicked: clinicSlug && autoPicked ? autoPicked : "",
              ctaInSummary: showSum && !isMobile,
              onPlace: (p3) => setUserLoc(p3),
              maps: config2.maps,
              onMore: more.done ? null : loadMore,
              loadingMore: more.loading,
              onCallback: null,
              headingRef,
              isMobile
            }
          ),
          step === "details" && held && /* @__PURE__ */ a3(
            DetailsStep,
            {
              onBack: goBack,
              details,
              setDetails,
              form: form.data,
              formStatus: form.status,
              onRetry: retry,
              onContactBlur: () => void 0,
              onFirstInput: () => void 0,
              onContinue: () => {
                goStep("review");
              },
              country: config2.country,
              currency: config2.currency,
              hold: /* @__PURE__ */ a3($, { children: [
                banner && /* @__PURE__ */ a3("div", { class: `bdvb-alert bdvb-alert--${banner.tone}`, children: banner.text }),
                holdBar
              ] }),
              headingRef,
              isMobile
            }
          ),
          step === "review" && held && clinic && /* @__PURE__ */ a3(
            Pay,
            {
              onBack: goBack,
              isMobile,
              service,
              clinic,
              held,
              form: form.data,
              details,
              config: config2,
              buildPayload,
              api,
              onCommitted: committed,
              onBooked: booked,
              onSlotTaken: slotTakenAtPay,
              hold: /* @__PURE__ */ a3($, { children: [
                banner && /* @__PURE__ */ a3("div", { class: `bdvb-alert bdvb-alert--${banner.tone}`, children: banner.text }),
                holdBar
              ] }),
              headingRef,
              onQuote: setPayQuote
            }
          ),
          step === "done" && bookingRef && goThanks && !thanksFailed && /* @__PURE__ */ a3("section", { class: "bdvb-done__hero", children: [
            /* @__PURE__ */ a3("div", { class: "bdvb-done__tick", "aria-hidden": "true", children: /* @__PURE__ */ a3(Tick, {}) }),
            /* @__PURE__ */ a3("h2", { class: "bdvb-step-title", "data-wait": "1", tabIndex: -1, ref: headingRef, children: t3("booked_title") }),
            /* @__PURE__ */ a3("p", { class: "bdvb-done__sub", role: "status", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-spinner", "aria-hidden": "true" }),
              " ",
              t3("thanks_opening")
            ] })
          ] }),
          step === "done" && bookingRef && !(goThanks && !thanksFailed) && /* @__PURE__ */ a3(
            Confirmation,
            {
              refCode: bookingRef,
              load: () => api.status(bookingRef),
              config: config2,
              headingRef,
              next: gateFor && findAny(gateFor) && /* @__PURE__ */ a3(Lazy, { name: "GateNext", urls: config2.steps, service: findAny(gateFor), refCode: bookingRef, api, clinic: clinicSlug, pick: { clinician: pick.clinician }, today, onBook: bookAfter })
            }
          ),
          step === "service" && isMobile && config2.trust?.length > 0 && /* @__PURE__ */ a3("ul", { class: "bdvb-trustbar", children: config2.trust.map((x2) => /* @__PURE__ */ a3("li", { children: [
            /* @__PURE__ */ a3(Tick, {}),
            x2
          ] }, x2)) })
        ] }),
        showSum && !isMobile && summary(!1)
      ] })
    ] });
  }

  // assets/src/widget/main.jsx
  var config = window.BDVB || {};
  setStrings(config.t);
  function mountForms(root = document) {
    for (let el of root.querySelectorAll("[data-bdvb-app]:not(.is-ready)")) {
      let attrs = {};
      try {
        attrs = JSON.parse(el.getAttribute("data-bdvb-app") || "{}");
      } catch {
        attrs = {};
      }
      el.textContent = "", el.classList.add("is-ready"), Q(!1 ? /* @__PURE__ */ a3(Lazy, { name: "GroupApp", global: "BDVB_GROUP", urls: config.group, config, attrs }) : /* @__PURE__ */ a3(App, { config, attrs }), el);
    }
  }
  mountForms();
  var inEditor = window.self !== window.top && (/[?&](elementor-preview|et_fb|vc_editable|brizy-edit-iframe)=/.test(location.search) || /\b(elementor-editor-active|et-fb|vc_editor|brz-ed)\b/.test(document.body.className));
  if (inEditor) {
    let queued = 0;
    new MutationObserver(() => {
      queued || (queued = requestAnimationFrame(() => (queued = 0, mountForms())));
    }).observe(document.body, { childList: !0, subtree: !0 });
  }
  for (let el of document.querySelectorAll("[data-bdvb-paylink]")) {
    let token = el.getAttribute("data-bdvb-paylink") || "";
    el.textContent = "", Q(/* @__PURE__ */ a3(Lazy, { name: "PayLinkApp", urls: config.steps, config, token }), el);
  }
  for (let el of document.querySelectorAll("[data-bdvb-manage]")) {
    let token = el.getAttribute("data-bdvb-manage") || "";
    el.textContent = "", Q(/* @__PURE__ */ a3(Lazy, { name: "ManageApp", urls: config.steps, config, token }), el);
  }
  for (let el of document.querySelectorAll("[data-bdvb-thanks]")) {
    let d3 = {};
    try {
      d3 = JSON.parse(el.getAttribute("data-bdvb-thanks") || "{}");
    } catch {
      d3 = {};
    }
    if (!d3.ref || !d3.key) continue;
    el.textContent = "";
    let api = createApi(config.restUrl), heading = { current: null };
    Q(
      /* @__PURE__ */ a3("div", { class: "bdvb-app", children: /* @__PURE__ */ a3(Confirmation, { refCode: d3.ref, load: () => api.thanks(d3.ref, d3.key), config, headingRef: heading }) }),
      el
    );
  }
})();
