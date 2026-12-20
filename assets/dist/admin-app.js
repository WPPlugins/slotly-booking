(() => {
  // node_modules/preact/dist/preact.mjs
  var n, t, r, u, i, f, o, e, l, c, a, s, h = /* @__PURE__ */ Symbol.for("pv"), p = {}, y = [], v = /^m(i|n|o|s|text|space)$/, w = Array.isArray, d = y.slice, _ = Object.assign;
  function g(n2) {
    n2 && n2.parentNode && n2.remove();
  }
  function m(r3, u3, i3, f4, o4) {
    var e3 = { type: r3, props: u3, key: i3, ref: f4, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o4 || ++t, __i: -1, __u: 0 };
    return !o4 && n.vnode && n.vnode(e3), e3;
  }
  function $(n2) {
    return n2.children;
  }
  function x(n2, t3) {
    this.props = n2, this.context = t3, this.__g = 0;
  }
  function S(n2, t3) {
    if (t3 == null) return n2.__ && S(n2.__, n2.__i + 1);
    for (var r3; t3 < n2.__k.length; t3++) if ((r3 = n2.__k[t3]) && r3.__e) return r3.__e;
    return typeof n2.type != "function" || n2.props.__P ? null : S(n2);
  }
  function C(t3) {
    var r3, u3 = t3.__v, i3 = u3.__e, f4 = [], o4 = [], e3 = t3.__P;
    e3 && ((r3 = _({ constructor: h }, u3)).__v = u3.__v + 1, n.vnode && n.vnode(r3), z(e3, r3, u3, t3.__n, e3.namespaceURI, 32 & u3.__u ? [i3] : null, f4, i3 || S(u3), 32 & u3.__u, o4), r3.__v = u3.__v, r3.__.__k[r3.__i] = r3, E(f4, r3, o4), u3.__ = u3.__e = null, r3.__e != i3 && j(r3));
  }
  function j(n2) {
    if ((n2 = n2.__) && n2.__c && !n2.props.__P) return n2.__e = null, n2.__k.some(function(t3) {
      return t3 && (n2.__e = t3.__e);
    }), j(n2);
  }
  function L(t3) {
    (8 & t3.__g || (t3.__g |= 8, u.push(t3), f++)) && i == n.debounceRendering || ((i = n.debounceRendering) || queueMicrotask)(H);
  }
  function H() {
    try {
      for (var n2, t3 = 1; u.length; ) u.length > t3 && u.sort(o), n2 = u.shift(), t3 = u.length, 8 & n2.__g && C(n2);
    } finally {
      (f = u.length) && (i || queueMicrotask)(H);
    }
  }
  function I(n2, t3, r3, u3, i3, f4, o4, e3, l3, c3, a4) {
    var s3, h3, v3, w3, d3, _3, g3 = u3.__k || y, k2 = t3.length;
    for (l3 = q(r3, t3, g3, l3, k2), s3 = 0; s3 < k2; s3++) (v3 = r3.__k[s3]) != null && (h3 = ~v3.__i && g3[v3.__i] || p, v3.__i = s3, _3 = z(n2, v3, h3, i3, f4, o4, e3, l3, c3, a4), w3 = v3.__e, (h3.ref != v3.ref || 8 & h3.__u) && (h3.ref && G(h3.ref, null, v3, h3), v3.ref && a4.push(v3.ref, v3.__c || w3, v3)), d3 = d3 || w3, 4 & v3.__u ? (l3 = A(v3, l3, n2, !h3.__v), h3.__e && (h3.__e = null)) : typeof v3.type == "function" && _3 !== void 0 ? l3 = _3 : w3 && (l3 = w3.nextSibling), v3.__u &= -21);
    return r3.__e = d3, l3;
  }
  function q(n2, t3, r3, u3, i3) {
    var f4, o4, e3, l3, c3, a4, s3, p3, y3, v3 = r3.length, d3 = v3, _3 = 0, g3 = 0, k2 = n2.__k = Array(i3);
    for (f4 = 0; f4 < i3; f4++) (o4 = t3[f4]) != null && typeof o4 != "boolean" && typeof o4 != "function" ? (typeof o4 != "object" || o4.constructor === String ? o4 = k2[f4] = m(null, o4) : w(o4) ? o4 = k2[f4] = m($, { children: o4 }) : o4.constructor === h && o4.__b ? o4 = k2[f4] = m(o4.type, o4.props, o4.key, o4.ref, o4.__v) : k2[f4] = o4, l3 = f4 + _3, o4.__ = n2, o4.__b = n2.__b + 1, e3 = null, ~(c3 = o4.__i = P(o4, r3, l3, d3)) && (d3--, (e3 = r3[c3]) && (e3.__u |= 2)), e3 && e3.__v ? (o4.__u |= 16, c3 == l3 - 1 ? _3-- : c3 == l3 + 1 ? _3++ : c3 != l3 && (c3 > l3 ? _3-- : _3++, g3 = 1)) : (~c3 || (i3 > v3 ? _3-- : i3 < v3 && _3++), typeof o4.type != "function" && (o4.__u |= 4))) : k2[f4] = null;
    if (g3) {
      for (a4 = [], s3 = [], f4 = 0; f4 < i3; f4++) if ((o4 = k2[f4]) && 16 & o4.__u) {
        for (_3 = 0, p3 = a4.length; _3 < p3; ) a4[y3 = _3 + p3 >> 1] < o4.__i ? _3 = y3 + 1 : p3 = y3;
        a4[_3] = o4.__i, s3[f4] = _3 + 1;
      }
      for (_3 = a4.length; f4--; ) s3[f4] && (s3[f4] == _3 ? _3-- : k2[f4].__u |= 4);
    }
    if (d3) for (f4 = 0; f4 < v3; f4++) !(e3 = r3[f4]) || 2 & e3.__u || (e3.__e == u3 && (u3 = S(e3)), J(e3, e3));
    return u3;
  }
  function A(n2, t3, r3, u3) {
    var i3, f4, o4, e3;
    if (typeof n2.type == "function") {
      if (n2.props.__P) return t3;
      if (i3 = n2.__k) for (f4 = 0; f4 < i3.length; f4++) i3[f4] && (i3[f4].__ = n2, t3 = A(i3[f4], t3, r3, !1));
      return t3;
    }
    for (t3 && !t3.parentNode && (t3 = S(n2)) && !t3.parentNode && (t3 = null), o4 = n2.__e, e3 = t3; e3 && e3.nodeType == 8; ) e3 = e3.nextSibling;
    for (o4 != e3 && (!u3 && r3.moveBefore && o4.parentNode ? r3.moveBefore(o4, t3) : r3.insertBefore(o4, t3 || null)), t3 = o4; (t3 = t3 && t3.nextSibling) && t3.nodeType == 8 && !t3.data.startsWith("$s"); ) ;
    return t3;
  }
  function P(n2, t3, r3, u3) {
    var i3, f4 = n2.key, o4 = n2.type, e3 = t3[r3], l3 = e3 && !(2 & e3.__u);
    if (e3 === null && f4 == null || l3 && f4 == e3.key && o4 == e3.type) return r3;
    if (u3 > (l3 ? 1 : 0)) {
      for (i3 = r3 - 1; i3 >= 0; i3--) if ((e3 = t3[i3]) && !(2 & e3.__u) && f4 == e3.key && o4 == e3.type) return i3;
      for (i3 = r3 + 1; i3 < t3.length; i3++) if ((e3 = t3[i3]) && !(2 & e3.__u) && f4 == e3.key && o4 == e3.type) return i3;
    }
    return -1;
  }
  function T(n2, t3, r3) {
    r3 == null && (r3 = ""), t3[0] == "-" ? n2.setProperty(t3, r3) : n2[t3] = r3;
  }
  function N(n2, t3, r3, u3, i3) {
    var f4, o4;
    if (t3 == "style") if (typeof r3 == "string") n2.style.cssText = r3;
    else {
      if (typeof u3 == "string" && (n2.style.cssText = u3 = ""), u3) for (t3 in u3) r3 && t3 in r3 || T(n2.style, t3);
      if (r3) for (t3 in r3) u3 && r3[t3] == u3[t3] || T(n2.style, t3, r3[t3]);
    }
    else if (t3[0] == "o" && t3[1] == "n") typeof r3 != "function" && (r3 = null), typeof u3 != "function" && (u3 = null), (n2.__e || (n2.__e = {}))[t3] = r3, r3 && u3 || (o4 = a[t3] || (a[t3] = V(t3)), (n2.__a || (n2.__a = {}))[t3] = c, f4 = t3 != (t3 = t3.replace(l, "$1")), (t3 = t3.slice(2))[0] < "a" && (t3 = t3.toLowerCase()), r3 ? n2.addEventListener(t3, o4, f4) : n2.removeEventListener(t3, o4, f4));
    else {
      if (i3 == "http://www.w3.org/2000/svg") t3 = t3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if (t3 != "width" && t3 != "height" && t3 != "href" && t3 != "list" && t3 != "form" && t3 != "tabIndex" && t3 != "download" && t3 != "rowSpan" && t3 != "colSpan" && t3 != "role" && t3 != "popover" && t3 in n2) try {
        return void (n2[t3] = r3 ?? "");
      } catch {
      }
      if (typeof r3 == "function") return;
      r3 == null || r3 === !1 && t3[4] != "-" ? n2.removeAttribute(t3) : n2.setAttribute(t3, t3 == "popover" && r3 == 1 ? "" : r3);
    }
  }
  function V(t3) {
    return function(r3) {
      var u3 = this.__e;
      if (u3) {
        if (u3 = u3[t3], r3[e] == null) r3[e] = c++;
        else if (r3[e] < this.__a[t3]) return;
        return u3(n.event ? n.event(r3) : r3);
      }
    };
  }
  function z(t3, r3, u3, i3, f4, o4, e3, l3, c3, a4) {
    var s3, p3, v3, d3, k2, b, m3, M, C3, j3, L2, H2, q2, A3, O, P2, T3, N2, V2 = r3.type;
    if (r3.constructor !== h) return null;
    128 & u3.__u && (c3 = 32 & u3.__u, s3 = u3.__c.__z) && (r3.__u |= c3, p3 = o4 = [], s3.nodeType == 8 ? l3 = B(s3, o4) : o4.push(s3), l3 = o4[0] || l3), (s3 = n.__b) && s3(r3);
    n: if (typeof V2 == "function") {
      v3 = e3.length;
      try {
        if (M = r3.props, C3 = (s3 = V2.prototype) && s3.render, j3 = (s3 = V2.contextType) && i3[s3.__c], L2 = s3 ? j3 ? j3.props.value : s3.__ : i3, (d3 = u3.__c) ? (r3.__c = d3, 2 & d3.__g && (d3.__g |= 1)) : (C3 ? r3.__c = d3 = new V2(M, L2) : (r3.__c = d3 = new x(M, L2), d3.constructor = V2, d3.render = K), j3 && j3.sub(d3), d3.state || (d3.state = {}), d3.__n = i3, d3.__g |= 8, d3.__h = [], d3.__k = []), C3 && (d3.__s || (d3.__s = d3.state), V2.getDerivedStateFromProps && (d3.__s == d3.state && (d3.__s = _({}, d3.__s)), _(d3.__s, V2.getDerivedStateFromProps(M, d3.__s)))), k2 = d3.props, b = d3.state, d3.__v = r3, u3.__c) {
          if (M !== k2 && C3 && !V2.getDerivedStateFromProps && d3.componentWillReceiveProps && d3.componentWillReceiveProps(M, L2), r3.__v == u3.__v && !(8 & d3.__g) || !(4 & d3.__g) && d3.shouldComponentUpdate && d3.shouldComponentUpdate(M, d3.__s, L2) === !1) {
            r3.__v != u3.__v && (d3.props = M, d3.state = d3.__s, d3.__g &= -9), r3.__e = u3.__e, r3.__k = u3.__k, r3.__k.some(function(n2) {
              n2 && (n2.__ = r3);
            }), y.push.apply(d3.__h, d3.__k), d3.__k = [], d3.__h.length && e3.push(d3), l3 = S(u3);
            break n;
          }
          d3.componentWillUpdate && d3.componentWillUpdate(M, d3.__s, L2), C3 && d3.componentDidUpdate && d3.__h.push(function() {
            d3.componentDidUpdate(k2, b, m3);
          });
        } else C3 && !V2.getDerivedStateFromProps && d3.componentWillMount && d3.componentWillMount(), C3 && d3.componentDidMount && d3.__h.push(d3.componentDidMount);
        d3.context = L2, d3.props = M, d3.__P = t3, d3.__g &= -5, H2 = n.__r, q2 = C3 ? 25 : 0;
        do
          d3.__g &= -9, H2 && H2(r3), s3 = d3.render(d3.props, d3.state = d3.__s, d3.context);
        while (8 & d3.__g && ++q2 < 25);
        C3 && (y.push.apply(d3.__h, d3.__k), d3.__k = []), d3.state = d3.__s, d3.getChildContext && (i3 = _({}, i3, d3.getChildContext())), C3 && u3.__c && d3.getSnapshotBeforeUpdate && (m3 = d3.getSnapshotBeforeUpdate(k2, b)), A3 = s3 && s3.type === $ && s3.key == null ? s3.props.children : s3, M.__P && (s3 = l3, f4 = (t3 = M.__P).namespaceURI, c3 = o4 = null, u3.props && u3.props.__P != t3 && (u3.__k.some(function(n2) {
          n2 && J(n2, n2);
        }), u3.__k = null), l3 = u3.__k ? S(u3, 0) : null), l3 = I(t3, w(A3) ? A3 : [A3], r3, u3, i3, f4, o4, e3, l3, c3, a4), M.__P && (r3.__e = null, l3 = s3), r3.__u &= -161, p3 && p3.some(g), d3.__h.length && e3.push(d3), 1 & d3.__g && (d3.__g &= -4);
      } catch (t4) {
        if (e3.length = v3, r3.__v = null, c3 || o4) if (t4 && t4.then) {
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
        r3.__k || (r3.__k = u3.__k || []), t4 && t4.then || D(r3), n.__e(t4, r3, u3);
      }
    } else l3 = r3.__e = F(u3.__e, r3, u3, i3, f4, o4, e3, c3, a4, t3);
    return (s3 = n.diffed) && s3(r3), l3;
  }
  function B(n2, t3) {
    if (n2 && n2.nodeType == 8 && n2.data.startsWith("$s")) for (var r3 = 1; n2 = n2.nextSibling; ) {
      if (n2.nodeType == 8) {
        if (n2.data.startsWith("$s")) r3++;
        else if (n2.data.startsWith("/$s") && !--r3) return n2;
      }
      t3 && t3.push(n2);
    }
  }
  function D(n2) {
    n2 && (n2.__c && (n2.__c.__g |= 4), n2.__k && n2.__k.some(D));
  }
  function E(t3, r3, u3) {
    for (var i3 = 0; i3 < u3.length; ) G(u3[i3++], u3[i3++], u3[i3++]);
    n.__c && n.__c(r3, t3), t3.some(function(r4) {
      try {
        t3 = r4.__h, r4.__h = [], t3.some(function(n2) {
          n2.call(r4);
        });
      } catch (t4) {
        n.__e(t4, r4.__v);
      }
    });
  }
  function F(t3, r3, u3, i3, f4, o4, e3, l3, c3, a4) {
    var s3, h3, y3, _3, k2, b, m3, M, $2 = u3.props || p, x2 = r3.props, C3 = r3.type;
    if (C3 == "svg" ? f4 = "http://www.w3.org/2000/svg" : C3 == "math" ? f4 = "http://www.w3.org/1998/Math/MathML" : f4 || (f4 = "http://www.w3.org/1999/xhtml"), o4) {
      for (s3 = 0; s3 < o4.length; s3++) if ((k2 = o4[s3]) && (C3 ? k2.localName == C3 : k2.nodeType == 3)) {
        t3 = k2, o4[s3] = null;
        break;
      }
    }
    if (!t3) {
      if (M = a4.ownerDocument || document, !C3) return M.createTextNode(x2);
      t3 = M.createElementNS(f4, C3, x2.is ? x2 : a4), l3 && (n.__m && n.__m(r3, o4), l3 = !1), o4 = null;
    }
    if (C3) {
      if (a4 = C3 == "template" && t3.content || t3, o4 = C3 == "textarea" && x2.defaultValue != null ? null : o4 && d.call(a4.childNodes), !l3 && o4) for ($2 = {}, s3 = 0; s3 < t3.attributes.length; s3++) $2[(k2 = t3.attributes[s3]).name] = k2.value;
      for (s3 in $2) k2 = $2[s3], s3 == "dangerouslySetInnerHTML" ? y3 = k2 : s3 == "children" || s3 in x2 || s3 == "value" && "defaultValue" in x2 || s3 == "checked" && "defaultChecked" in x2 || N(t3, s3, null, k2, f4);
      for (s3 in x2) k2 = x2[s3], s3 == "children" ? _3 = k2 : s3 == "dangerouslySetInnerHTML" ? h3 = k2 : s3 == "value" ? b = k2 : s3 == "checked" ? m3 = k2 : l3 && typeof k2 != "function" || $2[s3] === k2 || N(t3, s3, k2, $2[s3], f4);
      h3 ? (l3 || y3 && (h3.__html == y3.__html || h3.__html == t3.innerHTML) || (t3.innerHTML = h3.__html), r3.__k = []) : (y3 && (t3.textContent = ""), (C3 == "foreignObject" || f4 == "http://www.w3.org/1998/Math/MathML" && v.test(C3)) && (f4 = "http://www.w3.org/1999/xhtml"), I(a4, w(_3) ? _3 : [_3], r3, u3, i3, f4, o4, e3, o4 ? o4[0] : u3.__k && S(u3, 0), l3, c3), o4 && o4.some(g)), l3 && C3 != "textarea" || (s3 = "value", C3 == "progress" && b == null ? t3.removeAttribute(s3) : b == null || b === t3[s3] && (C3 != "progress" || b) || N(t3, s3, b, $2[s3], f4), s3 = "checked", m3 != null && m3 != t3[s3] && N(t3, s3, m3, $2[s3], f4));
    } else $2 === x2 || l3 && t3.data == x2 || (t3.data = x2);
    return t3;
  }
  function G(t3, r3, u3, i3) {
    try {
      typeof t3 == "function" ? r3 ? r3.__x = t3(r3) || 1 : i3 && (i3 = i3.__c || i3.__e) && (r3 = i3.__x) && (i3.__x = null, typeof r3 == "function" ? r3() : t3(null)) : t3.current = r3;
    } catch (t4) {
      n.__e(t4, u3);
    }
  }
  function J(t3, r3, u3) {
    var i3, f4, o4, e3;
    if (n.unmount && n.unmount(t3), !(i3 = t3.ref) || i3.current && i3.current != t3.__e || G(i3, null, r3, t3), i3 = t3.__c) {
      if (i3.componentWillUnmount) try {
        i3.componentWillUnmount();
      } catch (t4) {
        n.__e(t4, r3);
      }
      i3.__P = i3.__n = null;
    }
    if (i3 = t3.__k) for (e3 = 0; e3 < i3.length; e3++) i3[e3] && J(i3[e3], r3, typeof t3.type != "function" || u3 && !t3.props.__P);
    !u3 && (i3 = t3.__c) && (i3 = i3.__z) && (f4 = B(i3, o4 = [])) && (i3 == t3.__e && o4.some(g), g(f4), g(i3)), u3 || g(t3.__e), t3.__e = t3.__c = t3.__ = null;
  }
  function K(n2, t3, r3) {
    return this.constructor(n2, r3);
  }
  function Q(t3, r3) {
    var u3, i3, f4, o4;
    n.__ && n.__(t3, r3), r3.nodeType == 9 && (r3 = r3.documentElement), i3 = (u3 = t3 && 32 & t3.__u) ? null : r3.__k, r3.__k = m($, { children: [t3] }), f4 = [], o4 = [], z(r3, r3.__k, i3 || p, p, r3.namespaceURI, i3 ? null : r3.firstChild ? d.call(r3.childNodes) : null, f4, i3 ? i3.__e : r3.firstChild, u3, o4), E(f4, r3.__k, o4), r3.__k.props.children = null;
  }
  function U(n2) {
    function t3(n3) {
      var r3, u3;
      return this.getChildContext || (r3 = /* @__PURE__ */ new Set(), (u3 = {})[t3.__c] = this, this.getChildContext = function() {
        return u3;
      }, this.shouldComponentUpdate = function(n4) {
        this.props.value != n4.value && r3.forEach(function(n5) {
          n5.__g |= 4, L(n5);
        });
      }, this.sub = function(n4) {
        r3.add(n4);
        var t4 = n4.componentWillUnmount;
        n4.componentWillUnmount = function() {
          r3.delete(n4), t4 && t4.call(n4);
        };
      }), n3.children;
    }
    return t3.__c = "__cC" + s++, t3.__ = n2, t3.Provider = (t3.Consumer = function(n3, t4) {
      return n3.children(t4);
    }).contextType = t3, t3;
  }
  n = { __e: function(n2, t3, r3, u3) {
    for (var i3, o4, e3; t3 = t3.__; ) if ((i3 = t3.__c) && !(1 & i3.__g)) {
      i3.__g |= 4;
      try {
        if ((e3 = (o4 = i3.constructor) && o4.getDerivedStateFromError) && i3.setState(o4.getDerivedStateFromError(n2)), i3.componentDidCatch && (i3.componentDidCatch(n2, u3 || {}), e3 = 1), e3 && 8 & i3.__g) return void (i3.__g |= 2);
      } catch (t4) {
        n2 = t4;
      }
    }
    throw f = 0, n2;
  } }, t = 0, r = function(n2) {
    return n2 != null && n2.constructor === h;
  }, x.prototype.setState = function(n2, t3) {
    var r3 = this.__s;
    r3 && r3 != this.state || (r3 = this.__s = _({}, this.state)), typeof n2 == "function" && (n2 = n2(_({}, r3), this.props)), n2 && (_(r3, n2), this.__v && (t3 && this.__k.push(t3), L(this)));
  }, x.prototype.forceUpdate = function(n2) {
    this.__v && (this.__g |= 4, n2 && this.__h.push(n2), L(this));
  }, x.prototype.render = $, u = [], f = 0, o = function(n2, t3) {
    return n2.__v.__b - t3.__v.__b;
  }, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

  // node_modules/preact/hooks/dist/hooks.mjs
  var t2, r2, u2, i2, o2 = Object.is, f2 = 0, c2 = [], e2 = [], a2 = n, v2 = a2.__b, l2 = a2.__r, m2 = a2.diffed, h2 = a2.__c, s2 = a2.unmount, p2 = a2.__;
  function y2(n2, t3) {
    a2.__h && a2.__h(r2, n2, f2 || t3), f2 = 0;
    var u3 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n2 >= u3.__.length && u3.__.push({}), u3.__[n2];
  }
  function d2(n2) {
    return f2 = 1, _2(G2, n2);
  }
  function _2(n2, u3, i3) {
    var f4 = y2(t2++, 2);
    if (f4.t = n2, !f4.__c && (f4.__ = [i3 ? i3(u3) : G2(void 0, u3), function(n3) {
      var t3 = (f4.__N || f4.__)[0], r3 = f4.t(t3, n3);
      o2(t3, r3) || (f4.__N = [r3, f4.__[1]], f4.__c.setState({}));
    }], f4.__c = r2, !r2.__f)) {
      r2.__f = !0;
      var c3 = r2.shouldComponentUpdate;
      r2.shouldComponentUpdate = function(n3, t3, r3) {
        var u4 = this.__H;
        if (!u4) return !0;
        var i4 = !1, f5 = this.props != n3;
        if (u4.__.some(function(n4) {
          n4.__N && (i4 = !0, o2(n4.__[0], n4.__N[0]) || (f5 = !0));
        }), c3) {
          var e3 = c3.call(this, n3, t3, r3);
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
  function j2(n2) {
    var u3 = r2.context[n2.__c], i3 = y2(t2++, 9);
    return i3.c = n2, u3 ? (i3.__ == null && (i3.__ = !0, u3.sub(r2)), u3.props.value) : n2.__;
  }
  function g2() {
    var n2;
    do {
      for (; n2 = e2.shift(); ) try {
        C2(n2);
      } catch (t4) {
        a2.__e(t4, { __: (n2 = n2.__P) && n2.__v });
      }
      for (; n2 = c2.shift(); ) {
        var t3 = n2.__H;
        if (n2.__P && t3) try {
          t3.__h.some(C2), t3.__h.some(D2), t3.__h = [];
        } catch (r3) {
          t3.__h = [], a2.__e(r3, n2.__v);
        }
      }
    } while (e2.length);
  }
  a2.__b = function(n2) {
    r2 = null, v2 && v2(n2);
  }, a2.__ = function(n2, t3) {
    n2 && t3.__k && t3.__k.__m && (n2.__m = t3.__k.__m), p2 && p2(n2, t3);
  }, a2.__r = function(n2) {
    l2 && l2(n2), t2 = 0;
    var i3 = (r2 = n2.__c).__H;
    i3 && (u2 == r2 ? r2.__h = [] : (i3.__h.some(C2), i3.__h.some(D2), t2 = 0), i3.__h = [], i3.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })), u2 = r2;
  }, a2.diffed = function(n2) {
    m2 && m2(n2);
    var t3 = n2.__c;
    t3 && t3.__H && (t3.__H.__h.length && B2(c2.push(t3)), t3.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u);
    })), u2 = r2 = null;
  }, a2.__c = function(n2, t3) {
    t3.some(function(n3) {
      try {
        n3.__h.some(C2), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || D2(n4);
        });
      } catch (t4) {
        n3.__h = [function() {
          throw t4;
        }];
      }
    }), h2 && h2(n2, t3);
  }, a2.unmount = function(n2) {
    s2 && s2(n2);
    var t3, r3, u3 = n2.__c;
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
        t3 = n3;
      }
    }), u3.__H = void 0, t3 && a2.__e(t3, u3.__v));
  };
  var k = typeof requestAnimationFrame == "function";
  function z2(n2) {
    var t3, r3 = function() {
      clearTimeout(u3), k && cancelAnimationFrame(t3), setTimeout(n2);
    }, u3 = setTimeout(r3, 35);
    k && (t3 = requestAnimationFrame(r3));
  }
  function B2(n2) {
    n2 != 1 && i2 == a2.requestAnimationFrame || ((i2 = a2.requestAnimationFrame) || z2)(g2);
  }
  function C2(n2) {
    var t3 = r2, u3 = n2.__c;
    typeof u3 == "function" && (n2.__c = void 0, u3()), r2 = t3;
  }
  function D2(n2) {
    var t3 = r2;
    n2.__c = n2.__(), r2 = t3;
  }
  function E2(n2, t3) {
    return !n2 || n2.length != t3.length || t3.some(function(t4, r3) {
      return !o2(t4, n2[r3]);
    });
  }
  function G2(n2, t3) {
    return typeof t3 == "function" ? t3(n2) : t3;
  }

  // assets/src/admin/app/lib.js
  var cfg = window.BDVB_ADMIN || {}, W = cfg.terms || {}, MAP = { clinicians: W.staff_plural, clinician: W.staff, clinics: W.places, clinic: W.place, patients: W.customers, patient: W.customer }, SAME = Object.entries(MAP).every(([k2, v3]) => !v3 || k2 === v3), terms = (s3) => {
    if (SAME || typeof s3 != "string" || !/clinic|patient/i.test(s3)) return s3;
    let changed = /* @__PURE__ */ new Set(), out = s3.replace(/\b(clinicians|clinician|clinics|clinic|patients|patient)\b/gi, (from) => {
      let to = MAP[from.toLowerCase()] || from.toLowerCase();
      return to !== from.toLowerCase() && changed.add(to), from === from.toUpperCase() ? to.toUpperCase() : from[0] === from[0].toUpperCase() ? to[0].toUpperCase() + to.slice(1) : to;
    });
    if (changed.size) {
      let alt = [...changed].map((w3) => w3.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
      out = out.replace(new RegExp(`\\b(a|an)(\\s+)(${alt})\\b`, "gi"), (m3, art, sp, word) => {
        let a4 = /^[aeiou]/i.test(word) ? "an" : "a";
        return (art[0] === art[0].toUpperCase() ? a4[0].toUpperCase() + a4.slice(1) : a4) + sp + word;
      });
    }
    return out;
  }, __ = (s3) => terms(window.wp?.i18n?.__ ? window.wp.i18n.__(s3, "slotly-booking") : s3), _n = (one, many, n2) => terms(window.wp?.i18n?._n ? window.wp.i18n._n(one, many, n2, "slotly-booking") : n2 === 1 ? one : many), sprintf = (s3, ...args) => {
    let i3 = 0;
    return s3.replace(/%%|%(\d+\$)?[sd]/g, (m3, pos) => m3 === "%%" ? "%" : String(pos ? args[parseInt(pos, 10) - 1] : args[i3++]));
  }, ApiError = class extends Error {
    constructor(status, body) {
      super(body?.message || "Request failed"), this.status = status, this.code = body?.code, this.errors = body?.data?.errors || {};
    }
  };
  async function api(path, { method = "GET", body } = {}) {
    let res;
    try {
      res = await fetch(cfg.rest + path, {
        method,
        credentials: "same-origin",
        headers: { "X-WP-Nonce": cfg.nonce, Accept: "application/json", ...body && !(body instanceof FormData) ? { "Content-Type": "application/json" } : {} },
        body: body instanceof FormData ? body : body ? JSON.stringify(body) : void 0
      });
    } catch {
      throw new ApiError(0, { message: __("Could not reach the server. Check your connection and try again.", "slotly-booking") });
    }
    let data = await res.json().catch(() => ({}));
    if (!res.ok) throw new ApiError(res.status, data);
    return data;
  }
  function useLoad(path, deps = []) {
    let [state, setState] = d2({ status: "loading", data: null, error: null }), [tick, setTick] = d2(0);
    return A2(() => {
      let alive = !0;
      return setState((s3) => ({ ...s3, status: s3.data ? "refreshing" : "loading" })), api(path).then((data) => alive && setState({ status: "ok", data, error: null })).catch((error) => alive && setState({ status: "error", data: null, error })), () => {
        alive = !1;
      };
    }, [path, tick, ...deps]), { ...state, reload: () => setTick((n2) => n2 + 1) };
  }
  var SYMBOLS = { GBP: "\xA3", EUR: "\u20AC", USD: "$" }, money = (pence, currency = cfg.currency || "GBP") => {
    let sym = SYMBOLS[currency] ?? `${currency} `;
    return pence % 100 === 0 ? `${sym}${(pence / 100).toLocaleString("en-GB")}` : `${sym}${(pence / 100).toFixed(2)}`;
  };
  var toPence = (pounds) => {
    let n2 = Number(String(pounds).replace(/[^0-9.]/g, ""));
    return Number.isFinite(n2) && String(pounds).trim() !== "" ? Math.round(n2 * 100) : null;
  }, toPounds = (pence) => pence == null ? "" : (pence / 100).toFixed(2).replace(/\.00$/, ""), WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], dayLabel = (date) => new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${date}T12:00:00Z`)), ukDate = (ymd) => {
    let m3 = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(ymd || "").trim());
    return m3 ? `${m3[3]}/${m3[2]}/${m3[1]}` : String(ymd || "");
  };
  function useRoute() {
    let read = () => window.location.hash.replace(/^#\/?/, "").split("?")[0].split("/"), [route, setRoute] = d2(read);
    return A2(() => {
      let on = () => setRoute(read());
      return window.addEventListener("hashchange", on), () => window.removeEventListener("hashchange", on);
    }, []), route;
  }
  var hashQuery = () => new URLSearchParams(window.location.hash.split("?")[1] || ""), CHANNEL_LIST = [
    ["google_ads", __("Google Ads", "slotly-booking")],
    ["seo", __("SEO (search)", "slotly-booking")],
    ["ai", __("AI assistants", "slotly-booking")],
    ["social", __("Social media", "slotly-booking")],
    ["paid_social", __("Paid social", "slotly-booking")],
    ["other_ads", __("Other ads", "slotly-booking")],
    ["referral", __("Referral", "slotly-booking")],
    ["email", __("Email", "slotly-booking")],
    ["phone", __("Phone or walk-in", "slotly-booking")],
    ["direct", __("Direct", "slotly-booking")],
    ["amelia", __("Amelia (imported)", "slotly-booking")]
  ], channelLabel = (key) => (CHANNEL_LIST.find((c3) => c3[0] === key) || [])[1] || key, go = (path) => {
    window.location.hash = `#/${path}`;
  }, lum = (hex) => {
    let h3 = hex.replace("#", ""), full = h3.length === 3 ? h3.split("").map((c3) => c3 + c3).join("") : h3, [r3, g3, b] = [0, 2, 4].map((i3) => parseInt(full.slice(i3, i3 + 2), 16) / 255).map((c3) => c3 <= 0.03928 ? c3 / 12.92 : ((c3 + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r3 + 0.7152 * g3 + 0.0722 * b;
  }, isHex = (v3) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v3 || ""), contrast = (a4, b) => {
    if (!isHex(a4) || !isHex(b)) return 0;
    let [x2, y3] = [lum(a4), lum(b)];
    return (Math.max(x2, y3) + 0.05) / (Math.min(x2, y3) + 0.05);
  };
  function accessibleShade(hex, against = "#FFFFFF", ratio = 4.5) {
    if (contrast(hex, against) >= ratio) return hex.toUpperCase();
    let h3 = hex.replace("#", ""), rgb = [0, 2, 4].map((i3) => parseInt(h3.slice(i3, i3 + 2), 16));
    for (let i3 = 1; i3 <= 100; i3++) {
      let f4 = 1 - i3 / 100, shade = `#${rgb.map((c3) => Math.round(c3 * f4).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
      if (contrast(shade, against) >= ratio) return shade;
    }
    return "#000000";
  }

  // node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
  var f3 = /* @__PURE__ */ Symbol.for("pv"), o3 = 0;
  function a3(t3, e3, n2, u3, a4, i3) {
    e3 || (e3 = {});
    var c3, l3, p3 = e3;
    if ("ref" in p3 && typeof t3 != "function") for (l3 in p3 = {}, e3) l3 == "ref" ? c3 = e3[l3] : p3[l3] = e3[l3];
    var s3 = { type: t3, props: p3, key: n2, ref: c3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: f3, __v: --o3, __i: -1, __u: 0 };
    return (a4 || i3) && (s3.__source = a4, s3.__self = i3), n.vnode && n.vnode(s3), s3;
  }

  // assets/src/admin/app/ui.jsx
  var uid = 0, useId = (prefix) => {
    let ref = T2(null);
    return ref.current || (ref.current = `${prefix}-${++uid}`), ref.current;
  };
  function Button({ variant = "secondary", size = "md", loading, children, ...rest }) {
    return /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-btn bdvb-btn--${variant} bdvb-btn--${size}`, "aria-busy": loading ? "true" : void 0, disabled: loading || rest.disabled, ...rest, children: [
      loading && /* @__PURE__ */ a3("span", { class: "bdvb-spin", "aria-hidden": "true" }),
      children
    ] });
  }
  function Field({ label, hint, error, children, optional, describedBy: also }) {
    let id = useId("f"), describedBy = [hint && `${id}-h`, also, error && `${id}-e`].filter(Boolean).join(" ") || void 0;
    return /* @__PURE__ */ a3("div", { class: `bdvb-field ${error ? "has-error" : ""}`, children: [
      label && /* @__PURE__ */ a3("label", { class: "bdvb-label", for: id, children: [
        label,
        optional && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
          " ",
          __("(optional)", "slotly-booking")
        ] })
      ] }),
      children({ id, "aria-describedby": describedBy, "aria-invalid": error ? "true" : void 0 }),
      hint && /* @__PURE__ */ a3("p", { class: "bdvb-hint", id: `${id}-h`, children: hint }),
      error && /* @__PURE__ */ a3("p", { class: "bdvb-error", id: `${id}-e`, children: error })
    ] });
  }
  function Group({ label, hint, children }) {
    return /* @__PURE__ */ a3("fieldset", { class: "bdvb-field bdvb-group-field", children: [
      /* @__PURE__ */ a3("legend", { class: "bdvb-label", children: label }),
      hint && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: hint }),
      children
    ] });
  }
  var TextInput = ({ value, onInput, autocomplete, autoComplete, ...p3 }) => {
    let fill = p3.type === "password" ? "new-password" : autoComplete || autocomplete || "off";
    return /* @__PURE__ */ a3(Field, { ...p3, children: (a4) => /* @__PURE__ */ a3("input", { class: "bdvb-input", type: p3.type || "text", value: value ?? "", onInput: (e3) => onInput(e3.currentTarget.value), placeholder: p3.placeholder, inputMode: p3.inputMode, autoComplete: fill, ...a4 }) });
  }, TextArea = ({ value, onInput, rows = 3, grow, ...p3 }) => /* @__PURE__ */ a3(Field, { ...p3, children: (a4) => grow ? /* @__PURE__ */ a3(GrowArea, { rows, value, onInput, a: a4, placeholder: p3.placeholder }) : /* @__PURE__ */ a3("textarea", { class: "bdvb-input bdvb-textarea", rows, value: value ?? "", placeholder: p3.placeholder, onInput: (e3) => onInput(e3.currentTarget.value), ...a4 }) });
  function GrowArea({ rows, value, onInput, a: a4, placeholder }) {
    let ref = T2(null);
    return A2(() => {
      let el = ref.current;
      el && (el.style.height = "auto", el.style.height = `${el.scrollHeight + 2}px`);
    }, [value]), /* @__PURE__ */ a3("textarea", { ref, class: "bdvb-input bdvb-textarea bdvb-textarea--grow", rows, value: value ?? "", placeholder, onInput: (e3) => onInput(e3.currentTarget.value), ...a4 });
  }
  function FieldRow({ hint, children }) {
    let id = useId("rh");
    return /* @__PURE__ */ a3("div", { class: "bdvb-fieldrow", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-row bdvb-row--even", children: typeof children == "function" ? children(hint ? id : void 0) : children }),
      hint && /* @__PURE__ */ a3("p", { class: "bdvb-hint bdvb-fieldrow__hint", id, children: hint })
    ] });
  }
  function Section({ title, summary, open, onToggle, invalid, children }) {
    let id = useId("sec");
    return /* @__PURE__ */ a3("div", { class: `bdvb-sect ${open ? "is-open" : ""} ${invalid ? "has-error" : ""}`, "data-section": title, children: [
      /* @__PURE__ */ a3("h3", { class: "bdvb-sect__h", children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-sect__btn", "aria-expanded": open ? "true" : "false", "aria-controls": id, onClick: onToggle, children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sect__text", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-sect__title", children: title }),
          /* @__PURE__ */ a3("span", { class: "bdvb-sect__sum", children: invalid ? __("Check this section", "slotly-booking") : summary })
        ] }),
        /* @__PURE__ */ a3(Icon, { name: "down", size: 18 })
      ] }) }),
      /* @__PURE__ */ a3("div", { class: "bdvb-sect__body", id, hidden: !open, children: open && children })
    ] });
  }
  var Select = ({ value, onChange, options, ...p3 }) => /* @__PURE__ */ a3(Field, { ...p3, children: (a4) => /* @__PURE__ */ a3("select", { class: "bdvb-input", value: value ?? "", onChange: (e3) => onChange(e3.currentTarget.value), ...a4, children: options.map((o4) => /* @__PURE__ */ a3("option", { value: o4.value, children: o4.label }, o4.value)) }) });
  function Toggle({ checked, onChange, label, hint }) {
    let id = useId("t");
    return /* @__PURE__ */ a3("label", { class: "bdvb-switch-row", for: id, children: [
      /* @__PURE__ */ a3("input", { id, class: "bdvb-switch", type: "checkbox", role: "switch", checked: !!checked, onChange: (e3) => onChange(e3.currentTarget.checked) }),
      /* @__PURE__ */ a3("span", { children: [
        /* @__PURE__ */ a3("strong", { children: label }),
        hint && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: hint })
      ] })
    ] });
  }
  function Badge({ tone = "neutral", children }) {
    return /* @__PURE__ */ a3("span", { class: `bdvb-pill bdvb-pill--${tone}`, children });
  }
  function PageHeader({ title, description, actions }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-page-head", children: [
      /* @__PURE__ */ a3("div", { children: [
        /* @__PURE__ */ a3("h1", { class: "bdvb-page-title", tabIndex: -1, children: title }),
        description && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: description })
      ] }),
      actions && /* @__PURE__ */ a3("div", { class: "bdvb-page-actions", children: actions })
    ] });
  }
  function Loading({ rows = 4 }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-skeleton", "aria-busy": "true", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Loading", "slotly-booking") }),
      Array.from({ length: rows }, (_3, i3) => /* @__PURE__ */ a3("span", { class: "bdvb-skeleton__row" }, i3))
    ] });
  }
  function ErrorState({ error, onRetry }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-banner bdvb-banner--danger", role: "alert", children: [
      /* @__PURE__ */ a3("p", { children: error?.message || __("This could not be loaded.", "slotly-booking") }),
      onRetry && /* @__PURE__ */ a3(Button, { onClick: onRetry, children: __("Try again", "slotly-booking") })
    ] });
  }
  function Empty({ text, action }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-empty", children: [
      /* @__PURE__ */ a3("p", { children: text }),
      action
    ] });
  }
  function Drawer({ title, onClose, children, footer }) {
    let ref = T2(null);
    return A2(() => {
      let before = document.activeElement, el = ref.current;
      window.matchMedia?.("(max-width: 600px)").matches ? el?.focus() : el?.querySelector("input, select, textarea, button")?.focus();
      let onKey = (e3) => {
        if (e3.key === "Escape" && onClose(), e3.key === "Tab" && el) {
          let items = [...el.querySelectorAll("input, select, textarea, button, a[href]")].filter((x2) => !x2.disabled);
          if (!items.length) return;
          let first = items[0], last = items[items.length - 1];
          e3.shiftKey && document.activeElement === first ? (last.focus(), e3.preventDefault()) : !e3.shiftKey && document.activeElement === last && (first.focus(), e3.preventDefault());
        }
      };
      return document.addEventListener("keydown", onKey), () => {
        document.removeEventListener("keydown", onKey), before?.focus?.();
      };
    }, []), /* @__PURE__ */ a3("div", { class: "bdvb-drawer-wrap", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-drawer-scrim", onClick: onClose }),
      /* @__PURE__ */ a3("aside", { class: "bdvb-drawer", role: "dialog", "aria-modal": "true", "aria-label": title, ref, tabIndex: -1, children: [
        /* @__PURE__ */ a3("header", { class: "bdvb-drawer__head", children: [
          /* @__PURE__ */ a3("h2", { children: title }),
          /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": __("Close", "slotly-booking"), onClick: onClose, children: "\xD7" })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-drawer__body", children }),
        footer && /* @__PURE__ */ a3("footer", { class: "bdvb-drawer__foot", children: footer })
      ] })
    ] });
  }
  function Confirm({ title, text, confirmLabel, tone = "danger", onConfirm, onCancel }) {
    let [busy, setBusy] = d2(!1);
    return /* @__PURE__ */ a3("div", { class: "bdvb-drawer-wrap", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-drawer-scrim", onClick: onCancel }),
      /* @__PURE__ */ a3("div", { class: "bdvb-modal", role: "alertdialog", "aria-modal": "true", "aria-label": title, children: [
        /* @__PURE__ */ a3("h2", { children: title }),
        /* @__PURE__ */ a3("p", { children: text }),
        /* @__PURE__ */ a3("div", { class: "bdvb-modal__actions", children: [
          /* @__PURE__ */ a3(Button, { onClick: onCancel, children: __("Cancel", "slotly-booking") }),
          /* @__PURE__ */ a3(
            Button,
            {
              variant: tone,
              loading: busy,
              onClick: async () => {
                setBusy(!0);
                try {
                  await onConfirm();
                } finally {
                  setBusy(!1);
                }
              },
              children: confirmLabel
            }
          )
        ] })
      ] })
    ] });
  }
  var ToastCtx = U(() => {
  }), useToast = () => j2(ToastCtx);
  function ToastProvider({ children }) {
    let [items, setItems] = d2([]), drop = (id) => setItems((xs) => xs.filter((x2) => x2.id !== id)), push = (text, tone = "success", action = null) => {
      let id = Date.now() + Math.random();
      setItems((xs) => [...xs, { id, text, tone, action }]), tone === "success" && setTimeout(() => drop(id), action ? 6e3 : 4e3);
    };
    return /* @__PURE__ */ a3(ToastCtx.Provider, { value: push, children: [
      children,
      /* @__PURE__ */ a3("div", { class: "bdvb-toasts", "aria-live": "polite", children: items.map((t3) => /* @__PURE__ */ a3("div", { class: `bdvb-toast bdvb-toast--${t3.tone}`, role: t3.tone === "danger" ? "alert" : "status", children: [
        /* @__PURE__ */ a3("span", { children: t3.text }),
        t3.action && /* @__PURE__ */ a3(
          "button",
          {
            type: "button",
            class: "bdvb-toast__action",
            onClick: () => {
              drop(t3.id), t3.action.run();
            },
            children: t3.action.label
          }
        ),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": __("Dismiss", "slotly-booking"), onClick: () => drop(t3.id), children: "\xD7" })
      ] }, t3.id)) })
    ] });
  }
  function useForm(initial) {
    let [values, setValues] = d2(initial), [errors, setErrors] = d2({}), [saving, setSaving] = d2(!1), set = (key) => (v3) => setValues((s3) => ({ ...s3, [key]: v3 }));
    async function submit(fn) {
      setSaving(!0), setErrors({});
      try {
        return await fn(values);
      } catch (e3) {
        throw setErrors(e3.errors || {}), e3;
      } finally {
        setSaving(!1);
      }
    }
    return { values, setValues, set, errors, saving, submit };
  }
  function Segmented({ label, value, onChange, options }) {
    let name = useId("seg"), i3 = Math.max(0, options.findIndex((o4) => o4.value === value));
    return /* @__PURE__ */ a3("div", { class: "bdvb-seg", role: "radiogroup", "aria-label": label, style: { "--bdvb-seg-n": options.length, "--bdvb-seg-i": i3 }, children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-seg__thumb", "aria-hidden": "true" }),
      options.map((o4) => /* @__PURE__ */ a3("label", { class: `bdvb-seg__opt ${o4.value === value ? "is-on" : ""}`, children: [
        /* @__PURE__ */ a3("input", { type: "radio", name, checked: o4.value === value, onChange: () => onChange(o4.value) }),
        /* @__PURE__ */ a3("span", { children: o4.label })
      ] }, o4.value))
    ] });
  }
  var ICONS = {
    xcircle: "M15 9l-6 6M9 9l6 6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
    refund: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v8M9.5 10.5c0-1 1.1-1.8 2.5-1.8s2.5.6 2.5 1.6c0 2.4-5 1.2-5 3.6 0 1 1.1 1.6 2.5 1.6s2.5-.8 2.5-1.8",
    coins: "M9 9.5c3.9 0 7-1.3 7-3S12.9 3.5 9 3.5 2 4.8 2 6.5s3.1 3 7 3zM2 6.5v4c0 1.7 3.1 3 7 3M2 10.5v4c0 1.7 3.1 3 7 3M15 13.5c3.9 0 7-1.3 7-3M8 14.5c0 1.7 3.1 3 7 3s7-1.3 7-3v-4c0-1.7-3.1-3-7-3s-7 1.3-7 3z",
    repeat: "M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",
    userplus: "M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 21a7 7 0 0 1 11.5-5.4M19 14v6M16 17h6",
    history: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2",
    wallet: "M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zM16 14.5h.01",
    grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
    people: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 7",
    note: "M5 3h10l4 4v14H5zM9 12h6M9 16h4",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    sun: "M12 4V2M12 22v-2M4.9 4.9 3.5 3.5M20.5 20.5l-1.4-1.4M4 12H2M22 12h-2M4.9 19.1l-1.4 1.4M20.5 3.5l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
    calendar: "M3 9h18M8 3v4M16 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    inbox: "M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6z",
    funnel: "M3 4h18l-7 8v6l-4 2v-8z",
    list: "M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01",
    person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
    pin: "M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
    card: "M2 10h20M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z",
    pulse: "M3 12h4l3-8 4 16 3-8h4",
    check: "M9 12l2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
    external: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
    up: "m6 15 6-6 6 6",
    down: "m6 9 6 6 6-6",
    search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.3-4.3",
    chat: "M4 20l1.3-3.9A8.5 8.5 0 1 1 8 19.1L4 20zM9 10h.01M12 10h.01M15 10h.01",
    printer: "M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2M6 14h12v7H6z",
    phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
    arrow: "M5 12h14M13 6l6 6-6 6",
    mail: "M4 6h16v12H4zM4 7l8 6 8-6",
    eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    code: "m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
    database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
    gift: "M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8S10.5 3 8 3a2.5 2.5 0 0 0 0 5M12 8s1.5-5 4-5a2.5 2.5 0 0 1 0 5",
    key: "M15 7a3 3 0 1 1-3 3M21 2l-9.6 9.6M15.5 7.5 18 10M18 5l2 2M7.5 13a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z"
  };
  function Icon({ name, size = 18 }) {
    return /* @__PURE__ */ a3("svg", { class: "bdvb-icon", width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ a3("path", { d: ICONS[name] || "", fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round" }) });
  }

  // assets/src/admin/app/components/SlotPicker.jsx
  function SlotPicker({ service, clinic, value, onChange, option = "", clinician = "" }) {
    let slots = useLoad(`slots?service=${encodeURIComponent(service)}&clinic=${encodeURIComponent(clinic)}${option ? `&option=${encodeURIComponent(option)}` : ""}${clinician ? `&clinician=${encodeURIComponent(clinician)}` : ""}`), days = (slots.data?.days || []).filter((d3) => d3.available), [date, setDate] = d2(null);
    if (A2(() => {
      days.length && !days.some((d3) => d3.date === date) && setDate(days[0].date);
    }, [slots.data]), !service || !clinic) return null;
    if (slots.status === "loading") return /* @__PURE__ */ a3(Loading, { rows: 2 });
    if (slots.status === "error") return /* @__PURE__ */ a3(ErrorState, { error: slots.error, onRetry: slots.reload });
    if (!days.length) return /* @__PURE__ */ a3(Empty, { text: __("No free times at this clinic in the next 14 days.", "slotly-booking") });
    let day2 = days.find((d3) => d3.date === date) || days[0];
    return /* @__PURE__ */ a3("div", { class: "bdvb-slotpicker", children: [
      /* @__PURE__ */ a3(Select, { label: __("Date", "slotly-booking"), value: day2.date, onChange: setDate, options: days.map((d3) => ({ value: d3.date, label: `${dayLabel(d3.date)} (${sprintf(__("%d free", "slotly-booking"), d3.slots.length)})` })) }),
      /* @__PURE__ */ a3("div", { class: "bdvb-timegrid", role: "group", "aria-label": __("Times", "slotly-booking"), children: day2.slots.map((s3) => /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-time ${value?.start === s3.start ? "is-on" : ""}`, "aria-pressed": value?.start === s3.start ? "true" : "false", onClick: () => onChange(s3), children: s3.time }, s3.start)) })
    ] });
  }

  // assets/src/admin/app/components/ServicePicker.jsx
  var fold = (s3) => String(s3 || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  function ServicePicker({ label, services, categories = [], value, onChange, error }) {
    let [open, setOpen] = d2(!1), [q2, setQ] = d2(""), [hi, setHi] = d2(0), box = T2(null), search = T2(null), list = T2(null), chosen = services.find((s3) => String(s3.id) === String(value)) || null, groups = w2(() => {
      let words = fold(q2).split(/\s+/).filter(Boolean), catName = (id) => categories.find((c3) => c3.id === id)?.name || __("Other", "slotly-booking"), hits = services.filter((s3) => {
        let hay = fold(`${s3.name} ${catName(s3.category_id)}`);
        return words.every((w3) => hay.includes(w3));
      }), out = [];
      for (let s3 of hits) {
        let name = catName(s3.category_id), g3 = out.find((x2) => x2.name === name);
        g3 || out.push(g3 = { name, items: [] }), g3.items.push(s3);
      }
      return out;
    }, [q2, services, categories]), flat = groups.flatMap((g3) => g3.items);
    A2(() => {
      if (!open) return;
      setQ(""), setHi(Math.max(0, services.findIndex((s3) => String(s3.id) === String(value)))), requestAnimationFrame(() => search.current?.focus());
      let away = (e3) => !box.current?.contains(e3.target) && setOpen(!1);
      return document.addEventListener("pointerdown", away), () => document.removeEventListener("pointerdown", away);
    }, [open]), A2(() => setHi(0), [q2]), A2(() => {
      list.current?.querySelector('[data-hi="1"]')?.scrollIntoView?.({ block: "nearest" });
    }, [hi, open]);
    let pick = (s3) => {
      onChange(String(s3.id)), setOpen(!1);
    }, keys = (e3) => {
      e3.key === "ArrowDown" ? (e3.preventDefault(), setHi((i3) => Math.min(flat.length - 1, i3 + 1))) : e3.key === "ArrowUp" ? (e3.preventDefault(), setHi((i3) => Math.max(0, i3 - 1))) : e3.key === "Enter" ? (e3.preventDefault(), flat[hi] && pick(flat[hi])) : e3.key === "Escape" && (e3.preventDefault(), e3.stopPropagation(), setOpen(!1));
    }, mins3 = (n2) => sprintf(_n("%d min", "%d mins", n2, "slotly-booking"), n2);
    return /* @__PURE__ */ a3(Field, { label, error, children: (a4) => /* @__PURE__ */ a3("div", { class: `bdvb-svcpick ${open ? "is-open" : ""}`, ref: box, children: [
      /* @__PURE__ */ a3("select", { class: "bdvb-sr", tabIndex: -1, "aria-hidden": "true", id: a4.id, value: value ?? "", onChange: (e3) => onChange(e3.currentTarget.value), children: [
        /* @__PURE__ */ a3("option", { value: "", children: __("Choose a service", "slotly-booking") }),
        services.map((s3) => /* @__PURE__ */ a3("option", { value: String(s3.id), children: `${s3.name}, ${money(s3.price_pence)}` }, s3.id))
      ] }),
      /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-input bdvb-svcpick__btn", "aria-haspopup": "listbox", "aria-expanded": open ? "true" : "false", "aria-invalid": a4["aria-invalid"], "aria-describedby": a4["aria-describedby"], onClick: () => setOpen(!open), children: [
        chosen ? /* @__PURE__ */ a3("span", { class: "bdvb-svcpick__val", children: [
          /* @__PURE__ */ a3("strong", { children: chosen.name }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: `${mins3(chosen.duration_min)} \xB7 ${money(chosen.price_pence)}` })
        ] }) : /* @__PURE__ */ a3("span", { class: "bdvb-svcpick__ph", children: __("Choose a service", "slotly-booking") }),
        /* @__PURE__ */ a3(Icon, { name: "search", size: 16 })
      ] }),
      open && /* @__PURE__ */ a3("div", { class: "bdvb-svcpick__pop", children: [
        /* @__PURE__ */ a3("label", { class: "bdvb-svcpick__search", children: [
          /* @__PURE__ */ a3(Icon, { name: "search", size: 16 }),
          /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Search services", "slotly-booking") }),
          /* @__PURE__ */ a3(
            "input",
            {
              ref: search,
              type: "search",
              value: q2,
              placeholder: __("Type to search, e.g. taxi or ECG", "slotly-booking"),
              autoComplete: "off",
              role: "combobox",
              "aria-expanded": "true",
              "aria-controls": `${a4.id}-list`,
              "aria-activedescendant": flat[hi] ? `${a4.id}-o${flat[hi].id}` : void 0,
              onInput: (e3) => setQ(e3.currentTarget.value),
              onKeyDown: keys
            }
          )
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-svcpick__list", ref: list, role: "listbox", id: `${a4.id}-list`, "aria-label": label, children: [
          !flat.length && /* @__PURE__ */ a3("p", { class: "bdvb-svcpick__none", children: sprintf(__('No service matches "%s".', "slotly-booking"), q2) }),
          groups.map((g3) => /* @__PURE__ */ a3("div", { role: "group", "aria-label": g3.name, children: [
            groups.length > 1 || categories.length > 1 ? /* @__PURE__ */ a3("p", { class: "bdvb-svcpick__cat", children: g3.name }) : null,
            g3.items.map((s3) => {
              let i3 = flat.indexOf(s3), on = String(s3.id) === String(value);
              return /* @__PURE__ */ a3("div", { id: `${a4.id}-o${s3.id}`, role: "option", "aria-selected": on ? "true" : "false", "data-hi": i3 === hi ? "1" : void 0, class: `bdvb-svcpick__opt ${i3 === hi ? "is-hi" : ""} ${on ? "is-on" : ""}`, onPointerMove: () => setHi(i3), onClick: () => pick(s3), children: [
                /* @__PURE__ */ a3("span", { class: "bdvb-svcpick__name", children: [
                  s3.name,
                  /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-block", children: s3.options?.length ? sprintf(_n("%d option", "%d options", s3.options.length, "slotly-booking"), s3.options.length) : mins3(s3.duration_min) })
                ] }),
                /* @__PURE__ */ a3("span", { class: "bdvb-svcpick__price", children: money(s3.price_pence) }),
                on && /* @__PURE__ */ a3(Icon, { name: "check", size: 16 })
              ] }, s3.id);
            })
          ] }, g3.name))
        ] })
      ] })
    ] }) });
  }

  // assets/src/admin/app/components/BookingDrawer.jsx
  var STATUS = {
    pending_payment: ["warning", __("Awaiting payment", "slotly-booking")],
    confirmed: ["primary", __("Confirmed", "slotly-booking")],
    attended: ["success", __("Attended", "slotly-booking")],
    no_show: ["neutral", __("No-show", "slotly-booking")],
    cancelled: ["danger", __("Cancelled", "slotly-booking")]
  }, StatusBadge = ({ status }) => {
    let [tone, label] = STATUS[status] || ["neutral", status];
    return /* @__PURE__ */ a3(Badge, { tone, children: label });
  }, EVENT = {
    created: __("Booking made", "slotly-booking"),
    phone_given: __("Booked with a different mobile", "slotly-booking"),
    paid: __("Paid online", "slotly-booking"),
    confirmed: __("Confirmed", "slotly-booking"),
    email_confirmation: __("Confirmation email sent", "slotly-booking"),
    email_resent: __("Confirmation email resent", "slotly-booking"),
    email_reschedule: __("New time email sent", "slotly-booking"),
    email_cancellation: __("Cancellation email sent", "slotly-booking"),
    email_reminder: __("Reminder email sent", "slotly-booking"),
    calendar_failed: __("Google Calendar could not be updated", "slotly-booking"),
    status: __("Status changed", "slotly-booking"),
    rescheduled: __("Moved to a new time", "slotly-booking"),
    details_changed: __("Patient details changed", "slotly-booking"),
    note_changed: __("Team note changed", "slotly-booking"),
    pay_code: __("Booked with a pay code: pays in full at the clinic", "slotly-booking"),
    cancelled: __("Cancelled", "slotly-booking"),
    refund: __("Refunded", "slotly-booking"),
    paid_late_reinstated: __("Paid late, booking kept", "slotly-booking"),
    paid_late_refunded: __("Paid late after the time was taken, refunded", "slotly-booking"),
    pay_link_created: __("Payment link created", "slotly-booking"),
    whatsapp_alert: __("WhatsApp alert to the team", "slotly-booking"),
    whatsapp_patient: __("WhatsApp to the patient", "slotly-booking"),
    sms_alert: __("Text alert to the team", "slotly-booking"),
    email_pay_link: __("Payment link emailed", "slotly-booking"),
    gate: __("Answered the earlier appointment question", "slotly-booking"),
    credit_used: __("Credit used", "slotly-booking"),
    package_bought: __("Course or pack bought", "slotly-booking"),
    credit_missing: __("Credit was no longer there, check with the client", "slotly-booking"),
    test: __("Removed as a test booking", "slotly-booking"),
    test_undone: __("Put back, not a test", "slotly-booking"),
    imported: __("Copied from Amelia", "slotly-booking"),
    amelia_updated: __("Updated from Amelia", "slotly-booking")
  }, ameliaLine = (e3, currency) => {
    let x2 = e3.detail || {}, bits = [sprintf(__("Amelia appointment %d", "slotly-booking"), x2.amelia_appointment)];
    return x2.amelia_status && bits.push(sprintf(__("status in Amelia: %s", "slotly-booking"), x2.amelia_status)), x2.paid_pence && bits.push(sprintf(__("paid %1$s%2$s", "slotly-booking"), money(x2.paid_pence, currency), x2.paid_with ? ` (${x2.paid_with})` : "")), x2.refunded_pence && bits.push(sprintf(__("refunded %s", "slotly-booking"), money(x2.refunded_pence, currency))), x2.coupon && bits.push(sprintf(__("coupon %s", "slotly-booking"), x2.coupon)), ` (${bits.join(", ")})`;
  };
  function CopyLink({ url, label = __("Payment link", "slotly-booking") }) {
    let toast = useToast();
    return /* @__PURE__ */ a3("div", { class: "bdvb-copy", children: [
      /* @__PURE__ */ a3("input", { class: "bdvb-input bdvb-mono", readOnly: !0, value: url, "aria-label": label, onFocus: (e3) => e3.currentTarget.select() }),
      /* @__PURE__ */ a3(
        Button,
        {
          onClick: () => navigator.clipboard?.writeText(url).then(() => toast(__("Link copied.", "slotly-booking"))).catch(() => toast(__("Select the link and copy it.", "slotly-booking"), "danger")),
          children: __("Copy", "slotly-booking")
        }
      )
    ] });
  }
  var when = (utc) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(/* @__PURE__ */ new Date(`${utc.replace(" ", "T")}Z`));
  async function setStatus(ref, status, toast, after) {
    try {
      await api(`admin/bookings/${ref}/status`, { method: "POST", body: { status } }), after();
      let label = status === "attended" ? __("Marked as attended.", "slotly-booking") : status === "no_show" ? __("Marked as no-show.", "slotly-booking") : __("Status changed back.", "slotly-booking");
      toast(label, "success", status === "confirmed" ? null : { label: __("Undo", "slotly-booking"), run: () => setStatus(ref, "confirmed", toast, after) });
    } catch (e3) {
      toast(e3.message, "danger");
    }
  }
  var TRACKING = {
    gclid: __("Google click ID", "slotly-booking"),
    gbraid: __("Google click ID (app)", "slotly-booking"),
    wbraid: __("Google click ID (web to app)", "slotly-booking"),
    fbclid: __("Facebook click ID", "slotly-booking"),
    msclkid: __("Microsoft click ID", "slotly-booking"),
    utm_source: __("Source", "slotly-booking"),
    utm_medium: __("Medium", "slotly-booking"),
    utm_campaign: __("Campaign", "slotly-booking"),
    utm_term: __("Search term", "slotly-booking"),
    utm_content: __("Ad content", "slotly-booking"),
    referrer: __("Came from", "slotly-booking"),
    landing: __("Landing page", "slotly-booking"),
    device: __("Device", "slotly-booking")
  };
  function BookingDrawer({ refCode, onClose, onChanged }) {
    let b = useLoad(`admin/bookings/${refCode}`), toast = useToast(), [mode, setMode] = d2(null), d3 = b.data, changed = () => {
      b.reload(), onChanged?.();
    };
    if (mode === "reschedule" && d3) return /* @__PURE__ */ a3(Reschedule, { d: d3, onClose: () => setMode(null), onDone: () => {
      setMode(null), changed();
    } });
    if (mode === "details" && d3?.customer) return /* @__PURE__ */ a3(EditDetails, { d: d3, onClose: () => setMode(null), onDone: () => {
      setMode(null), changed();
    } });
    let a4 = d3?.actions || {};
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: sprintf(__("Booking %s", "slotly-booking"), refCode),
        onClose,
        footer: d3 && /* @__PURE__ */ a3("div", { class: "bdvb-actions-bar", children: [
          /* @__PURE__ */ a3("div", { class: "bdvb-acts", children: [
            a4.attended && /* @__PURE__ */ a3(Button, { onClick: () => setStatus(d3.ref, "attended", toast, changed), children: __("Attended", "slotly-booking") }),
            a4.no_show && /* @__PURE__ */ a3(Button, { onClick: () => setStatus(d3.ref, "no_show", toast, changed), children: __("No-show", "slotly-booking") }),
            a4.undo && /* @__PURE__ */ a3(Button, { onClick: () => setStatus(d3.ref, "confirmed", toast, changed), children: __("Undo status", "slotly-booking") }),
            a4.reschedule && /* @__PURE__ */ a3(Button, { onClick: () => setMode("reschedule"), children: __("Change time or clinic", "slotly-booking") }),
            d3.customer && d3.status !== "cancelled" && /* @__PURE__ */ a3(Button, { onClick: () => setMode("details"), children: __("Edit details", "slotly-booking") }),
            a4.resend && /* @__PURE__ */ a3(
              Button,
              {
                onClick: () => api(`admin/bookings/${d3.ref}/resend`, { method: "POST" }).then(() => {
                  toast(__("Confirmation sent again.", "slotly-booking")), changed();
                }).catch((e3) => toast(e3.message, "danger")),
                children: __("Resend confirmation", "slotly-booking")
              }
            ),
            !1
          ] }),
          /* @__PURE__ */ a3("div", { class: "bdvb-acts", children: [
            a4.cancel && /* @__PURE__ */ a3(Button, { variant: "danger", onClick: () => setMode("cancel"), children: __("Cancel booking", "slotly-booking") }),
            d3.can_test && !d3.test && /* @__PURE__ */ a3(Button, { variant: "ghost", onClick: () => setMode("test"), children: __("Remove test booking", "slotly-booking") })
          ] })
        ] }),
        children: [
          b.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 6 }),
          b.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: b.error, onRetry: b.reload }),
          d3 && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("div", { class: "bdvb-sheet-hero", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-avatar bdvb-avatar--lg", "aria-hidden": "true", children: d3.customer ? `${(d3.customer.first_name || "?")[0]}${(d3.customer.last_name || "")[0] || ""}` : "?" }),
              /* @__PURE__ */ a3("div", { class: "bdvb-sheet-hero__id", children: [
                /* @__PURE__ */ a3("strong", { class: "bdvb-sheet-hero__name", children: d3.customer ? `${d3.customer.first_name} ${d3.customer.last_name}` : __("No patient details", "slotly-booking") }),
                /* @__PURE__ */ a3("span", { class: "bdvb-sheet-hero__tags", children: [
                  /* @__PURE__ */ a3(StatusBadge, { status: d3.status }),
                  d3.test && /* @__PURE__ */ a3(Badge, { tone: "warning", children: __("Test booking", "slotly-booking") }),
                  d3.source === "staff" && /* @__PURE__ */ a3(Badge, { children: __("Booked by staff", "slotly-booking") }),
                  d3.source === "amelia" && /* @__PURE__ */ a3(Badge, { tone: "info", children: __("From Amelia", "slotly-booking") }),
                  d3.group && /* @__PURE__ */ a3(Badge, { tone: "info", children: sprintf(__("Group %1$s \xB7 %2$d of %3$d", "slotly-booking"), d3.group.ref, d3.group.n, d3.group.of) }),
                  /* @__PURE__ */ a3("span", { class: "bdvb-mono bdvb-hint", children: d3.ref })
                ] })
              ] })
            ] }),
            d3.test && /* @__PURE__ */ a3(TestNotice, { d: d3, onDone: changed }),
            d3.source === "amelia" && /* @__PURE__ */ a3("div", { class: "bdvb-banner", children: /* @__PURE__ */ a3("p", { children: __("Copied from Amelia. While Amelia is still in use, make any change or cancellation in Amelia as well: Slotly does not change Amelia, and Amelia sends its own emails.", "slotly-booking") }) }),
            /* @__PURE__ */ a3(BookingNote, { d: d3, onDone: changed }),
            d3.customer && /* @__PURE__ */ a3("div", { class: "bdvb-quick", children: [
              d3.customer.phone && /* @__PURE__ */ a3("a", { class: "bdvb-quick__btn", href: `tel:${d3.customer.phone}`, children: [
                /* @__PURE__ */ a3(Icon, { name: "phone" }),
                __("Call", "slotly-booking")
              ] }),
              d3.customer.email && /* @__PURE__ */ a3("a", { class: "bdvb-quick__btn", href: `mailto:${d3.customer.email}`, children: [
                /* @__PURE__ */ a3(Icon, { name: "inbox" }),
                __("Email", "slotly-booking")
              ] }),
              /* @__PURE__ */ a3("a", { class: "bdvb-quick__btn", href: d3.clinic?.directions || `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent([d3.clinic?.address, d3.clinic?.postcode].filter(Boolean).join(", "))}`, target: "_blank", rel: "noopener", children: [
                /* @__PURE__ */ a3(Icon, { name: "pin" }),
                __("Clinic map", "slotly-booking")
              ] })
            ] }),
            /* @__PURE__ */ a3("div", { class: "bdvb-ticket", children: [
              /* @__PURE__ */ a3("div", { class: "bdvb-ticket__when", children: [
                /* @__PURE__ */ a3("span", { class: "bdvb-ticket__date", children: dayLabel(d3.date) }),
                /* @__PURE__ */ a3("span", { class: "bdvb-ticket__time", children: d3.time })
              ] }),
              /* @__PURE__ */ a3("div", { class: "bdvb-ticket__what", children: [
                /* @__PURE__ */ a3("strong", { children: d3.service?.name }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [d3.clinic?.name, d3.clinician].filter(Boolean).join(" \xB7 ") })
              ] }),
              /* @__PURE__ */ a3("div", { class: "bdvb-ticket__money", children: [
                /* @__PURE__ */ a3("span", { class: "bdvb-ticket__total", children: money(d3.total_pence, d3.currency) }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: d3.refunded_pence > 0 ? sprintf(__("%s refunded", "slotly-booking"), money(d3.refunded_pence, d3.currency)) : d3.clinic_pence > 0 ? sprintf(__("%s to collect", "slotly-booking"), money(d3.clinic_pence, d3.currency)) : d3.paid_pence > 0 ? __("Paid online", "slotly-booking") : __("Not paid", "slotly-booking") })
              ] })
            ] }),
            !1,
            /* @__PURE__ */ a3("h3", { children: __("Payment", "slotly-booking") }),
            /* @__PURE__ */ a3("dl", { class: "bdvb-dl", children: [
              /* @__PURE__ */ a3("dt", { children: __("Total", "slotly-booking") }),
              /* @__PURE__ */ a3("dd", { children: money(d3.total_pence, d3.currency) }),
              /* @__PURE__ */ a3("dt", { children: __("Paid online", "slotly-booking") }),
              /* @__PURE__ */ a3("dd", { children: money(d3.paid_pence, d3.currency) }),
              d3.refunded_pence > 0 && /* @__PURE__ */ a3("div", { children: [
                /* @__PURE__ */ a3("dt", { children: __("Refunded", "slotly-booking") }),
                /* @__PURE__ */ a3("dd", { children: money(d3.refunded_pence, d3.currency) })
              ] }),
              d3.credit_pence > 0 && /* @__PURE__ */ a3("div", { children: [
                /* @__PURE__ */ a3("dt", { children: __("Credit used", "slotly-booking") }),
                /* @__PURE__ */ a3("dd", { children: money(d3.credit_pence, d3.currency) })
              ] }),
              d3.credits?.some((c3) => c3.kind === "package") && /* @__PURE__ */ a3("div", { children: [
                /* @__PURE__ */ a3("dt", { children: __("Package", "slotly-booking") }),
                /* @__PURE__ */ a3("dd", { children: d3.credits.filter((c3) => c3.kind === "package").reduce((n2, c3) => n2 - c3.sessions, 0) > 0 ? __("1 session used", "slotly-booking") : __("Session given back", "slotly-booking") })
              ] }),
              d3.clinic_pence > 0 && /* @__PURE__ */ a3("div", { children: [
                /* @__PURE__ */ a3("dt", { children: __("To collect in clinic", "slotly-booking") }),
                /* @__PURE__ */ a3("dd", { children: money(d3.clinic_pence, d3.currency) })
              ] }),
              d3.addons?.length > 0 && /* @__PURE__ */ a3("div", { children: [
                /* @__PURE__ */ a3("dt", { children: __("Add-ons", "slotly-booking") }),
                /* @__PURE__ */ a3("dd", { children: d3.addons.map((x2) => `${x2.name} ${money(x2.price_pence, d3.currency)}`).join(", ") })
              ] })
            ] }),
            d3.customer && /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("h3", { children: __("Patient details", "slotly-booking") }),
              /* @__PURE__ */ a3("dl", { class: "bdvb-dl", children: [
                /* @__PURE__ */ a3("dt", { children: __("Name", "slotly-booking") }),
                /* @__PURE__ */ a3("dd", { children: [
                  d3.customer.first_name,
                  " ",
                  d3.customer.last_name
                ] }),
                /* @__PURE__ */ a3("dt", { children: __("Mobile", "slotly-booking") }),
                /* @__PURE__ */ a3("dd", { children: /* @__PURE__ */ a3("a", { href: `tel:${d3.customer.phone}`, children: d3.customer.phone }) }),
                d3.customer.email && /* @__PURE__ */ a3("div", { children: [
                  /* @__PURE__ */ a3("dt", { children: __("Email", "slotly-booking") }),
                  /* @__PURE__ */ a3("dd", { children: /* @__PURE__ */ a3("a", { href: `mailto:${d3.customer.email}`, children: d3.customer.email }) })
                ] }),
                d3.customer.dob && /* @__PURE__ */ a3("div", { children: [
                  /* @__PURE__ */ a3("dt", { children: __("Date of birth", "slotly-booking") }),
                  /* @__PURE__ */ a3("dd", { children: ukDate(d3.customer.dob) })
                ] })
              ] })
            ] }),
            d3.gate && /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("h3", { children: __("Before this appointment", "slotly-booking") }),
              /* @__PURE__ */ a3("dl", { class: "bdvb-dl", children: [
                /* @__PURE__ */ a3("dt", { children: d3.gate.needs || __("Earlier appointment", "slotly-booking") }),
                /* @__PURE__ */ a3("dd", { children: [
                  d3.gate.answer === "booked" ? __("Booked on the form first", "slotly-booking") : __("Said yes", "slotly-booking"),
                  " ",
                  d3.gate.on_record ? /* @__PURE__ */ a3(Badge, { tone: "success", children: __("On record", "slotly-booking") }) : /* @__PURE__ */ a3(Badge, { tone: "warning", children: __("Not on record, check on the day", "slotly-booking") })
                ] })
              ] })
            ] }),
            Object.keys(d3.answers || {}).length > 0 && /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("h3", { children: __("Answers", "slotly-booking") }),
              /* @__PURE__ */ a3("dl", { class: "bdvb-dl", children: Object.entries(d3.answers).map(([k2, v3]) => /* @__PURE__ */ a3("div", { children: [
                /* @__PURE__ */ a3("dt", { children: k2.replace(/-/g, " ") }),
                /* @__PURE__ */ a3("dd", { children: v3 === !0 ? __("Yes", "slotly-booking") : v3 === !1 ? __("No", "slotly-booking") : ukDate(v3) })
              ] }, k2)) })
            ] }),
            !1,
            /* @__PURE__ */ a3("h3", { children: __("History", "slotly-booking") }),
            /* @__PURE__ */ a3("ol", { class: "bdvb-timeline", children: (d3.events || []).map((e3, i3) => /* @__PURE__ */ a3("li", { children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-timeline__what", children: [
                EVENT[e3.type] || __("Booking updated", "slotly-booking"),
                e3.type === "created" && e3.detail.via === "amelia" && ` ${__("in Amelia", "slotly-booking")}`,
                e3.type === "imported" && ameliaLine(e3, d3.currency),
                e3.type === "amelia_updated" && Array.isArray(e3.detail.fields) && `: ${e3.detail.fields.map((f4) => f4.replace(/_(utc|pence|id)$/, "").replace(/_/g, " ")).join(", ")}`,
                e3.type === "status" && ` (${(STATUS[e3.detail.to] || [])[1] || e3.detail.to})`,
                (e3.type === "refund" || e3.type === "paid") && e3.detail.amount_pence ? ` ${money(e3.detail.amount_pence, d3.currency)}` : "",
                e3.type === "cancelled" && e3.detail.reason ? `: ${e3.detail.reason}` : "",
                e3.type === "phone_given" && e3.detail.phone ? `: ${e3.detail.phone}. ${__("Check it with them before changing their profile.", "slotly-booking")}` : "",
                e3.detail.sent === !1 && ` (${__("not sent", "slotly-booking")})`,
                e3.type === "whatsapp_patient" && `: ${{ confirmation: __("confirmation", "slotly-booking"), reminder: __("reminder", "slotly-booking") }[e3.detail.kind] || e3.detail.kind}${e3.detail.mode === "test" ? ` (${__("test only, not sent", "slotly-booking")})` : e3.detail.ok === !1 ? ` (${__("not sent", "slotly-booking")})` : ""}`
              ] }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
                when(e3.at),
                e3.by && ` \xB7 ${e3.by}`
              ] })
            ] }, i3)) })
          ] }),
          mode === "cancel" && d3 && /* @__PURE__ */ a3(CancelDialog, { d: d3, onClose: () => setMode(null), onDone: () => {
            setMode(null), changed();
          } }),
          mode === "test" && d3 && /* @__PURE__ */ a3(TestDialog, { d: d3, onClose: () => setMode(null), onDone: () => {
            setMode(null), changed();
          } }),
          !1
        ]
      }
    );
  }
  function BookingNote({ d: d3, onDone }) {
    let toast = useToast(), [editing, setEditing] = d2(!1), [text, setText] = d2(d3.notes || ""), [naming, setNaming] = d2(!1), [name, setName] = d2(""), [busy, setBusy] = d2(!1), o4 = d3.origin, showOrigin = !1;
    async function saveNote() {
      setBusy(!0);
      try {
        await api(`admin/bookings/${d3.ref}/note`, { method: "POST", body: { notes: text } }), setEditing(!1), toast(__("Note saved.", "slotly-booking")), onDone();
      } catch (e3) {
        toast(e3.message, "danger");
      } finally {
        setBusy(!1);
      }
    }
    async function saveName() {
      setBusy(!0);
      try {
        await api("admin/tracking/campaign", { method: "POST", body: { id: o4.campaign_id, name } }), setNaming(!1), toast(__("Campaign named. Every booking from it shows this name.", "slotly-booking")), onDone();
      } catch (e3) {
        toast(e3.message, "danger");
      } finally {
        setBusy(!1);
      }
    }
    return /* @__PURE__ */ a3("section", { class: "bdvb-note", "aria-label": __("Booking note", "slotly-booking"), children: [
      showOrigin && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-note__head", children: [
          /* @__PURE__ */ a3("span", { class: `bdvb-channel bdvb-channel--${o4.channel}`, children: /* @__PURE__ */ a3("strong", { children: channelLabel(o4.channel) }) }),
          o4.detail && o4.detail !== o4.campaign && /* @__PURE__ */ a3("span", { class: "bdvb-note__detail", children: o4.detail }),
          o4.ad_click && /* @__PURE__ */ a3("span", { class: "bdvb-note__flag", title: __("The ad click id is saved, so this booking can be sent back to Google Ads as a conversion.", "slotly-booking"), children: [
            /* @__PURE__ */ a3(Icon, { name: "check" }),
            __("Ad click saved", "slotly-booking")
          ] })
        ] }),
        (o4.campaign || o4.campaign_id || o4.keyword || o4.landing) && /* @__PURE__ */ a3("dl", { class: "bdvb-note__facts", children: [
          (o4.campaign || o4.campaign_id) && /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("Campaign", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: [
              o4.campaign || __("Not named yet", "slotly-booking"),
              o4.campaign_id && /* @__PURE__ */ a3("span", { class: "bdvb-note__id", children: o4.campaign_id }),
              o4.campaign_id && cfg.caps?.settings && !naming && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link bdvb-note__act", onClick: () => (setName(o4.campaign || ""), setNaming(!0)), children: o4.campaign ? __("Rename", "slotly-booking") : __("Name it", "slotly-booking") })
            ] })
          ] }),
          naming && /* @__PURE__ */ a3("div", { class: "bdvb-note__form", children: [
            /* @__PURE__ */ a3(TextInput, { label: __("Campaign name", "slotly-booking"), value: name, onInput: setName, placeholder: __("For example Ear Wax Removal", "slotly-booking") }),
            /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
              /* @__PURE__ */ a3(Button, { variant: "primary", size: "sm", onClick: saveName, loading: busy, disabled: !name.trim(), children: __("Save", "slotly-booking") }),
              /* @__PURE__ */ a3(Button, { variant: "ghost", size: "sm", onClick: () => setNaming(!1), children: __("Cancel", "slotly-booking") })
            ] })
          ] }),
          o4.keyword && /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("Searched for", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: [
              "\u201C",
              o4.keyword,
              "\u201D"
            ] })
          ] }),
          o4.landing && /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("Landed on", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: /* @__PURE__ */ a3("a", { class: "bdvb-link", href: `${(cfg.urls?.site || "").replace(/\/$/, "")}${o4.landing}`, target: "_blank", rel: "noopener", children: o4.landing }) })
          ] }),
          (o4.first_seen || o4.device) && /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("First visit", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: [o4.first_seen ? dayLabel(o4.first_seen) : "", o4.device === "mobile" ? __("on a phone", "slotly-booking") : o4.device === "desktop" ? __("on a computer", "slotly-booking") : ""].filter(Boolean).join(" ") })
          ] })
        ] })
      ] }),
      editing ? /* @__PURE__ */ a3("div", { class: "bdvb-note__form", children: [
        /* @__PURE__ */ a3(TextArea, { label: __("Note for the team", "slotly-booking"), rows: 5, grow: !0, value: text, onInput: setText, placeholder: __('Anything the team should know, for example "prefers a female clinician"', "slotly-booking") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
          /* @__PURE__ */ a3(Button, { variant: "primary", size: "sm", onClick: saveNote, loading: busy, children: __("Save note", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "ghost", size: "sm", onClick: () => (setText(d3.notes || ""), setEditing(!1)), children: __("Cancel", "slotly-booking") })
        ] })
      ] }) : d3.notes ? /* @__PURE__ */ a3("div", { class: `bdvb-note__text${showOrigin ? " has-line" : ""}`, children: [
        /* @__PURE__ */ a3(Icon, { name: "note" }),
        /* @__PURE__ */ a3("p", { children: d3.notes }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link bdvb-note__act", onClick: () => setEditing(!0), children: __("Edit", "slotly-booking") })
      ] }) : /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-note__add${showOrigin ? " has-line" : ""}`, onClick: () => setEditing(!0), children: [
        /* @__PURE__ */ a3(Icon, { name: "note" }),
        __("Add a note for the team", "slotly-booking")
      ] })
    ] });
  }
  function RefundChoice({ d: d3, mode, setMode, amount, setAmount, error }) {
    return null;
  }
  function TestNotice({ d: d3, onDone }) {
    let toast = useToast(), [busy, setBusy] = d2(!1);
    async function back() {
      setBusy(!0);
      try {
        await api(`admin/bookings/${d3.ref}/test`, { method: "POST", body: { test: !1 } }), toast(__("Booking put back. It shows as cancelled.", "slotly-booking")), onDone();
      } catch (e3) {
        toast(e3.message, "danger");
      } finally {
        setBusy(!1);
      }
    }
    return /* @__PURE__ */ a3("div", { class: "bdvb-banner", role: "status", children: [
      /* @__PURE__ */ a3("p", { children: __("Removed as a test booking. It is hidden from bookings, Today, Overview, reports, exports and customers.", "slotly-booking") }),
      d3.can_test && /* @__PURE__ */ a3(Button, { size: "sm", loading: busy, onClick: back, children: __("Not a test, put it back", "slotly-booking") })
    ] });
  }
  function TestDialog({ d: d3, onClose, onDone }) {
    let toast = useToast(), [busy, setBusy] = d2(!1), [error, setError] = d2(""), live = d3.status !== "cancelled", refund = live && d3.refundable > 0 ? d3.refundable : 0, summary = [
      live ? __("The booking is cancelled and the time is free again. No email is sent.", "slotly-booking") : "",
      refund > 0 ? sprintf(__("%s is refunded to the card.", "slotly-booking"), money(refund, d3.currency)) : "",
      __("It is hidden from bookings, Today, Overview, reports, exports and customers, and kept in Bookings under Test bookings, where you can put it back.", "slotly-booking")
    ].filter(Boolean).join(" ");
    async function go2() {
      setBusy(!0), setError("");
      try {
        await api(`admin/bookings/${d3.ref}/test`, { method: "POST", body: { test: !0 } }), toast(__("Test booking removed.", "slotly-booking")), onDone();
      } catch (e3) {
        setError(e3.message);
      } finally {
        setBusy(!1);
      }
    }
    return /* @__PURE__ */ a3("div", { class: "bdvb-drawer-wrap", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-drawer-scrim", onClick: onClose }),
      /* @__PURE__ */ a3("div", { class: "bdvb-modal", role: "alertdialog", "aria-modal": "true", "aria-label": __("Remove test booking", "slotly-booking"), children: [
        /* @__PURE__ */ a3("h2", { children: sprintf(__("Remove test booking %s?", "slotly-booking"), d3.ref) }),
        /* @__PURE__ */ a3("p", { children: __("Only for bookings made to try the form. For a real patient, use Cancel booking.", "slotly-booking") }),
        /* @__PURE__ */ a3("p", { class: "bdvb-confirm-summary", children: summary }),
        error && /* @__PURE__ */ a3("p", { class: "bdvb-error", role: "alert", children: error }),
        /* @__PURE__ */ a3("div", { class: "bdvb-modal__actions", children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Keep booking", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "danger", loading: busy, onClick: go2, children: __("Remove test booking", "slotly-booking") })
        ] })
      ] })
    ] });
  }
  function CancelDialog({ d: d3, onClose, onDone }) {
    let toast = useToast(), [refund, setRefund] = d2(d3.refundable && d3.can_refund ? "full" : "none"), [amount, setAmount] = d2(""), [notify, setNotify] = d2(!!d3.customer?.email), [reason, setReason] = d2(""), [busy, setBusy] = d2(!1), [error, setError] = d2(""), refundPence = refund === "full" ? d3.refundable : refund === "part" && toPence(amount) || 0, who = d3.customer ? d3.customer.first_name : "", summary = [
      sprintf(__("Cancel %1$s on %2$s at %3$s.", "slotly-booking"), d3.service?.name, dayLabel(d3.date), d3.time),
      refundPence > 0 ? sprintf(__("Refund %s to the card they paid with.", "slotly-booking"), money(refundPence, d3.currency)) : d3.paid_pence > 0 ? __("No refund.", "slotly-booking") : "",
      notify ? sprintf(__("%s will get an email.", "slotly-booking"), who) : __("No email will be sent.", "slotly-booking")
    ].filter(Boolean).join(" ");
    async function go2() {
      setBusy(!0), setError("");
      try {
        await api(`admin/bookings/${d3.ref}/cancel`, { method: "POST", body: { refund, refund_pence: refundPence, notify, reason } }), toast(refundPence ? sprintf(__("Booking cancelled and %s refunded.", "slotly-booking"), money(refundPence, d3.currency)) : __("Booking cancelled.", "slotly-booking")), onDone();
      } catch (e3) {
        setError(e3.errors?.refund || e3.message);
      } finally {
        setBusy(!1);
      }
    }
    return /* @__PURE__ */ a3("div", { class: "bdvb-drawer-wrap", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-drawer-scrim", onClick: onClose }),
      /* @__PURE__ */ a3("div", { class: "bdvb-modal", role: "alertdialog", "aria-modal": "true", "aria-label": __("Cancel booking", "slotly-booking"), children: [
        /* @__PURE__ */ a3("h2", { children: sprintf(__("Cancel booking %s?", "slotly-booking"), d3.ref) }),
        /* @__PURE__ */ a3(RefundChoice, { d: d3, mode: refund, setMode: setRefund, amount, setAmount, error: refund === "part" ? error : "" }),
        /* @__PURE__ */ a3(TextInput, { label: __("Reason", "slotly-booking"), optional: !0, value: reason, onInput: setReason, hint: __("Only staff see this.", "slotly-booking") }),
        d3.customer?.email && /* @__PURE__ */ a3(Toggle, { label: __("Email the patient", "slotly-booking"), checked: notify, onChange: setNotify }),
        /* @__PURE__ */ a3("p", { class: "bdvb-confirm-summary", children: summary }),
        error && refund !== "part" && /* @__PURE__ */ a3("p", { class: "bdvb-error", role: "alert", children: error }),
        /* @__PURE__ */ a3("div", { class: "bdvb-modal__actions", children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Keep booking", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "danger", loading: busy, onClick: go2, children: __("Cancel booking", "slotly-booking") })
        ] })
      ] })
    ] });
  }
  function Reschedule({ d: d3, onClose, onDone }) {
    let toast = useToast(), clinics = useLoad(`clinics?service=${encodeURIComponent(d3.service.slug)}`), [how, setHow] = d2("free"), [clinic, setClinic] = d2(d3.clinic.slug), [slot, setSlot] = d2(null), pad2 = (n2) => String(n2).padStart(2, "0"), now = /* @__PURE__ */ new Date(), [anyDate, setAnyDate] = d2(`${now.getFullYear()}-${pad2(now.getMonth() + 1)}-${pad2(now.getDate())}`), [anyTime, setAnyTime] = d2(`${pad2(now.getHours())}:${pad2(Math.floor(now.getMinutes() / 5) * 5)}`), [anyClinic, setAnyClinic] = d2(String(d3.clinic_id || "")), [anyPerson, setAnyPerson] = d2(String(d3.clinician_id || "")), opts = useLoad("admin/bookings/move-options"), [notify, setNotify] = d2(!!d3.customer?.email), [busy, setBusy] = d2(!1), [error, setError] = d2(""), list = clinics.data?.clinics || [], target = list.find((c3) => c3.slug === clinic), anyClinicName = opts.data?.clinics.find((c3) => String(c3.id) === anyClinic)?.name || d3.clinic?.name, ready = how === "any" ? anyDate && anyTime && anyClinic && anyPerson : slot && target;
    async function go2() {
      setBusy(!0), setError("");
      try {
        how === "any" ? (await api(`admin/bookings/${d3.ref}/reschedule`, { method: "POST", body: { any_time: !0, clinic_id: Number(anyClinic), clinician_id: Number(anyPerson), start: `${anyDate}T${anyTime}`, notify } }), toast(sprintf(__("Moved to %1$s, %2$s.", "slotly-booking"), dayLabel(anyDate), anyTime))) : (await api(`admin/bookings/${d3.ref}/reschedule`, { method: "POST", body: { clinic_id: target.id, start: slot.start, notify } }), toast(sprintf(__("Moved to %1$s, %2$s.", "slotly-booking"), dayLabel(slot.date), slot.time))), onDone();
      } catch (e3) {
        setError(e3.errors?.start || e3.message);
      } finally {
        setBusy(!1);
      }
    }
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: sprintf(__("Change time or clinic, %s", "slotly-booking"), d3.ref),
        onClose,
        footer: /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Back", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: busy, disabled: !ready, onClick: go2, children: __("Move booking", "slotly-booking") })
        ] }),
        children: [
          /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: sprintf(__("Now: %1$s, %2$s at %3$s.", "slotly-booking"), dayLabel(d3.date), d3.time, d3.clinic?.name) }),
          /* @__PURE__ */ a3(
            Segmented,
            {
              label: __("Which times", "slotly-booking"),
              value: how,
              onChange: (v3) => {
                setHow(v3), setError("");
              },
              options: [
                { value: "free", label: __("Free times", "slotly-booking") },
                { value: "any", label: __("Any time", "slotly-booking") }
              ]
            }
          ),
          how === "free" && /* @__PURE__ */ a3($, { children: [
            clinics.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 2 }),
            list.length > 0 && /* @__PURE__ */ a3(
              Select,
              {
                label: __("Clinic", "slotly-booking"),
                value: clinic,
                onChange: (v3) => {
                  setClinic(v3), setSlot(null);
                },
                options: list.map((c3) => ({ value: c3.slug, label: c3.name }))
              }
            ),
            /* @__PURE__ */ a3(Field, { label: __("New time", "slotly-booking"), children: () => /* @__PURE__ */ a3(SlotPicker, { service: d3.service.slug, option: d3.option?.slug || "", clinician: d3.person?.slug || "", clinic, value: slot, onChange: setSlot }) }),
            slot && /* @__PURE__ */ a3("p", { class: "bdvb-confirm-summary", children: sprintf(__("Move to %1$s, %2$s at %3$s.", "slotly-booking"), dayLabel(slot.date), slot.time, target?.name) })
          ] }),
          how === "any" && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("For a patient seen on another day, today or earlier included, at any time, even outside the rota. It is still never put on top of another booking for the same person.", "slotly-booking") }),
            opts.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 2 }),
            opts.data && /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
                /* @__PURE__ */ a3(TextInput, { label: __("Date", "slotly-booking"), type: "date", value: anyDate, onInput: setAnyDate }),
                /* @__PURE__ */ a3(TextInput, { label: __("Start time", "slotly-booking"), type: "time", value: anyTime, onInput: setAnyTime, hint: d3.minutes ? sprintf(__("Keeps its length: %d minutes.", "slotly-booking"), d3.minutes) : "" })
              ] }),
              /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
                /* @__PURE__ */ a3(Select, { label: __("Clinic", "slotly-booking"), value: anyClinic, onChange: setAnyClinic, options: opts.data.clinics.map((c3) => ({ value: String(c3.id), label: c3.name })) }),
                /* @__PURE__ */ a3(Select, { label: __("Seen by", "slotly-booking"), value: anyPerson, onChange: setAnyPerson, options: opts.data.people.map((p3) => ({ value: String(p3.id), label: p3.name })) })
              ] }),
              ready && /* @__PURE__ */ a3("p", { class: "bdvb-confirm-summary", children: sprintf(__("Move to %1$s, %2$s at %3$s.", "slotly-booking"), dayLabel(anyDate), anyTime, anyClinicName) })
            ] })
          ] }),
          d3.customer?.email && /* @__PURE__ */ a3(Toggle, { label: __("Email the patient the new time", "slotly-booking"), checked: notify, onChange: setNotify }),
          error && /* @__PURE__ */ a3("p", { class: "bdvb-error", role: "alert", children: error })
        ]
      }
    );
  }
  function EditDetails({ d: d3, onClose, onDone }) {
    let toast = useToast(), form = useLoad(`services/${encodeURIComponent(d3.service.slug)}/form`), fields = (form.data?.fields || []).filter((f4) => f4.type !== "notice"), hasDobField = fields.some((f4) => f4.type === "date_of_birth"), [p3, setP] = d2({
      first_name: d3.customer.first_name || "",
      last_name: d3.customer.last_name || "",
      phone: d3.customer.phone || "",
      email: d3.customer.email || "",
      dob: d3.customer.dob || ""
    }), [answers, setAnswers] = d2({ ...d3.answers || {} }), [errors, setErrors] = d2({}), [busy, setBusy] = d2(!1), set = (k2) => (v3) => setP((x2) => ({ ...x2, [k2]: v3 })), answer = (slug) => (v3) => setAnswers((x2) => ({ ...x2, [slug]: v3 }));
    async function save() {
      setBusy(!0), setErrors({});
      try {
        let body = { ...p3, answers };
        hasDobField && delete body.dob;
        let r3 = await api(`admin/bookings/${d3.ref}/details`, { method: "POST", body });
        toast(r3.changed?.length ? __("Patient details saved.", "slotly-booking") : __("Nothing changed.", "slotly-booking")), onDone();
      } catch (e3) {
        setErrors(e3.errors || {}), Object.keys(e3.errors || {}).length || toast(e3.message, "danger");
      } finally {
        setBusy(!1);
      }
    }
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: sprintf(__("Edit details, %s", "slotly-booking"), d3.ref),
        onClose,
        footer: /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Back", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: busy, disabled: form.status === "loading", onClick: save, children: __("Save details", "slotly-booking") })
        ] }),
        children: [
          /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Name, mobile, email and date of birth belong to the patient, so they also change on their other bookings.", "slotly-booking") }),
          /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
            /* @__PURE__ */ a3(TextInput, { label: __("First name", "slotly-booking"), value: p3.first_name, onInput: set("first_name"), error: errors.first_name, autoComplete: "off" }),
            /* @__PURE__ */ a3(TextInput, { label: __("Last name", "slotly-booking"), value: p3.last_name, onInput: set("last_name"), error: errors.last_name, autoComplete: "off" })
          ] }),
          /* @__PURE__ */ a3(TextInput, { label: __("Mobile", "slotly-booking"), type: "tel", inputMode: "tel", value: p3.phone, onInput: set("phone"), error: errors.phone, placeholder: __("07700 900123", "slotly-booking"), autoComplete: "off" }),
          /* @__PURE__ */ a3(TextInput, { label: __("Email", "slotly-booking"), optional: !0, type: "email", inputMode: "email", value: p3.email, onInput: set("email"), error: errors.email, placeholder: __("name@example.com", "slotly-booking"), autoComplete: "off" }),
          !hasDobField && /* @__PURE__ */ a3(TextInput, { label: __("Date of birth", "slotly-booking"), optional: !0, type: "date", value: p3.dob, onInput: set("dob"), error: errors.dob }),
          form.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 2 }),
          fields.map((f4) => {
            let v3 = answers[f4.slug], label = f4.label || f4.slug.replace(/-/g, " ");
            return f4.type === "checkbox" ? /* @__PURE__ */ a3(Toggle, { label, checked: v3 === !0 || v3 === "true" || v3 === "1", onChange: answer(f4.slug) }, f4.slug) : f4.type === "select" || f4.type === "radio" ? /* @__PURE__ */ a3(
              Select,
              {
                label,
                value: v3 == null ? "" : String(v3),
                onChange: answer(f4.slug),
                options: [{ value: "", label: __("Not answered", "slotly-booking") }, ...(f4.options || []).map((o4) => ({ value: o4, label: o4 }))],
                error: errors[f4.slug]
              },
              f4.slug
            ) : f4.type === "date_of_birth" ? /* @__PURE__ */ a3(TextInput, { label, type: "date", optional: !f4.required, value: v3 || "", onInput: answer(f4.slug), error: errors[f4.slug] }, f4.slug) : f4.type === "textarea" ? /* @__PURE__ */ a3(TextArea, { label, optional: !f4.required, rows: 2, grow: !0, value: v3 || "", onInput: answer(f4.slug), error: errors[f4.slug] }, f4.slug) : /* @__PURE__ */ a3(TextInput, { label, optional: !f4.required, value: v3 == null ? "" : String(v3), onInput: answer(f4.slug), error: errors[f4.slug] }, f4.slug);
          })
        ]
      }
    );
  }
  function NewBooking({ onClose, onDone }) {
    let toast = useToast(), cat = useLoad("admin/catalogue"), services = (cat.data?.services || []).filter((s3) => s3.active), [service, setService] = d2(null), options = (service?.options || []).filter((o4) => o4.active), [option, setOption] = d2(""), clinics = useLoad(service ? `clinics?service=${encodeURIComponent(service.slug)}` : "services"), [clinic, setClinic] = d2(""), [slot, setSlot] = d2(null), [p3, setP] = d2({ first_name: "", last_name: "", phone: "", email: "", notes: "", notify: !0, payment: "clinic" }), [made, setMade] = d2(null), [errors, setErrors] = d2({}), [busy, setBusy] = d2(!1), list = service ? clinics.data?.clinics || [] : [], set = (k2) => (v3) => setP((x2) => ({ ...x2, [k2]: v3 }));
    async function go2() {
      setBusy(!0), setErrors({});
      try {
        let target = list.find((c3) => c3.slug === clinic), res = await api("admin/bookings", {
          method: "POST",
          body: { ...p3, service_id: service?.id, option, clinic_id: target?.id, start: slot?.start, notify: p3.notify && !!p3.email }
        });
        if (res.pay_link_url) {
          toast(sprintf(__("Held and payment link emailed. Reference %s.", "slotly-booking"), res.ref)), setMade(res);
          return;
        }
        toast(sprintf(__("Booked. Reference %s.", "slotly-booking"), res.ref)), onDone(res.ref);
      } catch (e3) {
        setErrors(e3.errors || {}), Object.keys(e3.errors || {}).length || toast(e3.message, "danger");
      } finally {
        setBusy(!1);
      }
    }
    return made ? /* @__PURE__ */ a3(Drawer, { title: sprintf(__("Booking %s", "slotly-booking"), made.ref), onClose: () => onDone(made.ref), footer: /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => onDone(made.ref), children: __("Done", "slotly-booking") }), children: [
      /* @__PURE__ */ a3("p", { children: __("The time is held and the patient has been emailed a link to pay. You can also send the link by text or read it out.", "slotly-booking") }),
      /* @__PURE__ */ a3(CopyLink, { url: made.pay_link_url })
    ] }) : /* @__PURE__ */ a3(
      Drawer,
      {
        title: __("New booking", "slotly-booking"),
        onClose,
        footer: /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Cancel", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: busy, onClick: go2, children: p3.payment === "link" ? __("Hold and send link", "slotly-booking") : __("Book", "slotly-booking") })
        ] }),
        children: [
          cat.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 3 }),
          cat.data && /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3(
              ServicePicker,
              {
                label: __("Service", "slotly-booking"),
                services,
                categories: cat.data.categories || [],
                value: service ? String(service.id) : "",
                onChange: (v3) => {
                  let next = services.find((s3) => String(s3.id) === v3) || null;
                  setService(next), setOption((next?.options || []).find((o4) => o4.active)?.slug || ""), setClinic(""), setSlot(null);
                },
                error: errors.service_id
              }
            ),
            options.length > 0 && /* @__PURE__ */ a3(
              Select,
              {
                label: __("Option", "slotly-booking"),
                value: option,
                onChange: (v3) => {
                  setOption(v3), setSlot(null);
                },
                options: options.map((o4) => ({ value: o4.slug, label: `${o4.name}, ${money(o4.price_pence)}` })),
                error: errors.option
              }
            ),
            service && /* @__PURE__ */ a3(
              Select,
              {
                label: __("Clinic", "slotly-booking"),
                value: clinic,
                onChange: (v3) => {
                  setClinic(v3), setSlot(null);
                },
                options: [{ value: "", label: list.length ? __("Choose a clinic", "slotly-booking") : __("No clinic offers this service", "slotly-booking") }, ...list.map((c3) => ({ value: c3.slug, label: c3.name }))],
                error: errors.clinic_id
              }
            ),
            service && clinic && /* @__PURE__ */ a3(Field, { label: __("Time", "slotly-booking"), error: errors.start, children: () => /* @__PURE__ */ a3(SlotPicker, { service: service.slug, option, clinic, value: slot, onChange: setSlot }, option) }),
            /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
              /* @__PURE__ */ a3(TextInput, { label: __("First name", "slotly-booking"), value: p3.first_name, onInput: set("first_name"), error: errors.first_name, placeholder: __("e.g. Sarah", "slotly-booking"), autoComplete: "off" }),
              /* @__PURE__ */ a3(TextInput, { label: __("Last name", "slotly-booking"), value: p3.last_name, onInput: set("last_name"), error: errors.last_name, placeholder: __("e.g. Khan", "slotly-booking"), autoComplete: "off" })
            ] }),
            /* @__PURE__ */ a3(TextInput, { label: __("Mobile", "slotly-booking"), type: "tel", inputMode: "tel", value: p3.phone, onInput: set("phone"), error: errors.phone, placeholder: __("07700 900123", "slotly-booking"), autoComplete: "off" }),
            /* @__PURE__ */ a3(TextInput, { label: __("Email", "slotly-booking"), optional: !0, type: "email", inputMode: "email", value: p3.email, onInput: set("email"), error: errors.email, hint: __("Needed to send a confirmation.", "slotly-booking"), placeholder: __("name@example.com", "slotly-booking"), autoComplete: "off" }),
            /* @__PURE__ */ a3(TextArea, { label: __("Notes for staff", "slotly-booking"), optional: !0, rows: 2, grow: !0, value: p3.notes, onInput: set("notes"), placeholder: __('Anything the team should know, for example "prefers a female clinician"', "slotly-booking") }),
            !1,
            p3.email && p3.payment === "clinic" && /* @__PURE__ */ a3(Toggle, { label: __("Email a confirmation", "slotly-booking"), checked: p3.notify, onChange: set("notify") }),
            service && /* @__PURE__ */ a3("p", { class: "bdvb-confirm-summary", children: p3.payment === "link" ? __("The time is held for 24 hours. The booking is confirmed when they pay; if they do not, the time is released.", "slotly-booking") : sprintf(__("Confirmed now, paid at the clinic: %s.", "slotly-booking"), money(service.price_pence)) })
          ] })
        ]
      }
    );
  }

  // assets/src/admin/app/components/AvailabilityBoard.jsx
  var HELD = __("Being booked now", "slotly-booking"), iso = (d3) => d3.toISOString().slice(0, 10), move = (date, view, dir) => {
    let d3 = /* @__PURE__ */ new Date(`${date}T12:00:00Z`);
    return view === "day" ? d3.setUTCDate(d3.getUTCDate() + dir) : view === "week" ? d3.setUTCDate(d3.getUTCDate() + 7 * dir) : d3.setUTCMonth(d3.getUTCMonth() + dir, 1), iso(d3);
  }, pct = (c3) => c3 && c3.total ? Math.round(100 * (c3.booked + c3.held) / c3.total) : 0;
  function Bar({ c: c3 }) {
    return !c3 || !c3.total ? /* @__PURE__ */ a3("span", { class: "bdvb-av__bar is-empty" }) : /* @__PURE__ */ a3("span", { class: "bdvb-av__bar", "aria-hidden": "true", children: [
      /* @__PURE__ */ a3("span", { class: "is-booked", style: { width: `${100 * c3.booked / c3.total}%` } }),
      /* @__PURE__ */ a3("span", { class: "is-held", style: { width: `${100 * c3.held / c3.total}%` } })
    ] });
  }
  function DayList({ list, title, count, onOpen, onTimes, onClose }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-avd", role: "region", "aria-label": title, children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-avd__head", children: [
        /* @__PURE__ */ a3("strong", { children: title }),
        /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
          list.rows && sprintf(_n("%d booking", "%d bookings", list.rows.length, "slotly-booking"), list.rows.length),
          list.rows && count && ` \xB7 ${sprintf(__("%1$d of %2$d times taken", "slotly-booking"), count.booked + count.held, count.total)}`
        ] }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: onTimes, children: __("See every time", "slotly-booking") }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": __("Close", "slotly-booking"), onClick: onClose, children: /* @__PURE__ */ a3("span", { "aria-hidden": "true", children: "\xD7" }) })
      ] }),
      list.error && /* @__PURE__ */ a3(ErrorState, { error: list.error, onRetry: list.retry }),
      !list.error && !list.rows && /* @__PURE__ */ a3(Loading, { rows: 3 }),
      list.rows && !list.rows.length && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: count && count.booked + count.held > 0 ? __("No bookings at this clinic. The times are taken because the clinician is booked elsewhere, or someone is booking now.", "slotly-booking") : __("Nobody booked yet. Every time is free.", "slotly-booking") }),
      list.rows && list.rows.length > 0 && /* @__PURE__ */ a3("ul", { children: list.rows.map((r3) => /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-avd__row", onClick: () => onOpen(r3.ref), children: [
        /* @__PURE__ */ a3("strong", { class: "bdvb-avd__time", children: r3.time }),
        /* @__PURE__ */ a3("span", { class: "bdvb-avd__who", children: [
          /* @__PURE__ */ a3("strong", { children: r3.name || __("No name", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [r3.service, r3.clinician].filter(Boolean).join(" \xB7 ") })
        ] }),
        !1,
        /* @__PURE__ */ a3(StatusBadge, { status: r3.status })
      ] }) }, r3.ref)) })
    ] });
  }
  function useDayList(pick, refresh) {
    let [state, setState] = d2({ rows: null, error: null }), [tick, setTick] = d2(0), key = pick ? `${pick.day}|${pick.cid}` : "";
    return A2(() => setState({ rows: null, error: null }), [key]), A2(() => {
      if (!pick) return;
      let alive = !0, base = `admin/bookings?from=${pick.day}&to=${pick.day}&clinic=${pick.cid}&status=confirmed,attended,no_show,pending_payment&sort=asc&per_page=100`;
      return api(base).then((d3) => alive && setState({ rows: d3.rows, error: null })).catch((error) => alive && setState({ rows: null, error })), () => {
        alive = !1;
      };
    }, [key, tick, refresh]), { ...state, retry: () => setTick((n2) => n2 + 1) };
  }
  function AvailabilityBoard({ onOpenDay, onOpen, refresh = 0 }) {
    let [view, setView] = d2("week"), [date, setDate] = d2(iso(/* @__PURE__ */ new Date())), [clinic, setClinic] = d2(""), r3 = useLoad(`admin/availability?view=${view}&date=${date}${clinic ? `&clinic=${clinic}` : ""}`, [refresh]), d3 = r3.data, shown = d3?.view, [pick, setPick] = d2(null), list = useDayList(pick, refresh), isPicked = (day2, cid) => pick && pick.day === day2 && pick.cid === String(cid), toggle = (day2, cid) => setPick(isPicked(day2, cid) ? null : { day: day2, cid: String(cid) }), times = (day2, cid) => (setPick(null), setView("day"), setDate(day2), setClinic(String(cid)));
    A2(() => setPick(null), [view, date, clinic]);
    let panel = (cid, byDay) => pick && pick.cid === String(cid) && byDay[pick.day] ? /* @__PURE__ */ a3(DayList, { list, title: `${name(cid)}, ${dayLabel(pick.day)}`, count: byDay[pick.day], onOpen, onTimes: () => times(pick.day, cid), onClose: () => setPick(null) }) : null, name = (id) => d3?.clinics.find((c3) => c3.id === Number(id))?.name || "", title = d3 ? shown === "day" ? dayLabel(d3.date) : shown === "week" ? sprintf(__("%1$s to %2$s", "slotly-booking"), dayLabel(d3.from), dayLabel(d3.to)) : new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${d3.from}T12:00:00Z`)) : "";
    return /* @__PURE__ */ a3("div", { class: "bdvb-card bdvb-av", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-av__head", children: [
        /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("h2", { children: __("Availability", "slotly-booking") }),
          d3 && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: [
            sprintf(__("%1$d booked, %2$d being booked now, %3$d free of %4$d slots", "slotly-booking"), d3.totals.booked, d3.totals.held, d3.totals.free, d3.totals.total),
            d3.totals.total > 0 && ` \xB7 ${pct(d3.totals)}% ${__("full", "slotly-booking")}`
          ] })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-av__controls", children: [
          (d3?.clinics || []).length > 1 && /* @__PURE__ */ a3("label", { class: "bdvb-pillselect", children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Clinic", "slotly-booking") }),
            /* @__PURE__ */ a3("select", { value: clinic, onChange: (e3) => setClinic(e3.currentTarget.value), children: [
              /* @__PURE__ */ a3("option", { value: "", children: __("All clinics", "slotly-booking") }),
              (d3?.clinics || []).map((c3) => /* @__PURE__ */ a3("option", { value: c3.id, children: c3.name }, c3.id))
            ] })
          ] }),
          /* @__PURE__ */ a3("span", { class: "bdvb-av__nav", children: [
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": __("Previous", "slotly-booking"), onClick: () => setDate(move(date, view, -1)), children: /* @__PURE__ */ a3("span", { "aria-hidden": "true", children: "\u2039" }) }),
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-av__today", onClick: () => setDate(iso(/* @__PURE__ */ new Date())), children: title || __("Today", "slotly-booking") }),
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": __("Next", "slotly-booking"), onClick: () => setDate(move(date, view, 1)), children: /* @__PURE__ */ a3("span", { "aria-hidden": "true", children: "\u203A" }) })
          ] }),
          /* @__PURE__ */ a3(
            Segmented,
            {
              label: __("View", "slotly-booking"),
              value: view,
              onChange: setView,
              options: [
                { value: "day", label: __("Day", "slotly-booking") },
                { value: "week", label: __("Week", "slotly-booking") },
                { value: "month", label: __("Month", "slotly-booking") }
              ]
            }
          )
        ] })
      ] }),
      r3.status === "loading" && !d3 && /* @__PURE__ */ a3(Loading, { rows: 4 }),
      r3.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: r3.error, onRetry: r3.reload }),
      d3 && /* @__PURE__ */ a3("div", { class: r3.status === "refreshing" ? "is-refreshing" : "", children: [
        shown === "day" && /* @__PURE__ */ a3("div", { class: "bdvb-av__day", children: [
          !d3.rows.length && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("No sessions on this day.", "slotly-booking") }),
          d3.rows.map((row) => /* @__PURE__ */ a3("div", { class: "bdvb-av__row", children: [
            /* @__PURE__ */ a3("div", { class: "bdvb-av__rowhead", children: [
              /* @__PURE__ */ a3("strong", { children: name(row.clinic) }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("%1$d of %2$d booked", "slotly-booking"), row.count.booked + row.count.held, row.count.total) })
            ] }),
            /* @__PURE__ */ a3("div", { class: "bdvb-av__slots", children: row.slots.map((s3, i3) => {
              let text = `${s3.time} \xB7 ${s3.who} \xB7 ${s3.state === "booked" ? __("Booked", "slotly-booking") : s3.state === "held" ? HELD : __("Free", "slotly-booking")}`;
              return s3.ref && onOpen ? /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-av__slot is-${s3.state}`, title: `${text} \xB7 ${__("Open the booking", "slotly-booking")}`, "aria-label": `${text}. ${__("Open the booking", "slotly-booking")}`, onClick: () => onOpen(s3.ref), children: s3.time }, i3) : /* @__PURE__ */ a3("span", { class: `bdvb-av__slot is-${s3.state}`, title: text, children: s3.time }, i3);
            }) })
          ] }, row.clinic))
        ] }),
        shown === "week" && /* @__PURE__ */ a3("div", { class: "bdvb-table-wrap bdvb-av__weekwrap", children: /* @__PURE__ */ a3("table", { class: "bdvb-table bdvb-av__week", children: [
          /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
            /* @__PURE__ */ a3("th", { children: __("Clinic", "slotly-booking") }),
            d3.days.map((day2) => /* @__PURE__ */ a3("th", { class: day2 === d3.today ? "is-today" : "", children: dayLabel(day2) }, day2))
          ] }) }),
          /* @__PURE__ */ a3("tbody", { children: [
            Object.keys(d3.cells).length === 0 && /* @__PURE__ */ a3("tr", { children: /* @__PURE__ */ a3("td", { colSpan: 8, class: "bdvb-hint", children: __("No sessions this week.", "slotly-booking") }) }),
            Object.entries(d3.cells).map(([cid, byDay]) => /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("tr", { children: [
                /* @__PURE__ */ a3("th", { scope: "row", children: onOpenDay ? /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", title: __("See bookings at this clinic this week", "slotly-booking"), onClick: () => onOpenDay(d3.from, d3.to, cid), children: name(cid) }) : name(cid) }),
                d3.days.map((day2) => {
                  let c3 = byDay[day2];
                  return /* @__PURE__ */ a3("td", { children: c3 ? /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-av__cell ${pct(c3) >= 100 ? "is-full" : pct(c3) >= 50 ? "is-busy" : ""} ${isPicked(day2, cid) ? "is-picked" : ""}`, "aria-expanded": isPicked(day2, cid) ? "true" : "false", "aria-label": sprintf(__("%1$s, %2$s: %3$d of %4$d taken. Show the bookings", "slotly-booking"), name(cid), dayLabel(day2), c3.booked + c3.held, c3.total), onClick: () => toggle(day2, cid), children: [
                    /* @__PURE__ */ a3("span", { class: "bdvb-av__n", children: sprintf(__("%1$d/%2$d", "slotly-booking"), c3.booked + c3.held, c3.total) }),
                    /* @__PURE__ */ a3(Bar, { c: c3 })
                  ] }) : /* @__PURE__ */ a3("span", { class: "bdvb-av__none", children: "-" }) }, day2);
                })
              ] }),
              panel(cid, byDay) && /* @__PURE__ */ a3("tr", { class: "bdvb-av__open", children: /* @__PURE__ */ a3("td", { colSpan: 8, children: panel(cid, byDay) }) })
            ] }, cid))
          ] })
        ] }) }),
        shown === "week" && /* @__PURE__ */ a3("ul", { class: "bdvb-avm", "aria-label": __("Availability by clinic", "slotly-booking"), children: [
          Object.keys(d3.cells).length === 0 && /* @__PURE__ */ a3("li", { class: "bdvb-hint", children: __("No sessions this week.", "slotly-booking") }),
          Object.entries(d3.cells).map(([cid, byDay]) => {
            let t3 = Object.values(byDay).reduce((a4, c3) => ({ total: a4.total + c3.total, booked: a4.booked + c3.booked, held: a4.held + c3.held }), { total: 0, booked: 0, held: 0 }), free = t3.total - t3.booked - t3.held;
            return /* @__PURE__ */ a3("li", { class: "bdvb-avm__clinic", children: [
              /* @__PURE__ */ a3("div", { class: "bdvb-avm__head", children: [
                /* @__PURE__ */ a3("span", { class: "bdvb-ico bdvb-ico--clinics", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "pin", size: 15 }) }),
                /* @__PURE__ */ a3("span", { class: "bdvb-avm__name", children: [
                  onOpenDay ? /* @__PURE__ */ a3("button", { type: "button", onClick: () => onOpenDay(d3.from, d3.to, cid), children: name(cid) }) : /* @__PURE__ */ a3("strong", { children: name(cid) }),
                  /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("%1$d free of %2$d \xB7 %3$d%% full", "slotly-booking"), free, t3.total, pct(t3)) })
                ] }),
                /* @__PURE__ */ a3("span", { class: "bdvb-avm__ring", style: { "--p": `${pct(t3)}%` }, "aria-hidden": "true", children: /* @__PURE__ */ a3("span", { children: [
                  pct(t3),
                  "%"
                ] }) })
              ] }),
              /* @__PURE__ */ a3("div", { class: "bdvb-avm__days", children: d3.days.map((day2) => {
                let c3 = byDay[day2], wd = new Intl.DateTimeFormat("en-GB", { weekday: "narrow", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${day2}T12:00:00Z`));
                return c3 ? /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-avm__day ${pct(c3) >= 100 ? "is-full" : pct(c3) >= 50 ? "is-busy" : "is-free"} ${day2 === d3.today ? "is-today" : ""} ${isPicked(day2, cid) ? "is-picked" : ""}`, "aria-expanded": isPicked(day2, cid) ? "true" : "false", onClick: () => toggle(day2, cid), "aria-label": sprintf(__("%1$s: %2$d free of %3$d. Show the bookings", "slotly-booking"), dayLabel(day2), c3.total - c3.booked - c3.held, c3.total), children: [
                  /* @__PURE__ */ a3("span", { class: "bdvb-avm__wd", children: wd }),
                  /* @__PURE__ */ a3("strong", { children: c3.total - c3.booked - c3.held }),
                  /* @__PURE__ */ a3(Bar, { c: c3 })
                ] }, day2) : /* @__PURE__ */ a3("span", { class: `bdvb-avm__day is-none ${day2 === d3.today ? "is-today" : ""}`, "aria-hidden": "true", children: [
                  /* @__PURE__ */ a3("span", { class: "bdvb-avm__wd", children: wd }),
                  /* @__PURE__ */ a3("strong", { children: "-" })
                ] }, day2);
              }) }),
              panel(cid, byDay)
            ] }, cid);
          })
        ] }),
        shown === "month" && /* @__PURE__ */ a3("div", { class: "bdvb-av__month", children: [
          ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w3) => /* @__PURE__ */ a3("span", { class: "bdvb-av__wd", children: __(w3) }, w3)),
          Array.from({ length: ((/* @__PURE__ */ new Date(`${d3.from}T12:00:00Z`)).getUTCDay() + 6) % 7 }, (_3, i3) => /* @__PURE__ */ a3("span", {}, `x${i3}`)),
          d3.days.map((day2) => {
            let c3 = Object.values(d3.cells).reduce((a4, byDay) => byDay[day2] ? { total: a4.total + byDay[day2].total, booked: a4.booked + byDay[day2].booked, held: a4.held + byDay[day2].held } : a4, { total: 0, booked: 0, held: 0 });
            return /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-av__mday ${day2 === d3.today ? "is-today" : ""} ${c3.total ? pct(c3) >= 100 ? "is-full" : "" : "is-closed"}`, disabled: !c3.total, onClick: () => (setView("day"), setDate(day2)), children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-av__mnum", children: Number(day2.slice(8)) }),
              c3.total > 0 && /* @__PURE__ */ a3("span", { class: "bdvb-av__n", children: sprintf(__("%d free", "slotly-booking"), c3.total - c3.booked - c3.held) }),
              c3.total > 0 && /* @__PURE__ */ a3(Bar, { c: c3 })
            ] }, day2);
          })
        ] }),
        /* @__PURE__ */ a3("p", { class: "bdvb-av__legend", children: [
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("i", { class: "is-booked" }),
            __("Booked", "slotly-booking")
          ] }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("i", { class: "is-held" }),
            HELD
          ] }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("i", { class: "is-free" }),
            __("Free", "slotly-booking")
          ] }),
          onOpenDay && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => shown === "day" ? onOpenDay(d3.date, d3.date, clinic) : onOpenDay(d3.from, d3.to, clinic), children: [
            /* @__PURE__ */ a3(Icon, { name: "calendar", size: 14 }),
            " ",
            __("See these bookings", "slotly-booking")
          ] })
        ] })
      ] })
    ] });
  }

  // assets/src/admin/app/pages/Bookings.jsx
  var STATUS2 = [
    ["confirmed", __("Confirmed", "slotly-booking")],
    ["attended", __("Showed", "slotly-booking")],
    ["no_show", __("No-show", "slotly-booking")],
    ["pending_payment", __("Awaiting payment", "slotly-booking")],
    ["cancelled", __("Cancelled", "slotly-booking")]
  ].filter(([k2]) => k2 !== "pending_payment");
  var PAYMENTS = [
    ["paid", __("Paid online", "slotly-booking")],
    ["to_collect", __("To collect in clinic", "slotly-booking")],
    ["unpaid", __("Unpaid", "slotly-booking")],
    ["refunded", __("Refunded", "slotly-booking")]
  ], iso2 = (dt) => `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`, day = (n2) => {
    let d3 = /* @__PURE__ */ new Date();
    return d3.setDate(d3.getDate() + n2), iso2(d3);
  }, PRESETS = {
    today: () => ({ from: day(0), to: day(0) }),
    tomorrow: () => ({ from: day(1), to: day(1) }),
    yesterday: () => ({ from: day(-1), to: day(-1) }),
    next7: () => ({ from: day(0), to: day(6) }),
    next30: () => ({ from: day(0), to: day(29) }),
    last30: () => ({ from: day(-29), to: day(0) }),
    upcoming: () => ({ from: day(0), to: day(365) })
  }, START = { preset: "next7", ...PRESETS.next7(), dateBy: "appointment", q: "", status: [], channel: [], payment: [], service: "", clinic: "", clinician: "", landing: "", sort: "asc", page: 1, tests: !1 };
  function useDebounced(value, ms = 250) {
    let [v3, setV] = d2(value);
    return A2(() => {
      let id = setTimeout(() => setV(value), ms);
      return () => clearTimeout(id);
    }, [value, ms]), v3;
  }
  var ISO = /^\d{4}-\d{2}-\d{2}$/;
  function fromLink() {
    let q2 = hashQuery();
    if (![...q2.keys()].length) return START;
    let listOf = (k2, allowed) => (q2.get(k2) || "").split(",").filter((v3) => allowed.includes(v3)), from = ISO.test(q2.get("from") || "") ? q2.get("from") : null, to = ISO.test(q2.get("to") || "") ? q2.get("to") : from;
    return {
      ...START,
      ...from ? { preset: "custom", from, to } : q2.get("range") === "all" ? { preset: "all" } : {},
      ...q2.get("by") === "booked" ? { dateBy: "booked", sort: "desc" } : {},
      channel: listOf("channel", CHANNEL_LIST.map((c3) => c3[0])),
      status: listOf("status", STATUS2.map((c3) => c3[0])),
      payment: listOf("payment", PAYMENTS.map((c3) => c3[0])),
      // Landing page (Overview "Pages that bring bookings"): a path only.
      landing: /^\/[\w\/.%~-]{0,119}$/.test(q2.get("landing") || "") ? q2.get("landing") : ""
    };
  }
  function Bookings() {
    let [f4, setF] = d2(fromLink), search = T2(null);
    A2(() => {
      let v3 = search.current?.value || "";
      v3 && v3 !== f4.q && setF((x2) => ({ ...x2, q: v3, preset: "all", page: 1 }));
    }, []);
    let [open, setOpen] = d2(null), [creating, setCreating] = d2(!1), q2 = useDebounced(f4.q), params = new URLSearchParams({
      ...f4.preset === "all" ? { range: "all" } : { from: f4.from, to: f4.to },
      ...f4.dateBy === "booked" ? { date_by: "booked" } : {},
      ...q2.trim() ? { q: q2.trim() } : {},
      ...f4.status.length ? { status: f4.status.join(",") } : {},
      ...f4.channel.length ? { channel: f4.channel.join(",") } : {},
      ...f4.payment.length ? { payment: f4.payment.join(",") } : {},
      ...f4.service ? { service: f4.service } : {},
      ...f4.clinic ? { clinic: f4.clinic } : {},
      ...f4.clinician ? { clinician: f4.clinician } : {},
      ...f4.tests ? { tests: "1" } : {},
      ...f4.landing ? { landing: f4.landing } : {},
      sort: f4.sort,
      page: String(f4.page)
    }).toString(), list = useLoad(`admin/bookings?${params}`), [changes, setChanges] = d2(0), refresh = () => (list.reload(), setChanges((n2) => n2 + 1)), rota = useLoad("admin/rota"), d3 = list.data, set = (patch) => setF((x2) => ({ ...x2, page: 1, ...patch })), toggle = (key, value) => set({ [key]: f4[key].includes(value) ? f4[key].filter((v3) => v3 !== value) : [...f4[key], value] }), preset = (p3) => set(p3 === "all" || p3 === "custom" ? { preset: p3 } : { preset: p3, ...PRESETS[p3]() }), active = f4.q || f4.status.length || f4.channel.length || f4.payment.length || f4.service || f4.clinic || f4.clinician || f4.tests || f4.landing, pages = d3 ? Math.max(1, Math.ceil(d3.total / d3.per_page)) : 1, many = (rota.data?.clinics || []).length > 1, c3 = d3?.cards;
    return /* @__PURE__ */ a3("section", { class: "bdvb-bookings", children: [
      /* @__PURE__ */ a3(
        PageHeader,
        {
          title: __("Bookings", "slotly-booking"),
          description: __("Search, filter and open any booking.", "slotly-booking"),
          actions: /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => setCreating(!0), children: __("New booking", "slotly-booking") })
        }
      ),
      c3 && /* @__PURE__ */ a3("div", { class: "bdvb-statcards", children: [
        /* @__PURE__ */ a3(StatCard, { label: __("Today", "slotly-booking"), icon: "sun", hue: "orange", value: c3.today.value, hint: sprintf(__("%1$d showed, %2$d to go", "slotly-booking"), c3.today.attended, c3.today.left), active: f4.preset === "today" && !active, onClick: () => setF({ ...START, ...PRESETS.today(), preset: "today" }) }),
        /* @__PURE__ */ a3(StatCard, { label: __("Yesterday", "slotly-booking"), icon: "history", hue: "indigo", value: c3.yesterday.value, hint: sprintf(_n("%d no-show", "%d no-shows", c3.yesterday.no_show, "slotly-booking"), c3.yesterday.no_show), active: f4.preset === "yesterday" && !active, onClick: () => setF({ ...START, ...PRESETS.yesterday(), preset: "yesterday" }) }),
        /* @__PURE__ */ a3(StatCard, { label: __("Upcoming", "slotly-booking"), icon: "calendar", hue: "blue", value: c3.upcoming.value, hint: __("Confirmed from today", "slotly-booking"), active: f4.preset === "upcoming" && !active, onClick: () => setF({ ...START, ...PRESETS.upcoming(), preset: "upcoming", status: ["confirmed", "pending_payment"] }) }),
        /* @__PURE__ */ a3(StatCard, { label: __("Cancelled", "slotly-booking"), icon: "xcircle", hue: "coral", value: c3.cancelled.value, hint: __("Last 30 days", "slotly-booking"), tone: c3.cancelled.value > 0 ? "danger" : void 0, active: f4.status.length === 1 && f4.status[0] === "cancelled", onClick: () => setF({ ...START, preset: "all", status: ["cancelled"], sort: "desc" }) }),
        !1,
        c3.collect.pence !== null && /* @__PURE__ */ a3(StatCard, { label: __("To collect today", "slotly-booking"), icon: "wallet", hue: "green", value: money(c3.collect.pence), hint: __("Paid at the clinic", "slotly-booking"), active: !1, onClick: () => setF({ ...START, ...PRESETS.today(), preset: "today", payment: ["to_collect"] }) })
      ] }),
      /* @__PURE__ */ a3(
        AvailabilityBoard,
        {
          onOpen: setOpen,
          refresh: changes,
          onOpenDay: (from, to, clinic) => {
            setF({ ...START, preset: "custom", from, to: to || from, clinic: clinic ? String(clinic) : "" }), requestAnimationFrame(() => document.querySelector(".bdvb-bookings .bdvb-finder")?.scrollIntoView({ behavior: "smooth", block: "start" }));
          }
        }
      ),
      /* @__PURE__ */ a3("div", { class: "bdvb-finder", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-finder__top", children: [
          /* @__PURE__ */ a3("label", { class: "bdvb-search", children: [
            /* @__PURE__ */ a3(Icon, { name: "search" }),
            /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Search bookings", "slotly-booking") }),
            /* @__PURE__ */ a3("input", { ref: search, type: "search", autoComplete: "off", value: f4.q, placeholder: __("Search name, email, phone, ref or clinic", "slotly-booking"), onInput: (e3) => set({ q: e3.currentTarget.value, ...e3.currentTarget.value && f4.preset !== "all" && !f4.q ? { preset: "all" } : {} }) })
          ] }),
          /* @__PURE__ */ a3(
            Segmented,
            {
              label: __("Dates", "slotly-booking"),
              value: f4.preset,
              onChange: preset,
              options: [
                { value: "today", label: __("Today", "slotly-booking") },
                { value: "tomorrow", label: __("Tomorrow", "slotly-booking") },
                { value: "next7", label: __("Next 7 days", "slotly-booking") },
                { value: "last30", label: __("Last 30 days", "slotly-booking") },
                { value: "all", label: __("All", "slotly-booking") },
                { value: "custom", label: __("Custom", "slotly-booking") }
              ]
            }
          )
        ] }),
        f4.preset === "custom" && /* @__PURE__ */ a3("div", { class: "bdvb-range", children: [
          /* @__PURE__ */ a3(
            Segmented,
            {
              label: __("Date of", "slotly-booking"),
              value: f4.dateBy,
              onChange: (v3) => set({ dateBy: v3 }),
              options: [
                { value: "appointment", label: __("Appointment", "slotly-booking") },
                { value: "booked", label: __("Booked on", "slotly-booking") }
              ]
            }
          ),
          /* @__PURE__ */ a3("input", { class: "bdvb-input", type: "date", "aria-label": __("From", "slotly-booking"), value: f4.from, onChange: (e3) => e3.currentTarget.value && set({ from: e3.currentTarget.value }) }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("to", "slotly-booking") }),
          /* @__PURE__ */ a3("input", { class: "bdvb-input", type: "date", "aria-label": __("To", "slotly-booking"), value: f4.to, min: f4.from, onChange: (e3) => e3.currentTarget.value && set({ to: e3.currentTarget.value }) })
        ] }),
        !1,
        /* @__PURE__ */ a3(ChipRow, { label: __("Status", "slotly-booking"), items: STATUS2, chosen: f4.status, counts: d3?.facets.status, onToggle: (v3) => toggle("status", v3) }),
        !1,
        !1,
        /* @__PURE__ */ a3("div", { class: "bdvb-finder__more", children: [
          /* @__PURE__ */ a3(PillSelect, { label: __("Service", "slotly-booking"), all: __("All services", "slotly-booking"), value: f4.service, onChange: (v3) => set({ service: v3 }), options: (rota.data?.services || []).map((s3) => [String(s3.id), s3.name]) }),
          many && /* @__PURE__ */ a3(PillSelect, { label: __("Clinic", "slotly-booking"), all: __("All clinics", "slotly-booking"), value: f4.clinic, onChange: (v3) => set({ clinic: v3 }), options: (rota.data?.clinics || []).map((s3) => [String(s3.id), d3?.facets.clinic ? sprintf(__("%1$s (%2$d)", "slotly-booking"), s3.name, d3.facets.clinic[s3.id] || 0) : s3.name]) }),
          /* @__PURE__ */ a3(PillSelect, { label: __("Clinician", "slotly-booking"), all: __("All clinicians", "slotly-booking"), value: f4.clinician, onChange: (v3) => set({ clinician: v3 }), options: (rota.data?.clinicians || []).map((s3) => [String(s3.id), s3.name]) }),
          /* @__PURE__ */ a3(PillSelect, { label: __("Order", "slotly-booking"), value: f4.sort, onChange: (v3) => set({ sort: v3 }), options: [["asc", __("Earliest first", "slotly-booking")], ["desc", __("Latest first", "slotly-booking")], ...many ? [["clinic", __("By clinic", "slotly-booking")]] : []] }),
          (f4.tests || d3?.tests_n > 0) && /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-fchip ${f4.tests ? "is-on" : ""}`, "aria-pressed": f4.tests ? "true" : "false", onClick: () => set({ tests: !f4.tests, preset: "all", sort: "desc" }), children: [
            __("Test bookings", "slotly-booking"),
            /* @__PURE__ */ a3("span", { class: "bdvb-fchip__n", children: d3?.tests_n || 0 })
          ] }),
          active && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setF((x2) => ({ ...START, preset: x2.preset, from: x2.from, to: x2.to })), children: __("Clear filters", "slotly-booking") })
        ] })
      ] }),
      list.status === "loading" && !d3 && /* @__PURE__ */ a3(Loading, { rows: 8 }),
      list.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: list.error, onRetry: list.reload }),
      d3 && d3.rows.length === 0 && /* @__PURE__ */ a3(
        Empty,
        {
          text: f4.tests ? __("No removed test bookings here.", "slotly-booking") : active ? __("No bookings match these filters.", "slotly-booking") : __("No bookings in these dates yet.", "slotly-booking"),
          action: active && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setF((x2) => ({ ...START, preset: x2.preset, from: x2.from, to: x2.to })), children: __("Clear filters", "slotly-booking") })
        }
      ),
      d3 && d3.rows.length > 0 && /* @__PURE__ */ a3("div", { class: `bdvb-results ${list.status === "refreshing" ? "is-refreshing" : ""}`, children: [
        /* @__PURE__ */ a3("p", { class: "bdvb-results__count", children: sprintf(_n("%d booking", "%d bookings", d3.total, "slotly-booking"), d3.total) }),
        /* @__PURE__ */ a3("div", { class: "bdvb-table-wrap", children: /* @__PURE__ */ a3("table", { class: "bdvb-table bdvb-table--rows bdvb-bktable", children: [
          /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
            /* @__PURE__ */ a3("th", { children: __("Patient", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Appointment", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Service", "slotly-booking") }),
            many && /* @__PURE__ */ a3("th", { children: __("Clinic", "slotly-booking") }),
            !1,
            /* @__PURE__ */ a3("th", { children: __("Status", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Payment", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Ref", "slotly-booking") })
          ] }) }),
          /* @__PURE__ */ a3("tbody", { children: d3.rows.map((r3) => /* @__PURE__ */ a3("tr", { class: "bdvb-bkrow is-clickable", onClick: (e3) => !e3.target.closest("a, button") && setOpen(r3.ref), children: [
            /* @__PURE__ */ a3("td", { class: "bk-who", children: /* @__PURE__ */ a3("span", { class: "bdvb-who", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-avatar bdvb-avatar--sm", "aria-hidden": "true", children: (r3.name || "?").split(" ").map((w3) => w3[0]).slice(0, 2).join("") }),
              /* @__PURE__ */ a3("span", { children: [
                /* @__PURE__ */ a3("strong", { class: "bdvb-block", children: r3.name || __("No name", "slotly-booking") }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: r3.phone || r3.email })
              ] })
            ] }) }),
            /* @__PURE__ */ a3("td", { class: "bk-when", children: [
              /* @__PURE__ */ a3("strong", { class: "bdvb-block", children: dayLabel(r3.date) }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: r3.time })
            ] }),
            /* @__PURE__ */ a3("td", { class: "bk-what", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-block", children: r3.service }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
                many && r3.clinic && /* @__PURE__ */ a3("span", { class: "bk-mclinic", children: [
                  r3.clinic,
                  " \xB7 "
                ] }),
                (many ? [r3.clinician] : [r3.clinic, r3.clinician]).filter(Boolean).join(" \xB7 ")
              ] }),
              r3.group && /* @__PURE__ */ a3("span", { class: "bdvb-pill bdvb-pill--info", children: sprintf(__("Group %1$s \xB7 %2$d of %3$d", "slotly-booking"), r3.group.ref, r3.group.n, r3.group.of) })
            ] }),
            many && /* @__PURE__ */ a3("td", { class: "bk-where", children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", title: __("Only this clinic", "slotly-booking"), onClick: () => r3.clinic_id && set({ clinic: String(r3.clinic_id) }), children: r3.clinic || "-" }) }),
            !1,
            /* @__PURE__ */ a3("td", { class: "bk-status", children: /* @__PURE__ */ a3(StatusBadge, { status: r3.status }) }),
            /* @__PURE__ */ a3("td", { class: "bk-pay", children: /* @__PURE__ */ a3(PaymentBadge, { r: r3 }) }),
            /* @__PURE__ */ a3("td", { class: "bk-ref", children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link bdvb-mono", onClick: () => setOpen(r3.ref), children: r3.ref }) })
          ] }, r3.ref)) })
        ] }) }),
        pages > 1 && /* @__PURE__ */ a3("nav", { class: "bdvb-pager", "aria-label": __("Pages", "slotly-booking"), children: [
          /* @__PURE__ */ a3(Button, { size: "sm", disabled: f4.page <= 1, onClick: () => setF((x2) => ({ ...x2, page: x2.page - 1 })), children: __("Previous", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { children: sprintf(__("Page %1$d of %2$d", "slotly-booking"), f4.page, pages) }),
          /* @__PURE__ */ a3(Button, { size: "sm", disabled: f4.page >= pages, onClick: () => setF((x2) => ({ ...x2, page: x2.page + 1 })), children: __("Next", "slotly-booking") })
        ] })
      ] }),
      open && /* @__PURE__ */ a3(BookingDrawer, { refCode: open, onClose: () => setOpen(null), onChanged: refresh }),
      creating && /* @__PURE__ */ a3(
        NewBooking,
        {
          onClose: () => setCreating(!1),
          onDone: (ref) => {
            setCreating(!1), refresh(), setOpen(ref);
          }
        }
      )
    ] });
  }
  function StatCard({ label, value, hint, onClick, active, tone, icon, hue = "blue" }) {
    return /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-statcard bdvb-statcard--${hue} ${active ? "is-active" : ""} ${tone ? `bdvb-statcard--${tone}` : ""}`, "aria-pressed": active ? "true" : "false", onClick, children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-statcard__top", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-statcard__label", children: label }),
        icon && /* @__PURE__ */ a3("span", { class: "bdvb-statcard__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: icon, size: 16 }) })
      ] }),
      /* @__PURE__ */ a3("span", { class: "bdvb-statcard__value", children: value }),
      /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: hint })
    ] });
  }
  function ChipRow({ label, items, chosen, counts = {}, onToggle, hideEmpty }) {
    let shown = items.filter(([k2]) => !hideEmpty || chosen.includes(k2) || (counts?.[k2] || 0) > 0);
    return /* @__PURE__ */ a3("div", { class: "bdvb-chiprow", role: "group", "aria-label": label, children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-chiprow__label", children: label }),
      shown.map(([k2, text]) => {
        let on = chosen.includes(k2), n2 = counts?.[k2] || 0;
        return /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-fchip ${on ? "is-on" : ""}`, "aria-pressed": on ? "true" : "false", disabled: !on && n2 === 0, onClick: () => onToggle(k2), children: [
          text,
          /* @__PURE__ */ a3("span", { class: "bdvb-fchip__n", children: n2 })
        ] }, k2);
      })
    ] });
  }
  function PillSelect({ label, all, value, onChange, options }) {
    return /* @__PURE__ */ a3("label", { class: `bdvb-pillselect ${value && all ? "is-on" : ""}`, children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: label }),
      /* @__PURE__ */ a3("select", { value, onChange: (e3) => onChange(e3.currentTarget.value), children: [
        all && /* @__PURE__ */ a3("option", { value: "", children: all }),
        options.map(([v3, t3]) => /* @__PURE__ */ a3("option", { value: v3, children: t3 }, v3))
      ] })
    ] });
  }
  function PaymentBadge({ r: r3 }) {
    return r3.refunded_pence > 0 ? /* @__PURE__ */ a3(Badge, { tone: "neutral", children: sprintf(__("Refunded %s", "slotly-booking"), money(r3.refunded_pence, r3.currency)) }) : r3.status === "cancelled" ? /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("None", "slotly-booking") }) : r3.paid_pence > 0 && r3.clinic_pence > 0 ? /* @__PURE__ */ a3("span", { class: "bdvb-stack", children: [
      /* @__PURE__ */ a3(Badge, { tone: "success", children: sprintf(__("Paid %s", "slotly-booking"), money(r3.paid_pence, r3.currency)) }),
      /* @__PURE__ */ a3(Badge, { tone: "warning", children: sprintf(__("%s at clinic", "slotly-booking"), money(r3.clinic_pence, r3.currency)) })
    ] }) : r3.paid_pence > 0 ? /* @__PURE__ */ a3(Badge, { tone: "success", children: sprintf(__("Paid %s", "slotly-booking"), money(r3.paid_pence, r3.currency)) }) : r3.clinic_pence > 0 ? /* @__PURE__ */ a3(Badge, { tone: "warning", children: sprintf(__("%s at clinic", "slotly-booking"), money(r3.clinic_pence, r3.currency)) }) : /* @__PURE__ */ a3(Badge, { children: __("Unpaid", "slotly-booking") });
  }

  // assets/src/admin/app/pages/Today.jsx
  var iso3 = (d3) => d3.toISOString().slice(0, 10), shift = (date, n2) => {
    let d3 = /* @__PURE__ */ new Date(`${date}T12:00:00Z`);
    return d3.setUTCDate(d3.getUTCDate() + n2), iso3(d3);
  }, todayLocal = () => new Intl.DateTimeFormat("en-CA", { timeZone: cfg.timezone || void 0, year: "numeric", month: "2-digit", day: "2-digit" }).format(/* @__PURE__ */ new Date()), clock = (ts) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: cfg.timezone || void 0 }).format(new Date(ts * 1e3));
  var mins = (n2) => n2 < 60 ? sprintf(_n("%d min", "%d mins", n2, "slotly-booking"), n2) : n2 % 60 ? sprintf(__("%1$dh %2$dm", "slotly-booking"), Math.floor(n2 / 60), n2 % 60) : sprintf(_n("%d hour", "%d hours", n2 / 60, "slotly-booking"), n2 / 60), initials = (name) => (name || "?").split(" ").filter(Boolean).map((w3) => w3[0]).slice(0, 2).join("").toUpperCase(), waiting = (r3) => r3.status === "confirmed" || r3.status === "pending_payment", nextUp = (d3, now) => d3.clinics.flatMap((c3) => c3.rows.map((r3) => ({ ...r3, clinic: c3.name }))).filter((r3) => r3.status === "confirmed" && r3.ends > now).sort((a4, b) => a4.starts - b.starts)[0] || null;
  function DayBoard({ d: d3, isToday, now, onOpen }) {
    let rows = d3.clinics.flatMap((c3) => c3.rows.map((r3) => ({ ...r3, clinic: c3.name }))), k2 = d3.kpi, left = rows.filter((r3) => r3.status === "confirmed" || r3.status === "pending_payment").length, next = isToday ? nextUp(d3, now) : null, first = !isToday && rows.length ? [...rows].sort((a4, b) => a4.starts - b.starts)[0] : null, pct3 = (n2) => `${k2.booked ? 100 * n2 / k2.booked : 0}%`;
    return /* @__PURE__ */ a3("div", { class: `bdvb-dayboard ${k2.booked ? "" : "is-empty"}`, children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-dayboard__next", children: next ? /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-dayboard__label", children: next.starts <= now ? __("With us now", "slotly-booking") : sprintf(__("Next up in %s", "slotly-booking"), mins(Math.max(1, Math.round((next.starts - now) / 60)))) }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-dayboard__who", onClick: () => onOpen(next.ref), children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-dayboard__time", children: next.time }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("strong", { children: next.name || __("No name", "slotly-booking") }),
            /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-block", children: [next.service, next.clinic, next.clinician].filter(Boolean).join(" \xB7 ") })
          ] })
        ] })
      ] }) : first ? /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-dayboard__label", children: __("First appointment", "slotly-booking") }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-dayboard__who", onClick: () => onOpen(first.ref), children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-dayboard__time", children: first.time }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("strong", { children: first.name || __("No name", "slotly-booking") }),
            /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-block", children: [first.service, first.clinic].filter(Boolean).join(" \xB7 ") })
          ] })
        ] })
      ] }) : /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-dayboard__label", children: isToday ? __("Next up", "slotly-booking") : __("First appointment", "slotly-booking") }),
        k2.booked ? /* @__PURE__ */ a3("p", { class: "bdvb-dayboard__done", children: left ? sprintf(_n("No one else is due today. %d appointment still needs marking as arrived or no-show.", "No one else is due today. %d appointments still need marking as arrived or no-show.", left, "slotly-booking"), left) : __("Everyone booked today has been seen.", "slotly-booking") }) : /* @__PURE__ */ a3("div", { class: "bdvb-dayboard__quiet", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-ico bdvb-ico--lg bdvb-ico--today", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "calendar", size: 20 }) }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("strong", { children: __("A clear day", "slotly-booking") }),
            /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-block", children: __("No appointments booked yet.", "slotly-booking") })
          ] })
        ] })
      ] }) }),
      k2.booked > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-dayboard__progress", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-dayboard__row", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-dayboard__label", children: __("Progress", "slotly-booking") }),
          /* @__PURE__ */ a3("strong", { children: sprintf(__("%1$d of %2$d seen", "slotly-booking"), k2.attended, k2.booked) })
        ] }),
        /* @__PURE__ */ a3("span", { class: "bdvb-dayboard__bar", role: "img", "aria-label": sprintf(__("%1$d seen, %2$d no-show, %3$d still to come", "slotly-booking"), k2.attended, k2.no_show, left), children: [
          /* @__PURE__ */ a3("span", { class: "is-seen", style: { width: pct3(k2.attended) } }),
          /* @__PURE__ */ a3("span", { class: "is-missed", style: { width: pct3(k2.no_show) } })
        ] }),
        /* @__PURE__ */ a3("ul", { class: "bdvb-dayboard__keys", children: [
          /* @__PURE__ */ a3("li", { children: [
            /* @__PURE__ */ a3("i", { class: "is-seen" }),
            sprintf(__("%d seen", "slotly-booking"), k2.attended)
          ] }),
          /* @__PURE__ */ a3("li", { children: [
            /* @__PURE__ */ a3("i", { class: "is-left" }),
            sprintf(__("%d to come", "slotly-booking"), left)
          ] }),
          k2.no_show > 0 && /* @__PURE__ */ a3("li", { children: [
            /* @__PURE__ */ a3("i", { class: "is-missed" }),
            sprintf(_n("%d no-show", "%d no-shows", k2.no_show, "slotly-booking"), k2.no_show)
          ] }),
          k2.cancelled > 0 && /* @__PURE__ */ a3("li", { children: sprintf(__("%d cancelled", "slotly-booking"), k2.cancelled) })
        ] })
      ] }),
      /* @__PURE__ */ a3("dl", { class: "bdvb-dayboard__figs", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-dayboard__fig", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-ico bdvb-ico--payments", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "wallet", size: 15 }) }),
          /* @__PURE__ */ a3("dt", { children: __("To collect", "slotly-booking") }),
          /* @__PURE__ */ a3("dd", { children: money(k2.to_collect_pence) })
        ] }),
        !1
      ] })
    ] });
  }
  function Appt({ r: r3, isToday, now, next, onOpen, onStatus }) {
    let due = isToday && waiting(r3) && r3.starts <= now, late = due ? Math.round((now - r3.starts) / 60) : 0, cls = ["bdvb-appt", r3.status === "no_show" ? "is-muted" : "", r3.status === "attended" ? "is-done" : "", due ? "is-due" : "", next && !due ? "is-next" : ""].filter(Boolean).join(" ");
    return /* @__PURE__ */ a3("li", { class: cls, children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-appt__time", children: [
        /* @__PURE__ */ a3("strong", { children: r3.time }),
        /* @__PURE__ */ a3("span", { children: mins(Math.round((r3.ends - r3.starts) / 60)) })
      ] }),
      /* @__PURE__ */ a3("span", { class: "bdvb-avatar bdvb-avatar--sm bdvb-appt__av", "aria-hidden": "true", children: r3.status === "attended" ? /* @__PURE__ */ a3(Icon, { name: "check", size: 16 }) : initials(r3.name) }),
      /* @__PURE__ */ a3("div", { class: "bdvb-appt__who", children: [
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-appt__name", onClick: () => onOpen(r3.ref), children: r3.name || __("No name", "slotly-booking") }),
        /* @__PURE__ */ a3("span", { class: "bdvb-appt__what", children: [r3.service + (r3.addons.length ? ` + ${r3.addons.join(", ")}` : ""), r3.clinician].filter(Boolean).join(" \xB7 ") }),
        /* @__PURE__ */ a3("span", { class: "bdvb-appt__pay", children: [
          r3.clinic_pence > 0 && r3.status !== "no_show" && /* @__PURE__ */ a3("span", { class: "bdvb-pill bdvb-pill--warning", children: sprintf(__("Collect %s", "slotly-booking"), money(r3.clinic_pence, r3.currency)) }),
          r3.paid_pence > 0 && /* @__PURE__ */ a3("span", { class: "bdvb-pill bdvb-pill--success", children: sprintf(__("Paid %s", "slotly-booking"), money(r3.paid_pence, r3.currency)) }),
          r3.group && /* @__PURE__ */ a3("span", { class: "bdvb-pill bdvb-pill--info", children: sprintf(__("Group %1$s \xB7 %2$d of %3$d", "slotly-booking"), r3.group.ref, r3.group.n, r3.group.of) }),
          !1
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-appt__status", children: [
        due && /* @__PURE__ */ a3("span", { class: "bdvb-appt__due", children: late < 1 ? __("Due now", "slotly-booking") : sprintf(__("Due %s ago", "slotly-booking"), mins(late)) }),
        next && !due && /* @__PURE__ */ a3("span", { class: "bdvb-appt__nexttag", children: __("Next", "slotly-booking") }),
        (r3.status === "attended" || r3.status === "no_show" || r3.status === "pending_payment") && /* @__PURE__ */ a3(StatusBadge, { status: r3.status }),
        /* @__PURE__ */ a3("div", { class: "bdvb-noprint bdvb-appt__actions", children: [
          r3.actions.attended && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-btn bdvb-btn--secondary bdvb-btn--sm bdvb-appt__arrived", onClick: () => onStatus("attended"), children: [
            /* @__PURE__ */ a3(Icon, { name: "check", size: 15 }),
            " ",
            __("Arrived", "slotly-booking")
          ] }),
          r3.actions.no_show && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link bdvb-appt__noshow", onClick: () => onStatus("no_show"), children: __("No-show", "slotly-booking") }),
          r3.actions.undo && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => onStatus("confirmed"), children: __("Undo", "slotly-booking") })
        ] })
      ] }),
      r3.phone ? /* @__PURE__ */ a3("a", { class: "bdvb-iconbtn bdvb-appt__call bdvb-noprint", href: `tel:${r3.phone}`, "aria-label": sprintf(__("Call %s", "slotly-booking"), r3.name), title: r3.phone, children: /* @__PURE__ */ a3(Icon, { name: "phone", size: 16 }) }) : /* @__PURE__ */ a3("span", { class: "bdvb-noprint" })
    ] });
  }
  var waited = (m3) => m3 < 60 ? sprintf(_n("%d min", "%d mins", Math.max(1, m3), "slotly-booking"), Math.max(1, m3)) : m3 < 1440 ? sprintf(_n("%d hour", "%d hours", Math.floor(m3 / 60), "slotly-booking"), Math.floor(m3 / 60)) : sprintf(_n("%d day", "%d days", Math.floor(m3 / 1440), "slotly-booking"), Math.floor(m3 / 1440));
  function Attention({ d: d3, all, onAll }) {
    let a4 = d3.attention, calls = a4.callbacks || [], todo = (a4.clinics_no_rota.length ? 1 : 0) + (a4.awaiting_payment ? 1 : 0) + calls.length;
    return /* @__PURE__ */ a3("aside", { class: "bdvb-attention bdvb-noprint", "aria-label": __("To do", "slotly-booking"), children: [
      /* @__PURE__ */ a3("h2", { children: [
        __("To do", "slotly-booking"),
        todo > 0 && /* @__PURE__ */ a3("span", { class: "bdvb-attention__n", children: todo })
      ] }),
      !todo && /* @__PURE__ */ a3("p", { class: "bdvb-attention__clear", children: [
        /* @__PURE__ */ a3(Icon, { name: "check", size: 18 }),
        " ",
        __("All clear. Nothing needs you right now.", "slotly-booking")
      ] }),
      a4.clinics_no_rota.length > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-task bdvb-task--warn", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-task__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "clock", size: 18 }) }),
        /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("strong", { children: sprintf(_n("%d clinic cannot take bookings", "%d clinics cannot take bookings", a4.clinics_no_rota.length, "slotly-booking"), a4.clinics_no_rota.length) }),
          /* @__PURE__ */ a3("p", { children: sprintf(__("%s: no working hours in the next 7 days, so patients see no times.", "slotly-booking"), a4.clinics_no_rota.join(", ")) }),
          /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--secondary bdvb-btn--sm", href: "#/rota", children: __("Add working hours", "slotly-booking") })
        ] })
      ] }),
      a4.awaiting_payment > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-task bdvb-task--warn", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-task__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "card", size: 18 }) }),
        /* @__PURE__ */ a3("div", { children: [
          /* @__PURE__ */ a3("strong", { children: sprintf(_n("%d booking not paid yet", "%d bookings not paid yet", a4.awaiting_payment, "slotly-booking"), a4.awaiting_payment) }),
          /* @__PURE__ */ a3("p", { children: __("The time is held while they pay. Send the payment link again if they need it.", "slotly-booking") }),
          /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--secondary bdvb-btn--sm", href: "#/bookings", children: __("See bookings", "slotly-booking") })
        ] })
      ] }),
      calls.length > 0 && /* @__PURE__ */ a3("section", { class: "bdvb-calls", children: [
        /* @__PURE__ */ a3("h3", { children: [
          /* @__PURE__ */ a3("span", { children: sprintf(_n("%d person wants a call", "%d people want a call", calls.length, "slotly-booking"), calls.length) }),
          !1
        ] }),
        /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("They asked for a call instead of booking online. Newest first.", "slotly-booking") }),
        /* @__PURE__ */ a3("ul", { children: (all ? calls : calls.slice(0, 5)).map((cb) => /* @__PURE__ */ a3("li", { class: cb.waiting >= 1440 ? "is-late" : "", children: [
          /* @__PURE__ */ a3("a", { class: "bdvb-calls__who", href: void 0, children: [
            /* @__PURE__ */ a3("strong", { children: cb.first_name || __("No name", "slotly-booking") }),
            /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-block", children: [cb.service, cb.clinic].filter(Boolean).join(" \xB7 ") || __("No service chosen", "slotly-booking") }),
            /* @__PURE__ */ a3("span", { class: "bdvb-calls__wait", children: [
              sprintf(__("Waiting %s", "slotly-booking"), waited(cb.waiting)),
              cb.tries > 0 && ` \xB7 ${sprintf(_n("%d try", "%d tries", cb.tries, "slotly-booking"), cb.tries)}`
            ] })
          ] }),
          cb.phone && /* @__PURE__ */ a3("a", { class: "bdvb-calls__call", href: `tel:${cb.phone}`, "aria-label": sprintf(__("Call %s", "slotly-booking"), cb.first_name || cb.phone), title: cb.phone, children: [
            /* @__PURE__ */ a3(Icon, { name: "phone", size: 16 }),
            /* @__PURE__ */ a3("span", { children: __("Call", "slotly-booking") })
          ] })
        ] }, cb.id)) }),
        calls.length > 5 && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: onAll, children: all ? __("Show fewer", "slotly-booking") : sprintf(__("Show all %d", "slotly-booking"), calls.length) })
      ] })
    ] });
  }
  function Today() {
    let [date, setDate] = d2(todayLocal()), [clinic, setClinic] = d2(""), [open, setOpen] = d2(null), [creating, setCreating] = d2(!1), [allCalls, setAllCalls] = d2(!1), toast = useToast(), day2 = useLoad(`admin/today?date=${date}${clinic ? `&clinic=${clinic}` : ""}`), clinics = useLoad("admin/clinics"), d3 = day2.data, isToday = date === todayLocal(), [tick, setTick] = d2(0);
    A2(() => {
      let id = setInterval(() => setTick((n2) => n2 + 1), 6e4);
      return () => clearInterval(id);
    }, []);
    let now = d3 ? d3.now + tick * 60 : 0, next = d3 && isToday ? nextUp(d3, now) : null, clinicOptions = [{ value: "", label: __("All clinics", "slotly-booking") }, ...(clinics.data?.clinics || []).filter((c3) => c3.status === "open").map((c3) => ({ value: String(c3.id), label: c3.name }))];
    return /* @__PURE__ */ a3("section", { class: "bdvb-today", children: [
      /* @__PURE__ */ a3("header", { class: "bdvb-today__head", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-today__title", children: [
          /* @__PURE__ */ a3("h1", { class: "bdvb-page-title", tabIndex: -1, children: isToday ? __("Today", "slotly-booking") : dayLabel(date) }),
          /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: isToday ? `${dayLabel(date)} \xB7 ${cfg.business}` : cfg.business })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-today__tools bdvb-noprint", children: [
          /* @__PURE__ */ a3("div", { class: "bdvb-daynav", role: "group", "aria-label": __("Choose a day", "slotly-booking"), children: [
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-daynav__step", onClick: () => setDate(shift(date, -1)), "aria-label": __("Previous day", "slotly-booking"), children: "\u2039" }),
            /* @__PURE__ */ a3("label", { class: "bdvb-daynav__date", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Date", "slotly-booking") }),
              /* @__PURE__ */ a3(Icon, { name: "calendar", size: 15 }),
              /* @__PURE__ */ a3("span", { class: "bdvb-daynav__text", "aria-hidden": "true", children: isToday ? sprintf(__("Today, %s", "slotly-booking"), dayLabel(date)) : dayLabel(date) }),
              /* @__PURE__ */ a3("input", { type: "date", value: date, onClick: (e3) => e3.currentTarget.showPicker?.(), onInput: (e3) => e3.currentTarget.value && setDate(e3.currentTarget.value) })
            ] }),
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-daynav__step", onClick: () => setDate(shift(date, 1)), "aria-label": __("Next day", "slotly-booking"), children: "\u203A" })
          ] }),
          !isToday && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-today__back", onClick: () => setDate(todayLocal()), children: __("Today", "slotly-booking") }),
          clinicOptions.length > 2 && /* @__PURE__ */ a3("label", { class: "bdvb-today__clinic", children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Clinic", "slotly-booking") }),
            /* @__PURE__ */ a3("select", { value: clinic, onChange: (e3) => setClinic(e3.currentTarget.value), children: clinicOptions.map((o4) => /* @__PURE__ */ a3("option", { value: o4.value, children: o4.label }, o4.value)) })
          ] }),
          /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-iconbtn", onClick: () => window.print(), "aria-label": __("Print day sheet", "slotly-booking"), title: __("Print day sheet", "slotly-booking"), children: /* @__PURE__ */ a3(Icon, { name: "printer", size: 17 }) }),
          /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => setCreating(!0), children: __("New booking", "slotly-booking") })
        ] })
      ] }),
      day2.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 6 }),
      day2.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: day2.error, onRetry: day2.reload }),
      d3 && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3(DayBoard, { d: d3, isToday, now, onOpen: setOpen }),
        /* @__PURE__ */ a3("div", { class: "bdvb-today__grid", children: [
          /* @__PURE__ */ a3("div", { class: "bdvb-today__main", children: [
            !d3.clinics.length && /* @__PURE__ */ a3(Empty, { text: clinic ? __("No bookings at this clinic on this day.", "slotly-booking") : __("No bookings on this day yet.", "slotly-booking"), action: /* @__PURE__ */ a3(Button, { onClick: () => setCreating(!0), children: __("New booking", "slotly-booking") }) }),
            d3.clinics.map((c3) => {
              let live = c3.rows.filter((r3) => r3.status !== "cancelled"), seen = live.filter((r3) => r3.status === "attended").length, nowAt = isToday ? live.findIndex((r3) => r3.starts > now) : -1;
              return /* @__PURE__ */ a3("section", { class: "bdvb-daysheet", "aria-label": c3.name, children: [
                /* @__PURE__ */ a3("h2", { class: "bdvb-daysheet__head", children: [
                  /* @__PURE__ */ a3("span", { children: c3.name }),
                  /* @__PURE__ */ a3("span", { class: "bdvb-daysheet__count", children: sprintf(__("%1$d of %2$d seen", "slotly-booking"), seen, live.length) })
                ] }),
                /* @__PURE__ */ a3("ul", { class: "bdvb-appts", children: c3.rows.map((r3, i3) => /* @__PURE__ */ a3($, { children: [
                  i3 === nowAt && i3 > 0 && /* @__PURE__ */ a3("li", { class: "bdvb-appt-now", "aria-hidden": "true", children: /* @__PURE__ */ a3("span", { children: sprintf(__("Now %s", "slotly-booking"), clock(now)) }) }),
                  /* @__PURE__ */ a3(Appt, { r: r3, isToday, now, next: next?.ref === r3.ref, onOpen: setOpen, onStatus: (st) => setStatus(r3.ref, st, toast, day2.reload) })
                ] }, r3.ref)) })
              ] }, c3.id);
            })
          ] }),
          /* @__PURE__ */ a3(Attention, { d: d3, all: allCalls, onAll: () => setAllCalls(!allCalls) })
        ] })
      ] }),
      open && /* @__PURE__ */ a3(BookingDrawer, { refCode: open, onClose: () => setOpen(null), onChanged: day2.reload }),
      creating && /* @__PURE__ */ a3(
        NewBooking,
        {
          onClose: () => setCreating(!1),
          onDone: (ref) => {
            setCreating(!1), day2.reload(), setOpen(ref);
          }
        }
      )
    ] });
  }

  // assets/src/admin/app/components/StarterPicker.jsx
  function useStarters() {
    let [state, setState] = d2({ status: "loading" }), load = () => api("admin/starters").then((data) => setState({ status: "ok", data })).catch((error) => setState({ status: "error", error }));
    return A2(() => {
      load();
    }, []), { ...state, reload: load };
  }
  function StarterList({ starters, type, onType, picked, onPicked }) {
    let current = starters.find((s3) => s3.type === type) || starters[0];
    if (!current) return /* @__PURE__ */ a3(Empty, { text: __("No starter lists found.", "slotly-booking") });
    let groups = [];
    current.services.forEach((s3) => {
      let g3 = groups.find((x2) => x2.name === s3.category);
      g3 || groups.push(g3 = { name: s3.category, items: [] }), g3.items.push(s3);
    });
    let toggle = (slug) => onPicked(picked.includes(slug) ? picked.filter((x2) => x2 !== slug) : [...picked, slug]);
    return /* @__PURE__ */ a3("div", { class: "bdvb-starter", children: [
      onType && /* @__PURE__ */ a3(Select, { label: __("Type of business", "slotly-booking"), value: current.type, onChange: onType, options: starters.map((s3) => ({ value: s3.type, label: s3.name })) }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Prices and lengths are a starting point. Check each one before you go live.", "slotly-booking") }),
      groups.map((g3) => /* @__PURE__ */ a3("div", { class: "bdvb-starter__group", children: [
        /* @__PURE__ */ a3("p", { class: "bdvb-starter__cat", children: g3.name }),
        /* @__PURE__ */ a3("div", { class: "bdvb-checklist", children: g3.items.map((s3) => /* @__PURE__ */ a3("label", { class: "bdvb-check-inline", children: [
          /* @__PURE__ */ a3("input", { type: "checkbox", disabled: s3.exists, checked: s3.exists || picked.includes(s3.slug), onChange: () => toggle(s3.slug) }),
          /* @__PURE__ */ a3("span", { class: "bdvb-starter__name", children: s3.name }),
          s3.exists ? /* @__PURE__ */ a3(Badge, { children: __("Already added", "slotly-booking") }) : /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
            sprintf(__("%d min", "slotly-booking"), s3.duration_min),
            ", ",
            s3.price_pence ? money(s3.price_pence) : __("Free", "slotly-booking")
          ] })
        ] }, s3.slug)) })
      ] }, g3.name))
    ] });
  }
  var freshSlugs = (starters, type) => (starters.find((s3) => s3.type === type)?.services || []).filter((s3) => !s3.exists).map((s3) => s3.slug);
  async function addStarter(type, picked) {
    return api(`admin/starters/${type}`, { method: "POST", body: { services: picked } });
  }
  function StarterDrawer({ onClose, onDone }) {
    let st = useStarters(), [type, setType] = d2(cfg.type && cfg.type !== "custom" ? cfg.type : "clinic"), [picked, setPicked] = d2(null), [busy, setBusy] = d2(!1), toast = useToast();
    A2(() => {
      st.status === "ok" && picked === null && setPicked(freshSlugs(st.data, type));
    }, [st.status]);
    let changeType = (t3) => {
      setType(t3), setPicked(freshSlugs(st.data, t3));
    }, add = async () => {
      setBusy(!0);
      try {
        let res = await addStarter(type, picked);
        toast(sprintf(__("%d services added. Switched on and ready to edit.", "slotly-booking"), res.added.services)), onDone();
      } catch (e3) {
        toast(e3.message || __("Could not add the services. Nothing was changed.", "slotly-booking"), "danger"), setBusy(!1);
      }
    };
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: __("Add starter services", "slotly-booking"),
        onClose,
        footer: /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Cancel", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: busy, disabled: !picked?.length, onClick: add, children: picked?.length ? sprintf(__("Add %d services", "slotly-booking"), picked.length) : __("Nothing to add", "slotly-booking") })
        ] }),
        children: [
          st.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 6 }),
          st.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: st.error, onRetry: st.reload }),
          st.status === "ok" && picked && /* @__PURE__ */ a3(StarterList, { starters: st.data, type, onType: changeType, picked, onPicked: setPicked })
        ]
      }
    );
  }

  // assets/src/admin/app/pages/Upgrade.jsx
  var ADDS = [
    ["card", __("Online payments and deposits", "slotly-booking"), __("Take full payment or a deposit with Stripe when people book, send payment links for phone bookings, and refund from the booking.", "slotly-booking")],
    ["calendar", __("Two-way Google Calendar", "slotly-booking"), __("Each person\u2019s Google Calendar blocks their times on the form, and every booking appears in their calendar.", "slotly-booking")],
    ["pin", __("Clinic finder and maps", "slotly-booking"), __("A page where visitors find their nearest location on a map, with the nearest one chosen for them on the form.", "slotly-booking")],
    ["phone", __("Recovery desk", "slotly-booking"), __("See people who started a booking but did not finish, follow up by phone or email, and book for them. Automatic recovery emails, WhatsApp and SMS alerts.", "slotly-booking")],
    ["gift", __("Courses, packs and gift vouchers", "slotly-booking"), __("Sell courses and packs of sessions, gift vouchers with printable codes, and consultation or patch test checks before a treatment.", "slotly-booking")],
    ["chart", __("Reports and tracking", "slotly-booking"), __("An overview dashboard, monthly reports and PDFs, data exports and backups, and Google Analytics, Tag Manager and Ads conversions.", "slotly-booking")],
    ["people", __("White label for agencies", "slotly-booking"), __("Your client sees your product name in their admin.", "slotly-booking")]
  ];
  function Upgrade() {
    let up = cfg.upgrade || {};
    return /* @__PURE__ */ a3("section", { class: "bdvb-upgrade", children: [
      /* @__PURE__ */ a3(PageHeader, { title: __("Upgrade to Slotly", "slotly-booking"), description: __("Slotly Booking is free and complete for taking bookings. Slotly adds payments and the tools that fill more of your diary.", "slotly-booking") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
        /* @__PURE__ */ a3("h2", { children: __("What Slotly adds", "slotly-booking") }),
        /* @__PURE__ */ a3("ul", { class: "bdvb-upgrade__list", children: ADDS.map(([icon, title, text]) => /* @__PURE__ */ a3("li", { children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-upgrade__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: icon }) }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("strong", { children: title }),
            /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: text })
          ] })
        ] }, title)) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
        /* @__PURE__ */ a3("h2", { children: __("Your bookings come with you", "slotly-booking") }),
        /* @__PURE__ */ a3("p", { children: __("Slotly uses the same bookings, customers, services and settings. Install it and switch it on: Slotly takes over with everything in place, and nothing is lost.", "slotly-booking") }),
        up.code && /* @__PURE__ */ a3("p", { children: [
          __("20% off your first year with the code", "slotly-booking"),
          " ",
          /* @__PURE__ */ a3("strong", { class: "bdvb-upgrade__code", children: up.code })
        ] }),
        /* @__PURE__ */ a3("p", { children: /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--primary bdvb-btn--md", href: up.url, target: "_blank", rel: "noopener noreferrer", children: __("See Slotly plans", "slotly-booking") }) })
      ] })
    ] });
  }
  function InSlotly({ children }) {
    return /* @__PURE__ */ a3("p", { class: "bdvb-hint bdvb-inslotly", children: [
      /* @__PURE__ */ a3("a", { href: "#/upgrade", children: __("Available in Slotly", "slotly-booking") }),
      children ? /* @__PURE__ */ a3($, { children: [
        ": ",
        children
      ] }) : null
    ] });
  }

  // assets/src/admin/app/pages/Services.jsx
  var PAY = [
    { value: "full", label: __("Pay in full online", "slotly-booking") },
    { value: "deposit", label: __("Deposit online, rest at the clinic", "slotly-booking") },
    { value: "in_clinic", label: __("Pay at the clinic", "slotly-booking") }
  ], FIELD_TYPES = [
    { value: "text", label: __("Short answer", "slotly-booking") },
    { value: "date_of_birth", label: __("Date of birth", "slotly-booking") },
    { value: "select", label: __("Drop-down list", "slotly-booking") },
    { value: "radio", label: __("Choose one", "slotly-booking") },
    { value: "checkbox", label: __("Tick box the patient must tick", "slotly-booking") },
    { value: "notice", label: __("Information only", "slotly-booking") }
  ];
  function Services() {
    let cat = useLoad("admin/catalogue"), [tab, setTab] = d2("services"), [edit, setEdit] = d2(null), toast = useToast(), done = (msg) => {
      toast(msg), setEdit(null), cat.reload();
    }, d3 = cat.data;
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3(
        PageHeader,
        {
          title: __("Services", "slotly-booking"),
          description: __("What patients can book, the questions they answer and the add-ons they can choose. Order here is the order on the booking form.", "slotly-booking"),
          actions: d3 && /* @__PURE__ */ a3($, { children: [
            tab === "services" && /* @__PURE__ */ a3(Button, { onClick: () => setEdit({ kind: "starter", item: null }), children: __("Add starter services", "slotly-booking") }),
            tab === "services" && /* @__PURE__ */ a3(Button, { onClick: () => setEdit({ kind: "category", item: null }), children: __("New category", "slotly-booking") }),
            /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => setEdit({ kind: tab === "services" ? "service" : tab === "questions" ? "field" : "addon", item: null }), children: tab === "services" ? __("New service", "slotly-booking") : tab === "questions" ? __("New question", "slotly-booking") : __("New add-on", "slotly-booking") })
          ] })
        }
      ),
      /* @__PURE__ */ a3("div", { class: "bdvb-tabs", role: "tablist", children: [
        ["services", __("Services", "slotly-booking")],
        ["questions", __("Questions", "slotly-booking")],
        ["addons", __("Add-ons", "slotly-booking")]
      ].map(([key, label]) => /* @__PURE__ */ a3("button", { type: "button", role: "tab", "aria-selected": tab === key ? "true" : "false", class: `bdvb-tab ${tab === key ? "is-active" : ""}`, onClick: () => setTab(key), children: label }, key)) }),
      cat.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 8 }),
      cat.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: cat.error, onRetry: cat.reload }),
      d3 && tab === "services" && /* @__PURE__ */ a3(ServiceList, { d: d3, onEdit: setEdit }),
      d3 && tab === "questions" && /* @__PURE__ */ a3("div", { class: "bdvb-card", children: d3.fields.length ? /* @__PURE__ */ a3("table", { class: "bdvb-table", children: [
        /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
          /* @__PURE__ */ a3("th", { children: __("Question", "slotly-booking") }),
          /* @__PURE__ */ a3("th", { children: __("Type", "slotly-booking") }),
          /* @__PURE__ */ a3("th", { children: __("Required", "slotly-booking") }),
          /* @__PURE__ */ a3("th", { class: "bdvb-num", children: __("Services", "slotly-booking") })
        ] }) }),
        /* @__PURE__ */ a3("tbody", { children: d3.fields.map((f4) => /* @__PURE__ */ a3("tr", { class: f4.active ? "" : "is-muted", children: [
          /* @__PURE__ */ a3("td", { children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setEdit({ kind: "field", item: f4 }), children: f4.label }) }),
          /* @__PURE__ */ a3("td", { children: FIELD_TYPES.find((t3) => t3.value === f4.type)?.label }),
          /* @__PURE__ */ a3("td", { children: f4.required ? __("Yes", "slotly-booking") : __("No", "slotly-booking") }),
          /* @__PURE__ */ a3("td", { class: "bdvb-num", children: d3.services.filter((s3) => s3.field_ids.includes(f4.id)).length })
        ] }, f4.id)) })
      ] }) : /* @__PURE__ */ a3(Empty, { text: __("No questions yet. Questions appear on the details step for the services you choose.", "slotly-booking") }) }),
      d3 && tab === "addons" && /* @__PURE__ */ a3("div", { class: "bdvb-card", children: d3.addons.length ? /* @__PURE__ */ a3("table", { class: "bdvb-table", children: [
        /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
          /* @__PURE__ */ a3("th", { children: __("Add-on", "slotly-booking") }),
          /* @__PURE__ */ a3("th", { class: "bdvb-num", children: __("Price", "slotly-booking") }),
          /* @__PURE__ */ a3("th", { children: __("Paid", "slotly-booking") }),
          /* @__PURE__ */ a3("th", { class: "bdvb-num", children: __("Services", "slotly-booking") })
        ] }) }),
        /* @__PURE__ */ a3("tbody", { children: d3.addons.map((a4) => /* @__PURE__ */ a3("tr", { class: a4.active ? "" : "is-muted", children: [
          /* @__PURE__ */ a3("td", { children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setEdit({ kind: "addon", item: a4 }), children: a4.name }) }),
          /* @__PURE__ */ a3("td", { class: "bdvb-num", children: money(a4.price_pence) }),
          /* @__PURE__ */ a3("td", { children: __("At the clinic", "slotly-booking") }),
          /* @__PURE__ */ a3("td", { class: "bdvb-num", children: d3.services.filter((s3) => s3.addon_ids.includes(a4.id)).length })
        ] }, a4.id)) })
      ] }) : /* @__PURE__ */ a3(Empty, { text: __("No add-ons yet. Add-ons are extras patients can tick, paid online or at the clinic.", "slotly-booking") }) }),
      edit?.kind === "service" && /* @__PURE__ */ a3(ServiceEditor, { item: edit.item, categoryId: edit.category_id, cat: d3, onClose: () => setEdit(null), onSaved: done }, edit.item?.id || "new"),
      edit?.kind === "starter" && /* @__PURE__ */ a3(
        StarterDrawer,
        {
          onClose: () => setEdit(null),
          onDone: () => {
            setEdit(null), cat.reload();
          }
        }
      ),
      edit?.kind === "category" && /* @__PURE__ */ a3(CategoryEditor, { item: edit.item, onClose: () => setEdit(null), onSaved: done }),
      edit?.kind === "field" && /* @__PURE__ */ a3(FieldEditor, { item: edit.item, onClose: () => setEdit(null), onSaved: done }),
      edit?.kind === "addon" && /* @__PURE__ */ a3(AddonEditor, { item: edit.item, services: d3.services, onClose: () => setEdit(null), onSaved: done })
    ] });
  }
  function SaveFooter({ form, onClose, onSave }) {
    return /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Cancel", "slotly-booking") }),
      /* @__PURE__ */ a3(Button, { variant: "primary", loading: form.saving, onClick: onSave, children: __("Save", "slotly-booking") })
    ] });
  }
  var SECTION_OF = (key) => key.startsWith("options") ? "options" : key.startsWith("needs_") ? "needs" : key === "field_ids" ? "questions" : key === "addon_ids" ? "addons" : key === "what_to_bring" || key === "description" ? "info" : null;
  function ServiceEditor({ item, categoryId, cat, onClose, onSaved }) {
    let form = useForm(
      item ? { ...item, price: toPounds(item.price_pence), deposit: toPounds(item.deposit_pence), options: (item.options || []).filter((o4) => o4.active).map(optionRow) } : { name: "", category_id: categoryId || cat.categories[0]?.id, duration_min: 15, price: "", deposit: "", pay_mode: "in_clinic", active: 1, show_on_form: 1, description: "", what_to_bring: "", field_ids: [], addon_ids: [], options: [], needs_service_id: null }
    ), v3 = form.values, e3 = form.errors, [open, setOpen] = d2({}), bodyRef = T2(null), toggle = (key) => () => setOpen((o4) => ({ ...o4, [key]: !o4[key] })), bad = new Set(Object.keys(e3).map(SECTION_OF).filter(Boolean));
    A2(() => {
      Object.keys(e3).length && (setOpen((o4) => ({ ...o4, ...Object.fromEntries([...bad].map((k2) => [k2, !0])) })), requestAnimationFrame(() => bodyRef.current?.closest(".bdvb-drawer")?.querySelector(".has-error, .bdvb-error")?.scrollIntoView({ block: "center", behavior: "smooth" })));
    }, [e3]);
    let fields = cat.fields.filter((f4) => f4.active), addons = cat.addons.filter((a4) => a4.active), others = cat.services.filter((s3) => s3.id !== item?.id && s3.active), toggleId = (key, id) => form.set(key)(v3[key].includes(id) ? v3[key].filter((x2) => x2 !== id) : [...v3[key], id]), save = () => form.submit(
      (x2) => api(item ? `admin/services/${item.id}` : "admin/services", {
        method: item ? "PUT" : "POST",
        body: {
          ...x2,
          price_pence: toPence(x2.price),
          deposit_pence: toPence(x2.deposit) ?? 0,
          duration_min: Number(x2.duration_min),
          // Options left out are switched off on the server, never deleted.
          options: x2.options.map((o4) => ({ id: o4.id, name: o4.name, duration_min: Number(o4.duration_min), price_pence: toPence(o4.price), deposit_pence: toPence(o4.deposit) ?? 0, active: 1 })),
          needs_service_id: x2.needs_service_id ? Number(x2.needs_service_id) : null,
          needs_within_months: Number(x2.needs_within_months ?? 6),
          needs_hours_before: Number(x2.needs_hours_before ?? 48),
          needs_credit_days: Number(x2.needs_credit_days ?? 0),
          needs_question: x2.needs_question || ""
        }
      })
    ).then(() => onSaved(__("Service saved.", "slotly-booking"))).catch(() => {
    }), lengths = v3.options.map((o4) => Number(o4.duration_min)).filter(Boolean), optSum = v3.options.length ? `${sprintf(_n("%d option", "%d options", v3.options.length, "slotly-booking"), v3.options.length)}${lengths.length ? `: ${lengths.join(", ")} ${__("min", "slotly-booking")}` : ""}` : __("None", "slotly-booking"), needs = cat.services.find((s3) => s3.id === Number(v3.needs_service_id)), months = Number(v3.needs_within_months ?? 6), needsSum = needs ? months ? sprintf(_n("%1$s, within %2$d month", "%1$s, within %2$d months", months, "slotly-booking"), needs.name, months) : sprintf(__("%s, any time before", "slotly-booking"), needs.name) : __("No", "slotly-booking"), asked = fields.filter((f4) => v3.field_ids.includes(f4.id)).length, offered = addons.filter((a4) => v3.addon_ids.includes(a4.id)).length, info = [v3.what_to_bring && __("What to bring", "slotly-booking"), v3.description && __("Description", "slotly-booking")].filter(Boolean);
    return /* @__PURE__ */ a3(Drawer, { title: item ? item.name : __("New service", "slotly-booking"), onClose, footer: /* @__PURE__ */ a3(SaveFooter, { form, onClose, onSave: save }), children: /* @__PURE__ */ a3("div", { class: "bdvb-svcedit", ref: bodyRef, children: [
      /* @__PURE__ */ a3(TextInput, { label: __("Name", "slotly-booking"), value: v3.name, onInput: form.set("name"), error: e3.name }),
      /* @__PURE__ */ a3(Select, { label: __("Category", "slotly-booking"), value: v3.category_id, onChange: (x2) => form.set("category_id")(Number(x2)), options: cat.categories.map((c3) => ({ value: c3.id, label: c3.name })), error: e3.category_id }),
      /* @__PURE__ */ a3(FieldRow, { hint: __("Price as 45 or 45.50. Length from 5 to 480 minutes.", "slotly-booking"), children: (hid) => /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3(TextInput, { label: __("Price (\xA3)", "slotly-booking"), inputMode: "decimal", value: v3.price, onInput: form.set("price"), error: e3.price_pence, describedBy: hid }),
        /* @__PURE__ */ a3(TextInput, { label: __("Length (minutes)", "slotly-booking"), type: "number", value: v3.duration_min, onInput: form.set("duration_min"), error: e3.duration_min, describedBy: hid })
      ] }) }),
      /* @__PURE__ */ a3(Group, { label: __("How patients pay", "slotly-booking"), children: [
        /* @__PURE__ */ a3("p", { children: __("At the clinic", "slotly-booking") }),
        /* @__PURE__ */ a3(InSlotly, { children: __("online payments and deposits with Stripe", "slotly-booking") })
      ] }),
      !1,
      /* @__PURE__ */ a3("div", { class: "bdvb-sects", children: [
        /* @__PURE__ */ a3(Section, { title: __("Options", "slotly-booking"), summary: optSum, open: !!open.options, onToggle: toggle("options"), invalid: bad.has("options"), children: /* @__PURE__ */ a3(OptionsEditor, { rows: v3.options, deposit: !1, errors: e3, onChange: form.set("options") }) }),
        !1,
        /* @__PURE__ */ a3(Section, { title: __("Questions", "slotly-booking"), summary: fields.length ? sprintf(__("%1$d of %2$d asked", "slotly-booking"), asked, fields.length) : __("None yet", "slotly-booking"), open: !!open.questions, onToggle: toggle("questions"), invalid: bad.has("questions"), children: /* @__PURE__ */ a3(Group, { label: __("Questions for this service", "slotly-booking"), hint: __("Asked on the details step, in this order.", "slotly-booking"), children: /* @__PURE__ */ a3("div", { class: "bdvb-checklist", children: [
          fields.map((f4) => /* @__PURE__ */ a3("label", { class: "bdvb-check-inline", children: [
            /* @__PURE__ */ a3("input", { type: "checkbox", checked: v3.field_ids.includes(f4.id), onChange: () => toggleId("field_ids", f4.id) }),
            /* @__PURE__ */ a3("span", { children: [
              f4.label,
              " ",
              f4.required ? /* @__PURE__ */ a3(Badge, { children: __("Required", "slotly-booking") }) : null
            ] })
          ] }, f4.id)),
          !fields.length && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("No questions yet. Add them on the Questions tab.", "slotly-booking") })
        ] }) }) }),
        /* @__PURE__ */ a3(Section, { title: __("Add-ons", "slotly-booking"), summary: addons.length ? sprintf(__("%1$d of %2$d offered", "slotly-booking"), offered, addons.length) : __("None yet", "slotly-booking"), open: !!open.addons, onToggle: toggle("addons"), invalid: bad.has("addons"), children: /* @__PURE__ */ a3(Group, { label: __("Add-ons for this service", "slotly-booking"), hint: __("Extras patients can tick on the form.", "slotly-booking"), children: /* @__PURE__ */ a3("div", { class: "bdvb-checklist", children: [
          addons.map((a4) => /* @__PURE__ */ a3("label", { class: "bdvb-check-inline", children: [
            /* @__PURE__ */ a3("input", { type: "checkbox", checked: v3.addon_ids.includes(a4.id), onChange: () => toggleId("addon_ids", a4.id) }),
            /* @__PURE__ */ a3("span", { children: [
              a4.name,
              " ",
              money(a4.price_pence),
              " ",
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("at the clinic", "slotly-booking") })
            ] })
          ] }, a4.id)),
          !addons.length && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("No add-ons yet. Add them on the Add-ons tab.", "slotly-booking") })
        ] }) }) }),
        /* @__PURE__ */ a3(Section, { title: __("Client info", "slotly-booking"), summary: info.length ? info.join(", ") : __("Nothing added", "slotly-booking"), open: !!open.info, onToggle: toggle("info"), invalid: bad.has("info"), children: [
          /* @__PURE__ */ a3(TextArea, { label: __("What to bring", "slotly-booking"), optional: !0, grow: !0, rows: 2, value: v3.what_to_bring, onInput: form.set("what_to_bring"), hint: __("Shown on the confirmation screen and email.", "slotly-booking"), error: e3.what_to_bring }),
          /* @__PURE__ */ a3(TextArea, { label: __("Description", "slotly-booking"), optional: !0, grow: !0, rows: 2, value: v3.description, onInput: form.set("description"), hint: __("Shown under the service name on the booking form.", "slotly-booking"), error: e3.description })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-switches", children: [
        /* @__PURE__ */ a3(Toggle, { label: __("Shown on the booking form", "slotly-booking"), checked: !!v3.show_on_form, onChange: (x2) => form.set("show_on_form")(x2 ? 1 : 0), hint: __("Staff can still book hidden services.", "slotly-booking") }),
        /* @__PURE__ */ a3(Toggle, { label: __("Active", "slotly-booking"), checked: !!v3.active, onChange: (x2) => form.set("active")(x2 ? 1 : 0), hint: __("Switch off instead of deleting; past bookings keep their details.", "slotly-booking") })
      ] })
    ] }) });
  }
  var optionRow = (o4) => ({ id: o4.id, name: o4.name, duration_min: o4.duration_min, price: toPounds(o4.price_pence), deposit: o4.deposit_pence ? toPounds(o4.deposit_pence) : "" });
  function OptionsEditor({ rows, deposit, errors, onChange }) {
    let edit = (i3, key) => (val) => onChange(rows.map((r3, j3) => j3 === i3 ? { ...r3, [key]: val } : r3)), add = () => {
      let last = rows[rows.length - 1];
      onChange([...rows, { id: null, name: "", duration_min: last ? Number(last.duration_min) + 30 : 60, price: "", deposit: "" }]);
    };
    return /* @__PURE__ */ a3("div", { class: "bdvb-opts-edit", children: [
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("For example 60, 90 and 120 minutes, or short and long hair. Each has its own length and price. Leave empty to book the service as it is.", "slotly-booking") }),
      rows.map((r3, i3) => /* @__PURE__ */ a3("div", { class: "bdvb-optrow", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
          /* @__PURE__ */ a3(TextInput, { label: __("Name", "slotly-booking"), value: r3.name, onInput: edit(i3, "name"), placeholder: r3.duration_min ? sprintf(__("%d min", "slotly-booking"), Number(r3.duration_min)) : "", error: errors[`options.${i3}.name`] }),
          /* @__PURE__ */ a3(TextInput, { label: __("Length (minutes)", "slotly-booking"), type: "number", value: r3.duration_min, onInput: edit(i3, "duration_min"), error: errors[`options.${i3}.duration_min`] })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
          /* @__PURE__ */ a3(TextInput, { label: __("Price (\xA3)", "slotly-booking"), value: r3.price, onInput: edit(i3, "price"), error: errors[`options.${i3}.price_pence`] }),
          deposit && /* @__PURE__ */ a3(TextInput, { label: __("Deposit (\xA3)", "slotly-booking"), optional: !0, value: r3.deposit, onInput: edit(i3, "deposit"), hint: __("Empty uses the service deposit.", "slotly-booking"), error: errors[`options.${i3}.deposit_pence`] })
        ] }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => onChange(rows.filter((_3, j3) => j3 !== i3)), children: sprintf(__("Remove %s", "slotly-booking"), r3.name || __("this option", "slotly-booking")) })
      ] }, r3.id || `new-${i3}`)),
      errors.options && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: errors.options }),
      /* @__PURE__ */ a3(Button, { size: "sm", onClick: add, children: rows.length ? __("Add another option", "slotly-booking") : __("Add options", "slotly-booking") })
    ] });
  }
  function CategoryEditor({ item, onClose, onSaved }) {
    let form = useForm({ name: item?.name || "" }), save = () => form.submit((x2) => api(item ? `admin/categories/${item.id}` : "admin/categories", { method: item ? "PUT" : "POST", body: x2 })).then(() => onSaved(__("Category saved.", "slotly-booking"))).catch(() => {
    });
    return /* @__PURE__ */ a3(Drawer, { title: item ? __("Rename category", "slotly-booking") : __("New category", "slotly-booking"), onClose, footer: /* @__PURE__ */ a3(SaveFooter, { form, onClose, onSave: save }), children: /* @__PURE__ */ a3(TextInput, { label: __("Category name", "slotly-booking"), value: form.values.name, onInput: form.set("name"), error: form.errors.name }) });
  }
  function FieldEditor({ item, onClose, onSaved }) {
    let form = useForm(item ? { ...item, options: (item.options || []).join(`
`) } : { label: "", type: "text", required: 0, options: "", help: "", active: 1 }), v3 = form.values, save = () => form.submit((x2) => api(item ? `admin/fields/${item.id}` : "admin/fields", { method: item ? "PUT" : "POST", body: x2 })).then(() => onSaved(__("Question saved.", "slotly-booking"))).catch(() => {
    });
    return /* @__PURE__ */ a3(Drawer, { title: item ? __("Edit question", "slotly-booking") : __("New question", "slotly-booking"), onClose, footer: /* @__PURE__ */ a3(SaveFooter, { form, onClose, onSave: save }), children: [
      /* @__PURE__ */ a3(TextArea, { label: __("Question", "slotly-booking"), rows: 2, value: v3.label, onInput: form.set("label"), error: form.errors.label }),
      /* @__PURE__ */ a3(Select, { label: __("Type", "slotly-booking"), value: v3.type, onChange: form.set("type"), options: FIELD_TYPES, error: form.errors.type }),
      (v3.type === "select" || v3.type === "radio") && /* @__PURE__ */ a3(TextArea, { label: __("Options, one per line", "slotly-booking"), value: v3.options, onInput: form.set("options"), error: form.errors.options }),
      /* @__PURE__ */ a3(TextArea, { label: __("Help text", "slotly-booking"), optional: !0, value: v3.help, onInput: form.set("help") }),
      v3.type !== "notice" && /* @__PURE__ */ a3(Toggle, { label: __("Required", "slotly-booking"), checked: !!v3.required, onChange: (x2) => form.set("required")(x2 ? 1 : 0) }),
      /* @__PURE__ */ a3(Toggle, { label: __("Active", "slotly-booking"), checked: !!v3.active, onChange: (x2) => form.set("active")(x2 ? 1 : 0) })
    ] });
  }
  function AddonEditor({ item, services = [], onClose, onSaved }) {
    let form = useForm(
      item ? { ...item, price: toPounds(item.price_pence), minutes: item.minutes || 0, featured: item.featured ? 1 : 0, service_ids: item.service_ids || services.filter((s3) => s3.addon_ids.includes(item.id)).map((s3) => s3.id) } : { name: "", description: "", price: "", pay_online: 1, active: 1, minutes: 0, featured: 0, service_ids: [] }
    ), v3 = form.values, [timed, setTimed] = d2((item?.minutes || 0) > 0), ids = v3.service_ids || [], save = () => form.submit((x2) => api(item ? `admin/addons/${item.id}` : "admin/addons", { method: item ? "PUT" : "POST", body: { ...x2, price_pence: toPence(x2.price), minutes: timed && parseInt(x2.minutes, 10) || 0 } })).then(() => onSaved(__("Add-on saved.", "slotly-booking"))).catch(() => {
    });
    return /* @__PURE__ */ a3(Drawer, { title: item ? item.name : __("New add-on", "slotly-booking"), onClose, footer: /* @__PURE__ */ a3(SaveFooter, { form, onClose, onSave: save }), children: [
      /* @__PURE__ */ a3(TextInput, { label: __("Name", "slotly-booking"), value: v3.name, onInput: form.set("name"), error: form.errors.name }),
      /* @__PURE__ */ a3(TextInput, { label: __("Price (\xA3)", "slotly-booking"), value: v3.price, onInput: form.set("price"), error: form.errors.price_pence }),
      /* @__PURE__ */ a3(TextArea, { label: __("Description", "slotly-booking"), optional: !0, value: v3.description, onInput: form.set("description") }),
      !1,
      !1,
      !1,
      /* @__PURE__ */ a3(Group, { label: __("Offered with", "slotly-booking"), hint: __("The add-on shows on these services only.", "slotly-booking"), children: /* @__PURE__ */ a3("div", { class: "bdvb-chipset", children: services.map((s3) => {
        let on = ids.includes(s3.id);
        return /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-fchip ${on ? "is-on" : ""}`, "aria-pressed": on ? "true" : "false", onClick: () => form.set("service_ids")(on ? ids.filter((x2) => x2 !== s3.id) : [...ids, s3.id]), children: s3.name }, s3.id);
      }) }) }),
      !1,
      /* @__PURE__ */ a3(Toggle, { label: __("Active", "slotly-booking"), checked: !!v3.active, onChange: (x2) => form.set("active")(x2 ? 1 : 0) })
    ] });
  }
  function ServiceList({ d: d3, onEdit }) {
    let [cat, setCat] = d2("all"), [q2, setQ] = d2(""), [open, setOpen] = d2({});
    if (!d3.categories.length)
      return /* @__PURE__ */ a3(
        Empty,
        {
          text: __("No services yet. Start from a ready-made list for your type of business, or build your own.", "slotly-booking"),
          action: /* @__PURE__ */ a3($, { children: [
            /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => onEdit({ kind: "starter", item: null }), children: __("Add starter services", "slotly-booking") }),
            " ",
            /* @__PURE__ */ a3(Button, { onClick: () => onEdit({ kind: "category", item: null }), children: __("New category", "slotly-booking") })
          ] })
        }
      );
    let match = (s3) => !q2 || s3.name.toLowerCase().includes(q2.toLowerCase()), cats = cat === "all" ? d3.categories : d3.categories.filter((c3) => c3.id === cat);
    return /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-catbar", children: [
        /* @__PURE__ */ a3("label", { class: "bdvb-search bdvb-search--sm", children: [
          /* @__PURE__ */ a3(Icon, { name: "search", size: 16 }),
          /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Search services", "slotly-booking") }),
          /* @__PURE__ */ a3("input", { type: "search", value: q2, placeholder: __("Search services", "slotly-booking"), onInput: (e3) => setQ(e3.currentTarget.value) })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-catpills", role: "tablist", "aria-label": __("Categories", "slotly-booking"), children: [{ id: "all", name: __("All", "slotly-booking"), n: d3.services.length }, ...d3.categories.map((c3) => ({ ...c3, n: d3.services.filter((s3) => s3.category_id === c3.id).length }))].map((c3) => /* @__PURE__ */ a3("button", { type: "button", role: "tab", "aria-selected": cat === c3.id ? "true" : "false", class: `bdvb-fchip ${cat === c3.id ? "is-on" : ""}`, onClick: () => setCat(c3.id), children: [
          c3.name,
          /* @__PURE__ */ a3("span", { class: "bdvb-fchip__n", children: c3.n })
        ] }, c3.id)) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-svcgroups", children: cats.map((c3, i3) => {
        let all = d3.services.filter((s3) => s3.category_id === c3.id), items = all.filter(match);
        if (q2 && !items.length) return null;
        let isOpen = cat !== "all" || !!q2 || (open[c3.id] ?? i3 === 0), prices = all.map((s3) => s3.price_pence);
        return /* @__PURE__ */ a3("div", { class: `bdvb-card bdvb-svcgroup ${isOpen ? "is-open" : ""}`, children: [
          /* @__PURE__ */ a3("div", { class: "bdvb-svcgroup__head", children: [
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-acc__toggle", "aria-expanded": isOpen ? "true" : "false", onClick: () => setOpen((o4) => ({ ...o4, [c3.id]: !isOpen })), children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-svcgroup__title", children: [
                /* @__PURE__ */ a3("strong", { children: c3.name }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
                  sprintf(_n("%d service", "%d services", all.length, "slotly-booking"), all.length),
                  prices.length > 0 && ` \xB7 ${Math.min(...prices) === Math.max(...prices) ? money(prices[0]) : `${money(Math.min(...prices))} to ${money(Math.max(...prices))}`}`
                ] })
              ] }),
              /* @__PURE__ */ a3(Icon, { name: "down", size: 18 })
            ] }),
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => onEdit({ kind: "category", item: c3 }), children: __("Rename", "slotly-booking") }),
            /* @__PURE__ */ a3(Button, { size: "sm", onClick: () => onEdit({ kind: "service", item: null, category_id: c3.id }), children: __("Add service", "slotly-booking") })
          ] }),
          isOpen && (items.length ? /* @__PURE__ */ a3("ul", { class: "bdvb-svclist", children: items.map((s3) => /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-svcrow ${s3.active ? "" : "is-muted"}`, onClick: () => onEdit({ kind: "service", item: s3 }), children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-svcrow__name", children: [
              /* @__PURE__ */ a3("strong", { children: s3.name }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
                s3.options?.some((o4) => o4.active) ? sprintf(__("%d options", "slotly-booking"), s3.options.filter((o4) => o4.active).length) : sprintf(__("%d min", "slotly-booking"), s3.duration_min),
                " \xB7 ",
                __("Pay at the clinic", "slotly-booking")
              ] })
            ] }),
            /* @__PURE__ */ a3("span", { class: "bdvb-svcrow__meta", children: [
              s3.clinics_count ? /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("%d clinics", "slotly-booking"), s3.clinics_count) }) : /* @__PURE__ */ a3(Badge, { tone: "warning", children: __("No clinics", "slotly-booking") }),
              s3.active ? s3.show_on_form ? /* @__PURE__ */ a3(Badge, { tone: "success", children: __("Shown", "slotly-booking") }) : /* @__PURE__ */ a3(Badge, { children: __("Hidden", "slotly-booking") }) : /* @__PURE__ */ a3(Badge, { children: __("Switched off", "slotly-booking") })
            ] }),
            /* @__PURE__ */ a3("strong", { class: "bdvb-svcrow__price", children: money(s3.price_pence) }),
            /* @__PURE__ */ a3(Icon, { name: "arrow", size: 16 })
          ] }) }, s3.id)) }) : /* @__PURE__ */ a3("p", { class: "bdvb-hint bdvb-svcgroup__empty", children: __("No services in this category yet.", "slotly-booking") }))
        ] }, c3.id);
      }) })
    ] });
  }

  // assets/src/admin/app/components/RemoveRecord.jsx
  function RemoveRecord({ kind, item, onSwitchOff, onDeleted }) {
    let [check, setCheck] = d2(null), [busy, setBusy] = d2(!1), [error, setError] = d2(""), path = `admin/${kind === "clinician" ? "clinicians" : "clinics"}/${item.id}`;
    async function open() {
      setCheck("loading"), setError("");
      try {
        setCheck(await api(`${path}/removal`));
      } catch (e3) {
        setCheck(null), setError(e3.message);
      }
    }
    async function remove() {
      setBusy(!0);
      try {
        await api(path, { method: "DELETE" }), onDeleted();
      } catch (e3) {
        setError(e3.message);
      } finally {
        setBusy(!1);
      }
    }
    let why = {
      bookings: sprintf(__("%1$s has %2$s, so it cannot be deleted: their history, payments and reports point at it.", "slotly-booking"), item.name, check?.why),
      leads: sprintf(__("%1$s has %2$s in Recovery, so it cannot be deleted.", "slotly-booking"), item.name, check?.why),
      amelia: sprintf(__("%s is linked to a staff member in Amelia, which keeps Amelia bookings from being double booked here. It cannot be deleted while Amelia is in use.", "slotly-booking"), item.name),
      calendar: sprintf(__("%s is connected to Google Calendar. Disconnect it on their profile first, then delete.", "slotly-booking"), item.name)
    }, label = kind === "clinician" ? __("Delete clinician", "slotly-booking") : __("Delete clinic", "slotly-booking");
    return /* @__PURE__ */ a3("div", { class: "bdvb-remove", children: [
      !check && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link bdvb-link--danger", onClick: open, children: label }),
      error && /* @__PURE__ */ a3("p", { class: "bdvb-error", role: "alert", children: error }),
      check && check !== "loading" && /* @__PURE__ */ a3("div", { class: "bdvb-banner bdvb-banner--danger", role: "alertdialog", "aria-label": label, children: check.ok ? /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("p", { children: [
          /* @__PURE__ */ a3("strong", { children: sprintf(__("Delete %s for good?", "slotly-booking"), item.name) }),
          " ",
          kind === "clinician" ? __("It has never been booked. Their weekly hours, days off and services go with it. This cannot be undone.", "slotly-booking") : __("It has never been booked. Its weekly hours and closed days go with it. This cannot be undone.", "slotly-booking")
        ] }),
        /* @__PURE__ */ a3("span", { class: "bdvb-remove__actions", children: [
          /* @__PURE__ */ a3(Button, { size: "sm", onClick: () => setCheck(null), children: __("Keep it", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { size: "sm", variant: "danger", loading: busy, onClick: remove, children: label })
        ] })
      ] }) : /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("p", { children: why[check.reason] }),
        /* @__PURE__ */ a3("span", { class: "bdvb-remove__actions", children: [
          /* @__PURE__ */ a3(Button, { size: "sm", onClick: () => setCheck(null), children: __("Close", "slotly-booking") }),
          check.reason !== "calendar" && onSwitchOff && /* @__PURE__ */ a3(Button, { size: "sm", variant: "danger", onClick: () => {
            setCheck(null), onSwitchOff();
          }, children: kind === "clinician" ? __("Switch off instead", "slotly-booking") : __("Close the clinic instead", "slotly-booking") })
        ] })
      ] }) })
    ] });
  }

  // assets/src/admin/app/pages/Clinics.jsx
  var STATUS3 = [
    { value: "open", label: __("Open", "slotly-booking") },
    { value: "paused", label: __("Paused", "slotly-booking") },
    { value: "closed", label: __("Closed", "slotly-booking") }
  ], TONE = { open: "success", paused: "warning", closed: "neutral" };
  function Clinics() {
    let list = useLoad("admin/clinics"), [edit, setEdit] = d2(void 0), toast = useToast(), clinics = list.data?.clinics || [];
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3(
        PageHeader,
        {
          title: __("Clinics", "slotly-booking"),
          description: __("Where appointments happen. Patients only see open clinics that have rota sessions for their service.", "slotly-booking"),
          actions: /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => setEdit(null), children: __("New clinic", "slotly-booking") })
        }
      ),
      list.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 6 }),
      list.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: list.error, onRetry: list.reload }),
      list.data && !clinics.length && /* @__PURE__ */ a3(Empty, { text: __("Add your first clinic.", "slotly-booking"), action: /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => setEdit(null), children: __("New clinic", "slotly-booking") }) }),
      /* @__PURE__ */ a3("div", { class: "bdvb-cards-grid", children: clinics.map((c3) => /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-card bdvb-card--click", onClick: () => setEdit(c3), children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-card__title", children: c3.name }),
        /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [c3.address, c3.postcode].filter(Boolean).join(", ") }),
        /* @__PURE__ */ a3("span", { class: "bdvb-card__meta", children: [
          /* @__PURE__ */ a3(Badge, { tone: TONE[c3.status], children: STATUS3.find((s3) => s3.value === c3.status)?.label }),
          c3.status === "open" && c3.days_14 === 0 && /* @__PURE__ */ a3(Badge, { tone: "warning", children: __("No sessions in the next 14 days", "slotly-booking") }),
          c3.days_14 > 0 && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("%d days with sessions in the next 14", "slotly-booking"), c3.days_14) })
        ] }),
        /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(_n("%d booking in the last 30 days", "%d bookings in the last 30 days", c3.bookings_30d, "slotly-booking"), c3.bookings_30d) })
      ] }, c3.id)) }),
      edit !== void 0 && /* @__PURE__ */ a3(
        ClinicEditor,
        {
          item: edit,
          maps: cfg.maps || {},
          onClose: () => setEdit(void 0),
          onSaved: () => {
            toast(__("Clinic saved.", "slotly-booking")), setEdit(void 0), list.reload();
          },
          onDeleted: () => {
            toast(__("Clinic deleted.", "slotly-booking")), setEdit(void 0), list.reload();
          }
        }
      )
    ] });
  }
  function ClinicEditor({ item, maps, onClose, onSaved, onDeleted }) {
    let form = useForm(item ? { ...item } : { name: "", address: "", postcode: "", maps_url: "", lat: "", lng: "", phone: "", notes: "", status: "open" }), v3 = form.values, e3 = form.errors, save = () => form.submit((x2) => api(item ? `admin/clinics/${item.id}` : "admin/clinics", { method: item ? "PUT" : "POST", body: x2 })).then(onSaved).catch(() => {
    }), setMany = (patch) => form.setValues((s3) => ({ ...s3, ...patch }));
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: item ? item.name : __("New clinic", "slotly-booking"),
        onClose,
        footer: /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Cancel", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: form.saving, onClick: save, children: __("Save", "slotly-booking") })
        ] }),
        children: [
          !1,
          /* @__PURE__ */ a3(TextInput, { label: __("Name", "slotly-booking"), value: v3.name, onInput: form.set("name"), error: e3.name }),
          /* @__PURE__ */ a3(TextArea, { label: __("Address", "slotly-booking"), grow: !0, rows: 2, value: v3.address, onInput: form.set("address") }),
          /* @__PURE__ */ a3(TextInput, { label: __("Postcode", "slotly-booking"), value: v3.postcode, onInput: form.set("postcode") }),
          /* @__PURE__ */ a3(
            TextInput,
            {
              label: __("Google Maps link", "slotly-booking"),
              optional: !0,
              value: v3.maps_url,
              onInput: form.set("maps_url"),
              error: e3.maps_url,
              placeholder: "https://maps.app.goo.gl/...",
              hint: __("Where Get directions goes in the booking form, emails and Manage my booking. In Google Maps open your listing for this clinic, tap Share and paste the link. Leave empty to use the address and postcode.", "slotly-booking")
            }
          ),
          !1,
          !1,
          /* @__PURE__ */ a3(TextInput, { label: __("Phone", "slotly-booking"), optional: !0, value: v3.phone, onInput: form.set("phone") }),
          /* @__PURE__ */ a3(Select, { label: __("Status", "slotly-booking"), value: v3.status, onChange: form.set("status"), options: STATUS3, error: e3.status, hint: __("Paused and closed clinics are hidden from patients. Existing bookings are kept.", "slotly-booking") }),
          /* @__PURE__ */ a3(TextArea, { label: __("Notes for staff", "slotly-booking"), optional: !0, grow: !0, rows: 2, value: v3.notes, onInput: form.set("notes") }),
          item?.id && /* @__PURE__ */ a3(
            RemoveRecord,
            {
              kind: "clinic",
              item,
              onDeleted,
              onSwitchOff: () => api(`admin/clinics/${item.id}`, { method: "PUT", body: { ...v3, status: "closed" } }).then(onSaved)
            }
          )
        ]
      }
    );
  }

  // assets/src/admin/app/components/GoogleCalendarCard.jsx
  var GoogleCalendarCard = () => null;

  // assets/src/admin/app/pages/Rota.jsx
  var TABS = [
    ["weekly", __("Weekly hours", "slotly-booking")],
    ["dates", __("Date changes", "slotly-booking")],
    ["off", __("Days off", "slotly-booking")],
    ["preview", __("What patients see", "slotly-booking")]
  ];
  function servicesSummary(services, d3) {
    if (services === "all") return __("All services", "slotly-booking");
    let active = d3.services, chosen = new Set(services), full = d3.categories.filter((c3) => {
      let ids = active.filter((s3) => s3.category_id === c3.id).map((s3) => s3.id);
      return ids.length && ids.every((id) => chosen.has(id));
    }), coveredIds = new Set(active.filter((s3) => full.some((c3) => c3.id === s3.category_id)).map((s3) => s3.id));
    if (full.length && coveredIds.size === chosen.size) {
      let missing = d3.categories.filter((c3) => !full.includes(c3) && active.some((s3) => s3.category_id === c3.id));
      return missing.length && missing.length < full.length ? sprintf(__("All except %s", "slotly-booking"), missing.map((c3) => c3.name).join(", ")) : sprintf(__("%s only", "slotly-booking"), full.map((c3) => c3.name).join(", "));
    }
    return sprintf(__("%d services", "slotly-booking"), chosen.size);
  }
  function Rota() {
    let rota = useLoad("admin/rota"), [tab, setTab] = d2("weekly"), [edit, setEdit] = d2(null), [confirm, setConfirm] = d2(null), toast = useToast(), d3 = rota.data, after = (msg) => {
      toast(msg), setEdit(null), setConfirm(null), rota.reload();
    }, clinicName = (id) => d3.clinics.find((c3) => c3.id === id)?.name || "", personName = (id) => d3.clinicians.find((c3) => c3.id === id)?.name || "", removeSession = (s3) => api(`admin/sessions/${s3.id}/bookings`).catch(() => ({ count: 0, bookings: [] })).then((b) => {
      let base = s3.kind === "date" ? __("Patients will no longer see these times. Existing bookings are not changed.", "slotly-booking") : __("From today patients will no longer see these times. Days before today stay in the rota history, and existing bookings are not changed.", "slotly-booking"), booked = b.count ? " " + sprintf(
        b.count === 1 ? __("1 patient is still booked on this session (%2$s). Call them if the clinic will not run.", "slotly-booking") : __("%1$d patients are still booked on this session (first: %2$s). Call them if the clinic will not run.", "slotly-booking"),
        b.count,
        b.bookings.slice(0, 3).map((x2) => `${x2.when}, ${x2.ref}`).join("; ")
      ) : "";
      setConfirm({
        title: s3.kind === "date" ? __("Remove this date change?", "slotly-booking") : __("Stop this weekly session?", "slotly-booking"),
        text: base + booked,
        confirmLabel: s3.kind === "date" ? __("Remove", "slotly-booking") : __("Stop session", "slotly-booking"),
        run: () => api(`admin/sessions/${s3.id}`, { method: "DELETE" }).then(() => after(__("Rota updated.", "slotly-booking"))).catch((e3) => toast(e3.message, "danger"))
      });
    });
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3(
        PageHeader,
        {
          title: __("Schedule", "slotly-booking"),
          description: __("Who works where and when: weekly hours, one-off date changes and days off. Patients can only book inside these hours.", "slotly-booking"),
          actions: d3 && /* @__PURE__ */ a3(
            Button,
            {
              variant: "primary",
              onClick: () => setEdit(
                tab === "off" ? { kind: "closure" } : { kind: "session", preset: { kind: tab === "dates" ? "date" : "weekly", on_date: d3.today } }
              ),
              children: tab === "off" ? __("Add days off", "slotly-booking") : tab === "dates" ? __("Add a date change", "slotly-booking") : __("New session", "slotly-booking")
            }
          )
        }
      ),
      /* @__PURE__ */ a3("div", { class: "bdvb-tabs", role: "tablist", children: TABS.map(([key, label]) => /* @__PURE__ */ a3("button", { type: "button", role: "tab", "aria-selected": tab === key ? "true" : "false", class: `bdvb-tab ${tab === key ? "is-active" : ""}`, onClick: () => setTab(key), children: label }, key)) }),
      rota.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 8 }),
      rota.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: rota.error, onRetry: rota.reload }),
      d3 && tab === "weekly" && /* @__PURE__ */ a3("div", { class: "bdvb-card bdvb-rota-wrap", children: d3.clinicians.length ? /* @__PURE__ */ a3("table", { class: "bdvb-rota", children: [
        /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
          /* @__PURE__ */ a3("th", { children: __("Clinician", "slotly-booking") }),
          WEEKDAYS.map((w3) => /* @__PURE__ */ a3("th", { children: __(w3) }, w3))
        ] }) }),
        /* @__PURE__ */ a3("tbody", { children: d3.clinicians.map((p3) => /* @__PURE__ */ a3("tr", { class: p3.active ? "" : "is-muted", children: [
          /* @__PURE__ */ a3("th", { scope: "row", children: [
            /* @__PURE__ */ a3("a", { class: "bdvb-link", href: `#/clinicians/${p3.id}`, children: p3.name }),
            p3.title && /* @__PURE__ */ a3("span", { class: "bdvb-block bdvb-hint", children: p3.title })
          ] }),
          WEEKDAYS.map((w3, i3) => {
            let items = d3.sessions.filter((s3) => s3.kind === "weekly" && s3.clinician_id === p3.id && s3.weekday === i3 + 1);
            return /* @__PURE__ */ a3("td", { children: [
              items.map((s3) => /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-chip", onClick: () => setEdit({ kind: "session", item: s3 }), children: [
                /* @__PURE__ */ a3("strong", { children: [
                  s3.start,
                  " to ",
                  s3.end
                ] }),
                /* @__PURE__ */ a3("span", { children: clinicName(s3.clinic_id) }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: servicesSummary(s3.services, d3) }),
                s3.valid_to && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("Until %s", "slotly-booking"), dayLabel(s3.valid_to)) }),
                s3.valid_from && s3.valid_from > d3.today && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("From %s", "slotly-booking"), dayLabel(s3.valid_from)) })
              ] }, s3.id)),
              /* @__PURE__ */ a3(
                "button",
                {
                  type: "button",
                  class: "bdvb-add",
                  "aria-label": sprintf(__("Add a session for %1$s on %2$s", "slotly-booking"), p3.name, __(w3)),
                  onClick: () => setEdit({ kind: "session", preset: { kind: "weekly", clinician_id: p3.id, weekday: i3 + 1 } }),
                  children: "+"
                }
              )
            ] }, w3);
          })
        ] }, p3.id)) })
      ] }) : /* @__PURE__ */ a3(Empty, { text: __("Add a clinician first, then their weekly sessions.", "slotly-booking"), action: /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => setEdit({ kind: "clinician" }), children: __("New clinician", "slotly-booking") }) }) }),
      d3 && tab === "dates" && /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
        /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("A date change replaces that clinician's weekly sessions for the whole day.", "slotly-booking") }),
        d3.sessions.some((s3) => s3.kind === "date") ? /* @__PURE__ */ a3("table", { class: "bdvb-table", children: [
          /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
            /* @__PURE__ */ a3("th", { children: __("Date", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Clinician", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Time", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Clinic", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Services", "slotly-booking") }),
            /* @__PURE__ */ a3("th", {})
          ] }) }),
          /* @__PURE__ */ a3("tbody", { children: d3.sessions.filter((s3) => s3.kind === "date").map((s3) => /* @__PURE__ */ a3("tr", { children: [
            /* @__PURE__ */ a3("td", { children: dayLabel(s3.on_date) }),
            /* @__PURE__ */ a3("td", { children: personName(s3.clinician_id) }),
            /* @__PURE__ */ a3("td", { children: [
              s3.start,
              " to ",
              s3.end
            ] }),
            /* @__PURE__ */ a3("td", { children: clinicName(s3.clinic_id) }),
            /* @__PURE__ */ a3("td", { children: servicesSummary(s3.services, d3) }),
            /* @__PURE__ */ a3("td", { class: "bdvb-num", children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setEdit({ kind: "session", item: s3 }), children: __("Edit", "slotly-booking") }) })
          ] }, s3.id)) })
        ] }) : /* @__PURE__ */ a3(Empty, { text: __("No date changes coming up.", "slotly-booking") })
      ] }),
      d3 && tab === "off" && /* @__PURE__ */ a3("div", { class: "bdvb-card", children: d3.closures.length ? /* @__PURE__ */ a3("table", { class: "bdvb-table", children: [
        /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
          /* @__PURE__ */ a3("th", { children: __("Dates", "slotly-booking") }),
          /* @__PURE__ */ a3("th", { children: __("Who or where", "slotly-booking") }),
          /* @__PURE__ */ a3("th", { children: __("Reason", "slotly-booking") }),
          /* @__PURE__ */ a3("th", {})
        ] }) }),
        /* @__PURE__ */ a3("tbody", { children: d3.closures.map((c3) => /* @__PURE__ */ a3("tr", { children: [
          /* @__PURE__ */ a3("td", { children: c3.date_from === c3.date_to ? dayLabel(c3.date_from) : `${dayLabel(c3.date_from)} to ${dayLabel(c3.date_to)}` }),
          /* @__PURE__ */ a3("td", { children: c3.clinician_id ? personName(c3.clinician_id) : c3.clinic_id ? clinicName(c3.clinic_id) : __("Whole business", "slotly-booking") }),
          /* @__PURE__ */ a3("td", { children: c3.reason }),
          /* @__PURE__ */ a3("td", { class: "bdvb-num", children: c3.date_from >= d3.today && /* @__PURE__ */ a3(
            "button",
            {
              type: "button",
              class: "bdvb-link",
              onClick: () => setConfirm({
                title: __("Remove these days off?", "slotly-booking"),
                text: __("Patients will be able to book these days again.", "slotly-booking"),
                confirmLabel: __("Remove", "slotly-booking"),
                run: () => api(`admin/closures/${c3.id}`, { method: "DELETE" }).then(() => after(__("Days off removed.", "slotly-booking"))).catch((e3) => toast(e3.message, "danger"))
              }),
              children: __("Remove", "slotly-booking")
            }
          ) })
        ] }, c3.id)) })
      ] }) : /* @__PURE__ */ a3(Empty, { text: __("No days off or closures coming up.", "slotly-booking") }) }),
      d3 && tab === "preview" && /* @__PURE__ */ a3(Preview, { d: d3 }),
      edit?.kind === "session" && /* @__PURE__ */ a3(SessionEditor, { d: d3, item: edit.item, preset: edit.preset, onClose: () => setEdit(null), onSaved: () => after(__("Rota updated.", "slotly-booking")), onRemove: removeSession }),
      edit?.kind === "closure" && /* @__PURE__ */ a3(ClosureEditor, { d: d3, onClose: () => setEdit(null), onSaved: () => after(__("Days off added.", "slotly-booking")) }),
      edit?.kind === "clinician" && /* @__PURE__ */ a3(ClinicianEditor, { item: edit.item, onClose: () => setEdit(null), onSaved: () => after(__("Clinician saved.", "slotly-booking")), onDeleted: () => after(__("Clinician deleted.", "slotly-booking")) }),
      confirm && /* @__PURE__ */ a3(Confirm, { title: confirm.title, text: confirm.text, confirmLabel: confirm.confirmLabel, onConfirm: confirm.run, onCancel: () => setConfirm(null) })
    ] });
  }
  function SessionEditor({ d: d3, item, preset, onClose, onSaved, onRemove }) {
    let form = useForm(
      item ? { ...item, services: item.services === "all" ? "all" : [...item.services], slot_min: item.slot_min ?? "" } : { kind: "weekly", clinician_id: d3.clinicians[0]?.id, clinic_id: d3.clinics[0]?.id, weekday: 1, on_date: d3.today, start: "09:00", end: "13:00", services: "all", slot_min: "", valid_from: "", valid_to: "", ...preset }
    ), v3 = form.values, e3 = form.errors, save = () => form.submit(
      (x2) => api(item ? `admin/sessions/${item.id}` : "admin/sessions", {
        method: item ? "PUT" : "POST",
        body: { ...x2, slot_min: x2.slot_min === "" ? null : Number(x2.slot_min), valid_from: x2.valid_from || null, valid_to: x2.valid_to || null }
      })
    ).then(onSaved).catch(() => {
    });
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: item ? __("Edit session", "slotly-booking") : v3.kind === "date" ? __("New date change", "slotly-booking") : __("New weekly session", "slotly-booking"),
        onClose,
        footer: /* @__PURE__ */ a3($, { children: [
          item && /* @__PURE__ */ a3(Button, { variant: "danger", onClick: () => onRemove(item), children: item.kind === "date" ? __("Remove", "slotly-booking") : __("Stop session", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { class: "bdvb-spacer" }),
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Cancel", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: form.saving, onClick: save, children: __("Save", "slotly-booking") })
        ] }),
        children: [
          !item && /* @__PURE__ */ a3(
            Select,
            {
              label: __("Type", "slotly-booking"),
              value: v3.kind,
              onChange: form.set("kind"),
              options: [
                { value: "weekly", label: __("Every week", "slotly-booking") },
                { value: "date", label: __("One date only (replaces that day)", "slotly-booking") }
              ]
            }
          ),
          /* @__PURE__ */ a3(Select, { label: __("Clinician", "slotly-booking"), value: v3.clinician_id, onChange: (x2) => form.set("clinician_id")(Number(x2)), options: d3.clinicians.map((c3) => ({ value: c3.id, label: c3.name })), error: e3.clinician_id }),
          /* @__PURE__ */ a3(Select, { label: __("Clinic", "slotly-booking"), value: v3.clinic_id, onChange: (x2) => form.set("clinic_id")(Number(x2)), options: d3.clinics.map((c3) => ({ value: c3.id, label: c3.status === "open" ? c3.name : `${c3.name} (${c3.status})` })), error: e3.clinic_id }),
          v3.kind === "date" ? /* @__PURE__ */ a3(TextInput, { label: __("Date", "slotly-booking"), type: "date", value: v3.on_date, onInput: form.set("on_date"), error: e3.on_date }) : /* @__PURE__ */ a3(Select, { label: __("Day", "slotly-booking"), value: v3.weekday, onChange: (x2) => form.set("weekday")(Number(x2)), options: WEEKDAYS.map((w3, i3) => ({ value: i3 + 1, label: __(w3) })), error: e3.weekday }),
          /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
            /* @__PURE__ */ a3(TextInput, { label: __("Start", "slotly-booking"), type: "time", value: v3.start, onInput: form.set("start"), error: e3.start }),
            /* @__PURE__ */ a3(TextInput, { label: __("End", "slotly-booking"), type: "time", value: v3.end, onInput: form.set("end"), error: e3.end })
          ] }),
          /* @__PURE__ */ a3(ServicesPicker, { d: d3, label: __("Services in this session", "slotly-booking"), value: v3.services, onChange: form.set("services"), error: e3.services, allowed: d3.clinicians.find((c3) => c3.id === v3.clinician_id)?.services }),
          /* @__PURE__ */ a3(
            TextInput,
            {
              label: __("Slot length (minutes)", "slotly-booking"),
              optional: !0,
              type: "number",
              value: v3.slot_min,
              onInput: form.set("slot_min"),
              error: e3.slot_min,
              hint: sprintf(__("Leave empty to use the default of %d minutes.", "slotly-booking"), d3.slot_step)
            }
          ),
          v3.kind === "weekly" && /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
            /* @__PURE__ */ a3(TextInput, { label: __("Starts on", "slotly-booking"), optional: !0, type: "date", value: v3.valid_from || "", onInput: form.set("valid_from") }),
            /* @__PURE__ */ a3(TextInput, { label: __("Ends on", "slotly-booking"), optional: !0, type: "date", value: v3.valid_to || "", onInput: form.set("valid_to"), error: e3.valid_to })
          ] })
        ]
      }
    );
  }
  function ServicesPicker({ d: d3, label, hint, value, onChange, error, allowed = "all" }) {
    let name = w2(() => `bdvb-svc-${Math.random().toString(36).slice(2, 8)}`, []), [q2, setQ] = d2(""), [openCats, setOpenCats] = d2({}), usable = d3.services.filter((s3) => allowed === "all" || !allowed || allowed.includes(s3.id)), chosen = value === "all" ? [] : value, match = (s3) => !q2 || s3.name.toLowerCase().includes(q2.toLowerCase()), toggle = (id) => onChange(chosen.includes(id) ? chosen.filter((x2) => x2 !== id) : [...chosen, id]), setMany = (ids, on) => onChange(on ? [.../* @__PURE__ */ new Set([...chosen, ...ids])] : chosen.filter((id) => !ids.includes(id))), visibleIds = usable.filter(match).map((s3) => s3.id);
    return /* @__PURE__ */ a3(Group, { label, hint, children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-seglike", role: "radiogroup", children: [
        /* @__PURE__ */ a3("label", { class: `bdvb-seglike__opt ${value === "all" ? "is-on" : ""}`, children: [
          /* @__PURE__ */ a3("input", { type: "radio", name, checked: value === "all", onChange: () => onChange("all") }),
          allowed === "all" || !allowed ? __("All services", "slotly-booking") : __("All services this clinician handles", "slotly-booking")
        ] }),
        /* @__PURE__ */ a3("label", { class: `bdvb-seglike__opt ${value !== "all" ? "is-on" : ""}`, children: [
          /* @__PURE__ */ a3("input", { type: "radio", name, checked: value !== "all", onChange: () => onChange(chosen.length ? chosen : []) }),
          __("Only these services", "slotly-booking")
        ] })
      ] }),
      value !== "all" && /* @__PURE__ */ a3("div", { class: "bdvb-picker", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-picker__bar", children: [
          /* @__PURE__ */ a3("label", { class: "bdvb-search bdvb-search--sm", children: [
            /* @__PURE__ */ a3(Icon, { name: "search", size: 16 }),
            /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Search services", "slotly-booking") }),
            /* @__PURE__ */ a3("input", { type: "search", value: q2, placeholder: __("Search services", "slotly-booking"), onInput: (e3) => setQ(e3.currentTarget.value) })
          ] }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("%1$d of %2$d chosen", "slotly-booking"), chosen.filter((id) => usable.some((s3) => s3.id === id)).length, usable.length) }),
          /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setMany(visibleIds, !0), children: q2 ? __("Select matches", "slotly-booking") : __("Select all", "slotly-booking") }),
          /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setMany(visibleIds, !1), children: __("Clear", "slotly-booking") })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-picker__list", children: d3.categories.map((c3) => {
          let all = usable.filter((s3) => s3.category_id === c3.id), items = all.filter(match);
          if (!items.length) return null;
          let ids = all.map((s3) => s3.id), n2 = ids.filter((id) => chosen.includes(id)).length, isOpen = !!q2 || openCats[c3.id] || openCats[c3.id] === void 0 && n2 > 0 && n2 < ids.length;
          return /* @__PURE__ */ a3("div", { class: `bdvb-acc ${isOpen ? "is-open" : ""}`, children: [
            /* @__PURE__ */ a3("div", { class: "bdvb-acc__head", children: [
              /* @__PURE__ */ a3(
                "input",
                {
                  type: "checkbox",
                  "aria-label": sprintf(__("All of %s", "slotly-booking"), c3.name),
                  checked: n2 === ids.length,
                  ref: (el) => el && (el.indeterminate = n2 > 0 && n2 < ids.length),
                  onChange: () => setMany(ids, n2 < ids.length)
                }
              ),
              /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-acc__toggle", "aria-expanded": isOpen ? "true" : "false", onClick: () => setOpenCats((o4) => ({ ...o4, [c3.id]: !isOpen })), children: [
                /* @__PURE__ */ a3("strong", { children: c3.name }),
                /* @__PURE__ */ a3("span", { class: `bdvb-acc__count ${n2 ? "is-on" : ""}`, children: n2 === ids.length ? __("All", "slotly-booking") : `${n2}/${ids.length}` }),
                /* @__PURE__ */ a3(Icon, { name: "down", size: 16 })
              ] })
            ] }),
            isOpen && /* @__PURE__ */ a3("div", { class: "bdvb-acc__body", children: items.map((s3) => /* @__PURE__ */ a3("label", { class: "bdvb-check-inline", children: [
              /* @__PURE__ */ a3("input", { type: "checkbox", checked: chosen.includes(s3.id), onChange: () => toggle(s3.id) }),
              s3.name
            ] }, s3.id)) })
          ] }, c3.id);
        }) })
      ] }),
      error && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: error })
    ] });
  }
  function ClosureEditor({ d: d3, preset, onClose, onSaved }) {
    let form = useForm({ who: "clinician", clinician_id: preset?.clinician_id ?? d3.clinicians[0]?.id, clinic_id: d3.clinics[0]?.id, date_from: d3.today, date_to: d3.today, reason: "" }), v3 = form.values, save = () => form.submit(
      (x2) => api("admin/closures", {
        method: "POST",
        body: { clinician_id: x2.who === "clinician" ? x2.clinician_id : null, clinic_id: x2.who === "clinic" ? x2.clinic_id : null, date_from: x2.date_from, date_to: x2.date_to, reason: x2.reason }
      })
    ).then(onSaved).catch(() => {
    });
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: __("Add days off", "slotly-booking"),
        onClose,
        footer: /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Cancel", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: form.saving, onClick: save, children: __("Save", "slotly-booking") })
        ] }),
        children: [
          /* @__PURE__ */ a3(
            Select,
            {
              label: __("Who or where", "slotly-booking"),
              value: v3.who,
              onChange: form.set("who"),
              options: [
                { value: "clinician", label: __("One clinician (day off, holiday)", "slotly-booking") },
                { value: "clinic", label: __("One clinic (closed)", "slotly-booking") },
                { value: "all", label: __("Whole business (bank holiday)", "slotly-booking") }
              ]
            }
          ),
          v3.who === "clinician" && /* @__PURE__ */ a3(Select, { label: __("Clinician", "slotly-booking"), value: v3.clinician_id, onChange: (x2) => form.set("clinician_id")(Number(x2)), options: d3.clinicians.map((c3) => ({ value: c3.id, label: c3.name })) }),
          v3.who === "clinic" && /* @__PURE__ */ a3(Select, { label: __("Clinic", "slotly-booking"), value: v3.clinic_id, onChange: (x2) => form.set("clinic_id")(Number(x2)), options: d3.clinics.map((c3) => ({ value: c3.id, label: c3.name })) }),
          /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
            /* @__PURE__ */ a3(TextInput, { label: __("First day", "slotly-booking"), type: "date", value: v3.date_from, onInput: form.set("date_from"), error: form.errors.date_from }),
            /* @__PURE__ */ a3(TextInput, { label: __("Last day", "slotly-booking"), type: "date", value: v3.date_to, onInput: form.set("date_to"), error: form.errors.date_to })
          ] }),
          /* @__PURE__ */ a3(TextInput, { label: __("Reason", "slotly-booking"), optional: !0, value: v3.reason, onInput: form.set("reason"), hint: __("Only staff see this.", "slotly-booking") })
        ]
      }
    );
  }
  function ClinicianEditor({ item, onClose, onSaved, onDeleted }) {
    let form = useForm(
      item ? { name: item.name, title: item.title || "", specialism: item.specialism || "", email: item.email || "", phone: item.phone || "", notes: item.notes || "", active: item.active, photo_id: item.photo_id || null, photo_url: item.photo_url || "" } : { name: "", title: "", specialism: "", email: "", phone: "", notes: "", active: 1, photo_id: null, photo_url: "" }
    ), v3 = form.values, save = () => form.submit((x2) => api(item ? `admin/clinicians/${item.id}` : "admin/clinicians", { method: item ? "PUT" : "POST", body: x2 })).then((res) => onSaved(res)).catch(() => {
    });
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: item ? item.name : __("New clinician", "slotly-booking"),
        onClose,
        footer: /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3(Button, { onClick: onClose, children: __("Cancel", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: form.saving, onClick: save, children: __("Save", "slotly-booking") })
        ] }),
        children: [
          /* @__PURE__ */ a3(PhotoField, { url: v3.photo_url, name: v3.name, error: form.errors.photo_id, onChange: (id, url) => form.setValues((x2) => ({ ...x2, photo_id: id, photo_url: url })) }),
          /* @__PURE__ */ a3(TextInput, { label: __("Name", "slotly-booking"), value: v3.name, onInput: form.set("name"), error: form.errors.name, hint: __("A person, or a calendar used as a route.", "slotly-booking") }),
          /* @__PURE__ */ a3(TextInput, { label: __("Role", "slotly-booking"), optional: !0, value: v3.title, onInput: form.set("title"), placeholder: __("For example GP, Nurse, Audiologist", "slotly-booking") }),
          /* @__PURE__ */ a3(TextInput, { label: __("Specialism", "slotly-booking"), optional: !0, value: v3.specialism, onInput: form.set("specialism"), placeholder: __("For example Sports injuries, back pain", "slotly-booking"), hint: __("Shown on the booking form when patients choose who to see.", "slotly-booking") }),
          /* @__PURE__ */ a3(TextInput, { label: __("Email", "slotly-booking"), optional: !0, type: "email", value: v3.email, onInput: form.set("email"), error: form.errors.email }),
          /* @__PURE__ */ a3(TextInput, { label: __("Phone", "slotly-booking"), optional: !0, value: v3.phone, onInput: form.set("phone") }),
          /* @__PURE__ */ a3(TextArea, { label: __("Notes for staff", "slotly-booking"), optional: !0, value: v3.notes, onInput: form.set("notes"), hint: __("Only staff see this.", "slotly-booking") }),
          /* @__PURE__ */ a3(Toggle, { label: __("Active", "slotly-booking"), checked: !!v3.active, onChange: (x2) => form.set("active")(x2 ? 1 : 0), hint: __("Inactive clinicians get no new bookings. Their history is kept.", "slotly-booking") }),
          item && onDeleted && /* @__PURE__ */ a3(
            RemoveRecord,
            {
              kind: "clinician",
              item,
              onDeleted,
              onSwitchOff: () => api(`admin/clinicians/${item.id}`, { method: "PUT", body: { ...v3, active: 0 } }).then(onSaved)
            }
          )
        ]
      }
    );
  }
  function PhotoField({ url, name, error, onChange }) {
    let pick = () => {
      if (!window.wp?.media) return;
      let frame = window.wp.media({ title: __("Choose a photo", "slotly-booking"), library: { type: "image" }, button: { text: __("Use this photo", "slotly-booking") }, multiple: !1 });
      frame.on("select", () => {
        let a4 = frame.state().get("selection").first().toJSON();
        onChange(a4.id, a4.sizes?.thumbnail?.url || a4.url);
      }), frame.open();
    }, initials5 = (name || "?").replace(/^(dr|mr|mrs|ms)\.?\s+/i, "").split(/\s+/).map((w3) => w3[0]).slice(0, 2).join("").toUpperCase();
    return /* @__PURE__ */ a3("div", { class: "bdvb-field bdvb-photo", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-avatar bdvb-avatar--lg", "aria-hidden": "true", children: url ? /* @__PURE__ */ a3("img", { src: url, alt: "" }) : initials5 }),
      /* @__PURE__ */ a3("span", { class: "bdvb-photo__actions", children: [
        /* @__PURE__ */ a3(Button, { size: "sm", onClick: pick, children: url ? __("Change photo", "slotly-booking") : __("Add photo", "slotly-booking") }),
        url && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => onChange(null, ""), children: __("Remove", "slotly-booking") }),
        /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("Shown to staff now, and to patients when you choose to.", "slotly-booking") }),
        error && /* @__PURE__ */ a3("span", { class: "bdvb-error", children: error })
      ] })
    ] });
  }
  function Preview({ d: d3 }) {
    let services = d3.services.filter((s3) => s3.active), [service, setService] = d2(services[0]?.slug || ""), [clinic, setClinic] = d2(d3.clinics.find((c3) => c3.status === "open")?.slug || ""), slots = useLoad(`slots?service=${encodeURIComponent(service)}&clinic=${encodeURIComponent(clinic)}`), days = slots.data?.days || [];
    return /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-filters", children: [
        /* @__PURE__ */ a3(Select, { label: __("Service", "slotly-booking"), value: service, onChange: setService, options: services.map((s3) => ({ value: s3.slug, label: s3.name })) }),
        /* @__PURE__ */ a3(Select, { label: __("Clinic", "slotly-booking"), value: clinic, onChange: setClinic, options: d3.clinics.map((c3) => ({ value: c3.slug, label: c3.name })) })
      ] }),
      slots.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 4 }),
      slots.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: slots.error, onRetry: slots.reload }),
      slots.data && !days.some((x2) => x2.available) && /* @__PURE__ */ a3(Empty, { text: __("Patients see no times for this service at this clinic in the next 14 days.", "slotly-booking") }),
      days.some((x2) => x2.available) && /* @__PURE__ */ a3("table", { class: "bdvb-table", children: /* @__PURE__ */ a3("tbody", { children: days.filter((x2) => x2.available).map((x2) => /* @__PURE__ */ a3("tr", { children: [
        /* @__PURE__ */ a3("th", { scope: "row", children: dayLabel(x2.date) }),
        /* @__PURE__ */ a3("td", { class: "bdvb-hint", children: sprintf(__("%d times", "slotly-booking"), x2.slots.length) }),
        /* @__PURE__ */ a3("td", { class: "bdvb-mono", children: x2.slots.map((s3) => s3.time).join("  ") })
      ] }, x2.date)) }) })
    ] });
  }

  // assets/src/admin/app/pages/Clinicians.jsx
  var mins2 = (hhmm) => {
    let [h3, m3] = hhmm.split(":").map(Number);
    return h3 * 60 + m3;
  }, hoursLabel = (m3) => m3 % 60 ? sprintf(__("%1$dh %2$dm", "slotly-booking"), Math.floor(m3 / 60), m3 % 60) : sprintf(__("%dh", "slotly-booking"), m3 / 60), initials2 = (name) => name.replace(/^(dr|mr|mrs|ms|miss|prof)\.?\s+/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w3) => w3[0].toUpperCase()).join(""), currentWeekly = (d3, id) => d3.sessions.filter((s3) => s3.kind === "weekly" && s3.clinician_id === id && (!s3.valid_to || s3.valid_to >= d3.today)), weeklyMinutes = (sessions) => sessions.reduce((n2, s3) => n2 + mins2(s3.end) - mins2(s3.start), 0);
  function Clinicians({ id }) {
    let rota = useLoad("admin/rota"), [creating, setCreating] = d2(!1), toast = useToast(), d3 = rota.data;
    if (id && d3) {
      let person = d3.clinicians.find((c3) => String(c3.id) === String(id));
      return person ? /* @__PURE__ */ a3(Profile, { d: d3, person, reload: rota.reload }) : /* @__PURE__ */ a3(Empty, { text: __("This clinician could not be found.", "slotly-booking"), action: /* @__PURE__ */ a3(Button, { onClick: () => go("clinicians"), children: __("All clinicians", "slotly-booking") }) });
    }
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3(
        PageHeader,
        {
          title: __("Clinicians", "slotly-booking"),
          description: __("Each clinician has their own hours, clinics and services. Open one to change everything about them in one place.", "slotly-booking"),
          actions: /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => setCreating(!0), children: __("New clinician", "slotly-booking") })
        }
      ),
      rota.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 6 }),
      rota.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: rota.error, onRetry: rota.reload }),
      d3 && !d3.clinicians.length && /* @__PURE__ */ a3(Empty, { text: __("No clinicians yet. Add your first one, then their weekly hours.", "slotly-booking") }),
      d3 && d3.clinicians.length > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-cards-grid", children: d3.clinicians.map((p3) => {
        let weekly = currentWeekly(d3, p3.id), clinics = [...new Set(weekly.map((s3) => s3.clinic_id))].map((cid) => d3.clinics.find((c3) => c3.id === cid)?.name).filter(Boolean);
        return /* @__PURE__ */ a3("a", { href: `#/clinicians/${p3.id}`, class: `bdvb-card bdvb-card--click bdvb-person ${p3.active ? "" : "is-muted"}`, children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-person__head", children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-avatar", "aria-hidden": "true", children: p3.photo_url ? /* @__PURE__ */ a3("img", { src: p3.photo_url, alt: "" }) : initials2(p3.name) }),
            /* @__PURE__ */ a3("span", { class: "bdvb-person__id", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-card__title", children: p3.name }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: p3.title || __("Clinician", "slotly-booking") })
            ] }),
            !p3.active && /* @__PURE__ */ a3(Badge, { children: __("Inactive", "slotly-booking") })
          ] }),
          /* @__PURE__ */ a3("span", { class: "bdvb-person__stats", children: [
            /* @__PURE__ */ a3("span", { children: [
              /* @__PURE__ */ a3("strong", { children: hoursLabel(weeklyMinutes(weekly)) }),
              " ",
              __("a week", "slotly-booking")
            ] }),
            /* @__PURE__ */ a3("span", { children: [
              /* @__PURE__ */ a3("strong", { children: clinics.length }),
              " ",
              clinics.length === 1 ? __("clinic", "slotly-booking") : __("clinics", "slotly-booking")
            ] })
          ] }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: clinics.join(", ") || __("No weekly hours yet", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: servicesSummary(p3.services, d3) })
        ] }, p3.id);
      }) }),
      creating && /* @__PURE__ */ a3(
        ClinicianEditor,
        {
          onClose: () => setCreating(!1),
          onSaved: (res) => {
            toast(__("Clinician added. Now add their weekly hours.", "slotly-booking")), setCreating(!1), rota.reload(), res?.id && go(`clinicians/${res.id}`);
          }
        }
      )
    ] });
  }
  function Profile({ d: d3, person, reload }) {
    let extra = useLoad(`admin/clinicians/${person.id}`), toast = useToast(), [edit, setEdit] = d2(null), [confirm, setConfirm] = d2(null), [services, setServices] = d2(person.services), [savingServices, setSavingServices] = d2(!1), weekly = currentWeekly(d3, person.id), dated = d3.sessions.filter((s3) => s3.kind === "date" && s3.clinician_id === person.id), off = d3.closures.filter((c3) => c3.clinician_id === person.id || !c3.clinician_id && !c3.clinic_id), clinicName = (cid) => d3.clinics.find((c3) => c3.id === cid)?.name || "", servicesDirty = JSON.stringify(services) !== JSON.stringify(person.services), stats = extra.data?.stats || {}, after = (msg) => {
      toast(msg), setEdit(null), setConfirm(null), reload(), extra.reload();
    }, saveServices = () => {
      setSavingServices(!0), api(`admin/clinicians/${person.id}`, { method: "PUT", body: { ...person, services } }).then(() => after(__("Services saved.", "slotly-booking"))).catch((e3) => toast(e3.message, "danger")).finally(() => setSavingServices(!1));
    }, removeSession = (s3) => setConfirm({
      title: s3.kind === "date" ? __("Remove this date change?", "slotly-booking") : __("Stop these weekly hours?", "slotly-booking"),
      text: __("Patients will no longer see these times. Existing bookings are not changed.", "slotly-booking"),
      confirmLabel: s3.kind === "date" ? __("Remove", "slotly-booking") : __("Stop", "slotly-booking"),
      run: () => api(`admin/sessions/${s3.id}`, { method: "DELETE" }).then(() => after(__("Hours updated.", "slotly-booking"))).catch((e3) => toast(e3.message, "danger"))
    }), areas = Object.values(
      weekly.reduce((acc, s3) => {
        let a4 = acc[s3.clinic_id] ||= { id: s3.clinic_id, days: /* @__PURE__ */ new Set(), minutes: 0 };
        return a4.days.add(s3.weekday), a4.minutes += mins2(s3.end) - mins2(s3.start), acc;
      }, {})
    ).sort((a4, b) => b.minutes - a4.minutes), startH = Math.min(8, ...weekly.map((s3) => Math.floor(mins2(s3.start) / 60))), endH = Math.max(18, ...weekly.map((s3) => Math.ceil(mins2(s3.end) / 60))), span = (endH - startH) * 60, pos = (hhmm) => `${(mins2(hhmm) - startH * 60) / span * 100}%`;
    return /* @__PURE__ */ a3("section", { class: "bdvb-profile", children: [
      /* @__PURE__ */ a3("a", { class: "bdvb-backlink", href: "#/clinicians", children: __("Clinicians", "slotly-booking") }),
      /* @__PURE__ */ a3("header", { class: "bdvb-profile__head", children: [
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-avatar bdvb-avatar--lg bdvb-avatar--edit", "aria-label": __("Change photo and details", "slotly-booking"), onClick: () => setEdit({ kind: "clinician" }), children: [
          person.photo_url ? /* @__PURE__ */ a3("img", { src: person.photo_url, alt: "" }) : initials2(person.name),
          /* @__PURE__ */ a3("span", { class: "bdvb-avatar__badge", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: "gear", size: 12 }) })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-profile__id", children: [
          /* @__PURE__ */ a3("h1", { class: "bdvb-page-title", tabIndex: -1, children: [
            person.name,
            " ",
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link bdvb-editlink", onClick: () => setEdit({ kind: "clinician" }), children: __("Edit", "slotly-booking") })
          ] }),
          /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: [person.title, person.email, person.phone].filter(Boolean).join("  \xB7  ") || __("No contact details yet", "slotly-booking") })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-page-actions", children: [
          person.active ? /* @__PURE__ */ a3(Badge, { tone: "success", children: __("Active", "slotly-booking") }) : /* @__PURE__ */ a3(Badge, { children: __("Inactive", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { onClick: () => setEdit({ kind: "clinician" }), children: __("Edit details", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { variant: "primary", onClick: () => setEdit({ kind: "session", preset: { kind: "weekly", clinician_id: person.id, weekday: 1 } }), children: __("Add hours", "slotly-booking") })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-kpis", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-kpi", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-kpi__label", children: __("Weekly hours", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { class: "bdvb-kpi__value", children: hoursLabel(weeklyMinutes(weekly)) }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("%d sessions a week", "slotly-booking"), weekly.length) })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-kpi", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-kpi__label", children: __("Clinics", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { class: "bdvb-kpi__value", children: areas.length })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-kpi", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-kpi__label", children: __("Booked next 7 days", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { class: "bdvb-kpi__value", children: stats.next_7 ?? "\u2013" })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-kpi", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-kpi__label", children: __("This month", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { class: "bdvb-kpi__value", children: stats.this_month ?? "\u2013" }),
          /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("%1$d attended, %2$d no-shows", "slotly-booking"), stats.attended_month || 0, stats.no_show_month || 0) })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-profile__grid", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-profile__main", children: [
          /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
            /* @__PURE__ */ a3("div", { class: "bdvb-card__head", children: [
              /* @__PURE__ */ a3("h2", { children: __("Weekly hours", "slotly-booking") }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("Click a block to change it. Patients can only book inside these hours.", "slotly-booking") })
            ] }),
            /* @__PURE__ */ a3("div", { class: "bdvb-week", style: { "--bdvb-hours": endH - startH }, children: [
              /* @__PURE__ */ a3("div", { class: "bdvb-week__scale", "aria-hidden": "true", children: [
                /* @__PURE__ */ a3("span", {}),
                /* @__PURE__ */ a3("span", { class: "bdvb-week__ticks", children: Array.from({ length: endH - startH + 1 }, (_3, i3) => /* @__PURE__ */ a3("span", { style: { left: `${i3 / (endH - startH) * 100}%` }, children: String(startH + i3).padStart(2, "0") }, i3)) })
              ] }),
              WEEKDAYS.map((w3, i3) => {
                let items = weekly.filter((s3) => s3.weekday === i3 + 1);
                return /* @__PURE__ */ a3("div", { class: "bdvb-week__row", children: [
                  /* @__PURE__ */ a3("span", { class: "bdvb-week__day", children: __(w3) }),
                  /* @__PURE__ */ a3("span", { class: "bdvb-week__track", children: [
                    items.map((s3) => /* @__PURE__ */ a3(
                      "button",
                      {
                        type: "button",
                        class: "bdvb-week__block",
                        style: { left: pos(s3.start), width: `calc(${pos(s3.end)} - ${pos(s3.start)})` },
                        title: `${s3.start} to ${s3.end}, ${clinicName(s3.clinic_id)}`,
                        onClick: () => setEdit({ kind: "session", item: s3 }),
                        children: [
                          /* @__PURE__ */ a3("strong", { children: clinicName(s3.clinic_id) }),
                          /* @__PURE__ */ a3("span", { children: [
                            s3.start,
                            " to ",
                            s3.end
                          ] })
                        ]
                      },
                      s3.id
                    )),
                    /* @__PURE__ */ a3(
                      "button",
                      {
                        type: "button",
                        class: "bdvb-week__add",
                        "aria-label": sprintf(__("Add hours on %s", "slotly-booking"), __(w3)),
                        onClick: () => setEdit({ kind: "session", preset: { kind: "weekly", clinician_id: person.id, weekday: i3 + 1 } }),
                        children: "+"
                      }
                    )
                  ] })
                ] }, w3);
              })
            ] }),
            dated.length > 0 && /* @__PURE__ */ a3($, { children: [
              /* @__PURE__ */ a3("h3", { children: __("Date changes", "slotly-booking") }),
              /* @__PURE__ */ a3("ul", { class: "bdvb-plainlist", children: dated.map((s3) => /* @__PURE__ */ a3("li", { class: "bdvb-listrow", children: [
                /* @__PURE__ */ a3("span", { children: [
                  /* @__PURE__ */ a3("strong", { children: dayLabel(s3.on_date) }),
                  " ",
                  s3.start,
                  " to ",
                  s3.end,
                  ", ",
                  clinicName(s3.clinic_id)
                ] }),
                /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setEdit({ kind: "session", item: s3 }), children: __("Edit", "slotly-booking") })
              ] }, s3.id)) })
            ] }),
            /* @__PURE__ */ a3("div", { class: "bdvb-page-actions bdvb-card__foot", children: /* @__PURE__ */ a3(Button, { size: "sm", onClick: () => setEdit({ kind: "session", preset: { kind: "date", clinician_id: person.id, on_date: d3.today } }), children: __("Change one date", "slotly-booking") }) })
          ] }),
          /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
            /* @__PURE__ */ a3("div", { class: "bdvb-card__head", children: [
              /* @__PURE__ */ a3("h2", { children: __("Services", "slotly-booking") }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("What this clinician can do. Their sessions only offer these, even if a session says all services.", "slotly-booking") })
            ] }),
            /* @__PURE__ */ a3(ServicesPicker, { d: d3, label: __("Services this clinician handles", "slotly-booking"), value: services, onChange: setServices }),
            servicesDirty && /* @__PURE__ */ a3("div", { class: "bdvb-page-actions", children: [
              /* @__PURE__ */ a3(Button, { onClick: () => setServices(person.services), children: __("Discard", "slotly-booking") }),
              /* @__PURE__ */ a3(Button, { variant: "primary", loading: savingServices, onClick: saveServices, children: __("Save services", "slotly-booking") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a3("aside", { class: "bdvb-profile__side", children: [
          cfg.caps.settings && /* @__PURE__ */ a3(GoogleCalendarCard, { person }),
          /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
            /* @__PURE__ */ a3("h2", { children: __("Clinics", "slotly-booking") }),
            areas.length ? /* @__PURE__ */ a3("ul", { class: "bdvb-plainlist", children: areas.map((a4) => /* @__PURE__ */ a3("li", { class: "bdvb-listrow", children: [
              /* @__PURE__ */ a3("span", { children: [
                /* @__PURE__ */ a3("strong", { class: "bdvb-block", children: clinicName(a4.id) }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [...a4.days].sort().map((n2) => __(WEEKDAYS[n2 - 1])).join(", ") })
              ] }),
              /* @__PURE__ */ a3("span", { class: "bdvb-num", children: hoursLabel(a4.minutes) })
            ] }, a4.id)) }) : /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Add weekly hours to place this clinician at a clinic.", "slotly-booking") })
          ] }),
          /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
            /* @__PURE__ */ a3("div", { class: "bdvb-card__head bdvb-card__head--row", children: [
              /* @__PURE__ */ a3("h2", { children: __("Days off", "slotly-booking") }),
              /* @__PURE__ */ a3(Button, { size: "sm", onClick: () => setEdit({ kind: "closure" }), children: __("Add", "slotly-booking") })
            ] }),
            off.length ? /* @__PURE__ */ a3("ul", { class: "bdvb-plainlist", children: off.map((c3) => /* @__PURE__ */ a3("li", { class: "bdvb-listrow", children: /* @__PURE__ */ a3("span", { children: [
              /* @__PURE__ */ a3("strong", { class: "bdvb-block", children: c3.date_from === c3.date_to ? dayLabel(c3.date_from) : `${dayLabel(c3.date_from)} to ${dayLabel(c3.date_to)}` }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: c3.clinician_id ? c3.reason || __("Day off", "slotly-booking") : __("Whole business closed", "slotly-booking") })
            ] }) }, c3.id)) }) : /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("No days off coming up.", "slotly-booking") })
          ] }),
          /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
            /* @__PURE__ */ a3("h2", { children: __("Next appointments", "slotly-booking") }),
            extra.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 3 }),
            extra.data && !extra.data.next.length && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Nothing booked yet.", "slotly-booking") }),
            extra.data?.next?.length > 0 && /* @__PURE__ */ a3("ul", { class: "bdvb-plainlist", children: extra.data.next.map((b) => /* @__PURE__ */ a3("li", { class: "bdvb-listrow", children: [
              /* @__PURE__ */ a3("span", { children: [
                /* @__PURE__ */ a3("strong", { class: "bdvb-block", children: [
                  dayLabel(b.start.slice(0, 10)),
                  " ",
                  b.start.slice(11)
                ] }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
                  b.service,
                  ", ",
                  b.clinic
                ] })
              ] }),
              /* @__PURE__ */ a3("span", { class: "bdvb-mono bdvb-hint", children: b.ref })
            ] }, b.id)) })
          ] }),
          person.notes && /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
            /* @__PURE__ */ a3("h2", { children: __("Notes", "slotly-booking") }),
            /* @__PURE__ */ a3("p", { class: "bdvb-prewrap", children: person.notes })
          ] })
        ] })
      ] }),
      edit?.kind === "clinician" && /* @__PURE__ */ a3(ClinicianEditor, { item: person, onClose: () => setEdit(null), onSaved: () => after(__("Details saved.", "slotly-booking")), onDeleted: () => {
        toast(__("Clinician deleted.", "slotly-booking")), go("clinicians");
      } }),
      edit?.kind === "session" && /* @__PURE__ */ a3(SessionEditor, { d: d3, item: edit.item, preset: edit.preset, onClose: () => setEdit(null), onSaved: () => after(__("Hours updated.", "slotly-booking")), onRemove: removeSession }),
      edit?.kind === "closure" && /* @__PURE__ */ a3(ClosureEditor, { d: d3, preset: { clinician_id: person.id }, onClose: () => setEdit(null), onSaved: () => after(__("Days off added.", "slotly-booking")) }),
      confirm && /* @__PURE__ */ a3(Confirm, { title: confirm.title, text: confirm.text, confirmLabel: confirm.confirmLabel, onConfirm: confirm.run, onCancel: () => setConfirm(null) })
    ] });
  }

  // assets/src/admin/app/pages/Settings.jsx
  var PAID = ["auto_clinic", "recovery", "tracking", "maps", "checkout", "security", "google", "patient_whatsapp", "whatsapp", "team", "white_label"], SECTIONS = [
    ["business", __("Business", "slotly-booking")],
    ["terminology", __("Business type", "slotly-booking")],
    ["rules", __("Booking rules", "slotly-booking")],
    ["branding", __("Branding", "slotly-booking")],
    ["links", __("Links", "slotly-booking")],
    ["auto_clinic", __("Auto clinic", "slotly-booking")],
    ["wording", __("Wording", "slotly-booking")],
    ["recovery", __("Recovery emails", "slotly-booking")],
    ["tracking", __("Tracking", "slotly-booking")],
    ["maps", __("Maps and locator", "slotly-booking")],
    ["checkout", __("Checkout", "slotly-booking")],
    ["security", __("Bot protection", "slotly-booking")],
    ["google", __("Google Calendar", "slotly-booking")],
    ["patient_whatsapp", __("WhatsApp to patients", "slotly-booking")],
    ["whatsapp", __("WhatsApp and SMS alerts", "slotly-booking")],
    ["team", __("Team logins", "slotly-booking")],
    ["white_label", __("White label", "slotly-booking")],
    ["uninstall", __("Data on uninstall", "slotly-booking")]
  ].filter(([k2]) => !PAID.includes(k2)), OWN = {};
  function Settings({ section = "business" }) {
    let all = useLoad("admin/settings"), current = SECTIONS.some(([k2]) => k2 === section) ? section : "business", Own = OWN[current];
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3(PageHeader, { title: __("Settings", "slotly-booking"), description: __("Each section saves on its own.", "slotly-booking") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-settings", children: [
        /* @__PURE__ */ a3("nav", { class: "bdvb-subnav", "aria-label": __("Settings sections", "slotly-booking"), children: [
          SECTIONS.map(([key, label]) => /* @__PURE__ */ a3("a", { href: `#/settings/${key}`, class: current === key ? "is-active" : "", "aria-current": current === key ? "page" : void 0, children: label }, key)),
          !1
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-settings__body", children: [
          Own && /* @__PURE__ */ a3(Own, {}, current),
          !Own && all.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 6 }),
          !Own && all.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: all.error, onRetry: all.reload }),
          !Own && all.data && /* @__PURE__ */ a3(Section2, { section: current, data: all.data, onSaved: all.reload }, current)
        ] })
      ] })
    ] });
  }
  function Section2({ section, data, onSaved }) {
    let toast = useToast(), initial = JSON.parse(JSON.stringify(data.settings[section] || {})), form = useForm(section === "auto_clinic" ? toRows(initial) : initial), dirty = JSON.stringify(form.values) !== JSON.stringify(section === "auto_clinic" ? toRows(initial) : initial), save = () => form.submit((v3) => api(`admin/settings/${section}`, { method: "PUT", body: section === "auto_clinic" ? fromRows(v3) : v3 })).then(() => {
      toast(__("Settings saved.", "slotly-booking")), onSaved();
    }).catch((e3) => {
      e3.status !== 422 && toast(e3.message, "danger");
    }), body = {
      business: /* @__PURE__ */ a3(Business, { form, timezones: data.timezones }),
      rules: /* @__PURE__ */ a3(Rules, { form }),
      branding: /* @__PURE__ */ a3(Branding, { form }),
      links: /* @__PURE__ */ a3(Links, { form }),
      wording: /* @__PURE__ */ a3(Wording, { form, defaults: data.wording_defaults }),
      terminology: /* @__PURE__ */ a3(BusinessType, { form, types: data.terminology_types }),
      uninstall: /* @__PURE__ */ a3(Uninstall, { form })
    }[section];
    return /* @__PURE__ */ a3("div", { children: [
      body,
      /* @__PURE__ */ a3("div", { class: `bdvb-savebar ${dirty ? "is-dirty" : ""}`, children: [
        dirty && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("You have unsaved changes.", "slotly-booking") }),
        /* @__PURE__ */ a3(Button, { disabled: !dirty, onClick: () => form.setValues(section === "auto_clinic" ? toRows(initial) : initial), children: __("Discard", "slotly-booking") }),
        /* @__PURE__ */ a3(Button, { variant: "primary", loading: form.saving, disabled: !dirty, onClick: save, children: __("Save", "slotly-booking") })
      ] })
    ] });
  }
  function Business({ form, timezones }) {
    let v3 = form.values, e3 = form.errors;
    return /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
      /* @__PURE__ */ a3(TextInput, { label: __("Business name", "slotly-booking"), value: v3.name, onInput: form.set("name"), error: e3.name, hint: __("Shown to patients and on emails.", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Phone", "slotly-booking"), value: v3.phone, onInput: form.set("phone"), hint: __("Shown on the booking form and confirmation.", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Email", "slotly-booking"), type: "email", value: v3.email, onInput: form.set("email"), error: e3.email, hint: __("Confirmation emails come from this address. New booking notices go here.", "slotly-booking") }),
      /* @__PURE__ */ a3(Select, { label: __("Timezone", "slotly-booking"), value: v3.timezone, onChange: form.set("timezone"), options: timezones.map((z3) => ({ value: z3, label: z3 })), error: e3.timezone }),
      /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
        /* @__PURE__ */ a3(Select, { label: __("Currency", "slotly-booking"), value: v3.currency, onChange: form.set("currency"), options: ["GBP", "EUR", "USD"].map((c3) => ({ value: c3, label: c3 })), error: e3.currency }),
        /* @__PURE__ */ a3(TextInput, { label: __("Country code", "slotly-booking"), value: v3.country, onInput: form.set("country"), error: e3.country, hint: __("Used for phone numbers, for example GB.", "slotly-booking") })
      ] }),
      /* @__PURE__ */ a3(Group, { label: __("Why book with you", "slotly-booking"), hint: __("Up to three short, true statements shown at the top of the booking form. For example: Doctor-led medicals, 4.9 on Google from 1,200 reviews, Results in 24 hours. Leave empty to hide.", "slotly-booking"), children: [0, 1, 2].map((i3) => /* @__PURE__ */ a3(
        TextInput,
        {
          label: `${__("Statement", "slotly-booking")} ${i3 + 1}`,
          optional: !0,
          value: (v3.trust || [])[i3] || "",
          onInput: (x2) => {
            let next = [...v3.trust || [], "", "", ""].slice(0, 3);
            next[i3] = x2, form.set("trust")(next);
          }
        },
        i3
      )) })
    ] });
  }
  function Rules({ form }) {
    let v3 = form.values, e3 = form.errors, num = (k2) => (x2) => form.set(k2)(x2 === "" ? "" : Number(x2));
    return /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
      /* @__PURE__ */ a3(
        Select,
        {
          label: __("Time between slots", "slotly-booking"),
          value: v3.slot_step,
          onChange: num("slot_step"),
          options: [5, 10, 15, 20, 30, 60].map((n2) => ({ value: n2, label: sprintf(__("%d minutes", "slotly-booking"), n2) })),
          error: e3.slot_step,
          hint: __("A rota session can set its own slot length.", "slotly-booking")
        }
      ),
      /* @__PURE__ */ a3(TextInput, { label: __("Minimum notice (minutes)", "slotly-booking"), type: "number", value: v3.min_notice_minutes, onInput: num("min_notice_minutes"), error: e3.min_notice_minutes, hint: __("For example 180 means patients can book from 3 hours ahead.", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Booking window (days)", "slotly-booking"), type: "number", value: v3.window_days, onInput: num("window_days"), error: e3.window_days, hint: __("How far ahead patients can book, counting today.", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Hold a chosen time for (minutes)", "slotly-booking"), type: "number", value: v3.hold_minutes, onInput: num("hold_minutes"), error: e3.hold_minutes }),
      /* @__PURE__ */ a3(TextInput, { label: __("Cancel or change up to (hours before)", "slotly-booking"), type: "number", value: v3.cancel_notice_hours, onInput: num("cancel_notice_hours"), error: e3.cancel_notice_hours, hint: __("Shown under the Pay button. 168 hours is 7 days.", "slotly-booking") })
    ] });
  }
  function ColourField({ label, value, onChange, error, check, hint }) {
    let ratio = check ? contrast(check.fg(value), check.bg(value)) : null, low = ratio !== null && ratio > 0 && ratio < 4.5;
    return /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-label", children: label }),
      /* @__PURE__ */ a3("div", { class: "bdvb-colour", children: [
        /* @__PURE__ */ a3("input", { type: "color", "aria-label": sprintf(__("%s colour picker", "slotly-booking"), label), value: isHex(value) && value.length === 7 ? value : "#000000", onInput: (e3) => onChange(e3.currentTarget.value.toUpperCase()) }),
        /* @__PURE__ */ a3("input", { class: "bdvb-input bdvb-input--short", "aria-label": sprintf(__("%s hex value", "slotly-booking"), label), value, onInput: (e3) => onChange(e3.currentTarget.value) })
      ] }),
      hint && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: hint }),
      low && /* @__PURE__ */ a3("p", { class: "bdvb-warn", children: [
        sprintf(__("Contrast is %s:1. Small text needs 4.5:1 to be easy to read.", "slotly-booking"), ratio.toFixed(1)),
        " ",
        check.fix && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => onChange(check.fix(value)), children: __("Use accessible shade", "slotly-booking") })
      ] }),
      error && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: error })
    ] });
  }
  function Branding({ form }) {
    let v3 = form.values, e3 = form.errors, g3 = v3.gradient || { enabled: !1, angle: 135, stops: [] }, setG = (patch) => form.set("gradient")({ ...g3, ...patch }), ink = v3.brand_ink, gradientCss = g3.enabled && g3.stops.length >= 2 ? `linear-gradient(${g3.angle}deg, ${g3.stops.map((s3, i3) => `${s3} ${Math.round(i3 / (g3.stops.length - 1) * 100)}%`).join(", ")})` : "none", worstStop = g3.enabled ? g3.stops.filter(isHex).reduce((w3, s3) => contrast(ink, s3) < contrast(ink, w3 || s3) ? s3 : w3, null) : null, availableText = isHex(v3.available) ? accessibleShade(v3.available) : "#15803D";
    return /* @__PURE__ */ a3("div", { class: "bdvb-branding", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
        /* @__PURE__ */ a3(ColourField, { label: __("Brand colour", "slotly-booking"), value: v3.brand, onChange: form.set("brand"), error: e3.brand, hint: __("Buttons, selected times and links.", "slotly-booking"), check: { fg: () => ink, bg: (x2) => x2, fix: (x2) => accessibleShade(x2, ink) } }),
        /* @__PURE__ */ a3(ColourField, { label: __("Text on brand colour", "slotly-booking"), value: v3.brand_ink, onChange: form.set("brand_ink"), error: e3.brand_ink }),
        /* @__PURE__ */ a3(ColourField, { label: __("Headings", "slotly-booking"), value: v3.brand_dark, onChange: form.set("brand_dark"), error: e3.brand_dark, check: { fg: (x2) => x2, bg: () => "#FFFFFF", fix: (x2) => accessibleShade(x2) } }),
        /* @__PURE__ */ a3(ColourField, { label: __("Accent", "slotly-booking"), value: v3.accent, onChange: form.set("accent"), error: e3.accent, hint: __("Secondary buttons and small labels.", "slotly-booking"), check: { fg: (x2) => x2, bg: () => "#FFFFFF", fix: (x2) => accessibleShade(x2) } }),
        /* @__PURE__ */ a3(
          ColourField,
          {
            label: __("Available", "slotly-booking"),
            value: v3.available,
            onChange: form.set("available"),
            error: e3.available,
            hint: isHex(v3.available) && availableText !== v3.available.toUpperCase() ? sprintf(__('Small text like "Next free" automatically uses %s so it stays readable.', "slotly-booking"), availableText) : __('"Next free" and ticks.', "slotly-booking")
          }
        ),
        /* @__PURE__ */ a3(Toggle, { label: __("Gradient on the Book and Pay buttons", "slotly-booking"), checked: !!g3.enabled, onChange: (x2) => setG({ enabled: x2, stops: g3.stops.length >= 2 ? g3.stops : [v3.brand, v3.accent] }) }),
        g3.enabled && /* @__PURE__ */ a3(Group, { label: __("Gradient", "slotly-booking"), children: [
          /* @__PURE__ */ a3(TextInput, { label: __("Angle (degrees)", "slotly-booking"), type: "number", value: g3.angle, onInput: (x2) => setG({ angle: Number(x2) }) }),
          g3.stops.map((s3, i3) => /* @__PURE__ */ a3("div", { class: "bdvb-row bdvb-row--end", children: [
            /* @__PURE__ */ a3(ColourField, { label: sprintf(__("Colour %d", "slotly-booking"), i3 + 1), value: s3, onChange: (x2) => setG({ stops: g3.stops.map((y3, j3) => j3 === i3 ? x2 : y3) }) }),
            g3.stops.length > 2 && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setG({ stops: g3.stops.filter((_3, j3) => j3 !== i3) }), children: __("Remove", "slotly-booking") })
          ] }, i3)),
          g3.stops.length < 5 && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setG({ stops: [...g3.stops, g3.stops[g3.stops.length - 1] || v3.brand] }), children: __("Add a colour", "slotly-booking") }),
          worstStop && contrast(ink, worstStop) < 4.5 && /* @__PURE__ */ a3("p", { class: "bdvb-warn", children: [
            sprintf(__("Button text on %1$s is %2$s:1, below 4.5:1.", "slotly-booking"), worstStop, contrast(ink, worstStop).toFixed(1)),
            " ",
            /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setG({ stops: g3.stops.map((s3) => accessibleShade(s3, ink)) }), children: __("Use accessible shades", "slotly-booking") })
          ] }),
          e3.gradient && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: e3.gradient })
        ] }),
        /* @__PURE__ */ a3(LogoField, { value: v3.logo_url || "", onChange: form.set("logo_url"), error: e3.logo_url }),
        /* @__PURE__ */ a3(TextInput, { label: __("Corner radius (px)", "slotly-booking"), type: "number", value: v3.radius, onInput: (x2) => form.set("radius")(Number(x2)), error: e3.radius }),
        /* @__PURE__ */ a3(TextInput, { label: __("Heading font", "slotly-booking"), optional: !0, value: v3.font_heading, onInput: form.set("font_heading"), error: e3.font_heading, hint: __("Only fonts your theme already loads, for example Poppins. Empty uses the system font.", "slotly-booking") }),
        /* @__PURE__ */ a3(TextInput, { label: __("Body font", "slotly-booking"), optional: !0, value: v3.font_body, onInput: form.set("font_body"), error: e3.font_body })
      ] }),
      /* @__PURE__ */ a3(
        PreviewBox,
        {
          vars: {
            "--bdvb-brand": v3.brand,
            "--bdvb-brand-ink": ink,
            "--bdvb-brand-dark": v3.brand_dark,
            "--bdvb-accent": v3.accent,
            "--bdvb-available": v3.available,
            "--bdvb-available-text": availableText,
            "--bdvb-brand-text": isHex(v3.brand) ? accessibleShade(v3.brand) : v3.brand,
            "--bdvb-radius": `${Math.max(0, Math.min(32, Number(v3.radius) || 0))}px`,
            "--bdvb-brand-gradient": gradientCss,
            "--bdvb-font-heading": v3.font_heading ? `"${v3.font_heading}", -apple-system, system-ui, sans-serif` : "-apple-system, system-ui, sans-serif",
            "--bdvb-font-body": v3.font_body ? `"${v3.font_body}", -apple-system, system-ui, sans-serif` : "-apple-system, system-ui, sans-serif"
          }
        }
      )
    ] });
  }
  function LogoField({ value, onChange, error }) {
    let pick = () => {
      if (!window.wp?.media) return;
      let frame = window.wp.media({ title: __("Choose your logo", "slotly-booking"), library: { type: "image" }, button: { text: __("Use this logo", "slotly-booking") }, multiple: !1 });
      frame.on("select", () => onChange(frame.state().get("selection").first().toJSON().url)), frame.open();
    };
    return /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-label", children: __("Logo", "slotly-booking") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-logo-pick", children: [
        value ? /* @__PURE__ */ a3("img", { src: value, alt: "" }) : /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("No logo yet. Your business name is used instead.", "slotly-booking") }),
        /* @__PURE__ */ a3(Button, { size: "sm", onClick: pick, children: value ? __("Change logo", "slotly-booking") : __("Choose logo", "slotly-booking") }),
        value && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => onChange(""), children: __("Remove", "slotly-booking") })
      ] }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Shown in this admin, on emails and on the payment and Manage my booking pages.", "slotly-booking") }),
      error && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: error })
    ] });
  }
  function PreviewBox({ vars }) {
    return /* @__PURE__ */ a3(SamplePreview, { vars });
  }
  function SamplePreview({ vars }) {
    let style = Object.entries(vars).filter(([, x2]) => x2).map(([k2, x2]) => `${k2}:${x2}`).join(";");
    return /* @__PURE__ */ a3("div", { class: "bdvb-card bdvb-preview", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-preview__bar", children: /* @__PURE__ */ a3("span", { class: "bdvb-label", children: __("Preview", "slotly-booking") }) }),
      /* @__PURE__ */ a3("div", { class: "bdvb-sample", style, children: [
        /* @__PURE__ */ a3("p", { class: "bdvb-sample__step", children: __("Step 2 of 4", "slotly-booking") }),
        /* @__PURE__ */ a3("p", { class: "bdvb-sample__title", children: __("Choose a time", "slotly-booking") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-sample__chips", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-sample__chip is-on", children: "09:30" }),
          /* @__PURE__ */ a3("span", { class: "bdvb-sample__chip", children: "10:15" }),
          /* @__PURE__ */ a3("span", { class: "bdvb-sample__chip", children: "11:00" })
        ] }),
        /* @__PURE__ */ a3("p", { class: "bdvb-sample__free", children: __("Next free: Tomorrow 09:30", "slotly-booking") }),
        /* @__PURE__ */ a3("span", { class: "bdvb-sample__cta", children: __("Continue", "slotly-booking") })
      ] }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: [
        __("Your colours on a sample of the form. Save, then see the real form on your booking page.", "slotly-booking"),
        " ",
        /* @__PURE__ */ a3("a", { href: cfg.urls.booking || cfg.urls.site, target: "_blank", rel: "noopener", children: __("Open the booking page", "slotly-booking") })
      ] })
    ] });
  }
  function Uninstall({ form }) {
    let v3 = form.values;
    return /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
      /* @__PURE__ */ a3("h2", { children: __("Data on uninstall", "slotly-booking") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Deleting Slotly Booking keeps your bookings, customers, services and settings, so nothing is lost if you reinstall it or move up to Slotly.", "slotly-booking") }),
      /* @__PURE__ */ a3(
        Toggle,
        {
          checked: !!v3.remove_data,
          onChange: form.set("remove_data"),
          label: __("Remove all booking data when Slotly Booking is deleted", "slotly-booking"),
          hint: __("Only when you delete the plugin on the Plugins screen, and never while Slotly is installed. This cannot be undone.", "slotly-booking")
        }
      )
    ] });
  }
  function Links({ form }) {
    let v3 = form.values;
    return /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
      /* @__PURE__ */ a3(TextInput, { label: __("Terms and conditions page", "slotly-booking"), value: v3.terms_url, onInput: form.set("terms_url"), error: form.errors.terms_url, placeholder: "https://" }),
      /* @__PURE__ */ a3(TextInput, { label: __("Privacy policy page", "slotly-booking"), value: v3.privacy_url, onInput: form.set("privacy_url"), error: form.errors.privacy_url, placeholder: "https://", hint: __("Linked under the Pay button.", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Main booking page", "slotly-booking"), value: v3.booking_url, onInput: form.set("booking_url"), error: form.errors.booking_url, placeholder: "https://", hint: __("The page with your booking form. Links in reminder emails open here.", "slotly-booking") })
    ] });
  }
  var MAPS = ["keywords", "geo", "campaigns"], toRows = (v3) => {
    let out = { ...v3 };
    for (let k2 of MAPS) out[k2] = Object.entries(v3[k2] || {}).map(([match, clinic]) => ({ match, clinic }));
    for (let k2 of ["params", "keyword_params", "geo_params", "campaign_params"]) out[k2] = (v3[k2] || []).join(", ");
    return out;
  }, fromRows = (v3) => ({ ...v3, cookie_days: Number(v3.cookie_days) });
  function Wording({ form, defaults }) {
    let [q2, setQ] = d2(""), v3 = form.values || {}, keys = Object.keys(defaults).filter((k2) => !q2 || defaults[k2].toLowerCase().includes(q2.toLowerCase()) || (v3[k2] || "").toLowerCase().includes(q2.toLowerCase()));
    return /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Change any text patients see. Leave a box empty to use the default. Words in {curly brackets} are filled in automatically, so keep them.", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Search wording", "slotly-booking"), value: q2, onInput: setQ }),
      /* @__PURE__ */ a3("div", { class: "bdvb-wording", children: keys.map((k2) => /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
        /* @__PURE__ */ a3("label", { class: "bdvb-label", for: `w-${k2}`, children: defaults[k2] }),
        /* @__PURE__ */ a3(
          "input",
          {
            id: `w-${k2}`,
            class: "bdvb-input",
            value: v3[k2] || "",
            placeholder: __("Default", "slotly-booking"),
            onInput: (e3) => {
              let next = { ...v3, [k2]: e3.currentTarget.value };
              next[k2] || delete next[k2], form.setValues(next);
            }
          }
        ),
        form.errors[k2] && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: form.errors[k2] })
      ] }, k2)) })
    ] });
  }
  var EVENTS = [
    ["bdvb_view", "view_item", __("Booking form shown", "slotly-booking")],
    ["bdvb_service_selected", "select_item", __("Service chosen", "slotly-booking")],
    ["bdvb_clinic_selected", "bdvb_clinic_selected", __("Clinic chosen", "slotly-booking")],
    ["bdvb_date_selected", "bdvb_date_selected", __("Date chosen", "slotly-booking")],
    ["bdvb_slot_selected", "add_to_cart", __("Time chosen and held", "slotly-booking")],
    ["bdvb_details_started", "begin_checkout", __("Started typing their details", "slotly-booking")],
    ["bdvb_lead_captured", "generate_lead", __("Left an email or mobile", "slotly-booking")],
    ["bdvb_payment_started", "add_payment_info", __("Pressed Pay", "slotly-booking")],
    ["bdvb_payment_failed", "bdvb_payment_failed", __("Payment declined or failed", "slotly-booking")],
    ["bdvb_booked", "purchase", __("Booking confirmed (booking reference as transaction ID)", "slotly-booking")]
  ];
  var TYPE_LABELS = {
    clinic: __("Medical clinic", "slotly-booking"),
    dental: __("Dental practice", "slotly-booking"),
    medspa: __("Med spa or aesthetics", "slotly-booking"),
    physio: __("Physiotherapy or chiropractic", "slotly-booking"),
    therapy: __("Therapy or counselling", "slotly-booking"),
    salon: __("Hair, beauty, nails or barber", "slotly-booking"),
    spa: __("Spa or massage", "slotly-booking"),
    fitness: __("Personal trainer or fitness coach", "slotly-booking"),
    tutoring: __("Tutor or tutoring centre", "slotly-booking"),
    consulting: __("Consultant or adviser", "slotly-booking"),
    photography: __("Photographer or photo studio", "slotly-booking"),
    custom: __("Something else (my own words)", "slotly-booking")
  }, WORD_FIELDS = [
    ["place", __("A place where you see people", "slotly-booking"), __("For example clinic, practice, studio", "slotly-booking")],
    ["places", __("More than one place", "slotly-booking"), __("For example clinics, practices, studios", "slotly-booking")],
    ["staff", __("A person who sees them", "slotly-booking"), __("For example dentist, therapist, stylist", "slotly-booking")],
    ["staff_plural", __("More than one", "slotly-booking"), __("For example dentists, therapists", "slotly-booking")],
    ["customer", __("A person who books", "slotly-booking"), __("For example patient, client", "slotly-booking")],
    ["customers", __("More than one", "slotly-booking"), __("For example patients, clients", "slotly-booking")]
  ];
  function BusinessType({ form, types }) {
    let v3 = form.values, e3 = form.errors, type = v3.type || "clinic", words = type === "custom" ? v3 : types?.[type] || {};
    return /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
      /* @__PURE__ */ a3("h2", { children: __("Business type", "slotly-booking") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Sets the words used everywhere: the booking form, emails and these admin screens. Your own service names and edited emails stay exactly as you wrote them.", "slotly-booking") }),
      /* @__PURE__ */ a3(Select, { label: __("What kind of business is this?", "slotly-booking"), value: type, onChange: form.set("type"), error: e3.type, options: Object.keys(TYPE_LABELS).map((k2) => ({ value: k2, label: TYPE_LABELS[k2] })) }),
      type === "custom" ? /* @__PURE__ */ a3("div", { class: "bdvb-split", children: WORD_FIELDS.map(([k2, label, hint]) => /* @__PURE__ */ a3(TextInput, { label, value: v3[k2], onInput: form.set(k2), error: e3[k2], hint }, k2)) }) : /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: sprintf(__("Words used: %1$s and %2$s, %3$s and %4$s, %5$s and %6$s.", "slotly-booking"), words.place, words.places, words.staff, words.staff_plural, words.customer, words.customers) }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("After saving, reload the page to see the new words in these screens.", "slotly-booking") })
    ] });
  }

  // assets/src/admin/app/components/CustomerCredit.jsx
  var CustomerChecks = () => null, CreditLedger = () => null, CustomerPackages = () => null;

  // assets/src/admin/app/pages/Customers.jsx
  var SEGMENTS = [
    ["all", __("All", "slotly-booking")],
    ["returning", __("Returning", "slotly-booking")],
    ["upcoming", __("Has an upcoming visit", "slotly-booking")],
    ["new", __("New in 30 days", "slotly-booking")],
    ["no_shows", __("Missed a visit", "slotly-booking")],
    ["never", __("Never booked", "slotly-booking")]
  ], SORTS = [
    ["last", __("Last visit", "slotly-booking")],
    ["name", __("Name", "slotly-booking")],
    ["bookings", __("Most bookings", "slotly-booking")],
    ["spent", __("Most spent", "slotly-booking")],
    ["newest", __("Newest", "slotly-booking")]
  ], CHANNELS = { google_ads: __("Google Ads", "slotly-booking"), paid_social: __("Paid social", "slotly-booking"), other_ads: __("Other ads", "slotly-booking"), seo: __("SEO (search)", "slotly-booking"), ai: __("AI assistants", "slotly-booking"), social: __("Social media", "slotly-booking"), email: __("Email", "slotly-booking"), referral: __("Referral", "slotly-booking"), phone: __("Phone", "slotly-booking"), direct: __("Direct", "slotly-booking") }, when2 = (utc, opts = { day: "numeric", month: "short", year: "numeric" }) => utc ? new Intl.DateTimeFormat("en-GB", { ...opts, timeZone: cfg.timezone || "Europe/London" }).format(/* @__PURE__ */ new Date(`${utc.replace(" ", "T")}Z`)) : "", initials3 = (name) => (name || "?").split(" ").filter(Boolean).map((w3) => w3[0]).slice(0, 2).join("").toUpperCase();
  function Customers() {
    let [q2, setQ] = d2(""), [query, setQuery] = d2(""), [segment, setSegment] = d2("all"), [sort, setSort] = d2("last"), [clinic, setClinic] = d2(""), clinicList = useLoad("admin/clinics").data?.clinics || [], [page, setPage] = d2(1), [openId, setOpenId] = d2(null);
    A2(() => {
      let id = setTimeout(() => (setQuery(q2.trim()), setPage(1)), 250);
      return () => clearTimeout(id);
    }, [q2]);
    let list = useLoad(`admin/customers?segment=${segment}&sort=${sort}&page=${page}&q=${encodeURIComponent(query)}${clinic ? `&clinic=${clinic}` : ""}`), d3 = list.data, showMoney = cfg.caps?.money;
    return /* @__PURE__ */ a3("section", { class: "bdvb-customers", children: [
      /* @__PURE__ */ a3(PageHeader, { title: __("Customers", "slotly-booking"), description: __("Everyone who has booked, with every appointment and payment. Open a customer to see their history or add a note.", "slotly-booking") }),
      d3 && /* @__PURE__ */ a3("div", { class: "bdvb-statcards", children: [
        /* @__PURE__ */ a3(Card, { icon: "people", hue: "teal", label: __("Customers", "slotly-booking"), value: d3.cards.customers.toLocaleString("en-GB"), hint: __("All time", "slotly-booking"), active: segment === "all", onClick: () => (setSegment("all"), setPage(1)) }),
        /* @__PURE__ */ a3(Card, { icon: "repeat", hue: "green", label: __("Returning", "slotly-booking"), value: d3.cards.returning.toLocaleString("en-GB"), hint: sprintf(__("%d%% booked more than once", "slotly-booking"), d3.cards.repeat_pct), active: segment === "returning", onClick: () => (setSegment("returning"), setPage(1)) }),
        /* @__PURE__ */ a3(Card, { icon: "userplus", hue: "blue", label: __("New", "slotly-booking"), value: d3.cards.new.toLocaleString("en-GB"), hint: __("Last 30 days", "slotly-booking"), active: segment === "new", onClick: () => (setSegment("new"), setPage(1)) }),
        showMoney && d3.cards.avg_pence !== null && /* @__PURE__ */ a3(Card, { icon: "coins", hue: "violet", label: __("Average spend", "slotly-booking"), value: money(d3.cards.avg_pence), hint: __("Per customer who booked", "slotly-booking"), active: !1, onClick: () => (setSort("spent"), setPage(1)) })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-finder", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-finder__top", children: [
          /* @__PURE__ */ a3("label", { class: "bdvb-search", children: [
            /* @__PURE__ */ a3(Icon, { name: "search" }),
            /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Search customers", "slotly-booking") }),
            /* @__PURE__ */ a3("input", { type: "search", value: q2, placeholder: __("Search name, email, phone, ref or clinic", "slotly-booking"), onInput: (e3) => setQ(e3.currentTarget.value) })
          ] }),
          clinicList.length > 1 && /* @__PURE__ */ a3("label", { class: `bdvb-pillselect ${clinic ? "is-on" : ""}`, children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Clinic", "slotly-booking") }),
            /* @__PURE__ */ a3("select", { value: clinic, onChange: (e3) => (setClinic(e3.currentTarget.value), setPage(1)), children: [
              /* @__PURE__ */ a3("option", { value: "", children: __("All clinics", "slotly-booking") }),
              clinicList.map((c3) => /* @__PURE__ */ a3("option", { value: String(c3.id), children: c3.name }, c3.id))
            ] })
          ] }),
          /* @__PURE__ */ a3("label", { class: "bdvb-pillselect", children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Sort by", "slotly-booking") }),
            /* @__PURE__ */ a3("select", { value: sort, onChange: (e3) => (setSort(e3.currentTarget.value), setPage(1)), children: SORTS.filter(([k2]) => showMoney || k2 !== "spent").map(([k2, l3]) => /* @__PURE__ */ a3("option", { value: k2, children: sprintf(__("Sort: %s", "slotly-booking"), l3) }, k2)) })
          ] })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-chiprow", role: "group", "aria-label": __("Show", "slotly-booking"), children: SEGMENTS.map(([k2, l3]) => /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-fchip ${segment === k2 ? "is-on" : ""}`, "aria-pressed": segment === k2 ? "true" : "false", onClick: () => (setSegment(k2), setPage(1)), children: [
          l3,
          d3 && /* @__PURE__ */ a3("span", { class: "bdvb-fchip__n", children: d3.segments[k2] })
        ] }, k2)) })
      ] }),
      list.status === "loading" && !d3 && /* @__PURE__ */ a3(Loading, { rows: 8 }),
      list.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: list.error, onRetry: list.reload }),
      d3 && !d3.rows.length && /* @__PURE__ */ a3(Empty, { text: query ? sprintf(__('No customers match "%s".', "slotly-booking"), query) : clinic ? __("No customers have booked at this clinic.", "slotly-booking") : __("No customers here yet.", "slotly-booking") }),
      d3 && d3.rows.length > 0 && /* @__PURE__ */ a3("div", { class: list.status === "refreshing" ? "is-refreshing" : "", children: [
        /* @__PURE__ */ a3("p", { class: "bdvb-results__count", children: sprintf(_n("%d customer", "%d customers", d3.total, "slotly-booking"), d3.total) }),
        /* @__PURE__ */ a3("div", { class: "bdvb-table-wrap", children: /* @__PURE__ */ a3("table", { class: "bdvb-table bdvb-table--rows bdvb-table--cards bdvb-custtable", children: [
          /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
            /* @__PURE__ */ a3("th", { children: __("Customer", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Source", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { class: "bdvb-num", children: __("Bookings", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Last visit", "slotly-booking") }),
            clinicList.length > 1 && /* @__PURE__ */ a3("th", { children: __("Last clinic", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Next visit", "slotly-booking") }),
            showMoney && /* @__PURE__ */ a3("th", { class: "bdvb-num", children: __("Spent", "slotly-booking") })
          ] }) }),
          /* @__PURE__ */ a3("tbody", { children: d3.rows.map((r3) => /* @__PURE__ */ a3("tr", { class: "is-clickable", tabIndex: 0, onClick: (e3) => !e3.target.closest("a") && setOpenId(r3.id), onKeyDown: (e3) => e3.key === "Enter" && setOpenId(r3.id), children: [
            /* @__PURE__ */ a3("td", { children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-who", children: [
                /* @__PURE__ */ a3("span", { class: "bdvb-avatar bdvb-avatar--sm", "aria-hidden": "true", children: initials3(r3.name) }),
                /* @__PURE__ */ a3("span", { children: [
                  /* @__PURE__ */ a3("strong", { class: "bdvb-block", children: [
                    r3.name || __("No name", "slotly-booking"),
                    r3.has_note && /* @__PURE__ */ a3("span", { class: "bdvb-cust__note", title: __("Has a note", "slotly-booking"), children: /* @__PURE__ */ a3(Icon, { name: "note", size: 13 }) })
                  ] }),
                  /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-block bdvb-cust__contact", children: r3.email }),
                  r3.phone && /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-cust__contact", children: r3.phone })
                ] })
              ] }),
              /* @__PURE__ */ a3("span", { class: "bdvb-cust__m", "aria-hidden": "true", children: [
                showMoney && /* @__PURE__ */ a3("strong", { class: "bdvb-cust__spent", children: money(r3.spent) }),
                /* @__PURE__ */ a3("span", { class: "bdvb-cust__meta", children: [
                  sprintf(_n("%d booking", "%d bookings", r3.bookings, "slotly-booking"), r3.bookings),
                  clinicList.length > 1 && r3.clinic,
                  CHANNELS[r3.source] || r3.source
                ].filter(Boolean).join(" \xB7 ") }),
                /* @__PURE__ */ a3("span", { class: "bdvb-cust__tags", children: [
                  r3.next_visit ? /* @__PURE__ */ a3(Badge, { tone: "primary", children: sprintf(__("Next %s", "slotly-booking"), when2(r3.next_visit, { weekday: "short", day: "numeric", month: "short" })) }) : r3.last_visit ? /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("Last seen %s", "slotly-booking"), when2(r3.last_visit)) }) : null,
                  r3.bookings >= 2 && /* @__PURE__ */ a3(Badge, { tone: "success", children: __("Returning", "slotly-booking") }),
                  r3.no_shows > 0 && /* @__PURE__ */ a3(Badge, { tone: "danger", children: sprintf(_n("%d no-show", "%d no-shows", r3.no_shows, "slotly-booking"), r3.no_shows) })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ a3("td", { "data-label": __("Source", "slotly-booking"), children: CHANNELS[r3.source] || r3.source || /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: "-" }) }),
            /* @__PURE__ */ a3("td", { class: "bdvb-num", "data-label": __("Bookings", "slotly-booking"), children: [
              /* @__PURE__ */ a3("strong", { children: r3.bookings }),
              r3.bookings >= 2 && /* @__PURE__ */ a3("span", { class: "bdvb-block", children: /* @__PURE__ */ a3(Badge, { tone: "success", children: __("Returning", "slotly-booking") }) }),
              r3.no_shows > 0 && /* @__PURE__ */ a3("span", { class: "bdvb-block bdvb-hint", children: sprintf(_n("%d no-show", "%d no-shows", r3.no_shows, "slotly-booking"), r3.no_shows) })
            ] }),
            /* @__PURE__ */ a3("td", { class: "bdvb-nowrap", "data-label": __("Last visit", "slotly-booking"), children: r3.last_visit ? when2(r3.last_visit) : /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("Not yet", "slotly-booking") }) }),
            clinicList.length > 1 && /* @__PURE__ */ a3("td", { "data-label": __("Last clinic", "slotly-booking"), children: r3.clinic || /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: "-" }) }),
            /* @__PURE__ */ a3("td", { class: "bdvb-nowrap", "data-label": __("Next visit", "slotly-booking"), children: r3.next_visit ? /* @__PURE__ */ a3(Badge, { tone: "primary", children: when2(r3.next_visit, { weekday: "short", day: "numeric", month: "short" }) }) : /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: "-" }) }),
            showMoney && /* @__PURE__ */ a3("td", { class: "bdvb-num", "data-label": __("Spent", "slotly-booking"), children: money(r3.spent) })
          ] }, r3.id)) })
        ] }) }),
        d3.pages > 1 && /* @__PURE__ */ a3("nav", { class: "bdvb-pager", "aria-label": __("Pages", "slotly-booking"), children: [
          /* @__PURE__ */ a3(Button, { size: "sm", disabled: page <= 1, onClick: () => setPage(page - 1), children: __("Previous", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { children: sprintf(__("Page %1$d of %2$d", "slotly-booking"), page, d3.pages) }),
          /* @__PURE__ */ a3(Button, { size: "sm", disabled: page >= d3.pages, onClick: () => setPage(page + 1), children: __("Next", "slotly-booking") })
        ] })
      ] }),
      openId && /* @__PURE__ */ a3(CustomerDrawer, { id: openId, onClose: () => setOpenId(null), onChanged: list.reload })
    ] });
  }
  var Card = StatCard;
  function CustomerDrawer({ id, onClose, onChanged }) {
    let r3 = useLoad(`admin/customers/${id}`), [booking, setBooking] = d2(null), [note, setNote] = d2(null), [saving, setSaving] = d2(!1), toast = useToast(), c3 = r3.data, showMoney = cfg.caps?.money;
    if (booking) return /* @__PURE__ */ a3(BookingDrawer, { refCode: booking, onClose: () => (setBooking(null), r3.reload()), onChanged: () => (r3.reload(), onChanged()) });
    let saveNote = () => {
      setSaving(!0), api(`admin/customers/${id}/notes`, { method: "POST", body: { notes: note } }).then(() => {
        toast(__("Note saved.", "slotly-booking")), setNote(null), r3.reload(), onChanged();
      }).catch((e3) => toast(e3.message, "danger")).finally(() => setSaving(!1));
    }, setWhatsApp = (off) => api(`admin/customers/${id}/whatsapp`, { method: "POST", body: { off } }).then(() => {
      toast(off ? __("They will not get WhatsApp messages from now on.", "slotly-booking") : __("WhatsApp messages switched back on.", "slotly-booking")), r3.reload();
    }).catch((e3) => toast(e3.message, "danger")), upcoming = c3?.history.filter((b) => b.status === "confirmed" && /* @__PURE__ */ new Date(`${b.start.replace(" ", "T")}Z`) > /* @__PURE__ */ new Date()).reverse() || [], past = c3?.history.filter((b) => !upcoming.includes(b)) || [];
    return /* @__PURE__ */ a3(Drawer, { title: __("Customer", "slotly-booking"), onClose, children: [
      r3.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 5 }),
      r3.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: r3.error, onRetry: r3.reload }),
      c3 && /* @__PURE__ */ a3("div", { class: "bdvb-cust", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-cust__hero", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-avatar bdvb-cust__avatar", "aria-hidden": "true", children: initials3(c3.name) }),
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("p", { class: "bdvb-cust__name", children: c3.name || __("No name", "slotly-booking") }),
            /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: [
              sprintf(__("Customer since %s", "slotly-booking"), when2(c3.since)),
              (c3.history.length > 0 || c3.source) && ` \xB7 ${CHANNELS[c3.source] || c3.source}`
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-cust__contact", children: [
          c3.phone && /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--secondary bdvb-btn--sm", href: `tel:${c3.phone}`, children: [
            /* @__PURE__ */ a3(Icon, { name: "phone", size: 15 }),
            " ",
            c3.phone
          ] }),
          c3.email && /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--secondary bdvb-btn--sm", href: `mailto:${c3.email}`, children: [
            /* @__PURE__ */ a3(Icon, { name: "mail", size: 15 }),
            " ",
            c3.email
          ] })
        ] }),
        /* @__PURE__ */ a3("dl", { class: "bdvb-cust__stats", children: [
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("Bookings", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: c3.bookings })
          ] }),
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("Attended", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: c3.attended })
          ] }),
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("No-shows", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: c3.no_shows })
          ] }),
          /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("Cancelled", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: c3.cancelled })
          ] }),
          showMoney && /* @__PURE__ */ a3("div", { children: [
            /* @__PURE__ */ a3("dt", { children: __("Spent", "slotly-booking") }),
            /* @__PURE__ */ a3("dd", { children: money(c3.spent) })
          ] })
        ] }),
        (c3.dob || c3.services.length > 0) && /* @__PURE__ */ a3("div", { class: "bdvb-cust__facts", children: [
          c3.dob && /* @__PURE__ */ a3("p", { children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("Date of birth", "slotly-booking") }),
            " ",
            ukDate(c3.dob)
          ] }),
          c3.services.length > 0 && /* @__PURE__ */ a3("p", { children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("Services", "slotly-booking") }),
            " ",
            c3.services.join(", ")
          ] })
        ] }),
        !1,
        /* @__PURE__ */ a3("div", { class: "bdvb-cust__notes", children: [
          /* @__PURE__ */ a3("label", { class: "bdvb-label", for: "bdvb-cust-note", children: __("Staff note", "slotly-booking") }),
          /* @__PURE__ */ a3("textarea", { id: "bdvb-cust-note", class: "bdvb-input", rows: 3, placeholder: __("Only staff see this. For example: prefers morning visits.", "slotly-booking"), value: note ?? c3.notes, onInput: (e3) => setNote(e3.currentTarget.value) }),
          note !== null && note !== c3.notes && /* @__PURE__ */ a3("div", { class: "bdvb-cust__noteacts", children: [
            /* @__PURE__ */ a3(Button, { size: "sm", onClick: () => setNote(null), children: __("Cancel", "slotly-booking") }),
            /* @__PURE__ */ a3(Button, { size: "sm", variant: "primary", loading: saving, onClick: saveNote, children: __("Save note", "slotly-booking") })
          ] })
        ] }),
        /* @__PURE__ */ a3(CustomerChecks, { c: c3, onChanged: r3.reload }),
        /* @__PURE__ */ a3(CustomerPackages, { c: c3, onChanged: r3.reload }),
        showMoney && /* @__PURE__ */ a3(CreditLedger, { rows: c3.ledger }),
        [
          [__("Upcoming", "slotly-booking"), upcoming],
          [__("History", "slotly-booking"), past]
        ].map(
          ([title, items]) => items.length > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-cust__list", children: [
            /* @__PURE__ */ a3("h3", { children: [
              title,
              " ",
              /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: items.length })
            ] }),
            /* @__PURE__ */ a3("ul", { children: items.map((b) => /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-cust__visit", onClick: () => setBooking(b.ref), children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-cust__date", children: [
                /* @__PURE__ */ a3("strong", { children: when2(b.start, { day: "numeric" }) }),
                /* @__PURE__ */ a3("span", { children: when2(b.start, { month: "short", year: "2-digit" }) })
              ] }),
              /* @__PURE__ */ a3("span", { class: "bdvb-cust__what", children: [
                /* @__PURE__ */ a3("strong", { children: b.service }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
                  when2(b.start, { weekday: "short", hour: "2-digit", minute: "2-digit" }),
                  " \xB7 ",
                  b.clinic,
                  " \xB7 ",
                  /* @__PURE__ */ a3("span", { class: "bdvb-mono", children: b.ref }),
                  !1
                ] })
              ] }),
              /* @__PURE__ */ a3("span", { class: "bdvb-cust__badges", children: [
                /* @__PURE__ */ a3(StatusBadge, { status: b.status }),
                showMoney && /* @__PURE__ */ a3(PaymentBadge, { r: b })
              ] })
            ] }) }, b.ref)) })
          ] }, title)
        ),
        !c3.history.length && /* @__PURE__ */ a3(Empty, { text: __("No bookings yet.", "slotly-booking") })
      ] })
    ] });
  }

  // assets/src/admin/app/components/ShadowHtml.jsx
  var DROP = 'script, iframe, frame, object, embed, link[rel="import"], base, meta[http-equiv]';
  function ShadowHtml({ html, label, class: cls }) {
    let host = T2(null);
    return A2(() => {
      let el = host.current;
      if (!el) return;
      let root2 = el.shadowRoot;
      root2 || (root2 = el.attachShadow({ mode: "open" }), root2.addEventListener("click", (e3) => e3.target.closest?.("a") && e3.preventDefault()));
      let doc = new DOMParser().parseFromString(html || "", "text/html");
      doc.querySelectorAll(DROP).forEach((n2) => n2.remove()), doc.querySelectorAll("*").forEach((n2) => {
        for (let a4 of [...n2.attributes])
          (/^on/i.test(a4.name) || /^\s*javascript:/i.test(a4.value)) && n2.removeAttribute(a4.name);
      });
      let wrap = document.createElement("div");
      wrap.style.cssText = "background:#fff", doc.head.querySelectorAll("style").forEach((s3) => wrap.appendChild(document.importNode(s3, !0))), [...doc.body.childNodes].forEach((n2) => wrap.appendChild(document.importNode(n2, !0))), root2.replaceChildren(wrap);
    }, [html]), /* @__PURE__ */ a3("div", { ref: host, class: cls, role: "document", "aria-label": label });
  }

  // assets/src/admin/app/components/EmailLog.jsx
  var STEPS = [
    ["sent", __("Sent", "slotly-booking")],
    ["opened", __("Opened", "slotly-booking")],
    ["clicked", __("Clicked", "slotly-booking")],
    ["converted", __("Converted", "slotly-booking")]
  ], RANK = { failed: -1, sent: 0, opened: 1, clicked: 2, converted: 3 }, LINKS = { manage: __("Manage my booking", "slotly-booking"), pay: __("Pay", "slotly-booking"), resume: __("Finish booking", "slotly-booking"), book: __("Book", "slotly-booking"), map: __("Directions", "slotly-booking") }, STATUS_FILTERS = [
    ["", __("All", "slotly-booking")],
    ["opened", __("Opened", "slotly-booking")],
    ["clicked", __("Clicked", "slotly-booking")],
    ["converted", __("Converted", "slotly-booking")],
    ["failed", __("Not delivered", "slotly-booking")]
  ], fmt = (iso4, opts = { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) => iso4 ? new Intl.DateTimeFormat("en-GB", opts).format(new Date(iso4)) : "", initials4 = (name) => (name || "?").split(" ").filter(Boolean).map((w3) => w3[0]).slice(0, 2).join("").toUpperCase(), pct2 = (n2, of) => of ? `${Math.round(100 * n2 / of)}%` : "0%";
  function useLog(body) {
    let [state, setState] = d2({ status: "loading", data: null, error: null }), [tick, setTick] = d2(0), key = JSON.stringify(body);
    return A2(() => {
      let alive = !0;
      return setState((s3) => ({ ...s3, status: s3.data ? "refreshing" : "loading" })), api("admin/emails/log", { method: "POST", body }).then((data) => alive && setState({ status: "ok", data, error: null })).catch((error) => alive && setState({ status: "error", data: null, error })), () => {
        alive = !1;
      };
    }, [key, tick]), { ...state, reload: () => setTick((n2) => n2 + 1) };
  }
  function Journey({ e: e3 }) {
    if (e3.status === "failed") return /* @__PURE__ */ a3(Badge, { tone: "danger", children: __("Not delivered", "slotly-booking") });
    let at = RANK[e3.status];
    return /* @__PURE__ */ a3("span", { class: "bdvb-journey", "aria-label": sprintf(__("Reached: %s", "slotly-booking"), STEPS[at][1]), children: STEPS.map(([k2, label], i3) => /* @__PURE__ */ a3("span", { class: `bdvb-journey__step ${i3 <= at ? "is-done" : ""} ${k2 === "converted" && i3 <= at ? "is-win" : ""}`, title: label, children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-journey__dot", "aria-hidden": "true" }),
      /* @__PURE__ */ a3("span", { class: "bdvb-journey__label", children: k2 === "converted" && i3 <= at ? e3.converted_as : label })
    ] }, k2)) });
  }
  function SentEmails({ range, compact = !1, templates = {} }) {
    let [kind, setKind] = d2(""), [status, setStatus2] = d2(""), [q2, setQ] = d2(""), [query, setQuery] = d2(""), [page, setPage] = d2(1), [openId, setOpenId] = d2(null);
    A2(() => {
      let id = setTimeout(() => (setQuery(q2.trim()), setPage(1)), 250);
      return () => clearTimeout(id);
    }, [q2]), A2(() => setPage(1), [range.from, range.to, kind, status]);
    let r3 = useLog({ from: range.from, to: range.to, kind, status, q: query, page }), d3 = r3.data, rows = d3 ? compact ? d3.rows.slice(0, 6) : d3.rows : [], s3 = d3?.summary;
    return /* @__PURE__ */ a3("div", { class: "bdvb-sent", children: [
      s3 && /* @__PURE__ */ a3("div", { class: "bdvb-sent__funnel", children: [
        ["sent", __("Sent", "slotly-booking"), s3.sent, null],
        ["opened", __("Opened", "slotly-booking"), s3.opened, s3.open_tracking ? pct2(s3.opened, s3.sent) : __("Seen from clicks only", "slotly-booking")],
        ["clicked", __("Clicked a link", "slotly-booking"), s3.clicked, pct2(s3.clicked, s3.sent)],
        ["converted", __("Converted", "slotly-booking"), s3.converted, pct2(s3.converted, s3.sent)]
      ].map(([k2, label, n2, sub]) => /* @__PURE__ */ a3("button", { type: "button", class: `bdvb-sent__stage ${status === k2 || k2 === "sent" && !status ? "is-active" : ""}`, "aria-pressed": status === k2 || k2 === "sent" && !status ? "true" : "false", onClick: () => setStatus2(k2 === "sent" ? "" : k2), children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sent__stage-label", children: label }),
        /* @__PURE__ */ a3("strong", { class: "bdvb-sent__stage-value", children: n2.toLocaleString("en-GB") }),
        sub && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sub })
      ] }, k2)) }),
      !compact && /* @__PURE__ */ a3("div", { class: "bdvb-sent__filters", children: [
        /* @__PURE__ */ a3("label", { class: "bdvb-search bdvb-search--sm", children: [
          /* @__PURE__ */ a3(Icon, { name: "search", size: 16 }),
          /* @__PURE__ */ a3("input", { type: "search", value: q2, onInput: (e3) => setQ(e3.currentTarget.value), placeholder: __("Search name, email or subject", "slotly-booking"), "aria-label": __("Search sent emails", "slotly-booking") })
        ] }),
        /* @__PURE__ */ a3("select", { class: "bdvb-input bdvb-sent__select", value: kind, onChange: (e3) => setKind(e3.currentTarget.value), "aria-label": __("Email", "slotly-booking"), children: [
          /* @__PURE__ */ a3("option", { value: "", children: __("Every email", "slotly-booking") }),
          Object.entries(templates).map(([k2, t3]) => /* @__PURE__ */ a3("option", { value: k2, children: t3.label }, k2))
        ] }),
        /* @__PURE__ */ a3("select", { class: "bdvb-input bdvb-sent__select", value: status, onChange: (e3) => setStatus2(e3.currentTarget.value), "aria-label": __("Result", "slotly-booking"), children: STATUS_FILTERS.map(([v3, l3]) => /* @__PURE__ */ a3("option", { value: v3, children: l3 }, v3)) })
      ] }),
      r3.status === "loading" && !d3 && /* @__PURE__ */ a3(Loading, { rows: compact ? 4 : 8 }),
      r3.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: r3.error, onRetry: r3.reload }),
      d3 && !rows.length && /* @__PURE__ */ a3(Empty, { text: query || kind || status ? __("No emails match these filters.", "slotly-booking") : __("No emails sent in this period yet.", "slotly-booking") }),
      d3 && rows.length > 0 && /* @__PURE__ */ a3("div", { class: r3.status === "refreshing" ? "is-refreshing" : "", children: [
        !compact && /* @__PURE__ */ a3("p", { class: "bdvb-results__count", children: sprintf(_n("%d email", "%d emails", d3.total, "slotly-booking"), d3.total) }),
        /* @__PURE__ */ a3("div", { class: "bdvb-table-wrap", children: /* @__PURE__ */ a3("table", { class: "bdvb-table bdvb-table--rows bdvb-sent__table", children: [
          /* @__PURE__ */ a3("thead", { children: /* @__PURE__ */ a3("tr", { children: [
            /* @__PURE__ */ a3("th", { children: __("Sent to", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Email", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Sent", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { children: __("Result", "slotly-booking") }),
            !compact && /* @__PURE__ */ a3("th", { children: __("Links clicked", "slotly-booking") }),
            /* @__PURE__ */ a3("th", { class: "bdvb-num", children: /* @__PURE__ */ a3("span", { class: "screen-reader-text", children: __("View", "slotly-booking") }) })
          ] }) }),
          /* @__PURE__ */ a3("tbody", { children: rows.map((e3) => /* @__PURE__ */ a3("tr", { class: "is-clickable", tabIndex: 0, onClick: () => setOpenId(e3.id), onKeyDown: (ev) => ev.key === "Enter" && setOpenId(e3.id), children: [
            /* @__PURE__ */ a3("td", { children: /* @__PURE__ */ a3("span", { class: "bdvb-who", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-avatar bdvb-avatar--sm", "aria-hidden": "true", children: initials4(e3.name || e3.email) }),
              /* @__PURE__ */ a3("span", { class: "bdvb-sent__who", children: [
                /* @__PURE__ */ a3("strong", { class: "bdvb-block", children: e3.name || __("No name", "slotly-booking") }),
                /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-block", children: e3.email })
              ] })
            ] }) }),
            /* @__PURE__ */ a3("td", { class: "bdvb-sent__subject", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-block", children: [
                /* @__PURE__ */ a3(Badge, { children: e3.template }),
                e3.resent && /* @__PURE__ */ a3(Badge, { tone: "primary", children: __("Resent", "slotly-booking") })
              ] }),
              /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-block bdvb-sent__subject-line", children: e3.subject || __("Subject not saved", "slotly-booking") })
            ] }),
            /* @__PURE__ */ a3("td", { class: "bdvb-nowrap", children: fmt(e3.sent_at) }),
            /* @__PURE__ */ a3("td", { children: /* @__PURE__ */ a3(Journey, { e: e3 }) }),
            !compact && /* @__PURE__ */ a3("td", { children: e3.links.length ? /* @__PURE__ */ a3("span", { class: "bdvb-sent__links", children: [
              e3.links.map((l3) => /* @__PURE__ */ a3("span", { class: "bdvb-sent__chip", children: LINKS[l3] || l3 }, l3)),
              e3.clicks > e3.links.length && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(_n("%d click", "%d clicks", e3.clicks, "slotly-booking"), e3.clicks) })
            ] }) : /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: "-" }) }),
            /* @__PURE__ */ a3("td", { class: "bdvb-num", children: /* @__PURE__ */ a3(
              "button",
              {
                type: "button",
                class: "bdvb-icon-btn bdvb-sent__eye",
                "aria-label": sprintf(__("View the email sent to %s", "slotly-booking"), e3.name || e3.email),
                onClick: (ev) => {
                  ev.stopPropagation(), setOpenId(e3.id);
                },
                children: /* @__PURE__ */ a3(Icon, { name: "eye", size: 18 })
              }
            ) })
          ] }, e3.id)) })
        ] }) }),
        compact ? d3.total > rows.length && /* @__PURE__ */ a3("a", { class: "bdvb-link bdvb-sent__more", href: "#/emails/sent", children: [
          sprintf(__("See all %d emails", "slotly-booking"), d3.total),
          " \u2192"
        ] }) : d3.pages > 1 && /* @__PURE__ */ a3("nav", { class: "bdvb-pager", "aria-label": __("Pages", "slotly-booking"), children: [
          /* @__PURE__ */ a3(Button, { size: "sm", disabled: page <= 1, onClick: () => setPage(page - 1), children: __("Previous", "slotly-booking") }),
          /* @__PURE__ */ a3("span", { children: sprintf(__("Page %1$d of %2$d", "slotly-booking"), page, d3.pages) }),
          /* @__PURE__ */ a3(Button, { size: "sm", disabled: page >= d3.pages, onClick: () => setPage(page + 1), children: __("Next", "slotly-booking") })
        ] })
      ] }),
      openId && /* @__PURE__ */ a3(EmailViewer, { id: openId, onClose: () => setOpenId(null), onResent: r3.reload })
    ] });
  }
  function EmailViewer({ id, onClose, onResent }) {
    let toast = useToast(), [d3, setD] = d2(null), [err, setErr] = d2(null), [ask, setAsk] = d2(!1), frame = T2(null), load = () => api(`admin/emails/log/${id}`).then((x2) => setD(x2.email)).catch(setErr);
    A2(() => {
      setD(null), load();
    }, [id]);
    let fit = () => {
      let doc = frame.current?.contentDocument;
      doc?.body && (frame.current.style.height = `${Math.max(320, doc.documentElement.scrollHeight)}px`);
    }, resend = () => api(`admin/emails/log/${id}/resend`, { method: "POST" }).then((x2) => {
      setAsk(!1), toast(x2.guard === "mailpit" ? __("Sent again (in Mailpit on this test site).", "slotly-booking") : __("Sent again. It has its own row, so you can see if it is opened.", "slotly-booking")), onResent?.(), onClose();
    }).catch((e3) => {
      setAsk(!1), toast(e3.message, "danger");
    }), facts = d3 ? [
      [__("To", "slotly-booking"), d3.name ? `${d3.name} <${d3.email}>` : d3.email],
      [__("Email", "slotly-booking"), d3.template + (d3.resent ? ` \xB7 ${__("Resent", "slotly-booking")}` : "")],
      [__("Sent", "slotly-booking"), fmt(d3.sent_at, { weekday: "short", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })],
      [__("Opened", "slotly-booking"), d3.opened_at ? fmt(d3.opened_at) : __("Not yet", "slotly-booking")],
      [__("Clicked", "slotly-booking"), d3.clicked_at ? `${fmt(d3.clicked_at)} \xB7 ${d3.links.map((l3) => LINKS[l3] || l3).join(", ")}` : __("Not yet", "slotly-booking")],
      [__("Converted", "slotly-booking"), d3.converted_at ? `${d3.converted_as}, ${fmt(d3.converted_at)}` : __("Not yet", "slotly-booking")]
    ].concat(d3.ref ? [[__("Booking", "slotly-booking"), d3.ref]] : []) : [];
    return /* @__PURE__ */ a3(
      Drawer,
      {
        title: d3 ? d3.subject || d3.template : __("Email", "slotly-booking"),
        onClose,
        footer: d3 && /* @__PURE__ */ a3("div", { class: "bdvb-sent__foot", children: [
          d3.can_resend ? /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: sprintf(__("Sends this exact email to %s again.", "slotly-booking"), d3.email) }) : /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: d3.blocked }),
          /* @__PURE__ */ a3(Button, { variant: "primary", disabled: !d3.can_resend, onClick: () => setAsk(!0), children: [
            /* @__PURE__ */ a3(Icon, { name: "mail", size: 16 }),
            " ",
            __("Resend", "slotly-booking")
          ] })
        ] }),
        children: [
          err && /* @__PURE__ */ a3(ErrorState, { error: err, onRetry: load }),
          !d3 && !err && /* @__PURE__ */ a3(Loading, { rows: 6 }),
          d3 && /* @__PURE__ */ a3("div", { class: "bdvb-sent__view", children: [
            /* @__PURE__ */ a3(Journey, { e: d3 }),
            /* @__PURE__ */ a3("dl", { class: "bdvb-sent__facts", children: facts.map(([k2, v3]) => /* @__PURE__ */ a3("div", { children: [
              /* @__PURE__ */ a3("dt", { children: k2 }),
              /* @__PURE__ */ a3("dd", { children: v3 })
            ] }, k2)) }),
            d3.html ? /* @__PURE__ */ a3("div", { class: "bdvb-sent__frame", children: [
              /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Exactly as it was sent. Links are switched off here, so looking never counts as a click.", "slotly-booking") }),
              /* @__PURE__ */ a3(ShadowHtml, { html: d3.html, label: __("Email as sent", "slotly-booking") })
            ] }) : /* @__PURE__ */ a3("p", { class: "bdvb-banner", children: d3.blocked })
          ] }),
          ask && d3 && /* @__PURE__ */ a3(Confirm, { title: __("Send this email again?", "slotly-booking"), text: sprintf(__("%1$s gets the same email again: %2$s", "slotly-booking"), d3.email, d3.subject), confirmLabel: __("Send again", "slotly-booking"), tone: "primary", onConfirm: resend, onCancel: () => setAsk(!1) })
        ]
      }
    );
  }

  // assets/src/admin/app/components/Period.jsx
  var pad = (n2) => String(n2).padStart(2, "0"), isoDay = (d3) => `${d3.getFullYear()}-${pad(d3.getMonth() + 1)}-${pad(d3.getDate())}`, shiftDay = (n2) => {
    let d3 = /* @__PURE__ */ new Date();
    return d3.setDate(d3.getDate() + n2), isoDay(d3);
  }, PERIODS = [
    ["today", __("Today", "slotly-booking")],
    ["yesterday", __("Yesterday", "slotly-booking")],
    ["7", __("Last 7 days", "slotly-booking")],
    ["30", __("Last 30 days", "slotly-booking")],
    ["90", __("Last 90 days", "slotly-booking")],
    ["month", __("This month", "slotly-booking")],
    ["last_month", __("Last month", "slotly-booking")],
    ["year", __("Last 12 months", "slotly-booking")],
    ["custom", __("Custom range", "slotly-booking")]
  ];
  function periodRange(period, custom) {
    let now = /* @__PURE__ */ new Date();
    switch (period) {
      case "today":
        return { from: shiftDay(0), to: shiftDay(0) };
      case "yesterday":
        return { from: shiftDay(-1), to: shiftDay(-1) };
      case "month":
        return { from: isoDay(new Date(now.getFullYear(), now.getMonth(), 1)), to: shiftDay(0) };
      case "last_month":
        return { from: isoDay(new Date(now.getFullYear(), now.getMonth() - 1, 1)), to: isoDay(new Date(now.getFullYear(), now.getMonth(), 0)) };
      case "year":
        return { from: isoDay(new Date(now.getFullYear() - 1, now.getMonth(), now.getDate() + 1)), to: shiftDay(0) };
      case "custom":
        return { from: custom.from, to: custom.to };
      default:
        return { from: shiftDay(1 - Number(period || 30)), to: shiftDay(0) };
    }
  }
  function usePeriod(initial = "30") {
    let [period, setPeriod] = d2(initial), [custom, setCustom] = d2({ from: shiftDay(-13), to: shiftDay(0) }), range = periodRange(period, custom);
    return { period, setPeriod, custom, setCustom, range, query: `from=${range.from}&to=${range.to}` };
  }
  var nice = (iso4) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(/* @__PURE__ */ new Date(`${iso4}T12:00:00Z`)), rangeLabel = (r3) => r3.from === r3.to ? nice(r3.from) : sprintf(__("%1$s to %2$s", "slotly-booking"), nice(r3.from), nice(r3.to));
  function PeriodPicker({ p: p3 }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-period", children: [
      /* @__PURE__ */ a3("label", { class: "bdvb-period__pick", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("Period", "slotly-booking") }),
        /* @__PURE__ */ a3("svg", { class: "bdvb-icon", width: "16", height: "16", viewBox: "0 0 24 24", "aria-hidden": "true", children: /* @__PURE__ */ a3("path", { d: "M7 3v3M17 3v3M4 9h16M5 5h14v15H5z", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round" }) }),
        /* @__PURE__ */ a3("select", { value: p3.period, onChange: (e3) => p3.setPeriod(e3.currentTarget.value), children: PERIODS.map(([v3, l3]) => /* @__PURE__ */ a3("option", { value: v3, children: l3 }, v3)) })
      ] }),
      p3.period === "custom" ? /* @__PURE__ */ a3("div", { class: "bdvb-range", children: [
        /* @__PURE__ */ a3("label", { children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("From", "slotly-booking") }),
          /* @__PURE__ */ a3("input", { class: "bdvb-input", type: "date", value: p3.custom.from, max: p3.custom.to, onChange: (e3) => e3.currentTarget.value && p3.setCustom((c3) => ({ ...c3, from: e3.currentTarget.value })) })
        ] }),
        /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("to", "slotly-booking") }),
        /* @__PURE__ */ a3("label", { children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("To", "slotly-booking") }),
          /* @__PURE__ */ a3("input", { class: "bdvb-input", type: "date", value: p3.custom.to, min: p3.custom.from, max: shiftDay(0), onChange: (e3) => e3.currentTarget.value && p3.setCustom((c3) => ({ ...c3, to: e3.currentTarget.value })) })
        ] })
      ] }) : /* @__PURE__ */ a3("span", { class: "bdvb-hint bdvb-period__dates", children: rangeLabel(p3.range) })
    ] });
  }

  // assets/src/admin/app/pages/Emails.jsx
  function Emails({ section }) {
    let p3 = usePeriod("30"), r3 = useLoad(`admin/emails?${p3.query}`), tab = ["templates", "sent", "design"].includes(section) ? section : "templates", d3 = r3.data, totals = d3 ? Object.values(d3.stats).reduce((a4, s3) => ({ sent: a4.sent + s3.sent, clicked: a4.clicked + s3.clicked, converted: a4.converted + s3.converted }), { sent: 0, clicked: 0, converted: 0 }) : null;
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3(
        PageHeader,
        {
          title: __("Emails", "slotly-booking"),
          description: __('What patients receive, how it looks and how it is sent. Every booking email has a private "Manage my booking" link.', "slotly-booking"),
          actions: /* @__PURE__ */ a3(PeriodPicker, { p: p3 })
        }
      ),
      r3.status === "loading" && !d3 && /* @__PURE__ */ a3(Loading, { rows: 6 }),
      r3.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: r3.error, onRetry: r3.reload }),
      d3 && /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-kpis", children: [
          /* @__PURE__ */ a3("a", { class: "bdvb-kpi bdvb-kpi--link", href: "#/emails/sent", children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-kpi__label", children: __("Emails sent", "slotly-booking") }),
            /* @__PURE__ */ a3("span", { class: "bdvb-kpi__value", children: totals.sent }),
            /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: [
              /* @__PURE__ */ a3(Icon, { name: "eye", size: 14 }),
              " ",
              __("See every email", "slotly-booking")
            ] })
          ] }),
          !1,
          /* @__PURE__ */ a3("div", { class: "bdvb-kpi", children: [
            /* @__PURE__ */ a3("span", { class: "bdvb-kpi__label", children: __("Sending with", "slotly-booking") }),
            /* @__PURE__ */ a3("span", { class: "bdvb-kpi__value bdvb-kpi__value--text", children: "WordPress" }),
            d3.guard && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: d3.guard === "mailpit" ? __("This test site sends to Mailpit", "slotly-booking") : __("This test site logs emails only", "slotly-booking") })
          ] })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-tabs", role: "tablist", children: [
          ["templates", __("Templates", "slotly-booking")],
          ["sent", __("Sent emails", "slotly-booking")],
          ["design", __("Design", "slotly-booking")]
        ].map(([k2, l3]) => /* @__PURE__ */ a3("a", { href: `#/emails/${k2}`, role: "tab", "aria-selected": tab === k2 ? "true" : "false", class: `bdvb-tab ${tab === k2 ? "is-active" : ""}`, children: l3 }, k2)) }),
        tab === "templates" && /* @__PURE__ */ a3(TemplatesTab, { d: d3, reload: r3.reload }),
        tab === "sent" && /* @__PURE__ */ a3(SentEmails, { range: p3.range, templates: d3.templates }),
        tab === "design" && /* @__PURE__ */ a3(DesignTab, { d: d3, reload: r3.reload }),
        !1
      ] })
    ] });
  }
  function TemplatesTab({ d: d3, reload }) {
    let keys = Object.keys(d3.templates), [key, setKey] = d2(keys[0]);
    return /* @__PURE__ */ a3("div", { class: "bdvb-mail", children: [
      /* @__PURE__ */ a3("ul", { class: "bdvb-mail__list", role: "listbox", "aria-label": __("Templates", "slotly-booking"), children: keys.map((k2) => {
        let t3 = d3.templates[k2], s3 = d3.stats[k2] || { sent: 0, click_rate: 0, conversion: 0 };
        return /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", role: "option", "aria-selected": k2 === key ? "true" : "false", class: `bdvb-mail__item ${k2 === key ? "is-active" : ""}`, onClick: () => setKey(k2), children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-mail__icon", "aria-hidden": "true", children: /* @__PURE__ */ a3(Icon, { name: k2.startsWith("recovery") ? "inbox" : k2 === "paylink" ? "card" : k2 === "reminder" ? "clock" : "calendar", size: 16 }) }),
          /* @__PURE__ */ a3("span", { class: "bdvb-mail__text", children: [
            /* @__PURE__ */ a3("strong", { children: t3.label }),
            /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: t3.when }),
            /* @__PURE__ */ a3("span", { class: "bdvb-mail__stats", children: [
              t3.enabled ? /* @__PURE__ */ a3(Badge, { tone: "success", children: __("On", "slotly-booking") }) : /* @__PURE__ */ a3(Badge, { children: __("Off", "slotly-booking") }),
              /* @__PURE__ */ a3("span", { children: sprintf(__("%d sent", "slotly-booking"), s3.sent) }),
              !1,
              !1
            ] })
          ] })
        ] }) }, k2);
      }) }),
      /* @__PURE__ */ a3(Editor, { k: key, t: d3.templates[key], placeholders: d3.placeholders, me: d3.me, onSaved: reload }, key)
    ] });
  }
  function Editor({ k: k2, t: t3, placeholders, me, onSaved }) {
    let toast = useToast(), pick = (x2) => ({ enabled: x2.enabled, subject: x2.subject, heading: x2.heading, intro: x2.intro, button: x2.button, note: x2.note }), [v3, setV] = d2(pick(t3)), [errors, setErrors] = d2({}), [busy, setBusy] = d2(""), [prev, setPrev] = d2({ subject: "", html: "" }), focus = T2("intro"), dirty = JSON.stringify(v3) !== JSON.stringify(pick(t3)), set = (f4) => (x2) => setV((s3) => ({ ...s3, [f4]: x2 }));
    A2(() => {
      let id = setTimeout(() => {
        api("admin/emails/preview", { method: "POST", body: { key: k2, template: v3 } }).then(setPrev).catch(() => {
        });
      }, 350);
      return () => clearTimeout(id);
    }, [JSON.stringify(v3)]);
    let insert = (ph) => {
      let f4 = focus.current;
      setV((s3) => ({ ...s3, [f4]: `${s3[f4] || ""}${s3[f4] && !s3[f4].endsWith(" ") ? " " : ""}{${ph}}` }));
    }, save = () => {
      setBusy("save"), setErrors({}), api(`admin/emails/templates/${k2}`, { method: "PUT", body: v3 }).then(() => {
        toast(__("Template saved.", "slotly-booking")), onSaved();
      }).catch((e3) => {
        setErrors(e3.errors || {}), e3.status !== 422 && toast(e3.message, "danger");
      }).finally(() => setBusy(""));
    }, test = () => {
      setBusy("test"), api("admin/emails/test", { method: "POST", body: { key: k2 } }).then((r3) => toast(r3.guard === "mailpit" ? sprintf(__("Test sent to %s (in Mailpit on this test site).", "slotly-booking"), r3.to) : r3.guard ? __("Test written to the mail log on this test site.", "slotly-booking") : sprintf(__("Test sent to %s.", "slotly-booking"), r3.to))).catch((e3) => toast(e3.message, "danger")).finally(() => setBusy(""));
    }, field = (f4, label, opts = {}) => opts.area ? /* @__PURE__ */ a3("div", { onFocusCapture: () => focus.current = f4, children: /* @__PURE__ */ a3(TextArea, { label, rows: opts.rows || 3, value: v3[f4], onInput: set(f4), error: errors[f4], hint: opts.hint }) }) : /* @__PURE__ */ a3("div", { onFocusCapture: () => focus.current = f4, children: /* @__PURE__ */ a3(TextInput, { label, value: v3[f4], onInput: set(f4), error: errors[f4], hint: opts.hint }) });
    return /* @__PURE__ */ a3("div", { class: "bdvb-mail__editor", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-card__head bdvb-card__head--row", children: [
          /* @__PURE__ */ a3("h2", { children: t3.label }),
          /* @__PURE__ */ a3(Toggle, { label: v3.enabled ? __("On", "slotly-booking") : __("Off", "slotly-booking"), checked: v3.enabled, onChange: set("enabled") })
        ] }),
        field("subject", __("Subject line", "slotly-booking")),
        field("heading", __("Heading", "slotly-booking")),
        field("intro", __("Message", "slotly-booking"), { area: !0, rows: 4 }),
        field("button", __("Button text", "slotly-booking"), { hint: k2.startsWith("recovery") ? __("Opens their booking with details filled in.", "slotly-booking") : k2 === "paylink" ? __("Opens the payment page.", "slotly-booking") : k2 === "cancellation" ? __("Opens your booking page.", "slotly-booking") : __("Opens their private Manage my booking page.", "slotly-booking") }),
        field("note", __("Small print", "slotly-booking"), { area: !0, rows: 2, hint: __("Optional. Shown under the button.", "slotly-booking") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-label", children: __("Insert a detail", "slotly-booking") }),
          /* @__PURE__ */ a3("div", { class: "bdvb-chips-row", children: placeholders.map((p3) => /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-fchip", onClick: () => insert(p3), children: `{${p3}}` }, p3)) }),
          /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Click a detail to add it to the field you were editing. It is filled in for each patient.", "slotly-booking") })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-page-actions", children: [
          /* @__PURE__ */ a3(Button, { variant: "primary", loading: busy === "save", disabled: !dirty, onClick: save, children: __("Save", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { disabled: !dirty, onClick: () => setV(pick(t3)), children: __("Discard", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { loading: busy === "test", onClick: test, children: sprintf(__("Send a test to %s", "slotly-booking"), me) }),
          /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setV({ ...pick(t3.defaults), enabled: v3.enabled }), children: __("Back to the default text", "slotly-booking") })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-card bdvb-mail__preview", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-mail__inbox", "aria-hidden": "true", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-avatar bdvb-avatar--sm", children: (prev.subject || "?").charAt(0) }),
          /* @__PURE__ */ a3("span", { children: [
            /* @__PURE__ */ a3("strong", { children: prev.subject }),
            /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("Preview with sample details", "slotly-booking") })
          ] })
        ] }),
        /* @__PURE__ */ a3(ShadowHtml, { html: prev.html, label: __("Email preview", "slotly-booking"), class: "bdvb-mail__shadow" })
      ] })
    ] });
  }
  function DesignTab({ d: d3, reload }) {
    let toast = useToast(), [v3, setV] = d2(d3.design), [err, setErr] = d2({}), pickLogo = () => {
      if (!window.wp?.media) return;
      let frame = window.wp.media({ title: __("Choose a logo", "slotly-booking"), library: { type: "image" }, button: { text: __("Use this logo", "slotly-booking") }, multiple: !1 });
      frame.on("select", () => setV((x2) => ({ ...x2, logo_url: frame.state().get("selection").first().toJSON().url }))), frame.open();
    }, save = () => api("admin/emails/design", { method: "PUT", body: v3 }).then(() => {
      toast(__("Email design saved.", "slotly-booking")), reload();
    }).catch((e3) => setErr(e3.errors || {}));
    return /* @__PURE__ */ a3("div", { class: "bdvb-card bdvb-narrow", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-label", children: __("Logo", "slotly-booking") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-logo-pick", children: [
          v3.logo_url ? /* @__PURE__ */ a3("img", { src: v3.logo_url, alt: "" }) : /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("No logo: your business name is shown instead.", "slotly-booking") }),
          /* @__PURE__ */ a3(Button, { size: "sm", onClick: pickLogo, children: v3.logo_url ? __("Change logo", "slotly-booking") : __("Choose logo", "slotly-booking") }),
          v3.logo_url && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setV({ ...v3, logo_url: "" }), children: __("Remove", "slotly-booking") })
        ] }),
        err.logo_url && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: err.logo_url }),
        /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Button colour comes from Settings, Branding.", "slotly-booking") })
      ] }),
      /* @__PURE__ */ a3(TextArea, { label: __("Footer", "slotly-booking"), optional: !0, rows: 3, value: v3.footer, onInput: (x2) => setV({ ...v3, footer: x2 }), hint: __("For example your address or registration number. Your phone number is added automatically.", "slotly-booking") }),
      /* @__PURE__ */ a3(
        Toggle,
        {
          label: __("Full patient details in the new booking email to your team", "slotly-booking"),
          checked: !!v3.staff_details,
          onChange: (x2) => setV({ ...v3, staff_details: x2 }),
          hint: __("Off: first name and initial only. On: full name, date of birth, email, mobile, where the booking came from, every answer on the form and internal notes. It goes to the business email in Settings, Business, so only switch it on if only your team reads that inbox.", "slotly-booking")
        }
      ),
      !1,
      /* @__PURE__ */ a3("details", { class: "bdvb-advanced", open: !!v3.layout_html, children: [
        /* @__PURE__ */ a3("summary", { children: __("Your own HTML layout", "slotly-booking") }),
        /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Write the email wrapper in HTML, for example to match your website. Every email puts its message, booking details and button where you write {content}. Leave it empty to use the standard design.", "slotly-booking") }),
        /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: [
          __("You can also use:", "slotly-booking"),
          " ",
          (d3.layout_tags || []).map((t3) => /* @__PURE__ */ a3("code", { class: "bdvb-tag-code", children: `{${t3}}` }, t3))
        ] }),
        /* @__PURE__ */ a3(TextArea, { label: __("HTML layout", "slotly-booking"), optional: !0, rows: 14, value: v3.layout_html || "", onInput: (x2) => setV({ ...v3, layout_html: x2 }), error: err.layout_html, hint: __("Scripts, forms and frames are removed, as email apps block them. The unsubscribe link and open counting are always added.", "slotly-booking") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-inline-actions", children: [
          /* @__PURE__ */ a3(Button, { size: "sm", onClick: () => setV({ ...v3, layout_html: STARTER_LAYOUT }), children: __("Start from a simple layout", "slotly-booking") }),
          v3.layout_html && /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-link", onClick: () => setV({ ...v3, layout_html: "" }), children: __("Go back to the standard design", "slotly-booking") })
        ] })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-page-actions", children: /* @__PURE__ */ a3(Button, { variant: "primary", onClick: save, children: __("Save", "slotly-booking") }) })
    ] });
  }
  var STARTER_LAYOUT = `<!doctype html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#f4f4f5">
  <div style="display:none">{preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-family:Arial,Helvetica,sans-serif">
    <tr><td align="center" style="padding:28px 16px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
        <tr><td style="padding:0 0 16px">{logo}</td></tr>
        <tr><td style="background:#ffffff;border-top:4px solid {brand};border-radius:12px;padding:28px">{content}</td></tr>
        <tr><td style="padding:16px 4px;font-size:13px;color:#71717a">{footer}</td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  // assets/src/admin/app/pages/Embed.jsx
  function Copy({ label, value, hint }) {
    let toast = useToast();
    return /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
      /* @__PURE__ */ a3("span", { class: "bdvb-label", children: label }),
      /* @__PURE__ */ a3("div", { class: "bdvb-copy", children: [
        /* @__PURE__ */ a3("textarea", { class: "bdvb-input bdvb-code-input", readOnly: !0, rows: value.startsWith("<script") ? 2 : 1, value, onFocus: (e3) => e3.currentTarget.select() }),
        /* @__PURE__ */ a3(
          Button,
          {
            size: "sm",
            onClick: () => navigator.clipboard?.writeText(value).then(() => toast(__("Copied.", "slotly-booking"))).catch(() => {
            }),
            children: __("Copy", "slotly-booking")
          }
        )
      ] }),
      hint && /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: hint })
    ] });
  }
  function Embed() {
    let rota = useLoad("admin/rota"), settings = useLoad("admin/settings"), [o4, setO] = d2({ service: "", category: "", clinic: "", layout: "card", services: "", group: "", addons: "" }), d3 = rota.data;
    if (rota.status === "loading" || settings.status === "loading") return /* @__PURE__ */ a3(Loading, { rows: 6 });
    if (rota.status === "error") return /* @__PURE__ */ a3(ErrorState, { error: rota.error, onRetry: rota.reload });
    let svc = d3.services.filter((s3) => s3.active && (!o4.category || d3.categories.find((c3) => c3.slug === o4.category)?.id === s3.category_id)), attrs = Object.entries(o4).filter(([k2, v3]) => v3 && !(k2 === "layout" && v3 === "card")), shortcode = `[bdvb_booking${attrs.map(([k2, v3]) => ` ${k2}="${v3}"`).join("")}]`, link = (() => {
      let u3 = new URL(cfg.urls.booking);
      return o4.service && u3.searchParams.set("service", o4.service), o4.clinic && u3.searchParams.set("clinic", o4.clinic), u3.toString();
    })(), script = `<script src="${cfg.urls.embedJs}"${attrs.map(([k2, v3]) => ` data-${k2}="${v3}"`).join("")} async><\/script>`, frame = (() => {
      let u3 = new URL(cfg.urls.embed);
      return attrs.forEach(([k2, v3]) => u3.searchParams.set(k2, v3)), u3.toString();
    })();
    return /* @__PURE__ */ a3("section", { children: [
      /* @__PURE__ */ a3(PageHeader, { title: __("Embed", "slotly-booking"), description: __("Put the booking form on any page or website, and choose which services it shows on which pages.", "slotly-booking") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-embed", children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-card", children: [
          /* @__PURE__ */ a3("h2", { children: __("Build your embed", "slotly-booking") }),
          /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
            /* @__PURE__ */ a3(Select, { label: __("Category", "slotly-booking"), value: o4.category, onChange: (v3) => setO({ ...o4, category: v3, service: "" }), options: [{ value: "", label: __("All categories", "slotly-booking") }, ...d3.categories.map((c3) => ({ value: c3.slug, label: c3.name }))] }),
            /* @__PURE__ */ a3(Select, { label: __("Service", "slotly-booking"), value: o4.service, onChange: (v3) => setO({ ...o4, service: v3 }), options: [{ value: "", label: __("Patient chooses", "slotly-booking") }, ...svc.map((s3) => ({ value: s3.slug, label: s3.name }))] })
          ] }),
          /* @__PURE__ */ a3("div", { class: "bdvb-row", children: [
            /* @__PURE__ */ a3(Select, { label: __("Starting clinic", "slotly-booking"), value: o4.clinic, onChange: (v3) => setO({ ...o4, clinic: v3 }), options: [{ value: "", label: __("Automatic (nearest or last used)", "slotly-booking") }, ...d3.clinics.map((c3) => ({ value: c3.slug, label: c3.name }))] }),
            /* @__PURE__ */ a3("div", { class: "bdvb-field", children: [
              /* @__PURE__ */ a3("span", { class: "bdvb-label", children: __("Look", "slotly-booking") }),
              /* @__PURE__ */ a3(
                Segmented,
                {
                  label: __("Look", "slotly-booking"),
                  value: o4.layout,
                  onChange: (v3) => setO({ ...o4, layout: v3 }),
                  options: [
                    { value: "card", label: __("Card", "slotly-booking") },
                    { value: "inline", label: __("Plain", "slotly-booking") }
                  ]
                }
              )
            ] })
          ] }),
          !1,
          /* @__PURE__ */ a3(Copy, { label: __("On this WordPress site", "slotly-booking"), value: shortcode, hint: __("Paste into any page, post or Elementor shortcode block.", "slotly-booking") }),
          /* @__PURE__ */ a3(Copy, { label: __("On another website", "slotly-booking"), value: script, hint: __("Paste where the form should appear. It sizes itself and keeps Google Ads and UTM tracking.", "slotly-booking") }),
          /* @__PURE__ */ a3(Copy, { label: __("As a link", "slotly-booking"), value: link, hint: __("For emails, social posts and QR codes.", "slotly-booking") })
        ] }),
        /* @__PURE__ */ a3("div", { class: "bdvb-card bdvb-embed__preview", children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-label", children: __("Preview", "slotly-booking") }),
          /* @__PURE__ */ a3("p", { children: /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--md", href: frame, target: "_blank", rel: "noopener", children: __("Open the preview in a new tab", "slotly-booking") }) })
        ] })
      ] }),
      settings.data && /* @__PURE__ */ a3(PageRules, { d: d3, initial: settings.data.settings.embed?.rules || [] })
    ] });
  }
  function PageRules({ d: d3, initial }) {
    let toast = useToast(), [rules, setRules] = d2(initial), [error, setError] = d2(""), [busy, setBusy] = d2(!1), setRow = (i3, patch) => setRules(rules.map((r3, j3) => j3 === i3 ? { ...r3, ...patch } : r3)), save = () => {
      setBusy(!0), setError(""), api("admin/settings/embed", { method: "PUT", body: { rules } }).then(() => toast(__("Page rules saved.", "slotly-booking"))).catch((e3) => setError(e3.errors?.rules || e3.message)).finally(() => setBusy(!1));
    };
    return /* @__PURE__ */ a3("div", { class: "bdvb-card bdvb-rules", children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-card__head", children: [
        /* @__PURE__ */ a3("h2", { children: __("Page rules", "slotly-booking") }),
        /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: __("Put one booking form on every page, and it shows the right services. For example, on pages whose address contains /blood-tests, show only Blood Tests. The first matching rule wins; a form with its own service or category ignores rules.", "slotly-booking") })
      ] }),
      rules.length > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-rules__list", children: rules.map((r3, i3) => /* @__PURE__ */ a3("div", { class: "bdvb-rules__row", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-rules__if", children: __("If the page address contains", "slotly-booking") }),
        /* @__PURE__ */ a3("input", { class: "bdvb-input", value: r3.match, placeholder: "/blood-tests", "aria-label": __("Page address contains", "slotly-booking"), onInput: (e3) => setRow(i3, { match: e3.currentTarget.value }) }),
        /* @__PURE__ */ a3("span", { class: "bdvb-rules__if", children: __("show", "slotly-booking") }),
        /* @__PURE__ */ a3("select", { class: "bdvb-input", "aria-label": __("Category", "slotly-booking"), value: r3.category, onChange: (e3) => setRow(i3, { category: e3.currentTarget.value, service: "" }), children: [
          /* @__PURE__ */ a3("option", { value: "", children: __("Any category", "slotly-booking") }),
          d3.categories.map((c3) => /* @__PURE__ */ a3("option", { value: c3.slug, children: c3.name }, c3.slug))
        ] }),
        /* @__PURE__ */ a3("select", { class: "bdvb-input", "aria-label": __("Service", "slotly-booking"), value: r3.service, onChange: (e3) => setRow(i3, { service: e3.currentTarget.value }), children: [
          /* @__PURE__ */ a3("option", { value: "", children: __("Patient chooses", "slotly-booking") }),
          d3.services.filter((s3) => s3.active && (!r3.category || d3.categories.find((c3) => c3.slug === r3.category)?.id === s3.category_id)).map((s3) => /* @__PURE__ */ a3("option", { value: s3.slug, children: s3.name }, s3.slug))
        ] }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-icon-btn", "aria-label": __("Remove rule", "slotly-booking"), onClick: () => setRules(rules.filter((_3, j3) => j3 !== i3)), children: "\xD7" })
      ] }, i3)) }),
      error && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: error }),
      /* @__PURE__ */ a3("div", { class: "bdvb-page-actions", children: [
        /* @__PURE__ */ a3(Button, { onClick: () => setRules([...rules, { match: "", category: "", service: "" }]), children: __("Add a rule", "slotly-booking") }),
        /* @__PURE__ */ a3(Button, { variant: "primary", loading: busy, onClick: save, children: __("Save rules", "slotly-booking") })
      ] })
    ] });
  }

  // assets/src/admin/app/pages/Setup.jsx
  var STEPS2 = [
    { key: "type", label: __("Business type", "slotly-booking") },
    { key: "business", label: __("Your details", "slotly-booking") },
    { key: "clinic", label: __("First clinic", "slotly-booking") },
    { key: "services", label: __("Services", "slotly-booking") },
    { key: "staff", label: __("Clinician and hours", "slotly-booking") },
    { key: "payments", label: __("Payments", "slotly-booking") },
    { key: "page", label: __("Booking page", "slotly-booking") }
  ].filter((x2) => x2.key !== "payments");
  function Setup() {
    let [state, setState] = d2(null), [error, setError] = d2(null), [step, setStep] = d2(0), load = () => api("admin/setup").then(setState).catch(setError);
    if (A2(() => {
      load();
    }, []), error) return /* @__PURE__ */ a3(ErrorState, { error, onRetry: load });
    if (!state) return /* @__PURE__ */ a3(Loading, { rows: 6 });
    let done = {
      type: !!state.type_set,
      business: !!state.business,
      clinic: state.clinics > 0,
      services: state.services > 0,
      staff: state.clinicians > 0 && state.sessions > 0,
      payments: state.payments,
      page: !!state.page
    }, next = () => {
      load(), setStep((s3) => Math.min(s3 + 1, STEPS2.length - 1));
    }, key = STEPS2[step].key, props = { state, next };
    return /* @__PURE__ */ a3("section", { class: "bdvb-setup", children: [
      /* @__PURE__ */ a3(PageHeader, { title: __("Set up your booking form", "slotly-booking"), description: __("Six short steps. You can change everything later, and skip anything you want to do another time.", "slotly-booking") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-setup__grid", children: [
        /* @__PURE__ */ a3("ol", { class: "bdvb-setup__steps", children: STEPS2.map((s3, i3) => /* @__PURE__ */ a3("li", { children: /* @__PURE__ */ a3("button", { type: "button", class: `${i3 === step ? "is-active" : ""} ${done[s3.key] ? "is-done" : ""}`, "aria-current": i3 === step ? "step" : void 0, onClick: () => setStep(i3), children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-setup__dot", "aria-hidden": "true", children: done[s3.key] ? "\u2713" : i3 + 1 }),
          s3.label,
          done[s3.key] && /* @__PURE__ */ a3("span", { class: "bdvb-sr", children: __("(done)", "slotly-booking") })
        ] }) }, s3.key)) }),
        /* @__PURE__ */ a3("div", { class: "bdvb-card bdvb-setup__body", children: [
          /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: sprintf(__("Step %1$d of %2$d", "slotly-booking"), step + 1, STEPS2.length) }),
          key === "type" && /* @__PURE__ */ a3(TypeStep, { ...props }),
          key === "business" && /* @__PURE__ */ a3(BusinessStep, { ...props }),
          key === "clinic" && /* @__PURE__ */ a3(ClinicStep, { ...props }),
          key === "services" && /* @__PURE__ */ a3(ServicesStep, { ...props }),
          key === "staff" && /* @__PURE__ */ a3(StaffStep, { ...props }),
          !1,
          key === "page" && /* @__PURE__ */ a3(PageStep, { ...props })
        ] })
      ] })
    ] });
  }
  function Actions({ saving, onSave, saveLabel = __("Save and continue", "slotly-booking"), onSkip }) {
    return /* @__PURE__ */ a3("div", { class: "bdvb-setup__actions", children: [
      onSave && /* @__PURE__ */ a3(Button, { variant: "primary", loading: saving, onClick: onSave, children: saveLabel }),
      onSkip && /* @__PURE__ */ a3(Button, { variant: "ghost", onClick: onSkip, children: __("Skip for now", "slotly-booking") })
    ] });
  }
  function TypeStep({ state, next }) {
    let [type, setType] = d2(state.type || "clinic"), [saving, setSaving] = d2(!1), save = async () => {
      setSaving(!0);
      try {
        await api("admin/settings/terminology", { method: "PUT", body: { type } }), window.location.hash = "#/setup", window.location.reload();
      } catch {
        setSaving(!1);
      }
    }, keys = Object.keys(TYPE_LABELS).filter((k2) => k2 !== "custom");
    return /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("h2", { children: __("What kind of business is this?", "slotly-booking") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("We use the words your customers expect, like practice and dentist, and suggest services to start with.", "slotly-booking") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-setup__types", role: "radiogroup", "aria-label": __("Business type", "slotly-booking"), children: keys.map((k2) => /* @__PURE__ */ a3("label", { class: `bdvb-setup__type ${type === k2 ? "is-on" : ""}`, children: [
        /* @__PURE__ */ a3("input", { type: "radio", name: "bdvb-type", value: k2, checked: type === k2, onChange: () => setType(k2) }),
        TYPE_LABELS[k2]
      ] }, k2)) }),
      /* @__PURE__ */ a3(Actions, { saving, onSave: state.type_set && type === state.type ? next : save, saveLabel: state.type_set && type === state.type ? __("Continue", "slotly-booking") : __("Save and continue", "slotly-booking") })
    ] });
  }
  function BusinessStep({ next }) {
    let [current, setCurrent] = d2(null), form = useForm({ name: "", email: "", phone: "" });
    if (A2(() => {
      api("admin/settings").then((r3) => {
        let b = r3.settings.business || {};
        setCurrent(b), form.setValues({ name: b.name || "", email: b.email || "", phone: b.phone || "" });
      });
    }, []), !current) return /* @__PURE__ */ a3(Loading, { rows: 3 });
    let { values: v3, errors: e3 } = form, save = () => form.submit((vals) => api("admin/settings/business", { method: "PUT", body: { ...current, ...vals } })).then(next).catch(() => {
    });
    return /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("h2", { children: __("Your details", "slotly-booking") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Shown on the booking form and in confirmation emails.", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Business name", "slotly-booking"), value: v3.name, onInput: form.set("name"), error: e3.name, autocomplete: "organization" }),
      /* @__PURE__ */ a3(TextInput, { label: __("Email for booking questions", "slotly-booking"), type: "email", value: v3.email, onInput: form.set("email"), error: e3.email, optional: !0 }),
      /* @__PURE__ */ a3(TextInput, { label: __("Phone number", "slotly-booking"), type: "tel", value: v3.phone, onInput: form.set("phone"), error: e3.phone, optional: !0 }),
      /* @__PURE__ */ a3(Actions, { saving: form.saving, onSave: save })
    ] });
  }
  function ClinicStep({ state, next }) {
    let form = useForm({ name: "", address: "", postcode: "", phone: "" }), { values: v3, errors: e3 } = form, save = () => form.submit((vals) => api("admin/clinics", { method: "POST", body: { ...vals, status: "open" } })).then(next).catch(() => {
    });
    return /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("h2", { children: __("Your first clinic", "slotly-booking") }),
      state.clinics > 0 && /* @__PURE__ */ a3("div", { class: "bdvb-banner bdvb-banner--success", children: /* @__PURE__ */ a3("p", { children: sprintf(__("You already have %d clinics. Add another here, or carry on.", "slotly-booking"), state.clinics) }) }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Where patients come for their appointment. Add more on the Clinics screen later.", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Clinic name", "slotly-booking"), value: v3.name, onInput: form.set("name"), error: e3.name, hint: __("For example City Centre", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Address", "slotly-booking"), value: v3.address, onInput: form.set("address"), error: e3.address }),
      /* @__PURE__ */ a3(TextInput, { label: __("Postcode", "slotly-booking"), value: v3.postcode, onInput: form.set("postcode"), error: e3.postcode }),
      /* @__PURE__ */ a3(TextInput, { label: __("Phone number", "slotly-booking"), type: "tel", value: v3.phone, onInput: form.set("phone"), error: e3.phone, optional: !0 }),
      /* @__PURE__ */ a3(Actions, { saving: form.saving, onSave: save, onSkip: state.clinics > 0 ? next : null })
    ] });
  }
  function ServicesStep({ state, next }) {
    let st = useStarters(), [picked, setPicked] = d2(null), [saving, setSaving] = d2(!1), toast = useToast(), type = state.type && state.type !== "custom" ? state.type : "clinic";
    A2(() => {
      st.status === "ok" && picked === null && setPicked(freshSlugs(st.data, type));
    }, [st.status]);
    let save = async () => {
      setSaving(!0);
      try {
        let res = await addStarter(type, picked);
        toast(sprintf(__("%d services added.", "slotly-booking"), res.added.services)), next();
      } catch (e3) {
        toast(e3.message, "danger");
      }
      setSaving(!1);
    };
    return /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("h2", { children: __("Services", "slotly-booking") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("Untick anything you do not offer. You can rename them, change prices and add your own on the Services screen.", "slotly-booking") }),
      st.status === "loading" && /* @__PURE__ */ a3(Loading, { rows: 6 }),
      st.status === "error" && /* @__PURE__ */ a3(ErrorState, { error: st.error, onRetry: st.reload }),
      st.status === "ok" && picked && /* @__PURE__ */ a3(StarterList, { starters: st.data, type, picked, onPicked: setPicked }),
      /* @__PURE__ */ a3(Actions, { saving, onSave: picked?.length ? save : null, saveLabel: sprintf(__("Add %d services and continue", "slotly-booking"), picked?.length || 0), onSkip: next })
    ] });
  }
  function StaffStep({ state, next }) {
    let form = useForm({ name: "", title: "", days: [1, 2, 3, 4, 5], start: "09:00", end: "17:00" }), { values: v3, errors: e3 } = form, [clinics, setClinics] = d2(null);
    A2(() => {
      api("admin/clinics").then((r3) => setClinics(r3.clinics || []));
    }, []);
    let toggleDay = (d3) => form.setValues((s3) => ({ ...s3, days: s3.days.includes(d3) ? s3.days.filter((x2) => x2 !== d3) : [...s3.days, d3].sort() })), save = () => form.submit(async (vals) => {
      if (!vals.days.length) throw Object.assign(new Error(__("Choose at least one day.", "slotly-booking")), { errors: { days: __("Choose at least one day.", "slotly-booking") } });
      let c3 = await api("admin/clinicians", { method: "POST", body: { name: vals.name, title: vals.title, services: "all", active: !0 } });
      for (let weekday of vals.days)
        await api("admin/sessions", { method: "POST", body: { kind: "weekly", clinician_id: c3.id, clinic_id: clinics[0].id, weekday, start: vals.start, end: vals.end, services: "all" } });
    }).then(next).catch(() => {
    });
    return clinics ? clinics.length ? /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("h2", { children: __("Clinician and hours", "slotly-booking") }),
      /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: sprintf(__("Who sees patients at %s, and when. Add more people and other clinics on the Schedule screen.", "slotly-booking"), clinics[0].name) }),
      /* @__PURE__ */ a3(TextInput, { label: __("Name", "slotly-booking"), value: v3.name, onInput: form.set("name"), error: e3.name, hint: __("For example Dr Sam Patel", "slotly-booking") }),
      /* @__PURE__ */ a3(TextInput, { label: __("Job title", "slotly-booking"), value: v3.title, onInput: form.set("title"), error: e3.title, optional: !0 }),
      /* @__PURE__ */ a3("fieldset", { class: "bdvb-setup__days", children: [
        /* @__PURE__ */ a3("legend", { class: "bdvb-label", children: __("Working days", "slotly-booking") }),
        WEEKDAYS.map((d3, i3) => /* @__PURE__ */ a3("label", { class: `bdvb-setup__day ${v3.days.includes(i3 + 1) ? "is-on" : ""}`, children: [
          /* @__PURE__ */ a3("input", { type: "checkbox", checked: v3.days.includes(i3 + 1), onChange: () => toggleDay(i3 + 1) }),
          __(d3)
        ] }, d3)),
        e3.days && /* @__PURE__ */ a3("p", { class: "bdvb-error", children: e3.days })
      ] }),
      /* @__PURE__ */ a3("div", { class: "bdvb-split", children: [
        /* @__PURE__ */ a3(TextInput, { label: __("Start", "slotly-booking"), type: "time", value: v3.start, onInput: form.set("start"), error: e3.start }),
        /* @__PURE__ */ a3(TextInput, { label: __("End", "slotly-booking"), type: "time", value: v3.end, onInput: form.set("end"), error: e3.end })
      ] }),
      /* @__PURE__ */ a3(Actions, { saving: form.saving, onSave: save, onSkip: state.clinicians > 0 ? next : null })
    ] }) : /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("h2", { children: __("Clinician and hours", "slotly-booking") }),
      /* @__PURE__ */ a3("div", { class: "bdvb-banner bdvb-banner--success", children: /* @__PURE__ */ a3("p", { children: __("Add a clinic first, so we know where they work.", "slotly-booking") }) })
    ] }) : /* @__PURE__ */ a3(Loading, { rows: 4 });
  }
  function PageStep({ state }) {
    let [page, setPage] = d2(state.page), [saving, setSaving] = d2(!1), toast = useToast(), make = async () => {
      setSaving(!0);
      try {
        setPage(await api("admin/setup/page", { method: "POST" }));
      } catch (e3) {
        toast(e3.message, "danger");
      }
      setSaving(!1);
    }, finish = async () => {
      await api("admin/setup/done", { method: "POST" }), cfg.setup = !1, go("overview");
    };
    return /* @__PURE__ */ a3($, { children: [
      /* @__PURE__ */ a3("h2", { children: __("Put the form on your site", "slotly-booking") }),
      page ? /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("div", { class: "bdvb-banner bdvb-banner--success", children: /* @__PURE__ */ a3("p", { children: page.status === "publish" ? __("Your booking page is live.", "slotly-booking") : __("Your booking page is ready as a draft. Check it, then publish it.", "slotly-booking") }) }),
        /* @__PURE__ */ a3("div", { class: "bdvb-setup__actions", children: [
          /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--secondary bdvb-btn--md", href: page.edit, target: "_blank", rel: "noopener", children: __("Open the page", "slotly-booking") }),
          /* @__PURE__ */ a3("a", { class: "bdvb-btn bdvb-btn--ghost bdvb-btn--md", href: cfg.urls.preview, target: "_blank", rel: "noopener", children: __("Preview the form", "slotly-booking") })
        ] })
      ] }) : /* @__PURE__ */ a3($, { children: [
        /* @__PURE__ */ a3("p", { class: "bdvb-hint", children: __("We make a draft page called Book an appointment with the form on it. Or add the shortcode [bdvb_booking] to any page, or use the Embed screen for other sites.", "slotly-booking") }),
        /* @__PURE__ */ a3("div", { class: "bdvb-setup__actions", children: /* @__PURE__ */ a3(Button, { loading: saving, onClick: make, children: __("Make the booking page", "slotly-booking") }) })
      ] }),
      /* @__PURE__ */ a3("hr", { class: "bdvb-sep" }),
      /* @__PURE__ */ a3(Actions, { onSave: finish, saveLabel: __("Finish setup", "slotly-booking") })
    ] });
  }

  // assets/src/admin/app/main.jsx
  var PAID2 = ["overview", "recovery", "reports", "plans", "data", "licence"], GROUPS = [
    {
      label: "",
      items: [
        { key: "overview", label: __("Overview", "slotly-booking"), cap: "money", icon: "chart" },
        { key: "today", label: __("Today", "slotly-booking"), cap: "bookings", icon: "sun" },
        { key: "bookings", label: __("Bookings", "slotly-booking"), cap: "bookings", icon: "calendar" },
        { key: "customers", label: __("Customers", "slotly-booking"), cap: "bookings", icon: "people" },
        { key: "recovery", label: __("Recovery", "slotly-booking"), cap: "recovery", icon: "phone" },
        { key: "reports", label: __("Reports", "slotly-booking"), cap: "money", icon: "funnel" }
      ]
    },
    {
      label: __("Set up", "slotly-booking"),
      items: [
        { key: "setup", label: __("Setup guide", "slotly-booking"), cap: "settings", icon: "check" },
        { key: "services", label: __("Services", "slotly-booking"), cap: "settings", icon: "list" },
        { key: "plans", label: __("Courses and vouchers", "slotly-booking"), cap: "settings", icon: "gift" },
        { key: "clinicians", label: __("Clinicians", "slotly-booking"), cap: "settings", icon: "person" },
        { key: "clinics", label: __("Clinics", "slotly-booking"), cap: "settings", icon: "pin" },
        { key: "rota", label: __("Schedule", "slotly-booking"), cap: "settings", icon: "clock" },
        { key: "emails", label: __("Emails", "slotly-booking"), cap: "settings", icon: "mail" },
        { key: "embed", label: __("Embed", "slotly-booking"), cap: "settings", icon: "code" },
        { key: "settings", label: __("Settings", "slotly-booking"), cap: "settings", icon: "gear" },
        { key: "data", label: __("Data", "slotly-booking"), cap: "settings", icon: "database" },
        { key: "licence", label: __("Licence", "slotly-booking"), cap: "settings", icon: "key" }
      ]
    }
  ].map((g3) => ({ ...g3, items: g3.items.filter((n2) => !PAID2.includes(n2.key)) })).concat([{ label: __("Slotly", "slotly-booking"), items: [{ key: "upgrade", label: __("Upgrade", "slotly-booking"), cap: "settings", icon: "arrow" }] }]), TABS2 = ["today", "bookings", "customers", "recovery", "overview"];
  function MoreSheet({ groups, current, hidden, onClose }) {
    return A2(() => {
      let key = (e3) => e3.key === "Escape" && onClose();
      return document.addEventListener("keydown", key), document.documentElement.classList.add("bdvb-sheet-open"), () => {
        document.removeEventListener("keydown", key), document.documentElement.classList.remove("bdvb-sheet-open");
      };
    }, []), /* @__PURE__ */ a3("div", { class: "bdvb-sheet", onClick: (e3) => e3.target === e3.currentTarget && onClose(), children: /* @__PURE__ */ a3("div", { class: "bdvb-sheet__panel", role: "dialog", "aria-modal": "true", "aria-label": __("All sections", "slotly-booking"), children: [
      /* @__PURE__ */ a3("div", { class: "bdvb-sheet__head", children: [
        /* @__PURE__ */ a3("span", { class: "bdvb-sheet__grip", "aria-hidden": "true" }),
        /* @__PURE__ */ a3("strong", { children: cfg.business || __("Menu", "slotly-booking") }),
        /* @__PURE__ */ a3("button", { type: "button", class: "bdvb-sheet__close", onClick: onClose, "aria-label": __("Close", "slotly-booking"), children: "\xD7" })
      ] }),
      groups.map((g3) => /* @__PURE__ */ a3("section", { children: [
        g3.label && /* @__PURE__ */ a3("h3", { children: g3.label }),
        /* @__PURE__ */ a3("div", { class: "bdvb-sheet__grid", children: g3.items.filter((n2) => !hidden(n2) || n2.key === current).map((n2) => /* @__PURE__ */ a3("a", { href: `#/${n2.key}`, class: current === n2.key ? "is-active" : "", onClick: onClose, children: [
          /* @__PURE__ */ a3("span", { class: `bdvb-ico bdvb-ico--lg bdvb-ico--${n2.key}`, children: /* @__PURE__ */ a3(Icon, { name: n2.icon, size: 22 }) }),
          n2.label
        ] }, n2.key)) })
      ] }, g3.label || "main")),
      /* @__PURE__ */ a3("div", { class: "bdvb-sheet__links", children: [
        !1,
        cfg.caps.settings && /* @__PURE__ */ a3("a", { href: cfg.urls.status, children: [
          /* @__PURE__ */ a3(Icon, { name: "pulse" }),
          " ",
          __("System status", "slotly-booking")
        ] }),
        /* @__PURE__ */ a3("a", { href: cfg.urls.site, target: "_blank", rel: "noopener", children: [
          /* @__PURE__ */ a3(Icon, { name: "external" }),
          " ",
          __("View site", "slotly-booking")
        ] })
      ] })
    ] }) });
  }
  function App() {
    let [route, sub] = useRoute(), [more, setMore] = d2(!1), page = route === "leads" ? "recovery" : route, groups = GROUPS.map((g3) => ({ ...g3, items: g3.items.filter((n2) => cfg.caps[n2.cap]) })).filter((g3) => g3.items.length), all = groups.flatMap((g3) => g3.items), hidden = (n2) => n2.key === "setup" && !cfg.setup || n2.key === "licence" && cfg.product?.hide_licence, fallback = cfg.setup && cfg.caps.settings ? "setup" : all.find((n2) => !hidden(n2))?.key, current = all.some((n2) => n2.key === page) ? page : fallback;
    A2(() => {
      document.querySelector(".bdvb-page-title")?.focus({ preventScroll: !0 }), window.scrollTo({ top: 0 });
    }, [current, sub]), A2(() => {
      let links = [...document.querySelectorAll("#toplevel_page_bdvb .wp-submenu a")], match = links.find((a4) => a4.getAttribute("href")?.endsWith(`#/${current}`)) || links.find((a4) => /page=bdvb$/.test(a4.getAttribute("href") || ""));
      for (let a4 of links)
        a4.classList.toggle("current", a4 === match), a4.parentElement?.classList.toggle("current", a4 === match);
    }, [current]), A2(() => setMore(!1), [current, sub]);
    let tabs = TABS2.map((k2) => all.find((n2) => n2.key === k2)).filter(Boolean).slice(0, 4);
    return current ? /* @__PURE__ */ a3(ToastProvider, { children: /* @__PURE__ */ a3("div", { class: "bdvb-shell", children: [
      /* @__PURE__ */ a3("nav", { class: "bdvb-nav", "aria-label": __("Booking admin", "slotly-booking"), children: [
        /* @__PURE__ */ a3("div", { class: `bdvb-nav__brand ${cfg.logo ? "has-logo" : ""}`, children: cfg.logo ? /* @__PURE__ */ a3("img", { class: "bdvb-nav__img", src: cfg.logo, alt: cfg.business || "" }) : /* @__PURE__ */ a3($, { children: [
          /* @__PURE__ */ a3("span", { class: "bdvb-nav__logo", "aria-hidden": "true", children: (cfg.business || "B").trim().charAt(0) }),
          /* @__PURE__ */ a3("span", { children: cfg.business || __("Bookings", "slotly-booking") })
        ] }) }),
        groups.map((g3) => /* @__PURE__ */ a3("div", { class: "bdvb-nav__group", children: [
          g3.label && /* @__PURE__ */ a3("span", { class: "bdvb-nav__label", children: g3.label }),
          g3.items.filter((n2) => !hidden(n2) || n2.key === current).map((n2) => /* @__PURE__ */ a3("a", { href: `#/${n2.key}`, class: current === n2.key ? "is-active" : "", "aria-current": current === n2.key ? "page" : void 0, children: [
            /* @__PURE__ */ a3("span", { class: `bdvb-ico bdvb-ico--${n2.key}`, children: /* @__PURE__ */ a3(Icon, { name: n2.icon, size: 16 }) }),
            n2.label
          ] }, n2.key))
        ] }, g3.label || "main")),
        /* @__PURE__ */ a3("div", { class: "bdvb-nav__group bdvb-nav__group--foot", children: [
          !1,
          cfg.caps.settings && /* @__PURE__ */ a3("a", { href: cfg.urls.status, children: [
            /* @__PURE__ */ a3(Icon, { name: "pulse" }),
            __("System status", "slotly-booking")
          ] }),
          /* @__PURE__ */ a3("a", { href: cfg.urls.site, target: "_blank", rel: "noopener", children: [
            /* @__PURE__ */ a3(Icon, { name: "external" }),
            __("View site", "slotly-booking")
          ] }),
          cfg.product?.support_url && /* @__PURE__ */ a3("a", { href: cfg.product.support_url, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ a3(Icon, { name: "external" }),
            __("Get help", "slotly-booking")
          ] }),
          /* @__PURE__ */ a3("div", { class: "bdvb-nav__product", title: cfg.product?.white_label ? cfg.product.name : `Slotly ${cfg.version || ""}`, children: [
            (cfg.product?.mark || !cfg.product && cfg.urls.icon) && /* @__PURE__ */ a3("img", { class: "bdvb-nav__mark", src: cfg.product?.mark || cfg.urls.icon, alt: "", width: "22", height: "22" }),
            /* @__PURE__ */ a3("span", { children: [
              cfg.product?.name || "Slotly",
              " ",
              !cfg.product?.white_label && /* @__PURE__ */ a3("span", { class: "bdvb-hint", children: cfg.version })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a3("nav", { class: "bdvb-tabbar", "aria-label": __("Quick menu", "slotly-booking"), children: [
        tabs.map((n2) => /* @__PURE__ */ a3("a", { href: `#/${n2.key}`, class: current === n2.key ? "is-active" : "", "aria-current": current === n2.key ? "page" : void 0, children: [
          /* @__PURE__ */ a3(Icon, { name: n2.icon, size: 22 }),
          /* @__PURE__ */ a3("span", { children: n2.label })
        ] }, n2.key)),
        /* @__PURE__ */ a3("button", { type: "button", class: tabs.some((n2) => n2.key === current) ? "" : "is-active", "aria-haspopup": "dialog", "aria-expanded": more ? "true" : "false", onClick: () => setMore(!0), children: [
          /* @__PURE__ */ a3(Icon, { name: "grid", size: 22 }),
          /* @__PURE__ */ a3("span", { children: tabs.some((n2) => n2.key === current) ? __("More", "slotly-booking") : all.find((n2) => n2.key === current)?.label || __("More", "slotly-booking") })
        ] })
      ] }),
      more && /* @__PURE__ */ a3(MoreSheet, { groups, current, hidden, onClose: () => setMore(!1) }),
      /* @__PURE__ */ a3("main", { class: "bdvb-main", children: [
        !1,
        current === "setup" && /* @__PURE__ */ a3(Setup, {}),
        current === "today" && /* @__PURE__ */ a3(Today, {}),
        current === "bookings" && /* @__PURE__ */ a3(Bookings, {}),
        current === "customers" && /* @__PURE__ */ a3(Customers, {}),
        !1,
        !1,
        current === "services" && /* @__PURE__ */ a3(Services, {}),
        !1,
        current === "clinicians" && /* @__PURE__ */ a3(Clinicians, { id: sub }),
        current === "clinics" && /* @__PURE__ */ a3(Clinics, {}),
        current === "rota" && /* @__PURE__ */ a3(Rota, {}),
        current === "emails" && /* @__PURE__ */ a3(Emails, { section: sub }),
        current === "embed" && /* @__PURE__ */ a3(Embed, {}),
        current === "settings" && /* @__PURE__ */ a3(Settings, { section: sub }),
        !1,
        !1,
        current === "upgrade" && /* @__PURE__ */ a3(Upgrade, {})
      ] }, `${current}/${sub || ""}`)
    ] }) }) : /* @__PURE__ */ a3("p", { children: __("You don't have access to this. Ask your clinic owner.", "slotly-booking") });
  }
  var root = document.getElementById("bdvb-admin-root");
  root && (root.textContent = "", Q(/* @__PURE__ */ a3(App, {}), root));
})();
