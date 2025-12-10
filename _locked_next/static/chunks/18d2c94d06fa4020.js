(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  33525,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let n = (e) => {};
  },
  98183,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      assign: function () {
        return l;
      },
      searchParamsToUrlQuery: function () {
        return a;
      },
      urlQueryToSearchParams: function () {
        return s;
      },
    };
    for (var i in n) Object.defineProperty(r, i, { enumerable: !0, get: n[i] });
    function a(e) {
      let t = {};
      for (let [r, n] of e.entries()) {
        let e = t[r];
        void 0 === e
          ? (t[r] = n)
          : Array.isArray(e)
          ? e.push(n)
          : (t[r] = [e, n]);
      }
      return t;
    }
    function o(e) {
      return "string" == typeof e
        ? e
        : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e
        ? ""
        : String(e);
    }
    function s(e) {
      let t = new URLSearchParams();
      for (let [r, n] of Object.entries(e))
        if (Array.isArray(n)) for (let e of n) t.append(r, o(e));
        else t.set(r, o(n));
      return t;
    }
    function l(e, ...t) {
      for (let r of t) {
        for (let t of r.keys()) e.delete(t);
        for (let [t, n] of r.entries()) e.append(t, n);
      }
      return e;
    }
  },
  95057,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      formatUrl: function () {
        return s;
      },
      formatWithValidation: function () {
        return u;
      },
      urlObjectKeys: function () {
        return l;
      },
    };
    for (var i in n) Object.defineProperty(r, i, { enumerable: !0, get: n[i] });
    let a = e.r(90809)._(e.r(98183)),
      o = /https?|ftp|gopher|file/;
    function s(e) {
      let { auth: t, hostname: r } = e,
        n = e.protocol || "",
        i = e.pathname || "",
        s = e.hash || "",
        l = e.query || "",
        u = !1;
      (t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : ""),
        e.host
          ? (u = t + e.host)
          : r &&
            ((u = t + (~r.indexOf(":") ? `[${r}]` : r)),
            e.port && (u += ":" + e.port)),
        l && "object" == typeof l && (l = String(a.urlQueryToSearchParams(l)));
      let c = e.search || (l && `?${l}`) || "";
      return (
        n && !n.endsWith(":") && (n += ":"),
        e.slashes || ((!n || o.test(n)) && !1 !== u)
          ? ((u = "//" + (u || "")), i && "/" !== i[0] && (i = "/" + i))
          : u || (u = ""),
        s && "#" !== s[0] && (s = "#" + s),
        c && "?" !== c[0] && (c = "?" + c),
        (i = i.replace(/[?#]/g, encodeURIComponent)),
        (c = c.replace("#", "%23")),
        `${n}${u}${i}${c}${s}`
      );
    }
    let l = [
      "auth",
      "hash",
      "host",
      "hostname",
      "href",
      "path",
      "pathname",
      "port",
      "protocol",
      "query",
      "search",
      "slashes",
    ];
    function u(e) {
      return s(e);
    }
  },
  18581,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function () {
          return i;
        },
      });
    let n = e.r(71645);
    function i(e, t) {
      let r = (0, n.useRef)(null),
        i = (0, n.useRef)(null);
      return (0, n.useCallback)(
        (n) => {
          if (null === n) {
            let e = r.current;
            e && ((r.current = null), e());
            let t = i.current;
            t && ((i.current = null), t());
          } else e && (r.current = a(e, n)), t && (i.current = a(t, n));
        },
        [e, t]
      );
    }
    function a(e, t) {
      if ("function" != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null;
          }
        );
      {
        let r = e(t);
        return "function" == typeof r ? r : () => e(null);
      }
    }
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  18967,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      DecodeError: function () {
        return b;
      },
      MiddlewareNotFoundError: function () {
        return j;
      },
      MissingStaticPage: function () {
        return v;
      },
      NormalizeError: function () {
        return x;
      },
      PageNotFoundError: function () {
        return y;
      },
      SP: function () {
        return m;
      },
      ST: function () {
        return g;
      },
      WEB_VITALS: function () {
        return a;
      },
      execOnce: function () {
        return o;
      },
      getDisplayName: function () {
        return d;
      },
      getLocationOrigin: function () {
        return u;
      },
      getURL: function () {
        return c;
      },
      isAbsoluteUrl: function () {
        return l;
      },
      isResSent: function () {
        return f;
      },
      loadGetInitialProps: function () {
        return h;
      },
      normalizeRepeatedSlashes: function () {
        return p;
      },
      stringifyError: function () {
        return w;
      },
    };
    for (var i in n) Object.defineProperty(r, i, { enumerable: !0, get: n[i] });
    let a = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
    function o(e) {
      let t,
        r = !1;
      return (...n) => (r || ((r = !0), (t = e(...n))), t);
    }
    let s = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
      l = (e) => s.test(e);
    function u() {
      let { protocol: e, hostname: t, port: r } = window.location;
      return `${e}//${t}${r ? ":" + r : ""}`;
    }
    function c() {
      let { href: e } = window.location,
        t = u();
      return e.substring(t.length);
    }
    function d(e) {
      return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
    }
    function f(e) {
      return e.finished || e.headersSent;
    }
    function p(e) {
      let t = e.split("?");
      return (
        t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") +
        (t[1] ? `?${t.slice(1).join("?")}` : "")
      );
    }
    async function h(e, t) {
      let r = t.res || (t.ctx && t.ctx.res);
      if (!e.getInitialProps)
        return t.ctx && t.Component
          ? { pageProps: await h(t.Component, t.ctx) }
          : {};
      let n = await e.getInitialProps(t);
      if (r && f(r)) return n;
      if (!n)
        throw Object.defineProperty(
          Error(
            `"${d(
              e
            )}.getInitialProps()" should resolve to an object. But found "${n}" instead.`
          ),
          "__NEXT_ERROR_CODE",
          { value: "E394", enumerable: !1, configurable: !0 }
        );
      return n;
    }
    let m = "undefined" != typeof performance,
      g =
        m &&
        ["mark", "measure", "getEntriesByName"].every(
          (e) => "function" == typeof performance[e]
        );
    class b extends Error {}
    class x extends Error {}
    class y extends Error {
      constructor(e) {
        super(),
          (this.code = "ENOENT"),
          (this.name = "PageNotFoundError"),
          (this.message = `Cannot find module for page: ${e}`);
      }
    }
    class v extends Error {
      constructor(e, t) {
        super(),
          (this.message = `Failed to load static file for page: ${e} ${t}`);
      }
    }
    class j extends Error {
      constructor() {
        super(),
          (this.code = "ENOENT"),
          (this.message = "Cannot find the middleware module");
      }
    }
    function w(e) {
      return JSON.stringify({ message: e.message, stack: e.stack });
    }
  },
  73668,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function () {
          return a;
        },
      });
    let n = e.r(18967),
      i = e.r(52817);
    function a(e) {
      if (!(0, n.isAbsoluteUrl)(e)) return !0;
      try {
        let t = (0, n.getLocationOrigin)(),
          r = new URL(e, t);
        return r.origin === t && (0, i.hasBasePath)(r.pathname);
      } catch (e) {
        return !1;
      }
    }
  },
  84508,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "errorOnce", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let n = (e) => {};
  },
  22016,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return b;
      },
      useLinkStatus: function () {
        return y;
      },
    };
    for (var i in n) Object.defineProperty(r, i, { enumerable: !0, get: n[i] });
    let a = e.r(90809),
      o = e.r(43476),
      s = a._(e.r(71645)),
      l = e.r(95057),
      u = e.r(8372),
      c = e.r(18581),
      d = e.r(18967),
      f = e.r(5550);
    e.r(33525);
    let p = e.r(91949),
      h = e.r(73668),
      m = e.r(65165);
    function g(e) {
      return "string" == typeof e ? e : (0, l.formatUrl)(e);
    }
    function b(t) {
      var r;
      let n,
        i,
        a,
        [l, b] = (0, s.useOptimistic)(p.IDLE_LINK_STATUS),
        y = (0, s.useRef)(null),
        {
          href: v,
          as: j,
          children: w,
          prefetch: _ = null,
          passHref: P,
          replace: O,
          shallow: C,
          scroll: E,
          onClick: N,
          onMouseEnter: S,
          onTouchStart: M,
          legacyBehavior: k = !1,
          onNavigate: R,
          ref: T,
          unstable_dynamicOnHover: A,
          ...I
        } = t;
      (n = w),
        k &&
          ("string" == typeof n || "number" == typeof n) &&
          (n = (0, o.jsx)("a", { children: n }));
      let z = s.default.useContext(u.AppRouterContext),
        L = !1 !== _,
        $ =
          !1 !== _
            ? null === (r = _) || "auto" === r
              ? m.FetchStrategy.PPR
              : m.FetchStrategy.Full
            : m.FetchStrategy.PPR,
        { href: D, as: U } = s.default.useMemo(() => {
          let e = g(v);
          return { href: e, as: j ? g(j) : e };
        }, [v, j]);
      if (k) {
        if (n?.$$typeof === Symbol.for("react.lazy"))
          throw Object.defineProperty(
            Error(
              "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."
            ),
            "__NEXT_ERROR_CODE",
            { value: "E863", enumerable: !1, configurable: !0 }
          );
        i = s.default.Children.only(n);
      }
      let F = k ? i && "object" == typeof i && i.ref : T,
        B = s.default.useCallback(
          (e) => (
            null !== z &&
              (y.current = (0, p.mountLinkInstance)(e, D, z, $, L, b)),
            () => {
              y.current &&
                ((0, p.unmountLinkForCurrentNavigation)(y.current),
                (y.current = null)),
                (0, p.unmountPrefetchableInstance)(e);
            }
          ),
          [L, D, z, $, b]
        ),
        W = {
          ref: (0, c.useMergedRef)(B, F),
          onClick(t) {
            k || "function" != typeof N || N(t),
              k &&
                i.props &&
                "function" == typeof i.props.onClick &&
                i.props.onClick(t),
              !z ||
                t.defaultPrevented ||
                (function (t, r, n, i, a, o, l) {
                  if ("undefined" != typeof window) {
                    let u,
                      { nodeName: c } = t.currentTarget;
                    if (
                      ("A" === c.toUpperCase() &&
                        (((u = t.currentTarget.getAttribute("target")) &&
                          "_self" !== u) ||
                          t.metaKey ||
                          t.ctrlKey ||
                          t.shiftKey ||
                          t.altKey ||
                          (t.nativeEvent && 2 === t.nativeEvent.which))) ||
                      t.currentTarget.hasAttribute("download")
                    )
                      return;
                    if (!(0, h.isLocalURL)(r)) {
                      a && (t.preventDefault(), location.replace(r));
                      return;
                    }
                    if ((t.preventDefault(), l)) {
                      let e = !1;
                      if (
                        (l({
                          preventDefault: () => {
                            e = !0;
                          },
                        }),
                        e)
                      )
                        return;
                    }
                    let { dispatchNavigateAction: d } = e.r(99781);
                    s.default.startTransition(() => {
                      d(n || r, a ? "replace" : "push", o ?? !0, i.current);
                    });
                  }
                })(t, D, U, y, O, E, R);
          },
          onMouseEnter(e) {
            k || "function" != typeof S || S(e),
              k &&
                i.props &&
                "function" == typeof i.props.onMouseEnter &&
                i.props.onMouseEnter(e),
              z && L && (0, p.onNavigationIntent)(e.currentTarget, !0 === A);
          },
          onTouchStart: function (e) {
            k || "function" != typeof M || M(e),
              k &&
                i.props &&
                "function" == typeof i.props.onTouchStart &&
                i.props.onTouchStart(e),
              z && L && (0, p.onNavigationIntent)(e.currentTarget, !0 === A);
          },
        };
      return (
        (0, d.isAbsoluteUrl)(U)
          ? (W.href = U)
          : (k && !P && ("a" !== i.type || "href" in i.props)) ||
            (W.href = (0, f.addBasePath)(U)),
        (a = k
          ? s.default.cloneElement(i, W)
          : (0, o.jsx)("a", { ...I, ...W, children: n })),
        (0, o.jsx)(x.Provider, { value: l, children: a })
      );
    }
    e.r(84508);
    let x = (0, s.createContext)(p.IDLE_LINK_STATUS),
      y = () => (0, s.useContext)(x);
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  88143,
  (e, t, r) => {
    "use strict";
    function n({
      widthInt: e,
      heightInt: t,
      blurWidth: r,
      blurHeight: n,
      blurDataURL: i,
      objectFit: a,
    }) {
      let o = r ? 40 * r : e,
        s = n ? 40 * n : t,
        l = o && s ? `viewBox='0 0 ${o} ${s}'` : "";
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${l}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${
        l
          ? "none"
          : "contain" === a
          ? "xMidYMid"
          : "cover" === a
          ? "xMidYMid slice"
          : "none"
      }' style='filter: url(%23b);' href='${i}'/%3E%3C/svg%3E`;
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
  },
  87690,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      VALID_LOADERS: function () {
        return a;
      },
      imageConfigDefault: function () {
        return o;
      },
    };
    for (var i in n) Object.defineProperty(r, i, { enumerable: !0, get: n[i] });
    let a = ["default", "imgix", "cloudinary", "akamai", "custom"],
      o = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        path: "/_next/image",
        loader: "default",
        loaderFile: "",
        domains: [],
        disableStaticImages: !1,
        minimumCacheTTL: 14400,
        formats: ["image/webp"],
        maximumRedirects: 3,
        dangerouslyAllowLocalIP: !1,
        dangerouslyAllowSVG: !1,
        contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
        contentDispositionType: "attachment",
        localPatterns: void 0,
        remotePatterns: [],
        qualities: [75],
        unoptimized: !1,
      };
  },
  8927,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function () {
          return l;
        },
      }),
      e.r(33525);
    let n = e.r(88143),
      i = e.r(87690),
      a = ["-moz-initial", "fill", "none", "scale-down", void 0];
    function o(e) {
      return void 0 !== e.default;
    }
    function s(e) {
      return void 0 === e
        ? e
        : "number" == typeof e
        ? Number.isFinite(e)
          ? e
          : NaN
        : "string" == typeof e && /^[0-9]+$/.test(e)
        ? parseInt(e, 10)
        : NaN;
    }
    function l(
      {
        src: e,
        sizes: t,
        unoptimized: r = !1,
        priority: l = !1,
        preload: u = !1,
        loading: c,
        className: d,
        quality: f,
        width: p,
        height: h,
        fill: m = !1,
        style: g,
        overrideSrc: b,
        onLoad: x,
        onLoadingComplete: y,
        placeholder: v = "empty",
        blurDataURL: j,
        fetchPriority: w,
        decoding: _ = "async",
        layout: P,
        objectFit: O,
        objectPosition: C,
        lazyBoundary: E,
        lazyRoot: N,
        ...S
      },
      M
    ) {
      var k;
      let R,
        T,
        A,
        { imgConf: I, showAltText: z, blurComplete: L, defaultLoader: $ } = M,
        D = I || i.imageConfigDefault;
      if ("allSizes" in D) R = D;
      else {
        let e = [...D.deviceSizes, ...D.imageSizes].sort((e, t) => e - t),
          t = D.deviceSizes.sort((e, t) => e - t),
          r = D.qualities?.sort((e, t) => e - t);
        R = { ...D, allSizes: e, deviceSizes: t, qualities: r };
      }
      if (void 0 === $)
        throw Object.defineProperty(
          Error(
            "images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"
          ),
          "__NEXT_ERROR_CODE",
          { value: "E163", enumerable: !1, configurable: !0 }
        );
      let U = S.loader || $;
      delete S.loader, delete S.srcSet;
      let F = "__next_img_default" in U;
      if (F) {
        if ("custom" === R.loader)
          throw Object.defineProperty(
            Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),
            "__NEXT_ERROR_CODE",
            { value: "E252", enumerable: !1, configurable: !0 }
          );
      } else {
        let e = U;
        U = (t) => {
          let { config: r, ...n } = t;
          return e(n);
        };
      }
      if (P) {
        "fill" === P && (m = !0);
        let e = {
          intrinsic: { maxWidth: "100%", height: "auto" },
          responsive: { width: "100%", height: "auto" },
        }[P];
        e && (g = { ...g, ...e });
        let r = { responsive: "100vw", fill: "100vw" }[P];
        r && !t && (t = r);
      }
      let B = "",
        W = s(p),
        q = s(h);
      if ((k = e) && "object" == typeof k && (o(k) || void 0 !== k.src)) {
        let t = o(e) ? e.default : e;
        if (!t.src)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(
                t
              )}`
            ),
            "__NEXT_ERROR_CODE",
            { value: "E460", enumerable: !1, configurable: !0 }
          );
        if (!t.height || !t.width)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(
                t
              )}`
            ),
            "__NEXT_ERROR_CODE",
            { value: "E48", enumerable: !1, configurable: !0 }
          );
        if (
          ((T = t.blurWidth),
          (A = t.blurHeight),
          (j = j || t.blurDataURL),
          (B = t.src),
          !m)
        )
          if (W || q) {
            if (W && !q) {
              let e = W / t.width;
              q = Math.round(t.height * e);
            } else if (!W && q) {
              let e = q / t.height;
              W = Math.round(t.width * e);
            }
          } else (W = t.width), (q = t.height);
      }
      let V = !l && !u && ("lazy" === c || void 0 === c);
      (!(e = "string" == typeof e ? e : B) ||
        e.startsWith("data:") ||
        e.startsWith("blob:")) &&
        ((r = !0), (V = !1)),
        R.unoptimized && (r = !0),
        F &&
          !R.dangerouslyAllowSVG &&
          e.split("?", 1)[0].endsWith(".svg") &&
          (r = !0);
      let G = s(f),
        H = Object.assign(
          m
            ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: O,
                objectPosition: C,
              }
            : {},
          z ? {} : { color: "transparent" },
          g
        ),
        K =
          L || "empty" === v
            ? null
            : "blur" === v
            ? `url("data:image/svg+xml;charset=utf-8,${(0, n.getImageBlurSvg)({
                widthInt: W,
                heightInt: q,
                blurWidth: T,
                blurHeight: A,
                blurDataURL: j || "",
                objectFit: H.objectFit,
              })}")`
            : `url("${v}")`,
        X = a.includes(H.objectFit)
          ? "fill" === H.objectFit
            ? "100% 100%"
            : "cover"
          : H.objectFit,
        Q = K
          ? {
              backgroundSize: X,
              backgroundPosition: H.objectPosition || "50% 50%",
              backgroundRepeat: "no-repeat",
              backgroundImage: K,
            }
          : {},
        Z = (function ({
          config: e,
          src: t,
          unoptimized: r,
          width: n,
          quality: i,
          sizes: a,
          loader: o,
        }) {
          if (r) return { src: t, srcSet: void 0, sizes: void 0 };
          let { widths: s, kind: l } = (function (
              { deviceSizes: e, allSizes: t },
              r,
              n
            ) {
              if (n) {
                let r = /(^|\s)(1?\d?\d)vw/g,
                  i = [];
                for (let e; (e = r.exec(n)); ) i.push(parseInt(e[2]));
                if (i.length) {
                  let r = 0.01 * Math.min(...i);
                  return { widths: t.filter((t) => t >= e[0] * r), kind: "w" };
                }
                return { widths: t, kind: "w" };
              }
              return "number" != typeof r
                ? { widths: e, kind: "w" }
                : {
                    widths: [
                      ...new Set(
                        [r, 2 * r].map(
                          (e) => t.find((t) => t >= e) || t[t.length - 1]
                        )
                      ),
                    ],
                    kind: "x",
                  };
            })(e, n, a),
            u = s.length - 1;
          return {
            sizes: a || "w" !== l ? a : "100vw",
            srcSet: s
              .map(
                (r, n) =>
                  `${o({ config: e, src: t, quality: i, width: r })} ${
                    "w" === l ? r : n + 1
                  }${l}`
              )
              .join(", "),
            src: o({ config: e, src: t, quality: i, width: s[u] }),
          };
        })({
          config: R,
          src: e,
          unoptimized: r,
          width: W,
          quality: G,
          sizes: t,
          loader: U,
        }),
        J = V ? "lazy" : c;
      return {
        props: {
          ...S,
          loading: J,
          fetchPriority: w,
          width: W,
          height: q,
          decoding: _,
          className: d,
          style: { ...H, ...Q },
          sizes: Z.sizes,
          srcSet: Z.srcSet,
          src: b || Z.src,
        },
        meta: { unoptimized: r, preload: u || l, placeholder: v, fill: m },
      };
    }
  },
  98879,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return s;
        },
      });
    let n = e.r(71645),
      i = "undefined" == typeof window,
      a = i ? () => {} : n.useLayoutEffect,
      o = i ? () => {} : n.useEffect;
    function s(e) {
      let { headManager: t, reduceComponentsToState: r } = e;
      function s() {
        if (t && t.mountedInstances) {
          let e = n.Children.toArray(
            Array.from(t.mountedInstances).filter(Boolean)
          );
          t.updateHead(r(e));
        }
      }
      return (
        i && (t?.mountedInstances?.add(e.children), s()),
        a(
          () => (
            t?.mountedInstances?.add(e.children),
            () => {
              t?.mountedInstances?.delete(e.children);
            }
          )
        ),
        a(
          () => (
            t && (t._pendingUpdate = s),
            () => {
              t && (t._pendingUpdate = s);
            }
          )
        ),
        o(
          () => (
            t &&
              t._pendingUpdate &&
              (t._pendingUpdate(), (t._pendingUpdate = null)),
            () => {
              t &&
                t._pendingUpdate &&
                (t._pendingUpdate(), (t._pendingUpdate = null));
            }
          )
        ),
        null
      );
    }
  },
  25633,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return m;
      },
      defaultHead: function () {
        return d;
      },
    };
    for (var i in n) Object.defineProperty(r, i, { enumerable: !0, get: n[i] });
    let a = e.r(55682),
      o = e.r(90809),
      s = e.r(43476),
      l = o._(e.r(71645)),
      u = a._(e.r(98879)),
      c = e.r(42732);
    function d() {
      return [
        (0, s.jsx)("meta", { charSet: "utf-8" }, "charset"),
        (0, s.jsx)(
          "meta",
          { name: "viewport", content: "width=device-width" },
          "viewport"
        ),
      ];
    }
    function f(e, t) {
      return "string" == typeof t || "number" == typeof t
        ? e
        : t.type === l.default.Fragment
        ? e.concat(
            l.default.Children.toArray(t.props.children).reduce(
              (e, t) =>
                "string" == typeof t || "number" == typeof t ? e : e.concat(t),
              []
            )
          )
        : e.concat(t);
    }
    e.r(33525);
    let p = ["name", "httpEquiv", "charSet", "itemProp"];
    function h(e) {
      let t, r, n, i;
      return e
        .reduce(f, [])
        .reverse()
        .concat(d().reverse())
        .filter(
          ((t = new Set()),
          (r = new Set()),
          (n = new Set()),
          (i = {}),
          (e) => {
            let a = !0,
              o = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
              o = !0;
              let r = e.key.slice(e.key.indexOf("$") + 1);
              t.has(r) ? (a = !1) : t.add(r);
            }
            switch (e.type) {
              case "title":
              case "base":
                r.has(e.type) ? (a = !1) : r.add(e.type);
                break;
              case "meta":
                for (let t = 0, r = p.length; t < r; t++) {
                  let r = p[t];
                  if (e.props.hasOwnProperty(r))
                    if ("charSet" === r) n.has(r) ? (a = !1) : n.add(r);
                    else {
                      let t = e.props[r],
                        n = i[r] || new Set();
                      ("name" !== r || !o) && n.has(t)
                        ? (a = !1)
                        : (n.add(t), (i[r] = n));
                    }
                }
            }
            return a;
          })
        )
        .reverse()
        .map((e, t) => {
          let r = e.key || t;
          return l.default.cloneElement(e, { key: r });
        });
    }
    let m = function ({ children: e }) {
      let t = (0, l.useContext)(c.HeadManagerContext);
      return (0, s.jsx)(u.default, {
        reduceComponentsToState: h,
        headManager: t,
        children: e,
      });
    };
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  18556,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function () {
          return a;
        },
      });
    let n = e.r(55682)._(e.r(71645)),
      i = e.r(87690),
      a = n.default.createContext(i.imageConfigDefault);
  },
  65856,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
    let n = e.r(55682)._(e.r(71645)).default.createContext(null);
  },
  70965,
  (e, t, r) => {
    "use strict";
    function n(e, t) {
      let r = e || 75;
      return t?.qualities?.length
        ? t.qualities.reduce(
            (e, t) => (Math.abs(t - r) < Math.abs(e - r) ? t : e),
            0
          )
        : r;
    }
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "findClosestQuality", {
        enumerable: !0,
        get: function () {
          return n;
        },
      });
  },
  1948,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function () {
          return a;
        },
      });
    let n = e.r(70965);
    function i({ config: e, src: t, width: r, quality: i }) {
      if (
        t.startsWith("/") &&
        t.includes("?") &&
        e.localPatterns?.length === 1 &&
        "**" === e.localPatterns[0].pathname &&
        "" === e.localPatterns[0].search
      )
        throw Object.defineProperty(
          Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),
          "__NEXT_ERROR_CODE",
          { value: "E871", enumerable: !1, configurable: !0 }
        );
      let a = (0, n.findClosestQuality)(i, e);
      return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${a}${
        (t.startsWith("/_next/static/media/"), "")
      }`;
    }
    i.__next_img_default = !0;
    let a = i;
  },
  85437,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 }),
      Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function () {
          return v;
        },
      });
    let n = e.r(55682),
      i = e.r(90809),
      a = e.r(43476),
      o = i._(e.r(71645)),
      s = n._(e.r(74080)),
      l = n._(e.r(25633)),
      u = e.r(8927),
      c = e.r(87690),
      d = e.r(18556);
    e.r(33525);
    let f = e.r(65856),
      p = n._(e.r(1948)),
      h = e.r(18581),
      m = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: "/_next/image",
        loader: "default",
        dangerouslyAllowSVG: !1,
        unoptimized: !1,
      };
    function g(e, t, r, n, i, a, o) {
      let s = e?.src;
      e &&
        e["data-loaded-src"] !== s &&
        ((e["data-loaded-src"] = s),
        ("decode" in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (("empty" !== t && i(!0), r?.current)) {
                let t = new Event("load");
                Object.defineProperty(t, "target", { writable: !1, value: e });
                let n = !1,
                  i = !1;
                r.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => n,
                  isPropagationStopped: () => i,
                  persist: () => {},
                  preventDefault: () => {
                    (n = !0), t.preventDefault();
                  },
                  stopPropagation: () => {
                    (i = !0), t.stopPropagation();
                  },
                });
              }
              n?.current && n.current(e);
            }
          }));
    }
    function b(e) {
      return o.use ? { fetchPriority: e } : { fetchpriority: e };
    }
    "undefined" == typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let x = (0, o.forwardRef)(
      (
        {
          src: e,
          srcSet: t,
          sizes: r,
          height: n,
          width: i,
          decoding: s,
          className: l,
          style: u,
          fetchPriority: c,
          placeholder: d,
          loading: f,
          unoptimized: p,
          fill: m,
          onLoadRef: x,
          onLoadingCompleteRef: y,
          setBlurComplete: v,
          setShowAltText: j,
          sizesInput: w,
          onLoad: _,
          onError: P,
          ...O
        },
        C
      ) => {
        let E = (0, o.useCallback)(
            (e) => {
              e && (P && (e.src = e.src), e.complete && g(e, d, x, y, v, p, w));
            },
            [e, d, x, y, v, P, p, w]
          ),
          N = (0, h.useMergedRef)(C, E);
        return (0, a.jsx)("img", {
          ...O,
          ...b(c),
          loading: f,
          width: i,
          height: n,
          decoding: s,
          "data-nimg": m ? "fill" : "1",
          className: l,
          style: u,
          sizes: r,
          srcSet: t,
          src: e,
          ref: N,
          onLoad: (e) => {
            g(e.currentTarget, d, x, y, v, p, w);
          },
          onError: (e) => {
            j(!0), "empty" !== d && v(!0), P && P(e);
          },
        });
      }
    );
    function y({ isAppRouter: e, imgAttributes: t }) {
      let r = {
        as: "image",
        imageSrcSet: t.srcSet,
        imageSizes: t.sizes,
        crossOrigin: t.crossOrigin,
        referrerPolicy: t.referrerPolicy,
        ...b(t.fetchPriority),
      };
      return e && s.default.preload
        ? (s.default.preload(t.src, r), null)
        : (0, a.jsx)(l.default, {
            children: (0, a.jsx)(
              "link",
              { rel: "preload", href: t.srcSet ? void 0 : t.src, ...r },
              "__nimg-" + t.src + t.srcSet + t.sizes
            ),
          });
    }
    let v = (0, o.forwardRef)((e, t) => {
      let r = (0, o.useContext)(f.RouterContext),
        n = (0, o.useContext)(d.ImageConfigContext),
        i = (0, o.useMemo)(() => {
          let e = m || n || c.imageConfigDefault,
            t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
            r = e.deviceSizes.sort((e, t) => e - t),
            i = e.qualities?.sort((e, t) => e - t);
          return {
            ...e,
            allSizes: t,
            deviceSizes: r,
            qualities: i,
            localPatterns:
              "undefined" == typeof window ? n?.localPatterns : e.localPatterns,
          };
        }, [n]),
        { onLoad: s, onLoadingComplete: l } = e,
        h = (0, o.useRef)(s);
      (0, o.useEffect)(() => {
        h.current = s;
      }, [s]);
      let g = (0, o.useRef)(l);
      (0, o.useEffect)(() => {
        g.current = l;
      }, [l]);
      let [b, v] = (0, o.useState)(!1),
        [j, w] = (0, o.useState)(!1),
        { props: _, meta: P } = (0, u.getImgProps)(e, {
          defaultLoader: p.default,
          imgConf: i,
          blurComplete: b,
          showAltText: j,
        });
      return (0, a.jsxs)(a.Fragment, {
        children: [
          (0, a.jsx)(x, {
            ..._,
            unoptimized: P.unoptimized,
            placeholder: P.placeholder,
            fill: P.fill,
            onLoadRef: h,
            onLoadingCompleteRef: g,
            setBlurComplete: v,
            setShowAltText: w,
            sizesInput: e.sizes,
            ref: t,
          }),
          P.preload
            ? (0, a.jsx)(y, { isAppRouter: !r, imgAttributes: _ })
            : null,
        ],
      });
    });
    ("function" == typeof r.default ||
      ("object" == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, "__esModule", { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default));
  },
  94909,
  (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", { value: !0 });
    var n = {
      default: function () {
        return c;
      },
      getImageProps: function () {
        return u;
      },
    };
    for (var i in n) Object.defineProperty(r, i, { enumerable: !0, get: n[i] });
    let a = e.r(55682),
      o = e.r(8927),
      s = e.r(85437),
      l = a._(e.r(1948));
    function u(e) {
      let { props: t } = (0, o.getImgProps)(e, {
        defaultLoader: l.default,
        imgConf: {
          deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
          imageSizes: [32, 48, 64, 96, 128, 256, 384],
          qualities: [75],
          path: "/_next/image",
          loader: "default",
          dangerouslyAllowSVG: !1,
          unoptimized: !1,
        },
      });
      for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
      return { props: t };
    }
    let c = s.Image;
  },
  57688,
  (e, t, r) => {
    t.exports = e.r(94909);
  },
  3114,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(22016),
      n = e.i(57688),
      i = e.i(46932),
      a = e.i(86933),
      o = e.i(88653);
    function s({
      isDark: e,
      onToggle: r,
      size: n = 36,
      border: a = 2,
      ariaLabel: s = "Toggle theme",
      className: c = "",
    }) {
      let d = "#072F1F",
        f = n - 2 * a;
      return (0, t.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": e,
        "aria-label": s,
        onClick: r,
        className: `relative inline-flex items-center justify-center rounded-full
                  transition-shadow focus:outline-none
                  hover:shadow-[0_0_0_6px_rgba(20,184,166,0.12)]
                  ${c}`,
        style: {
          width: n,
          height: n,
          boxSizing: "border-box",
          border: `${a}px solid ${d}`,
          background: e ? "#0d1220" : "#ffffff",
        },
        children: [
          (0, t.jsx)(
            i.motion.span,
            {
              className: "absolute inset-0 rounded-full pointer-events-none",
              initial: { scale: 0.9, opacity: 0 },
              animate: { scale: 1, opacity: 0.08 },
              transition: { duration: 0.35, ease: "easeOut" },
              style: { background: d },
            },
            String(e)
          ),
          (0, t.jsx)("div", {
            className: "relative",
            style: { width: f, height: f },
            children: (0, t.jsx)(o.AnimatePresence, {
              mode: "wait",
              initial: !1,
              children: e
                ? (0, t.jsx)(
                    i.motion.div,
                    {
                      initial: { rotate: -90, scale: 0.6, opacity: 0 },
                      animate: { rotate: 0, scale: 1, opacity: 1 },
                      exit: { rotate: 90, scale: 0.6, opacity: 0 },
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 26,
                      },
                      className:
                        "w-full h-full flex items-center justify-center",
                      children: (0, t.jsx)(u, {
                        className: "w-[60%] h-[60%] text-white/95",
                      }),
                    },
                    "moon"
                  )
                : (0, t.jsx)(
                    i.motion.div,
                    {
                      initial: { rotate: 90, scale: 0.6, opacity: 0 },
                      animate: { rotate: 0, scale: 1, opacity: 1 },
                      exit: { rotate: -90, scale: 0.6, opacity: 0 },
                      transition: {
                        type: "spring",
                        stiffness: 400,
                        damping: 26,
                      },
                      className:
                        "w-full h-full flex items-center justify-center",
                      children: (0, t.jsx)(l, {
                        className: "w-[68%] h-[68%] text-yellow-500",
                      }),
                    },
                    "sun"
                  ),
            }),
          }),
        ],
      });
    }
    function l({ className: e = "" }) {
      return (0, t.jsxs)("svg", {
        viewBox: "0 0 24 24",
        className: e,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        "aria-hidden": "true",
        children: [
          (0, t.jsx)("circle", { cx: "12", cy: "12", r: "4.5" }),
          (0, t.jsx)("path", {
            d: "M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M18.01 18.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M18.01 5.99l1.77-1.77",
          }),
        ],
      });
    }
    function u({ className: e = "" }) {
      return (0, t.jsx)("svg", {
        viewBox: "0 0 24 24",
        className: e,
        fill: "currentColor",
        "aria-hidden": "true",
        children: (0, t.jsx)("path", {
          d: "M21 12.5c0 4.694-3.806 8.5-8.5 8.5A8.5 8.5 0 0 1 7.2 4.51a.6.6 0 0 1 .87-.69 7.2 7.2 0 0 0 9.1 9.1.6.6 0 0 1 .69.88A8.44 8.44 0 0 1 21 12.5Z",
        }),
      });
    }
    function c() {
      let { theme: e, toggleTheme: o } = (0, a.useTheme)(),
        l = "dark" === e;
      return (0, t.jsx)(i.motion.header, {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut" },
        className:
          "sticky top-0 z-[200] bg-[color:var(--nav-bg)] supports-[backdrop-filter]:bg-[color:var(--nav-bg-blur)] backdrop-blur",
        children: (0, t.jsxs)("div", {
          className: "relative",
          children: [
            (0, t.jsx)("div", {
              className:
                "hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2",
              children: (0, t.jsx)(r.default, {
                href: "/",
                className: "flex items-center",
                "aria-label": "PixelLeads — Home",
                children: (0, t.jsx)(n.default, {
                  src: "/assets/img/logo-pixelleads-transparent.png",
                  alt: "PixelLeads Logo",
                  width: 250,
                  height: 52,
                  priority: !0,
                  draggable: !1,
                  className: "object-contain select-none max-w-[280px] h-auto ",
                }),
              }),
            }),
            (0, t.jsxs)("div", {
              className:
                "mx-auto max-w-8xl px-4 md:px-6 lg:ml-[240px] py-4 flex items-center justify-between",
              children: [
                (0, t.jsx)(r.default, {
                  href: "/",
                  className: "flex items-center lg:hidden",
                  "aria-label": "PixelLeads — Home",
                  children: (0, t.jsx)(n.default, {
                    src: "/assets/img/logo-pixelleads-transparent.png",
                    alt: "PixelLeads Logo",
                    width: 160,
                    height: 58,
                    priority: !0,
                    draggable: !1,
                    className:
                      "object-contain select-none w-[160px] sm:w-[200px] md:w-[250px]    /* responsive widths */ h-auto dark:brightness-[4.18] dark:contrast-[1.06] dark:saturate-125   dark:drop-shadow-[0_0_8px_rgba(20,184,166,0.25)]",
                  }),
                }),
                (0, t.jsxs)("div", {
                  className: "ml-auto flex items-center gap-4",
                  children: [
                    (0, t.jsx)(s, {
                      isDark: l,
                      onToggle: o,
                      size: 36,
                      border: 2,
                      ariaLabel: l
                        ? "Switch to light mode"
                        : "Switch to dark mode",
                    }),
                    (0, t.jsxs)("a", {
                      href: "#contact",
                      className:
                        "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold   bg-teal-500 text-neutral-900   hover:bg-teal-400 hover:shadow-[0_8px_30px_rgba(45,212,191,0.35)]   active:translate-y-[1px] transition",
                      children: [
                        (0, t.jsx)("span", { children: "Contact" }),
                        (0, t.jsx)("svg", {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          className:
                            "group-hover:translate-x-1 transition-transform",
                          children: (0, t.jsx)("path", {
                            d: "M5 12h14M13 5l7 7-7 7",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      });
    }
    e.s(["default", () => c], 3114);
  },
  71676,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(22016),
      n = e.i(18566),
      i = e.i(46932);
    let a = [
      ["About", "/about"],
      ["Pricing", "/pricing"],
      ["Datasets", "/datasets"],
      ["Order", "/order"],
      ["Contact", "/contact"],
      ["Login", "/login"],
    ];
    function o() {
      let e = (0, n.usePathname)();
      return (0, t.jsx)("aside", {
        className: "hidden lg:block sticky top-16 h-[calc(100vh-64px)]",
        children: (0, t.jsxs)(i.motion.nav, {
          initial: { opacity: 0, x: -12 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.4, ease: "easeOut" },
          className:
            "w-[240px] px-5 py-6 overflow-auto bg-[color:var(--panel)]",
          children: [
            (0, t.jsx)("div", {
              className:
                "text-sm font-semibold px-10 text-[color:var(--muted)] mb-3",
              children: "Navigation",
            }),
            (0, t.jsx)("ul", {
              className: "space-y-1",
              children: a.map(([n, i]) => {
                let a = e === i;
                return (0, t.jsx)(
                  "li",
                  {
                    children: (0, t.jsx)(r.default, {
                      href: i,
                      className: `block rounded-lg px-10 py-2 text-[18px] transition
                    ${
                      a
                        ? "bg-teal-600/15 text-teal-400"
                        : "text-[color:var(--text)]/85 hover:bg-[color:var(--chip-bg)] hover:text-[color:var(--text)]"
                    }`,
                      children: n,
                    }),
                  },
                  i
                );
              }),
            }),
          ],
        }),
      });
    }
    e.s(["default", () => o]);
  },
  26181,
  (e) => {
    "use strict";
    var t = e.i(43476),
      r = e.i(22016),
      n = e.i(46932);
    let i = {
      initial: { opacity: 0, y: 12 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: !0, amount: 0.15 },
      transition: { duration: 0.5, ease: "easeOut" },
    };
    function a() {
      let e = new Date().getFullYear();
      return (0, t.jsxs)(t.Fragment, {
        children: [
          (0, t.jsx)(n.motion.footer, {
            ...i,
            className: "max-w-[1400px] mx-auto mb-24",
            children: (0, t.jsx)("div", {
              className:
                "rounded-[32px] bg-gradient-to-br from-[#072F1F] to-[#0b1511] text-[#eafbee] shadow-[0_-6px_44px_0_rgba(46,204,113,0.13)] border border-teal-100/10 overflow-hidden",
              children: (0, t.jsxs)("div", {
                className: "px-[4vw] py-9",
                children: [
                  (0, t.jsxs)("div", {
                    className:
                      "flex flex-col md:flex-row items-start justify-between gap-6",
                    children: [
                      (0, t.jsxs)("div", {
                        className: "flex items-center gap-4 min-w-[210px]",
                        children: [
                          (0, t.jsx)("div", {
                            className:
                              "bg-white/85 rounded-[14px] border-2 border-[#eafbee] shadow-[0_5px_24px_rgba(41,214,139,0.12),0_1.5px_6px_rgba(0,0,0,0.11)] p-2",
                            children: (0, t.jsx)("div", {
                              className:
                                "w-12 h-12 rounded-lg grid place-items-center text-[#072f1f] font-extrabold",
                              children: "P",
                            }),
                          }),
                          (0, t.jsxs)("div", {
                            children: [
                              (0, t.jsx)("div", {
                                className:
                                  "text-white font-extrabold text-[1.36rem] mb-[2px] tracking-wide",
                                children: "Pixelleads",
                              }),
                              (0, t.jsx)("div", {
                                className:
                                  "text-[#b7ffe1] font-semibold tracking-wider text-[0.97rem] opacity-90",
                                children:
                                  "Malaysia’s Fastest Dataset Delivery Platform",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, t.jsx)("nav", {
                        className:
                          "flex flex-wrap justify-center gap-4 md:gap-5 text-[1.04rem] font-semibold",
                        children: [
                          ["About", "/about"],
                          ["Pricing", "/pricing"],
                          ["Datasets", "/datasets"],
                          ["Custom Order", "/order"],
                          ["FAQ", "/faq"],
                          ["Privacy", "/privacy"],
                          ["Terms", "/terms"],
                          ["Refund", "/refund"],
                          ["Contact", "/contact"],
                        ].map(([e, n]) =>
                          (0, t.jsx)(
                            r.default,
                            {
                              href: n,
                              className:
                                "px-2 py-1 rounded-lg text-[#eafbee] hover:bg-[#23d68c33] hover:text-[#072f1f] transition",
                              children: e,
                            },
                            e
                          )
                        ),
                      }),
                      (0, t.jsxs)("div", {
                        className: "flex items-center gap-3 min-w-[120px]",
                        children: [
                          (0, t.jsx)("a", {
                            href: "https://linkedin.com/company/pixelleads",
                            title: "LinkedIn",
                            target: "_blank",
                            className:
                              "bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] transition-transform hover:-rotate-6 hover:scale-110",
                            children: (0, t.jsx)("svg", {
                              width: "20",
                              height: "20",
                              viewBox: "0 0 24 24",
                              fill: "#072f1f",
                              "aria-hidden": "true",
                              children: (0, t.jsx)("path", {
                                d: "M4.98 3.5a2.5 2.5 0 1 0 0 5.001 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3zM14.5 9c-2.042 0-3.5 1.29-3.5 3.68V21h4v-6.46c0-1.16.56-2.34 1.88-2.34 1.28 0 1.62 1 1.62 2.44V21h4v-6.9C22.5 10.86 20.7 9 18.2 9c-1.48 0-2.5.64-3.1 1.47V9h-0.6Z",
                              }),
                            }),
                          }),
                          (0, t.jsx)("a", {
                            href: "https://wa.me/+601112907182?text=Hi, I'm looking for leads. Are you available?",
                            title: "WhatsApp",
                            target: "_blank",
                            className:
                              "bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] transition-transform hover:-rotate-6 hover:scale-110",
                            children: (0, t.jsxs)("svg", {
                              width: "20",
                              height: "20",
                              viewBox: "0 0 24 24",
                              fill: "#072f1f",
                              "aria-hidden": "true",
                              children: [
                                (0, t.jsx)("path", {
                                  d: "M.057 24l1.687-6.163A11.867 11.867 0 0 1 0 11.944C0 5.355 5.373 0 12 0s12 5.355 12 11.944C24 18.533 18.627 24 12 24c-2.054 0-3.977-.508-5.663-1.402L.057 24zM6.6 20.013c1.6.95 3.3 1.437 5.4 1.437 5.6 0 10.2-4.46 10.2-9.93 0-5.47-4.6-9.93-10.2-9.93-5.6 0-10.2 4.46-10.2 9.93 0 2.03.63 3.92 1.8 5.5l-.9 3.28 3.9-.29z",
                                }),
                                (0, t.jsx)("path", {
                                  d: "M17.5 14.1c-.2-.1-1.2-.6-1.4-.7-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8.9-.1.1-.3.1-.5 0-1-.5-1.8-1.1-2.5-2-.2-.3-.3-.4-.1-.6.1-.1.2-.3.3-.4.1-.1.1-.2.2-.3.1-.1.1-.2 0-.3l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.3 0-.5.2-.2.2-.7.7-.7 1.7 0 1 .7 2 1 2.4.2.3 1.4 2.2 3.4 3 .5.2.9.3 1.2.4.5.1 1 .1 1.3.1.4 0 1.2-.5 1.3-1 .2-.5.2-1 .2-1.1 0-.1-.1-.2-.3-.3z",
                                  fill: "#072f1f",
                                }),
                              ],
                            }),
                          }),
                          (0, t.jsx)("a", {
                            href: "mailto:support@pixelleads.store",
                            title: "Email",
                            className:
                              "bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] transition-transform hover:-rotate-6 hover:scale-110",
                            children: (0, t.jsxs)("svg", {
                              width: "20",
                              height: "20",
                              viewBox: "0 0 24 24",
                              fill: "#072f1f",
                              "aria-hidden": "true",
                              children: [
                                (0, t.jsx)("path", {
                                  d: "M2 6h20v12H2z",
                                  fill: "none",
                                  stroke: "#072f1f",
                                  strokeWidth: "2",
                                }),
                                (0, t.jsx)("path", {
                                  d: "M2 6l10 7L22 6",
                                  fill: "none",
                                  stroke: "#072f1f",
                                  strokeWidth: "2",
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, t.jsxs)("div", {
                    className: "text-center text-[#b1d9c3] tracking-wide mt-6",
                    children: [
                      "© ",
                      e,
                      " ",
                      (0, t.jsx)("span", {
                        className: "font-bold text-[#eafbee]",
                        children: "Pixelleads.store",
                      }),
                      " ",
                      "— Malaysia | All rights reserved.",
                    ],
                  }),
                ],
              }),
            }),
          }),
          (0, t.jsx)(n.motion.nav, {
            ...i,
            className:
              "fixed md:hidden bottom-[calc(env(safe-area-inset-bottom)+16px)] z-[9999] inset-x-0 px-2",
            children: (0, t.jsx)("div", {
              className: "mx-auto w-full max-w-[560px]",
              children: (0, t.jsx)("div", {
                className:
                  "box-border w-full max-w-[calc(100vw-16px)]   bg-white text-black rounded-full   shadow-[0_6px_32px_rgba(46,204,113,0.10),0_1.5px_4px_rgba(0,0,0,0.13)]   px-3 py-2.5",
                children: (0, t.jsx)("div", {
                  className:
                    "flex items-center justify-center gap-2 sm:gap-3   overflow-x-auto whitespace-nowrap scroll-smooth   [-ms-overflow-style:none] [scrollbar-width:none]   [&::-webkit-scrollbar]:hidden",
                  children: [
                    ["About", "/about"],
                    ["Pricing", "/pricing"],
                    ["Datasets", "/datasets"],
                    ["Order", "/order"],
                    ["Contact", "/contact"],
                    ["Login", "/login"],
                  ].map(([e, n]) =>
                    (0, t.jsx)(
                      r.default,
                      {
                        href: n,
                        className:
                          "text-[13px] sm:text-[15px] font-semibold   px-2 py-1.5 rounded-md   hover:bg-[#b7ffe1] hover:shadow-[0_6px_30px_#1de9b699] transition",
                        "aria-label": e,
                        children: e,
                      },
                      e
                    )
                  ),
                }),
              }),
            }),
          }),
        ],
      });
    }
    e.s(["default", () => a]);
  },
]);
