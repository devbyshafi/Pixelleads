(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  16015,
  (e, t, r) => {},
  98547,
  (e, t, r) => {
    var s = e.i(47167);
    e.r(16015);
    var a = e.r(71645),
      i = a && "object" == typeof a && "default" in a ? a : { default: a },
      n = void 0 !== s.default && s.default.env && !0,
      l = function (e) {
        return "[object String]" === Object.prototype.toString.call(e);
      },
      o = (function () {
        function e(e) {
          var t = void 0 === e ? {} : e,
            r = t.name,
            s = void 0 === r ? "stylesheet" : r,
            a = t.optimizeForSpeed,
            i = void 0 === a ? n : a;
          d(l(s), "`name` must be a string"),
            (this._name = s),
            (this._deletedRulePlaceholder = "#" + s + "-deleted-rule____{}"),
            d("boolean" == typeof i, "`optimizeForSpeed` must be a boolean"),
            (this._optimizeForSpeed = i),
            (this._serverSheet = void 0),
            (this._tags = []),
            (this._injected = !1),
            (this._rulesCount = 0);
          var o =
            "undefined" != typeof window &&
            document.querySelector('meta[property="csp-nonce"]');
          this._nonce = o ? o.getAttribute("content") : null;
        }
        var t,
          r = e.prototype;
        return (
          (r.setOptimizeForSpeed = function (e) {
            d("boolean" == typeof e, "`setOptimizeForSpeed` accepts a boolean"),
              d(
                0 === this._rulesCount,
                "optimizeForSpeed cannot be when rules have already been inserted"
              ),
              this.flush(),
              (this._optimizeForSpeed = e),
              this.inject();
          }),
          (r.isOptimizeForSpeed = function () {
            return this._optimizeForSpeed;
          }),
          (r.inject = function () {
            var e = this;
            if (
              (d(!this._injected, "sheet already injected"),
              (this._injected = !0),
              "undefined" != typeof window && this._optimizeForSpeed)
            ) {
              (this._tags[0] = this.makeStyleTag(this._name)),
                (this._optimizeForSpeed = "insertRule" in this.getSheet()),
                this._optimizeForSpeed ||
                  (n ||
                    console.warn(
                      "StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."
                    ),
                  this.flush(),
                  (this._injected = !0));
              return;
            }
            this._serverSheet = {
              cssRules: [],
              insertRule: function (t, r) {
                return (
                  "number" == typeof r
                    ? (e._serverSheet.cssRules[r] = { cssText: t })
                    : e._serverSheet.cssRules.push({ cssText: t }),
                  r
                );
              },
              deleteRule: function (t) {
                e._serverSheet.cssRules[t] = null;
              },
            };
          }),
          (r.getSheetForTag = function (e) {
            if (e.sheet) return e.sheet;
            for (var t = 0; t < document.styleSheets.length; t++)
              if (document.styleSheets[t].ownerNode === e)
                return document.styleSheets[t];
          }),
          (r.getSheet = function () {
            return this.getSheetForTag(this._tags[this._tags.length - 1]);
          }),
          (r.insertRule = function (e, t) {
            if (
              (d(l(e), "`insertRule` accepts only strings"),
              "undefined" == typeof window)
            )
              return (
                "number" != typeof t && (t = this._serverSheet.cssRules.length),
                this._serverSheet.insertRule(e, t),
                this._rulesCount++
              );
            if (this._optimizeForSpeed) {
              var r = this.getSheet();
              "number" != typeof t && (t = r.cssRules.length);
              try {
                r.insertRule(e, t);
              } catch (t) {
                return (
                  n ||
                    console.warn(
                      "StyleSheet: illegal rule: \n\n" +
                        e +
                        "\n\nSee https://stackoverflow.com/q/20007992 for more info"
                    ),
                  -1
                );
              }
            } else {
              var s = this._tags[t];
              this._tags.push(this.makeStyleTag(this._name, e, s));
            }
            return this._rulesCount++;
          }),
          (r.replaceRule = function (e, t) {
            if (this._optimizeForSpeed || "undefined" == typeof window) {
              var r =
                "undefined" != typeof window
                  ? this.getSheet()
                  : this._serverSheet;
              if (
                (t.trim() || (t = this._deletedRulePlaceholder), !r.cssRules[e])
              )
                return e;
              r.deleteRule(e);
              try {
                r.insertRule(t, e);
              } catch (s) {
                n ||
                  console.warn(
                    "StyleSheet: illegal rule: \n\n" +
                      t +
                      "\n\nSee https://stackoverflow.com/q/20007992 for more info"
                  ),
                  r.insertRule(this._deletedRulePlaceholder, e);
              }
            } else {
              var s = this._tags[e];
              d(s, "old rule at index `" + e + "` not found"),
                (s.textContent = t);
            }
            return e;
          }),
          (r.deleteRule = function (e) {
            if ("undefined" == typeof window)
              return void this._serverSheet.deleteRule(e);
            if (this._optimizeForSpeed) this.replaceRule(e, "");
            else {
              var t = this._tags[e];
              d(t, "rule at index `" + e + "` not found"),
                t.parentNode.removeChild(t),
                (this._tags[e] = null);
            }
          }),
          (r.flush = function () {
            (this._injected = !1),
              (this._rulesCount = 0),
              "undefined" != typeof window
                ? (this._tags.forEach(function (e) {
                    return e && e.parentNode.removeChild(e);
                  }),
                  (this._tags = []))
                : (this._serverSheet.cssRules = []);
          }),
          (r.cssRules = function () {
            var e = this;
            return "undefined" == typeof window
              ? this._serverSheet.cssRules
              : this._tags.reduce(function (t, r) {
                  return (
                    r
                      ? (t = t.concat(
                          Array.prototype.map.call(
                            e.getSheetForTag(r).cssRules,
                            function (t) {
                              return t.cssText === e._deletedRulePlaceholder
                                ? null
                                : t;
                            }
                          )
                        ))
                      : t.push(null),
                    t
                  );
                }, []);
          }),
          (r.makeStyleTag = function (e, t, r) {
            t &&
              d(l(t), "makeStyleTag accepts only strings as second parameter");
            var s = document.createElement("style");
            this._nonce && s.setAttribute("nonce", this._nonce),
              (s.type = "text/css"),
              s.setAttribute("data-" + e, ""),
              t && s.appendChild(document.createTextNode(t));
            var a = document.head || document.getElementsByTagName("head")[0];
            return r ? a.insertBefore(s, r) : a.appendChild(s), s;
          }),
          (t = [
            {
              key: "length",
              get: function () {
                return this._rulesCount;
              },
            },
          ]),
          (function (e, t) {
            for (var r = 0; r < t.length; r++) {
              var s = t[r];
              (s.enumerable = s.enumerable || !1),
                (s.configurable = !0),
                "value" in s && (s.writable = !0),
                Object.defineProperty(e, s.key, s);
            }
          })(e.prototype, t),
          e
        );
      })();
    function d(e, t) {
      if (!e) throw Error("StyleSheet: " + t + ".");
    }
    var c = function (e) {
        for (var t = 5381, r = e.length; r; ) t = (33 * t) ^ e.charCodeAt(--r);
        return t >>> 0;
      },
      u = {};
    function h(e, t) {
      if (!t) return "jsx-" + e;
      var r = String(t),
        s = e + r;
      return u[s] || (u[s] = "jsx-" + c(e + "-" + r)), u[s];
    }
    function p(e, t) {
      "undefined" == typeof window && (t = t.replace(/\/style/gi, "\\/style"));
      var r = e + t;
      return (
        u[r] || (u[r] = t.replace(/__jsx-style-dynamic-selector/g, e)), u[r]
      );
    }
    var m = (function () {
        function e(e) {
          var t = void 0 === e ? {} : e,
            r = t.styleSheet,
            s = void 0 === r ? null : r,
            a = t.optimizeForSpeed,
            i = void 0 !== a && a;
          (this._sheet =
            s || new o({ name: "styled-jsx", optimizeForSpeed: i })),
            this._sheet.inject(),
            s &&
              "boolean" == typeof i &&
              (this._sheet.setOptimizeForSpeed(i),
              (this._optimizeForSpeed = this._sheet.isOptimizeForSpeed())),
            (this._fromServer = void 0),
            (this._indices = {}),
            (this._instancesCounts = {});
        }
        var t = e.prototype;
        return (
          (t.add = function (e) {
            var t = this;
            void 0 === this._optimizeForSpeed &&
              ((this._optimizeForSpeed = Array.isArray(e.children)),
              this._sheet.setOptimizeForSpeed(this._optimizeForSpeed),
              (this._optimizeForSpeed = this._sheet.isOptimizeForSpeed())),
              "undefined" == typeof window ||
                this._fromServer ||
                ((this._fromServer = this.selectFromServer()),
                (this._instancesCounts = Object.keys(this._fromServer).reduce(
                  function (e, t) {
                    return (e[t] = 0), e;
                  },
                  {}
                )));
            var r = this.getIdAndRules(e),
              s = r.styleId,
              a = r.rules;
            if (s in this._instancesCounts) {
              this._instancesCounts[s] += 1;
              return;
            }
            var i = a
              .map(function (e) {
                return t._sheet.insertRule(e);
              })
              .filter(function (e) {
                return -1 !== e;
              });
            (this._indices[s] = i), (this._instancesCounts[s] = 1);
          }),
          (t.remove = function (e) {
            var t = this,
              r = this.getIdAndRules(e).styleId;
            if (
              ((function (e, t) {
                if (!e) throw Error("StyleSheetRegistry: " + t + ".");
              })(r in this._instancesCounts, "styleId: `" + r + "` not found"),
              (this._instancesCounts[r] -= 1),
              this._instancesCounts[r] < 1)
            ) {
              var s = this._fromServer && this._fromServer[r];
              s
                ? (s.parentNode.removeChild(s), delete this._fromServer[r])
                : (this._indices[r].forEach(function (e) {
                    return t._sheet.deleteRule(e);
                  }),
                  delete this._indices[r]),
                delete this._instancesCounts[r];
            }
          }),
          (t.update = function (e, t) {
            this.add(t), this.remove(e);
          }),
          (t.flush = function () {
            this._sheet.flush(),
              this._sheet.inject(),
              (this._fromServer = void 0),
              (this._indices = {}),
              (this._instancesCounts = {});
          }),
          (t.cssRules = function () {
            var e = this,
              t = this._fromServer
                ? Object.keys(this._fromServer).map(function (t) {
                    return [t, e._fromServer[t]];
                  })
                : [],
              r = this._sheet.cssRules();
            return t.concat(
              Object.keys(this._indices)
                .map(function (t) {
                  return [
                    t,
                    e._indices[t]
                      .map(function (e) {
                        return r[e].cssText;
                      })
                      .join(e._optimizeForSpeed ? "" : "\n"),
                  ];
                })
                .filter(function (e) {
                  return !!e[1];
                })
            );
          }),
          (t.styles = function (e) {
            var t, r;
            return (
              (t = this.cssRules()),
              void 0 === (r = e) && (r = {}),
              t.map(function (e) {
                var t = e[0],
                  s = e[1];
                return i.default.createElement("style", {
                  id: "__" + t,
                  key: "__" + t,
                  nonce: r.nonce ? r.nonce : void 0,
                  dangerouslySetInnerHTML: { __html: s },
                });
              })
            );
          }),
          (t.getIdAndRules = function (e) {
            var t = e.children,
              r = e.dynamic,
              s = e.id;
            if (r) {
              var a = h(s, r);
              return {
                styleId: a,
                rules: Array.isArray(t)
                  ? t.map(function (e) {
                      return p(a, e);
                    })
                  : [p(a, t)],
              };
            }
            return { styleId: h(s), rules: Array.isArray(t) ? t : [t] };
          }),
          (t.selectFromServer = function () {
            return Array.prototype.slice
              .call(document.querySelectorAll('[id^="__jsx-"]'))
              .reduce(function (e, t) {
                return (e[t.id.slice(2)] = t), e;
              }, {});
          }),
          e
        );
      })(),
      f = a.createContext(null);
    function x() {
      return new m();
    }
    function g() {
      return a.useContext(f);
    }
    f.displayName = "StyleSheetContext";
    var v = i.default.useInsertionEffect || i.default.useLayoutEffect,
      y = "undefined" != typeof window ? x() : void 0;
    function j(e) {
      var t = y || g();
      return (
        t &&
          ("undefined" == typeof window
            ? t.add(e)
            : v(
                function () {
                  return (
                    t.add(e),
                    function () {
                      t.remove(e);
                    }
                  );
                },
                [e.id, String(e.dynamic)]
              )),
        null
      );
    }
    (j.dynamic = function (e) {
      return e
        .map(function (e) {
          return h(e[0], e[1]);
        })
        .join(" ");
    }),
      (r.StyleRegistry = function (e) {
        var t = e.registry,
          r = e.children,
          s = a.useContext(f),
          n = a.useState(function () {
            return s || t || x();
          })[0];
        return i.default.createElement(f.Provider, { value: n }, r);
      }),
      (r.createStyleRegistry = x),
      (r.style = j),
      (r.useStyleRegistry = g);
  },
  37902,
  (e, t, r) => {
    t.exports = e.r(98547).style;
  },
  12127,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(37902),
      s = e.i(71645),
      a = e.i(18566),
      i = e.i(46932),
      n = e.i(88653),
      l = e.i(3114),
      o = e.i(71676),
      d = e.i(26181),
      c = e.i(92199);
    let u = [
        { key: "contact", label: "Contact", icon: (0, t.jsx)(c.FiUser, {}) },
        {
          key: "company",
          label: "Company",
          icon: (0, t.jsx)(c.FiBriefcase, {}),
        },
        {
          key: "dataset",
          label: "Dataset",
          icon: (0, t.jsx)(c.FiDatabase, {}),
        },
        {
          key: "delivery",
          label: "Delivery",
          icon: (0, t.jsx)(c.FiSliders, {}),
        },
        {
          key: "review",
          label: "Review",
          icon: (0, t.jsx)(c.FiCheckCircle, {}),
        },
      ],
      h = {
        name: "",
        email: "",
        phone: "",
        whatsapp: "",
        company: "",
        website: "",
        country: "",
        category: "",
        region: "",
        volume: "",
        filters: "",
        deadline: "",
        format: "CSV",
        budget: "",
        agree: !1,
        plan: "",
        price: "",
      },
      p = {
        starter: "Starter",
        growth: "Growth",
        pro: "Pro",
        scale: "Scale",
        business: "Business",
        enterprise: "Enterprise",
        enterprise_plus: "Enterprise+",
      },
      m = {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.28 } },
        exit: { opacity: 0, y: -12, transition: { duration: 0.2 } },
      };
    function f() {
      let e = (0, a.useSearchParams)(),
        [f, x] = (0, s.useState)(0),
        [y, j] = (0, s.useState)(h),
        [b, S] = (0, s.useState)(!1),
        [_, N] = (0, s.useState)(null);
      (0, s.useEffect)(() => {
        if (!e) return;
        let t = e.get("industry") || "",
          r = e.get("leadType") || "",
          s = e.get("quantity") || "",
          a = e.get("budget") || "",
          i = e.get("plan") || "",
          n = e.get("price") || "",
          l = e.get("intent") || "",
          { region: o, category: d } = (function (e = "") {
            if (!e) return { region: "", category: "" };
            let [t, r] = e.split(":");
            return {
              region: (t || "").replaceAll(",", ", ").trim(),
              category: (r || "").trim(),
            };
          })(t);
        j((e) => ({
          ...e,
          category: d || r || e.category,
          region: o || e.region,
          volume: s ? `${s}` : e.volume,
          budget: a || e.budget,
          plan: i || e.plan,
          price: n ? String(n) : e.price,
        })),
          "question" === l ? x(0) : (t || r || s || a || i) && x(2);
      }, []);
      let w = u[f],
        C = (e) => j((t) => ({ ...t, ...e })),
        k = (0, s.useMemo)(() => {
          switch (w.key) {
            case "contact":
              return y.name.trim() && /\S+@\S+\.\S+/.test(y.email);
            case "company":
              return y.company.trim() && y.country.trim();
            case "dataset":
              return y.category.trim() && y.region.trim() && y.volume.trim();
            case "delivery":
              return y.format && y.budget.trim();
            case "review":
              return y.agree;
            default:
              return !0;
          }
        }, [w.key, y]);
      async function F() {
        if (k) {
          S(!0), N(null);
          try {
            let e = await fetch("/api/order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(y),
              }),
              t = (e.headers.get("content-type") || "").includes(
                "application/json"
              )
                ? await e.json()
                : { error: (await e.text()).slice(0, 300) };
            if (e.ok && t.ok)
              N({ ok: !0, message: "Request sent. We’ll reply shortly." }),
                j(h),
                x(0);
            else throw Error(t?.error || `HTTP ${e.status}`);
          } catch (e) {
            N({ ok: !1, message: e.message || "Failed to send." });
          } finally {
            S(!1);
          }
        }
      }
      let R = !!y.plan,
        z = p[y.plan] || "",
        T = y.price ? `$${y.price}` : "";
      return (0, t.jsxs)("main", {
        className:
          "jsx-d9fa1a2574ee410e min-h-screen bg-[var(--bg)] text-[var(--text)]",
        children: [
          (0, t.jsx)(l.default, {}),
          (0, t.jsxs)("div", {
            className: "jsx-d9fa1a2574ee410e lg:grid lg:grid-cols-[240px_1fr]",
            children: [
              (0, t.jsx)(o.default, {}),
              (0, t.jsxs)("div", {
                className: "jsx-d9fa1a2574ee410e w-full",
                children: [
                  (0, t.jsx)("section", {
                    className:
                      "jsx-d9fa1a2574ee410e max-w-7xl mx-auto px-6 md:px-10 pt-8 md:pt-10 pb-6",
                    children: (0, t.jsxs)("div", {
                      className:
                        "jsx-d9fa1a2574ee410e rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8",
                      children: [
                        R &&
                          (0, t.jsxs)("div", {
                            className:
                              "jsx-d9fa1a2574ee410e mb-4 flex items-center gap-2 text-sm",
                            children: [
                              (0, t.jsxs)("span", {
                                className:
                                  "jsx-d9fa1a2574ee410e inline-flex items-center gap-2 rounded-full border border-[color:var(--divider)] bg-[color:var(--chip-bg)] px-3 py-1",
                                children: [
                                  (0, t.jsx)(c.FiPackage, {
                                    className: "opacity-80",
                                  }),
                                  "Selected: ",
                                  (0, t.jsx)("strong", {
                                    className:
                                      "jsx-d9fa1a2574ee410e font-semibold",
                                    children: z,
                                  }),
                                  T &&
                                    (0, t.jsxs)("span", {
                                      className:
                                        "jsx-d9fa1a2574ee410e text-[color:var(--muted)]",
                                      children: ["(", T, ")"],
                                    }),
                                ],
                              }),
                              (0, t.jsx)("button", {
                                onClick: () => C({ plan: "", price: "" }),
                                className:
                                  "jsx-d9fa1a2574ee410e text-xs underline decoration-dotted opacity-80 hover:opacity-100",
                                children: "clear",
                              }),
                            ],
                          }),
                        (0, t.jsxs)("div", {
                          className: "jsx-d9fa1a2574ee410e relative",
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "jsx-d9fa1a2574ee410e absolute left-0 right-0 top-5 h-[2px] bg-white/5",
                            }),
                            (0, t.jsx)("ol", {
                              className:
                                "jsx-d9fa1a2574ee410e relative z-10 grid grid-cols-5 gap-3",
                              children: u.map((e, r) => {
                                let s = r === f,
                                  a = r < f;
                                return (0, t.jsxs)(
                                  "li",
                                  {
                                    className:
                                      "jsx-d9fa1a2574ee410e flex flex-col items-center",
                                    children: [
                                      (0, t.jsx)("button", {
                                        onClick: () => (a ? x(r) : null),
                                        "aria-current": s ? "step" : void 0,
                                        className: `jsx-d9fa1a2574ee410e flex items-center justify-center w-10 h-10 rounded-full border transition
                            ${
                              s
                                ? "border-teal-400 text-teal-300"
                                : a
                                ? "border-teal-500/60 bg-teal-500/10 text-teal-200"
                                : "border-white/10 text-[color:var(--muted)]"
                            }`,
                                        children: e.icon,
                                      }),
                                      (0, t.jsx)("span", {
                                        className: `jsx-d9fa1a2574ee410e mt-2 text-xs ${
                                          s
                                            ? "text-teal-300"
                                            : "text-[color:var(--muted)]"
                                        }`,
                                        children: e.label,
                                      }),
                                    ],
                                  },
                                  e.key
                                );
                              }),
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className:
                            "jsx-d9fa1a2574ee410e mt-8 rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--panel)] p-6",
                          children: [
                            (0, t.jsx)(n.AnimatePresence, {
                              mode: "wait",
                              children: (0, t.jsxs)(
                                i.motion.div,
                                {
                                  ...m,
                                  children: [
                                    "contact" === w.key &&
                                      (0, t.jsxs)("div", {
                                        className:
                                          "jsx-d9fa1a2574ee410e grid md:grid-cols-2 gap-4",
                                        children: [
                                          (0, t.jsx)(g, {
                                            label: "Full Name *",
                                            children: (0, t.jsx)("input", {
                                              value: y.name,
                                              onChange: (e) =>
                                                C({ name: e.target.value }),
                                              placeholder: "Your name",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Email *",
                                            children: (0, t.jsx)("input", {
                                              value: y.email,
                                              onChange: (e) =>
                                                C({ email: e.target.value }),
                                              placeholder: "you@company.com",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Phone",
                                            children: (0, t.jsx)("input", {
                                              value: y.phone,
                                              onChange: (e) =>
                                                C({ phone: e.target.value }),
                                              placeholder: "+60 111 290 7182",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "WhatsApp",
                                            children: (0, t.jsx)("input", {
                                              value: y.whatsapp,
                                              onChange: (e) =>
                                                C({ whatsapp: e.target.value }),
                                              placeholder: "+60 111 290 7182",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                        ],
                                      }),
                                    "company" === w.key &&
                                      (0, t.jsxs)("div", {
                                        className:
                                          "jsx-d9fa1a2574ee410e grid md:grid-cols-3 gap-4",
                                        children: [
                                          (0, t.jsx)(g, {
                                            label: "Company *",
                                            children: (0, t.jsx)("input", {
                                              value: y.company,
                                              onChange: (e) =>
                                                C({ company: e.target.value }),
                                              placeholder: "PixelLeads",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Website",
                                            children: (0, t.jsx)("input", {
                                              value: y.website,
                                              onChange: (e) =>
                                                C({ website: e.target.value }),
                                              placeholder:
                                                "https://pixelleads.store",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Country *",
                                            children: (0, t.jsx)("input", {
                                              value: y.country,
                                              onChange: (e) =>
                                                C({ country: e.target.value }),
                                              placeholder: "Malaysia",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                        ],
                                      }),
                                    "dataset" === w.key &&
                                      (0, t.jsxs)("div", {
                                        className:
                                          "jsx-d9fa1a2574ee410e grid md:grid-cols-3 gap-4",
                                        children: [
                                          (0, t.jsx)(g, {
                                            label: "Category *",
                                            children: (0, t.jsx)("input", {
                                              value: y.category,
                                              onChange: (e) =>
                                                C({ category: e.target.value }),
                                              placeholder:
                                                "e.g., B2B emails, E-commerce sellers",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Target Region *",
                                            children: (0, t.jsx)("input", {
                                              value: y.region,
                                              onChange: (e) =>
                                                C({ region: e.target.value }),
                                              placeholder:
                                                "e.g., Malaysia + SG",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Desired Volume *",
                                            children: (0, t.jsx)("input", {
                                              value: y.volume,
                                              onChange: (e) =>
                                                C({ volume: e.target.value }),
                                              placeholder: "e.g., 50k records",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Filters / Criteria",
                                            children: (0, t.jsx)("textarea", {
                                              value: y.filters,
                                              onChange: (e) =>
                                                C({ filters: e.target.value }),
                                              placeholder:
                                                "Titles, industries, revenue, tech stack, etc.",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp min-h-[110px]",
                                            }),
                                          }),
                                        ],
                                      }),
                                    "delivery" === w.key &&
                                      (0, t.jsxs)("div", {
                                        className:
                                          "jsx-d9fa1a2574ee410e grid md:grid-cols-3 gap-4",
                                        children: [
                                          (0, t.jsx)(g, {
                                            label: "Deadline (target)",
                                            children: (0, t.jsx)("input", {
                                              type: "date",
                                              value: y.deadline,
                                              onChange: (e) =>
                                                C({ deadline: e.target.value }),
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Format",
                                            children: (0, t.jsxs)("select", {
                                              value: y.format,
                                              onChange: (e) =>
                                                C({ format: e.target.value }),
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                              children: [
                                                (0, t.jsx)("option", {
                                                  className:
                                                    "jsx-d9fa1a2574ee410e",
                                                  children: "CSV",
                                                }),
                                                (0, t.jsx)("option", {
                                                  className:
                                                    "jsx-d9fa1a2574ee410e",
                                                  children: "XLSX",
                                                }),
                                                (0, t.jsx)("option", {
                                                  className:
                                                    "jsx-d9fa1a2574ee410e",
                                                  children: "Google Sheet",
                                                }),
                                                (0, t.jsx)("option", {
                                                  className:
                                                    "jsx-d9fa1a2574ee410e",
                                                  children: "JSON",
                                                }),
                                              ],
                                            }),
                                          }),
                                          (0, t.jsx)(g, {
                                            label: "Budget (USD) *",
                                            children: (0, t.jsx)("input", {
                                              value: y.budget,
                                              onChange: (e) =>
                                                C({ budget: e.target.value }),
                                              placeholder: "e.g., 300–800",
                                              className:
                                                "jsx-d9fa1a2574ee410e inp",
                                            }),
                                          }),
                                        ],
                                      }),
                                    "review" === w.key &&
                                      (0, t.jsxs)("div", {
                                        className:
                                          "jsx-d9fa1a2574ee410e space-y-4",
                                        children: [
                                          R &&
                                            (0, t.jsxs)("div", {
                                              className:
                                                "jsx-d9fa1a2574ee410e rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-4",
                                              children: [
                                                (0, t.jsx)("div", {
                                                  className:
                                                    "jsx-d9fa1a2574ee410e text-sm text-[color:var(--muted)] mb-1",
                                                  children: "Package",
                                                }),
                                                (0, t.jsxs)("div", {
                                                  className:
                                                    "jsx-d9fa1a2574ee410e text-sm",
                                                  children: [
                                                    z,
                                                    " ",
                                                    T &&
                                                      (0, t.jsxs)("span", {
                                                        className:
                                                          "jsx-d9fa1a2574ee410e",
                                                        children: ["— ", T],
                                                      }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          (0, t.jsx)(v, {
                                            title: "Contact",
                                            lines: [
                                              y.name || "—",
                                              y.email || "—",
                                              y.phone || "—",
                                              y.whatsapp || "—",
                                            ],
                                          }),
                                          (0, t.jsx)(v, {
                                            title: "Company",
                                            lines: [
                                              y.company || "—",
                                              y.website || "—",
                                              y.country || "—",
                                            ],
                                          }),
                                          (0, t.jsx)(v, {
                                            title: "Dataset",
                                            lines: [
                                              `Category: ${y.category || "—"}`,
                                              `Region: ${y.region || "—"}`,
                                              `Volume: ${y.volume || "—"}`,
                                              `Filters: ${y.filters || "—"}`,
                                            ],
                                          }),
                                          (0, t.jsx)(v, {
                                            title: "Delivery",
                                            lines: [
                                              `Deadline: ${y.deadline || "—"}`,
                                              `Format: ${y.format || "—"}`,
                                              `Budget: ${y.budget || "—"}`,
                                            ],
                                          }),
                                          (0, t.jsxs)("label", {
                                            className:
                                              "jsx-d9fa1a2574ee410e flex items-start gap-3 text-sm",
                                            children: [
                                              (0, t.jsx)("input", {
                                                type: "checkbox",
                                                checked: y.agree,
                                                onChange: (e) =>
                                                  C({
                                                    agree: e.target.checked,
                                                  }),
                                                className:
                                                  "jsx-d9fa1a2574ee410e mt-1 h-4 w-4 rounded border-[color:var(--card-border)] bg-[color:var(--card-bg)]",
                                              }),
                                              (0, t.jsx)("span", {
                                                className:
                                                  "jsx-d9fa1a2574ee410e",
                                                children:
                                                  "I confirm these details are correct and agree to be contacted about this order.",
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                  ],
                                },
                                w.key
                              ),
                            }),
                            (0, t.jsxs)("div", {
                              className:
                                "jsx-d9fa1a2574ee410e mt-6 flex items-center justify-between",
                              children: [
                                (0, t.jsxs)("button", {
                                  onClick: () => x((e) => Math.max(e - 1, 0)),
                                  disabled: 0 === f,
                                  className:
                                    "jsx-d9fa1a2574ee410e btn-secondary disabled:opacity-50",
                                  children: [
                                    (0, t.jsx)(c.FiArrowLeft, {}),
                                    " Back",
                                  ],
                                }),
                                "review" !== w.key
                                  ? (0, t.jsxs)("button", {
                                      onClick: () =>
                                        x((e) => Math.min(e + 1, u.length - 1)),
                                      disabled: !k,
                                      className:
                                        "jsx-d9fa1a2574ee410e btn-primary disabled:opacity-50",
                                      children: [
                                        "Next ",
                                        (0, t.jsx)(c.FiArrowRight, {}),
                                      ],
                                    })
                                  : (0, t.jsx)("button", {
                                      onClick: F,
                                      disabled: !k || b,
                                      className:
                                        "jsx-d9fa1a2574ee410e btn-primary disabled:opacity-50",
                                      children: b
                                        ? "Sending..."
                                        : (0, t.jsxs)(t.Fragment, {
                                            children: [
                                              "Submit Order ",
                                              (0, t.jsx)(c.FiSend, {}),
                                            ],
                                          }),
                                    }),
                              ],
                            }),
                            _ &&
                              (0, t.jsx)("div", {
                                className: `jsx-d9fa1a2574ee410e mt-4 rounded-xl border p-3 text-sm ${
                                  _.ok
                                    ? "border-teal-500/40 bg-teal-500/10"
                                    : "border-rose-500/40 bg-rose-500/10"
                                }`,
                                children: _.message,
                              }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, t.jsx)("div", { className: "jsx-d9fa1a2574ee410e h-6" }),
                ],
              }),
            ],
          }),
          (0, t.jsx)(d.default, {}),
          (0, t.jsx)(r.default, {
            id: "d9fa1a2574ee410e",
            children:
              ".inp{background:var(--card-bg);border:1px solid var(--card-border);border-radius:.75rem;outline:none;width:100%;padding:.7rem .9rem}.inp:focus{border-color:#2dd4bf99;box-shadow:0 0 0 3px #2dd4bf1f}.btn-primary{color:#0b0f19;background:#072F1F;border-radius:.75rem;align-items:center;gap:.5rem;padding:.7rem 1rem;font-weight:600;display:inline-flex}.btn-primary:hover{background:#2dd4bf}.btn-secondary{border:1px solid var(--card-border);background:var(--card-bg);color:var(--text);border-radius:.75rem;align-items:center;gap:.5rem;padding:.7rem 1rem;font-weight:600;display:inline-flex}.btn-secondary:hover{border-color:#2dd4bf80}",
          }),
        ],
      });
    }
    function x() {
      return (0, t.jsx)(s.Suspense, {
        fallback: (0, t.jsx)("div", {
          className: "p-8",
          children: "Loading order…",
        }),
        children: (0, t.jsx)(f, {}),
      });
    }
    function g({ label: e, children: r }) {
      return (0, t.jsxs)("label", {
        className: "flex flex-col gap-2",
        children: [
          (0, t.jsx)("span", {
            className: "text-sm text-[color:var(--muted)]",
            children: e,
          }),
          r,
        ],
      });
    }
    function v({ title: e, lines: r }) {
      return (0, t.jsxs)("div", {
        className:
          "rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-4",
        children: [
          (0, t.jsx)("div", {
            className: "text-sm text-[color:var(--muted)] mb-1",
            children: e,
          }),
          (0, t.jsx)("ul", {
            className: "text-sm space-y-1",
            children: r.map((e, r) => (0, t.jsx)("li", { children: e }, r)),
          }),
        ],
      });
    }
    e.s(["default", () => x]);
  },
]);
