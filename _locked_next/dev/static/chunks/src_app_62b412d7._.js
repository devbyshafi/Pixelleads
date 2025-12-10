(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  typeof document === "object" ? document.currentScript : undefined,
  "[project]/src/app/components/CircleThemeButton.jsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => CircleThemeButton]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)"
      );
    ("use client");
    function CircleThemeButton({
      isDark,
      onToggle,
      size = 36,
      border = 2,
      ariaLabel = "Toggle theme",
      className = "",
    }) {
      const teal = "#072F1F";
      const inner = size - border * 2; // content box
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "button",
        {
          type: "button",
          role: "switch",
          "aria-checked": isDark,
          "aria-label": ariaLabel,
          onClick: onToggle,
          className: `relative inline-flex items-center justify-center rounded-full
                  transition-shadow focus:outline-none
                  hover:shadow-[0_0_0_6px_rgba(20,184,166,0.12)]
                  ${className}`,
          style: {
            width: size,
            height: size,
            boxSizing: "border-box",
            border: `${border}px solid ${teal}`,
            background: isDark ? "#0d1220" : "#ffffff",
          },
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "motion"
              ].span,
              {
                className: "absolute inset-0 rounded-full pointer-events-none",
                initial: {
                  scale: 0.9,
                  opacity: 0.0,
                },
                animate: {
                  scale: 1,
                  opacity: 0.08,
                },
                transition: {
                  duration: 0.35,
                  ease: "easeOut",
                },
                style: {
                  background: teal,
                },
              },
              String(isDark),
              false,
              {
                fileName: "[project]/src/app/components/CircleThemeButton.jsx",
                lineNumber: 36,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "relative",
                style: {
                  width: inner,
                  height: inner,
                },
                children: /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "AnimatePresence"
                  ],
                  {
                    mode: "wait",
                    initial: false,
                    children: isDark
                      ? /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "motion"
                          ].div,
                          {
                            initial: {
                              rotate: -90,
                              scale: 0.6,
                              opacity: 0,
                            },
                            animate: {
                              rotate: 0,
                              scale: 1,
                              opacity: 1,
                            },
                            exit: {
                              rotate: 90,
                              scale: 0.6,
                              opacity: 0,
                            },
                            transition: {
                              type: "spring",
                              stiffness: 400,
                              damping: 26,
                            },
                            className:
                              "w-full h-full flex items-center justify-center",
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              MoonIcon,
                              {
                                className: "w-[60%] h-[60%] text-white/95",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/src/app/components/CircleThemeButton.jsx",
                                lineNumber: 60,
                                columnNumber: 15,
                              },
                              this
                            ),
                          },
                          "moon",
                          false,
                          {
                            fileName:
                              "[project]/src/app/components/CircleThemeButton.jsx",
                            lineNumber: 52,
                            columnNumber: 13,
                          },
                          this
                        )
                      : /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "motion"
                          ].div,
                          {
                            initial: {
                              rotate: 90,
                              scale: 0.6,
                              opacity: 0,
                            },
                            animate: {
                              rotate: 0,
                              scale: 1,
                              opacity: 1,
                            },
                            exit: {
                              rotate: -90,
                              scale: 0.6,
                              opacity: 0,
                            },
                            transition: {
                              type: "spring",
                              stiffness: 400,
                              damping: 26,
                            },
                            className:
                              "w-full h-full flex items-center justify-center",
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              SunIcon,
                              {
                                className: "w-[68%] h-[68%] text-yellow-500",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/src/app/components/CircleThemeButton.jsx",
                                lineNumber: 71,
                                columnNumber: 15,
                              },
                              this
                            ),
                          },
                          "sun",
                          false,
                          {
                            fileName:
                              "[project]/src/app/components/CircleThemeButton.jsx",
                            lineNumber: 63,
                            columnNumber: 13,
                          },
                          this
                        ),
                  },
                  void 0,
                  false,
                  {
                    fileName:
                      "[project]/src/app/components/CircleThemeButton.jsx",
                    lineNumber: 50,
                    columnNumber: 9,
                  },
                  this
                ),
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/components/CircleThemeButton.jsx",
                lineNumber: 46,
                columnNumber: 7,
              },
              this
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/src/app/components/CircleThemeButton.jsx",
          lineNumber: 17,
          columnNumber: 5,
        },
        this
      );
    }
    _c = CircleThemeButton;
    /* clean, minimal icons */ function SunIcon({ className = "" }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "svg",
        {
          viewBox: "0 0 24 24",
          className: className,
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.75",
          "aria-hidden": "true",
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "circle",
              {
                cx: "12",
                cy: "12",
                r: "4.5",
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/components/CircleThemeButton.jsx",
                lineNumber: 84,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "path",
              {
                d: "M12 2v2.5M12 19.5V22M4.22 4.22l1.77 1.77M18.01 18.01l1.77 1.77M2 12h2.5M19.5 12H22M4.22 19.78l1.77-1.77M18.01 5.99l1.77-1.77",
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/components/CircleThemeButton.jsx",
                lineNumber: 85,
                columnNumber: 7,
              },
              this
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/src/app/components/CircleThemeButton.jsx",
          lineNumber: 83,
          columnNumber: 5,
        },
        this
      );
    }
    _c1 = SunIcon;
    function MoonIcon({ className = "" }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "svg",
        {
          viewBox: "0 0 24 24",
          className: className,
          fill: "currentColor",
          "aria-hidden": "true",
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "path",
            {
              d: "M21 12.5c0 4.694-3.806 8.5-8.5 8.5A8.5 8.5 0 0 1 7.2 4.51a.6.6 0 0 1 .87-.69 7.2 7.2 0 0 0 9.1 9.1.6.6 0 0 1 .69.88A8.44 8.44 0 0 1 21 12.5Z",
            },
            void 0,
            false,
            {
              fileName: "[project]/src/app/components/CircleThemeButton.jsx",
              lineNumber: 93,
              columnNumber: 7,
            },
            this
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/src/app/components/CircleThemeButton.jsx",
          lineNumber: 92,
          columnNumber: 5,
        },
        this
      );
    }
    _c2 = MoonIcon;
    var _c, _c1, _c2;
    __turbopack_context__.k.register(_c, "CircleThemeButton");
    __turbopack_context__.k.register(_c1, "SunIcon");
    __turbopack_context__.k.register(_c2, "MoonIcon");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$
      );
    }
  },
  "[project]/src/app/components/Navbar.jsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => Navbar]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/image.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ThemeProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/src/app/components/ThemeProvider.jsx [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$CircleThemeButton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/src/app/components/CircleThemeButton.jsx [app-client] (ecmascript)"
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    const LOGO_DESKTOP = 40; // px (e.g., 40 = 40x40)
    const LOGO_MOBILE = 36; // px
    function Navbar() {
      _s();
      const { theme, toggleTheme } = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ThemeProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useTheme"
      ])();
      const isDark = theme === "dark";
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "motion"
        ].header,
        {
          initial: {
            opacity: 0,
            y: -12,
          },
          animate: {
            opacity: 1,
            y: 0,
          },
          transition: {
            duration: 0.45,
            ease: "easeOut",
          },
          className:
            "sticky top-0 z-[200] bg-[color:var(--nav-bg)] supports-[backdrop-filter]:bg-[color:var(--nav-bg-blur)] backdrop-blur",
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "div",
            {
              className: "relative",
              children: [
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2",
                    children: /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                        "default"
                      ],
                      {
                        href: "/",
                        className: "flex items-center",
                        "aria-label": "PixelLeads — Home",
                        children: /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "default"
                          ],
                          {
                            src: "/assets/img/logo-pixelleads-transparent.png",
                            alt: "PixelLeads Logo",
                            width: 250,
                            height: 52,
                            priority: true,
                            draggable: false,
                            className:
                              "object-contain select-none max-w-[280px] h-auto ",
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/components/Navbar.jsx",
                            lineNumber: 32,
                            columnNumber: 13,
                          },
                          this
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "[project]/src/app/components/Navbar.jsx",
                        lineNumber: 27,
                        columnNumber: 11,
                      },
                      this
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName: "[project]/src/app/components/Navbar.jsx",
                    lineNumber: 26,
                    columnNumber: 9,
                  },
                  this
                ),
                /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "mx-auto max-w-8xl px-4 md:px-6 lg:ml-[240px] py-4 flex items-center justify-between",
                    children: [
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "default"
                        ],
                        {
                          href: "/",
                          className: "flex items-center lg:hidden",
                          "aria-label": "PixelLeads — Home",
                          children: /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "default"
                            ],
                            {
                              src: "/assets/img/logo-pixelleads-transparent.png",
                              alt: "PixelLeads Logo",
                              width: 160,
                              height: 58,
                              priority: true,
                              draggable: false,
                              className:
                                "object-contain select-none w-[160px] sm:w-[200px] md:w-[250px]    /* responsive widths */ h-auto dark:brightness-[4.18] dark:contrast-[1.06] dark:saturate-125   dark:drop-shadow-[0_0_8px_rgba(20,184,166,0.25)]",
                            },
                            void 0,
                            false,
                            {
                              fileName:
                                "[project]/src/app/components/Navbar.jsx",
                              lineNumber: 52,
                              columnNumber: 13,
                            },
                            this
                          ),
                        },
                        void 0,
                        false,
                        {
                          fileName: "[project]/src/app/components/Navbar.jsx",
                          lineNumber: 47,
                          columnNumber: 11,
                        },
                        this
                      ),
                      /*#__PURE__*/ (0,
                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                        "jsxDEV"
                      ])(
                        "div",
                        {
                          className: "ml-auto flex items-center gap-4",
                          children: [
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$CircleThemeButton$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "default"
                              ],
                              {
                                isDark: isDark,
                                onToggle: toggleTheme,
                                size: 36,
                                border: 2,
                                ariaLabel: isDark
                                  ? "Switch to light mode"
                                  : "Switch to dark mode",
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/src/app/components/Navbar.jsx",
                                lineNumber: 66,
                                columnNumber: 13,
                              },
                              this
                            ),
                            /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "a",
                              {
                                href: "#contact",
                                className:
                                  "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold   bg-teal-500 text-neutral-900   hover:bg-teal-400 hover:shadow-[0_8px_30px_rgba(45,212,191,0.35)]   active:translate-y-[1px] transition",
                                children: [
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "span",
                                    {
                                      children: "Contact",
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName:
                                        "[project]/src/app/components/Navbar.jsx",
                                      lineNumber: 83,
                                      columnNumber: 15,
                                    },
                                    this
                                  ),
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "svg",
                                    {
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
                                      children: /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "path",
                                        {
                                          d: "M5 12h14M13 5l7 7-7 7",
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/src/app/components/Navbar.jsx",
                                          lineNumber: 95,
                                          columnNumber: 17,
                                        },
                                        this
                                      ),
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName:
                                        "[project]/src/app/components/Navbar.jsx",
                                      lineNumber: 84,
                                      columnNumber: 15,
                                    },
                                    this
                                  ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName:
                                  "[project]/src/app/components/Navbar.jsx",
                                lineNumber: 76,
                                columnNumber: 13,
                              },
                              this
                            ),
                          ],
                        },
                        void 0,
                        true,
                        {
                          fileName: "[project]/src/app/components/Navbar.jsx",
                          lineNumber: 65,
                          columnNumber: 11,
                        },
                        this
                      ),
                    ],
                  },
                  void 0,
                  true,
                  {
                    fileName: "[project]/src/app/components/Navbar.jsx",
                    lineNumber: 45,
                    columnNumber: 9,
                  },
                  this
                ),
              ],
            },
            void 0,
            true,
            {
              fileName: "[project]/src/app/components/Navbar.jsx",
              lineNumber: 24,
              columnNumber: 7,
            },
            this
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/src/app/components/Navbar.jsx",
          lineNumber: 17,
          columnNumber: 5,
        },
        this
      );
    }
    _s(Navbar, "Q4eAjrIZ0CuRuhycs6byifK2KBk=", false, function () {
      return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ThemeProvider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "useTheme"
        ],
      ];
    });
    _c = Navbar;
    var _c;
    __turbopack_context__.k.register(_c, "Navbar");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$
      );
    }
  },
  "[project]/src/app/components/Sidebar.jsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => Sidebar]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/navigation.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)"
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    const LINKS = [
      ["About", "/about"],
      ["Pricing", "/pricing"],
      ["Datasets", "/datasets"],
      ["Order", "/order"],
      ["Contact", "/contact"],
      ["Login", "/login"],
    ];
    function Sidebar() {
      _s();
      const pathname = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "usePathname"
      ])();
      return (
        // Sticky under the navbar (navbar ~64px high => top-16), full height, no border line
        /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          "aside",
          {
            className: "hidden lg:block sticky top-16 h-[calc(100vh-64px)]",
            children: /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "motion"
              ].nav,
              {
                initial: {
                  opacity: 0,
                  x: -12,
                },
                animate: {
                  opacity: 1,
                  x: 0,
                },
                transition: {
                  duration: 0.4,
                  ease: "easeOut",
                },
                className:
                  "w-[240px] px-5 py-6 overflow-auto bg-[color:var(--panel)]",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className:
                        "text-sm font-semibold px-10 text-[color:var(--muted)] mb-3",
                      children: "Navigation",
                    },
                    void 0,
                    false,
                    {
                      fileName: "[project]/src/app/components/Sidebar.jsx",
                      lineNumber: 28,
                      columnNumber: 9,
                    },
                    this
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "ul",
                    {
                      className: "space-y-1",
                      children: LINKS.map(([label, href]) => {
                        const active = pathname === href;
                        return /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "li",
                          {
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "default"
                              ],
                              {
                                href: href,
                                className: `block rounded-lg px-10 py-2 text-[18px] transition
                    ${
                      active
                        ? "bg-teal-600/15 text-teal-400"
                        : "text-[color:var(--text)]/85 hover:bg-[color:var(--chip-bg)] hover:text-[color:var(--text)]"
                    }`,
                                children: label,
                              },
                              void 0,
                              false,
                              {
                                fileName:
                                  "[project]/src/app/components/Sidebar.jsx",
                                lineNumber: 37,
                                columnNumber: 17,
                              },
                              this
                            ),
                          },
                          href,
                          false,
                          {
                            fileName:
                              "[project]/src/app/components/Sidebar.jsx",
                            lineNumber: 36,
                            columnNumber: 15,
                          },
                          this
                        );
                      }),
                    },
                    void 0,
                    false,
                    {
                      fileName: "[project]/src/app/components/Sidebar.jsx",
                      lineNumber: 32,
                      columnNumber: 9,
                    },
                    this
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/src/app/components/Sidebar.jsx",
                lineNumber: 22,
                columnNumber: 7,
              },
              this
            ),
          },
          void 0,
          false,
          {
            fileName: "[project]/src/app/components/Sidebar.jsx",
            lineNumber: 21,
            columnNumber: 5,
          },
          this
        )
      );
    }
    _s(Sidebar, "xbyQPtUVMO7MNj7WjJlpdWqRcTo=", false, function () {
      return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "usePathname"
        ],
      ];
    });
    _c = Sidebar;
    var _c;
    __turbopack_context__.k.register(_c, "Sidebar");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$
      );
    }
  },
  "[project]/src/app/components/Footer.jsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => Footer]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)"
      );
    ("use client");
    const fade = {
      initial: {
        opacity: 0,
        y: 12,
      },
      whileInView: {
        opacity: 1,
        y: 0,
      },
      viewport: {
        once: true,
        amount: 0.15,
      },
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    };
    function Footer() {
      const year = new Date().getFullYear();
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "Fragment"
        ],
        {
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "motion"
              ].footer,
              {
                ...fade,
                className: "max-w-[1400px] mx-auto mb-24",
                children: /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className:
                      "rounded-[32px] bg-gradient-to-br from-[#072F1F] to-[#0b1511] text-[#eafbee] shadow-[0_-6px_44px_0_rgba(46,204,113,0.13)] border border-teal-100/10 overflow-hidden",
                    children: /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className: "px-[4vw] py-9",
                        children: [
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className:
                                "flex flex-col md:flex-row items-start justify-between gap-6",
                              children: [
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "div",
                                  {
                                    className:
                                      "flex items-center gap-4 min-w-[210px]",
                                    children: [
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "div",
                                        {
                                          className:
                                            "bg-white/85 rounded-[14px] border-2 border-[#eafbee] shadow-[0_5px_24px_rgba(41,214,139,0.12),0_1.5px_6px_rgba(0,0,0,0.11)] p-2",
                                          children: /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "div",
                                            {
                                              className:
                                                "w-12 h-12 rounded-lg grid place-items-center text-[#072f1f] font-extrabold",
                                              children: "P",
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/src/app/components/Footer.jsx",
                                              lineNumber: 26,
                                              columnNumber: 19,
                                            },
                                            this
                                          ),
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/src/app/components/Footer.jsx",
                                          lineNumber: 25,
                                          columnNumber: 17,
                                        },
                                        this
                                      ),
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "div",
                                        {
                                          children: [
                                            /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              "div",
                                              {
                                                className:
                                                  "text-white font-extrabold text-[1.36rem] mb-[2px] tracking-wide",
                                                children: "Pixelleads",
                                              },
                                              void 0,
                                              false,
                                              {
                                                fileName:
                                                  "[project]/src/app/components/Footer.jsx",
                                                lineNumber: 31,
                                                columnNumber: 19,
                                              },
                                              this
                                            ),
                                            /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              "div",
                                              {
                                                className:
                                                  "text-[#b7ffe1] font-semibold tracking-wider text-[0.97rem] opacity-90",
                                                children:
                                                  "Malaysia’s Fastest Dataset Delivery Platform",
                                              },
                                              void 0,
                                              false,
                                              {
                                                fileName:
                                                  "[project]/src/app/components/Footer.jsx",
                                                lineNumber: 34,
                                                columnNumber: 19,
                                              },
                                              this
                                            ),
                                          ],
                                        },
                                        void 0,
                                        true,
                                        {
                                          fileName:
                                            "[project]/src/app/components/Footer.jsx",
                                          lineNumber: 30,
                                          columnNumber: 17,
                                        },
                                        this
                                      ),
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName:
                                      "[project]/src/app/components/Footer.jsx",
                                    lineNumber: 24,
                                    columnNumber: 15,
                                  },
                                  this
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "nav",
                                  {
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
                                    ].map(([label, href]) =>
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "default"
                                        ],
                                        {
                                          href: href,
                                          className:
                                            "px-2 py-1 rounded-lg text-[#eafbee] hover:bg-[#23d68c33] hover:text-[#072f1f] transition",
                                          children: label,
                                        },
                                        label,
                                        false,
                                        {
                                          fileName:
                                            "[project]/src/app/components/Footer.jsx",
                                          lineNumber: 53,
                                          columnNumber: 19,
                                        },
                                        this
                                      )
                                    ),
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/src/app/components/Footer.jsx",
                                    lineNumber: 41,
                                    columnNumber: 15,
                                  },
                                  this
                                ),
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "div",
                                  {
                                    className:
                                      "flex items-center gap-3 min-w-[120px]",
                                    children: [
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "a",
                                        {
                                          href: "https://linkedin.com/company/pixelleads",
                                          title: "LinkedIn",
                                          target: "_blank",
                                          className:
                                            "bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] transition-transform hover:-rotate-6 hover:scale-110",
                                          children: /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "svg",
                                            {
                                              width: "20",
                                              height: "20",
                                              viewBox: "0 0 24 24",
                                              fill: "#072f1f",
                                              "aria-hidden": "true",
                                              children: /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "path",
                                                {
                                                  d: "M4.98 3.5a2.5 2.5 0 1 0 0 5.001 2.5 2.5 0 0 0 0-5ZM3 9h4v12H3zM14.5 9c-2.042 0-3.5 1.29-3.5 3.68V21h4v-6.46c0-1.16.56-2.34 1.88-2.34 1.28 0 1.62 1 1.62 2.44V21h4v-6.9C22.5 10.86 20.7 9 18.2 9c-1.48 0-2.5.64-3.1 1.47V9h-0.6Z",
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/components/Footer.jsx",
                                                  lineNumber: 78,
                                                  columnNumber: 21,
                                                },
                                                this
                                              ),
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/src/app/components/Footer.jsx",
                                              lineNumber: 71,
                                              columnNumber: 19,
                                            },
                                            this
                                          ),
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/src/app/components/Footer.jsx",
                                          lineNumber: 65,
                                          columnNumber: 17,
                                        },
                                        this
                                      ),
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "a",
                                        {
                                          href: "https://wa.me/+601112907182?text=Hi, I'm looking for leads. Are you available?",
                                          title: "WhatsApp",
                                          target: "_blank",
                                          className:
                                            "bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] transition-transform hover:-rotate-6 hover:scale-110",
                                          children: /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "svg",
                                            {
                                              width: "20",
                                              height: "20",
                                              viewBox: "0 0 24 24",
                                              fill: "#072f1f",
                                              "aria-hidden": "true",
                                              children: [
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "path",
                                                  {
                                                    d: "M.057 24l1.687-6.163A11.867 11.867 0 0 1 0 11.944C0 5.355 5.373 0 12 0s12 5.355 12 11.944C24 18.533 18.627 24 12 24c-2.054 0-3.977-.508-5.663-1.402L.057 24zM6.6 20.013c1.6.95 3.3 1.437 5.4 1.437 5.6 0 10.2-4.46 10.2-9.93 0-5.47-4.6-9.93-10.2-9.93-5.6 0-10.2 4.46-10.2 9.93 0 2.03.63 3.92 1.8 5.5l-.9 3.28 3.9-.29z",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName:
                                                      "[project]/src/app/components/Footer.jsx",
                                                    lineNumber: 94,
                                                    columnNumber: 21,
                                                  },
                                                  this
                                                ),
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "path",
                                                  {
                                                    d: "M17.5 14.1c-.2-.1-1.2-.6-1.4-.7-.2-.1-.4-.1-.6.1-.2.2-.7.8-.8.9-.1.1-.3.1-.5 0-1-.5-1.8-1.1-2.5-2-.2-.3-.3-.4-.1-.6.1-.1.2-.3.3-.4.1-.1.1-.2.2-.3.1-.1.1-.2 0-.3l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.3 0-.5.2-.2.2-.7.7-.7 1.7 0 1 .7 2 1 2.4.2.3 1.4 2.2 3.4 3 .5.2.9.3 1.2.4.5.1 1 .1 1.3.1.4 0 1.2-.5 1.3-1 .2-.5.2-1 .2-1.1 0-.1-.1-.2-.3-.3z",
                                                    fill: "#072f1f",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName:
                                                      "[project]/src/app/components/Footer.jsx",
                                                    lineNumber: 95,
                                                    columnNumber: 21,
                                                  },
                                                  this
                                                ),
                                              ],
                                            },
                                            void 0,
                                            true,
                                            {
                                              fileName:
                                                "[project]/src/app/components/Footer.jsx",
                                              lineNumber: 87,
                                              columnNumber: 19,
                                            },
                                            this
                                          ),
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/src/app/components/Footer.jsx",
                                          lineNumber: 81,
                                          columnNumber: 17,
                                        },
                                        this
                                      ),
                                      /*#__PURE__*/ (0,
                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                        "jsxDEV"
                                      ])(
                                        "a",
                                        {
                                          href: "mailto:support@pixelleads.store",
                                          title: "Email",
                                          className:
                                            "bg-white rounded-full p-2.5 border-2 border-[#eafbee] hover:bg-[#b7ffe1] transition-transform hover:-rotate-6 hover:scale-110",
                                          children: /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "svg",
                                            {
                                              width: "20",
                                              height: "20",
                                              viewBox: "0 0 24 24",
                                              fill: "#072f1f",
                                              "aria-hidden": "true",
                                              children: [
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "path",
                                                  {
                                                    d: "M2 6h20v12H2z",
                                                    fill: "none",
                                                    stroke: "#072f1f",
                                                    strokeWidth: "2",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName:
                                                      "[project]/src/app/components/Footer.jsx",
                                                    lineNumber: 113,
                                                    columnNumber: 21,
                                                  },
                                                  this
                                                ),
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "path",
                                                  {
                                                    d: "M2 6l10 7L22 6",
                                                    fill: "none",
                                                    stroke: "#072f1f",
                                                    strokeWidth: "2",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName:
                                                      "[project]/src/app/components/Footer.jsx",
                                                    lineNumber: 119,
                                                    columnNumber: 21,
                                                  },
                                                  this
                                                ),
                                              ],
                                            },
                                            void 0,
                                            true,
                                            {
                                              fileName:
                                                "[project]/src/app/components/Footer.jsx",
                                              lineNumber: 106,
                                              columnNumber: 19,
                                            },
                                            this
                                          ),
                                        },
                                        void 0,
                                        false,
                                        {
                                          fileName:
                                            "[project]/src/app/components/Footer.jsx",
                                          lineNumber: 101,
                                          columnNumber: 17,
                                        },
                                        this
                                      ),
                                    ],
                                  },
                                  void 0,
                                  true,
                                  {
                                    fileName:
                                      "[project]/src/app/components/Footer.jsx",
                                    lineNumber: 64,
                                    columnNumber: 15,
                                  },
                                  this
                                ),
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName:
                                "[project]/src/app/components/Footer.jsx",
                              lineNumber: 22,
                              columnNumber: 13,
                            },
                            this
                          ),
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className:
                                "text-center text-[#b1d9c3] tracking-wide mt-6",
                              children: [
                                "© ",
                                year,
                                " ",
                                /*#__PURE__*/ (0,
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                  "jsxDEV"
                                ])(
                                  "span",
                                  {
                                    className: "font-bold text-[#eafbee]",
                                    children: "Pixelleads.store",
                                  },
                                  void 0,
                                  false,
                                  {
                                    fileName:
                                      "[project]/src/app/components/Footer.jsx",
                                    lineNumber: 132,
                                    columnNumber: 15,
                                  },
                                  this
                                ),
                                " ",
                                "— Malaysia | All rights reserved.",
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName:
                                "[project]/src/app/components/Footer.jsx",
                              lineNumber: 130,
                              columnNumber: 13,
                            },
                            this
                          ),
                        ],
                      },
                      void 0,
                      true,
                      {
                        fileName: "[project]/src/app/components/Footer.jsx",
                        lineNumber: 21,
                        columnNumber: 11,
                      },
                      this
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName: "[project]/src/app/components/Footer.jsx",
                    lineNumber: 20,
                    columnNumber: 9,
                  },
                  this
                ),
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/components/Footer.jsx",
                lineNumber: 19,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "motion"
              ].nav,
              {
                ...fade,
                className:
                  "fixed md:hidden bottom-[calc(env(safe-area-inset-bottom)+16px)] z-[9999] inset-x-0 px-2",
                children: /*#__PURE__*/ (0,
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                  "jsxDEV"
                ])(
                  "div",
                  {
                    className: "mx-auto w-full max-w-[560px]",
                    children: /*#__PURE__*/ (0,
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "jsxDEV"
                    ])(
                      "div",
                      {
                        className:
                          "box-border w-full max-w-[calc(100vw-16px)]   bg-white text-black rounded-full   shadow-[0_6px_32px_rgba(46,204,113,0.10),0_1.5px_4px_rgba(0,0,0,0.13)]   px-3 py-2.5",
                        children: /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className:
                              "flex items-center justify-center gap-2 sm:gap-3   overflow-x-auto whitespace-nowrap scroll-smooth   [-ms-overflow-style:none] [scrollbar-width:none]   [&::-webkit-scrollbar]:hidden",
                            children: [
                              ["About", "/about"],
                              ["Pricing", "/pricing"],
                              ["Datasets", "/datasets"],
                              ["Order", "/order"],
                              ["Contact", "/contact"],
                              ["Login", "/login"],
                            ].map(([label, href]) =>
                              /*#__PURE__*/ (0,
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "jsxDEV"
                              ])(
                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                  "default"
                                ],
                                {
                                  href: href,
                                  className:
                                    "text-[13px] sm:text-[15px] font-semibold   px-2 py-1.5 rounded-md   hover:bg-[#b7ffe1] hover:shadow-[0_6px_30px_#1de9b699] transition",
                                  "aria-label": label,
                                  children: label,
                                },
                                label,
                                false,
                                {
                                  fileName:
                                    "[project]/src/app/components/Footer.jsx",
                                  lineNumber: 166,
                                  columnNumber: 17,
                                },
                                this
                              )
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/components/Footer.jsx",
                            lineNumber: 152,
                            columnNumber: 13,
                          },
                          this
                        ),
                      },
                      void 0,
                      false,
                      {
                        fileName: "[project]/src/app/components/Footer.jsx",
                        lineNumber: 145,
                        columnNumber: 11,
                      },
                      this
                    ),
                  },
                  void 0,
                  false,
                  {
                    fileName: "[project]/src/app/components/Footer.jsx",
                    lineNumber: 144,
                    columnNumber: 9,
                  },
                  this
                ),
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/components/Footer.jsx",
                lineNumber: 140,
                columnNumber: 7,
              },
              this
            ),
          ],
        },
        void 0,
        true
      );
    }
    _c = Footer;
    var _c;
    __turbopack_context__.k.register(_c, "Footer");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$
      );
    }
  },
  "[project]/src/app/pricing/page.jsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => PricingPage]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navbar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/src/app/components/Navbar.jsx [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Sidebar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/src/app/components/Sidebar.jsx [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Footer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/src/app/components/Footer.jsx [app-client] (ecmascript)"
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    /* ------------------ animations ------------------ */ const fade = (
      d = 0
    ) => ({
      initial: {
        opacity: 0,
        y: 12,
      },
      whileInView: {
        opacity: 1,
        y: 0,
      },
      transition: {
        duration: 0.4,
        delay: d,
      },
      viewport: {
        once: true,
        amount: 0.15,
      },
    });
    /* ------------------ data ------------------ */ const COUNTRY_PRESETS = [
      {
        label: "US, CA, UK — Auto Dealers",
        value: "US,CA,UK:Auto Dealers",
      },
      {
        label: "Gulf — Hospitality & Travel",
        value: "AE,SA,QA,OM:Hospitality",
      },
      {
        label: "Europe — SaaS Decision Makers",
        value: "EU:SaaS DM",
      },
      {
        label: "South Asia — FMCG Retail",
        value: "BD,IN,PK:FMCG Retail",
      },
      {
        label: "Global — Healthcare",
        value: "GLOBAL:Healthcare",
      },
    ];
    const LEAD_TYPES = [
      "B2B Emails",
      "B2C Emails",
      "Direct Dials",
      "WhatsApp",
      "LinkedIn",
      "Mixed (B2B + B2C)",
    ];
    const PLANS = [
      {
        sku: "starter",
        name: "Starter",
        price: 50,
        badge: "Launch",
        bullets: [
          "500 verified emails",
          "CSV/XLSX downloads",
          "Basic dedupe + QC",
          "Email export (1-click)",
          "Support via email",
        ],
      },
      {
        sku: "growth",
        name: "Growth",
        price: 100,
        badge: "Popular",
        bullets: [
          "1,500 verified emails",
          "Direct dials (where available)",
          "Bounce shield (90-day)",
          "Priority dataset slots",
          "Support via chat + email",
        ],
      },
      {
        sku: "pro",
        name: "Pro",
        price: 150,
        badge: "Teams",
        bullets: [
          "3,000 verified emails",
          "Direct dials + WhatsApp (if public)",
          "Regional suppression handling",
          "CRM mapping (Salesforce/HubSpot)",
          "Campaign-ready segments",
        ],
      },
      {
        sku: "scale",
        name: "Scale",
        price: 250,
        badge: "Agency",
        bullets: [
          "6,500 verified emails",
          "Multi-region mixes (up to 5)",
          "Custom schema & tagging",
          "Domain-level dedupe control",
          "Slack support (biz hours)",
        ],
      },
      {
        sku: "business",
        name: "Business",
        price: 500,
        badge: "Verified",
        bullets: [
          "15,000 verified emails",
          "Departmental lists + seniority",
          "Hard-bounce analytics & SLink",
          "Monthly 48-hour fixes",
          "Account manager (shared)",
        ],
      },
      {
        sku: "enterprise",
        name: "Enterprise",
        price: 1250,
        badge: "Custom",
        bullets: [
          "40,000 verified emails",
          "Compliance reviews per region",
          "Watermarked exports per buyer",
          "SLA: 24h corrections & re-pulls",
          "Account manager (dedicated)",
        ],
      },
      {
        sku: "enterprise_plus",
        name: "Enterprise+",
        price: 2500,
        badge: "Custom",
        bullets: [
          "100,000 verified emails",
          "Multi-country rollout packs",
          "API delivery (Edge CDN signed)",
          "Private suppression sync",
          "Quarterly model refresh",
        ],
      },
    ];
    const BULK_LEVELS = [
      {
        key: 0,
        label: "Standard",
        pct: 0,
      },
      {
        key: 1,
        label: "Bulk 5%",
        pct: 0.05,
      },
      {
        key: 2,
        label: "Bulk 10%",
        pct: 0.1,
      },
      {
        key: 3,
        label: "Bulk 15%",
        pct: 0.15,
      },
    ];
    const Check = (props) =>
      /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "svg",
        {
          viewBox: "0 0 24 24",
          className: "h-4 w-4",
          "aria-hidden": "true",
          ...props,
          children: /*#__PURE__*/ (0,
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "jsxDEV"
          ])(
            "path",
            {
              d: "M5 13l4 4L19 7",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
            },
            void 0,
            false,
            {
              fileName: "[project]/src/app/pricing/page.jsx",
              lineNumber: 139,
              columnNumber: 5,
            },
            ("TURBOPACK compile-time value", void 0)
          ),
        },
        void 0,
        false,
        {
          fileName: "[project]/src/app/pricing/page.jsx",
          lineNumber: 138,
          columnNumber: 3,
        },
        ("TURBOPACK compile-time value", void 0)
      );
    _c = Check;
    function priceAfter(base, pct) {
      return Math.round(base * (1 - pct));
    }
    /* ------------------ plan card ------------------ */ function PlanCard({
      plan,
      discountPct,
      buildOrderHref,
    }) {
      const finalPrice = priceAfter(plan.price, discountPct);
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "motion"
        ].div,
        {
          ...fade(0.05),
          className:
            "flex flex-col h-full rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-5 shadow-[0_1px_0_0_var(--divider)] hover:shadow-[0_6px_24px_-8px_rgba(14,165,233,0.25)] hover:border-teal-500/50 transition",
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "mb-3 flex items-start justify-between gap-3",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className:
                              "text-xs inline-flex px-2 py-1 rounded-full border border-[color:var(--divider)] bg-[color:var(--chip-bg)] text-[color:var(--muted)]",
                            children: plan.badge,
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 158,
                            columnNumber: 11,
                          },
                          this
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "h3",
                          {
                            className: "mt-2 text-lg font-semibold",
                            children: plan.name,
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 161,
                            columnNumber: 11,
                          },
                          this
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "[project]/src/app/pricing/page.jsx",
                      lineNumber: 157,
                      columnNumber: 9,
                    },
                    this
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "text-right",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className: "text-3xl font-extrabold",
                            children: ["$", finalPrice],
                          },
                          void 0,
                          true,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 164,
                            columnNumber: 11,
                          },
                          this
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className: "text-xs text-[color:var(--muted)]",
                            children: "/ package",
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 165,
                            columnNumber: 11,
                          },
                          this
                        ),
                        discountPct > 0 &&
                          /*#__PURE__*/ (0,
                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                            "jsxDEV"
                          ])(
                            "div",
                            {
                              className: "text-[11px] text-teal-300/90 mt-1",
                              children: [
                                "Saved ",
                                (discountPct * 100).toFixed(0),
                                "% from $",
                                plan.price,
                              ],
                            },
                            void 0,
                            true,
                            {
                              fileName: "[project]/src/app/pricing/page.jsx",
                              lineNumber: 167,
                              columnNumber: 13,
                            },
                            this
                          ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "[project]/src/app/pricing/page.jsx",
                      lineNumber: 163,
                      columnNumber: 9,
                    },
                    this
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/src/app/pricing/page.jsx",
                lineNumber: 156,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "ul",
              {
                className: "mt-1 space-y-2 text-sm",
                children: plan.bullets.map((b) =>
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "li",
                    {
                      className: "flex gap-2",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "span",
                          {
                            className: "text-teal-400/90 pt-[2px]",
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              Check,
                              {},
                              void 0,
                              false,
                              {
                                fileName: "[project]/src/app/pricing/page.jsx",
                                lineNumber: 178,
                                columnNumber: 15,
                              },
                              this
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 177,
                            columnNumber: 13,
                          },
                          this
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "span",
                          {
                            children: b,
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 180,
                            columnNumber: 13,
                          },
                          this
                        ),
                      ],
                    },
                    b,
                    true,
                    {
                      fileName: "[project]/src/app/pricing/page.jsx",
                      lineNumber: 176,
                      columnNumber: 11,
                    },
                    this
                  )
                ),
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/pricing/page.jsx",
                lineNumber: 174,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "mt-auto pt-5 flex flex-col sm:flex-row gap-2",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "default"
                    ],
                    {
                      href: buildOrderHref({
                        plan: plan.sku,
                        price: finalPrice,
                      }),
                      prefetch: true,
                      className:
                        "inline-flex flex-1 items-center justify-center rounded-xl px-4 py-2.5 font-semibold bg-teal-500 text-neutral-900 hover:bg-teal-400 transition",
                      children: "Order Now",
                    },
                    void 0,
                    false,
                    {
                      fileName: "[project]/src/app/pricing/page.jsx",
                      lineNumber: 187,
                      columnNumber: 9,
                    },
                    this
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "default"
                    ],
                    {
                      href: buildOrderHref({
                        plan: plan.sku,
                        price: finalPrice,
                        intent: "question",
                      }),
                      prefetch: true,
                      className:
                        "inline-flex sm:w-[42%] items-center justify-center rounded-xl px-4 py-2.5 font-semibold border border-[color:var(--divider)] hover:bg-[color:var(--panel)] transition",
                      children: "Questions?",
                    },
                    void 0,
                    false,
                    {
                      fileName: "[project]/src/app/pricing/page.jsx",
                      lineNumber: 195,
                      columnNumber: 9,
                    },
                    this
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/src/app/pricing/page.jsx",
                lineNumber: 186,
                columnNumber: 7,
              },
              this
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/src/app/pricing/page.jsx",
          lineNumber: 152,
          columnNumber: 5,
        },
        this
      );
    }
    _c1 = PlanCard;
    function PricingPage() {
      _s();
      // Custom Order (left)
      const [industry, setIndustry] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(COUNTRY_PRESETS[0].value);
      const [leadType, setLeadType] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])("B2B Emails");
      const [quantity, setQuantity] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(1000);
      const [budget, setBudget] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])("");
      // Bulk discount
      const [bulkLevel, setBulkLevel] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(2); // default to 10% like your screenshot
      const discountPct = BULK_LEVELS[bulkLevel].pct;
      const plans = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useMemo"
      ])(
        {
          "PricingPage.useMemo[plans]": () =>
            PLANS.map(
              {
                "PricingPage.useMemo[plans]": (p) => ({
                  ...p,
                  finalPrice: priceAfter(p.price, discountPct),
                }),
              }["PricingPage.useMemo[plans]"]
            ),
        }["PricingPage.useMemo[plans]"],
        [discountPct]
      );
      // Build /order?… so the stepper can prefill
      const buildOrderHref = (extra = {}) => {
        const q = new URLSearchParams({
          industry,
          leadType,
          quantity: String(quantity),
          ...(budget
            ? {
                budget,
              }
            : {}),
          ...(extra || {}),
        }).toString();
        return `/order?${q}`;
      };
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "main",
        {
          className:
            "min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors",
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navbar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "default"
              ],
              {},
              void 0,
              false,
              {
                fileName: "[project]/src/app/pricing/page.jsx",
                lineNumber: 238,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "lg:grid lg:grid-cols-[240px_1fr]",
                children: [
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Sidebar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                      "default"
                    ],
                    {},
                    void 0,
                    false,
                    {
                      fileName: "[project]/src/app/pricing/page.jsx",
                      lineNumber: 241,
                      columnNumber: 9,
                    },
                    this
                  ),
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "div",
                    {
                      className: "w-full",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "section",
                          {
                            className:
                              "max-w-8xl mx-auto px-6 md:px-10 pt-6 md:pt-10 pb-6",
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                "motion"
                              ].div,
                              {
                                ...fade(0.02),
                                className:
                                  "relative overflow-hidden rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-10",
                                children: [
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "div",
                                    {
                                      className:
                                        "absolute -left-10 -top-10 w-80 h-80 rounded-full blur-3xl bg-teal-400/10",
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName:
                                        "[project]/src/app/pricing/page.jsx",
                                      lineNumber: 250,
                                      columnNumber: 15,
                                    },
                                    this
                                  ),
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "div",
                                    {
                                      className:
                                        "absolute -right-12 -bottom-12 w-96 h-96 rounded-full blur-3xl bg-cyan-400/10",
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName:
                                        "[project]/src/app/pricing/page.jsx",
                                      lineNumber: 251,
                                      columnNumber: 15,
                                    },
                                    this
                                  ),
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "div",
                                    {
                                      className: "flex flex-col gap-3",
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "div",
                                          {
                                            className: "flex flex-wrap gap-2",
                                            children: [
                                              "4B+ records",
                                              "190+ countries",
                                              "Instant downloads",
                                            ].map((t) =>
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "span",
                                                {
                                                  className:
                                                    "rounded-full border border-[color:var(--chip-border)] bg-[color:var(--chip-bg)] px-3 py-1 text-xs text-[color:var(--muted)]",
                                                  children: t,
                                                },
                                                t,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 255,
                                                  columnNumber: 21,
                                                },
                                                this
                                              )
                                            ),
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 253,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "h1",
                                          {
                                            className:
                                              "text-3xl md:text-5xl font-extrabold tracking-tight leading-tight",
                                            children: [
                                              "Simple pricing, ",
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "span",
                                                {
                                                  className: "text-teal-400",
                                                  children: "campaign-ready",
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 264,
                                                  columnNumber: 35,
                                                },
                                                this
                                              ),
                                              " data.",
                                            ],
                                          },
                                          void 0,
                                          true,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 263,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "p",
                                          {
                                            className:
                                              "text-[color:var(--muted)] max-w-3xl",
                                            children:
                                              "Pick a package or create a custom brief. Clicking Order Now or Place Order will open the stepper and pre-fill all your choices.",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 266,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                      ],
                                    },
                                    void 0,
                                    true,
                                    {
                                      fileName:
                                        "[project]/src/app/pricing/page.jsx",
                                      lineNumber: 252,
                                      columnNumber: 15,
                                    },
                                    this
                                  ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName: "[project]/src/app/pricing/page.jsx",
                                lineNumber: 246,
                                columnNumber: 13,
                              },
                              this
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 245,
                            columnNumber: 11,
                          },
                          this
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "section",
                          {
                            className: "max-w-8xl mx-auto px-6 md:px-10 pb-20",
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className:
                                  "grid lg:grid-cols-[340px_1fr] gap-6",
                                children: [
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "motion"
                                    ].aside,
                                    {
                                      ...fade(0.04),
                                      className:
                                        "h-max rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-5 sticky top-20",
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "h3",
                                          {
                                            className: "text-lg font-semibold",
                                            children: "Custom Order",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 282,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "p",
                                          {
                                            className:
                                              "text-xs text-[color:var(--muted)] mt-1",
                                            children: [
                                              "Choose country/industry, lead type, and quantity.",
                                              " ",
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "span",
                                                {
                                                  className: "text-teal-300/90",
                                                  children: "“Place Order”",
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 285,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              " will auto-fill the stepper.",
                                            ],
                                          },
                                          void 0,
                                          true,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 283,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "div",
                                          {
                                            className: "mt-4 space-y-4 text-sm",
                                            children: [
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "div",
                                                {
                                                  children: [
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "label",
                                                      {
                                                        className:
                                                          "block text-xs mb-1",
                                                        children:
                                                          "Country / Industry",
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 290,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "select",
                                                      {
                                                        className:
                                                          "w-full rounded-xl bg-[color:var(--panel)] border border-[color:var(--divider)] px-3 py-2",
                                                        value: industry,
                                                        onChange: (e) =>
                                                          setIndustry(
                                                            e.target.value
                                                          ),
                                                        children:
                                                          COUNTRY_PRESETS.map(
                                                            (c) =>
                                                              /*#__PURE__*/ (0,
                                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                "jsxDEV"
                                                              ])(
                                                                "option",
                                                                {
                                                                  value:
                                                                    c.value,
                                                                  children:
                                                                    c.label,
                                                                },
                                                                c.value,
                                                                false,
                                                                {
                                                                  fileName:
                                                                    "[project]/src/app/pricing/page.jsx",
                                                                  lineNumber: 297,
                                                                  columnNumber: 25,
                                                                },
                                                                this
                                                              )
                                                          ),
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 291,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 289,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "div",
                                                {
                                                  children: [
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "label",
                                                      {
                                                        className:
                                                          "block text-xs mb-1",
                                                        children:
                                                          "Lead Type / Targeting",
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 305,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "select",
                                                      {
                                                        className:
                                                          "w-full rounded-xl bg-[color:var(--panel)] border border-[color:var(--divider)] px-3 py-2",
                                                        value: leadType,
                                                        onChange: (e) =>
                                                          setLeadType(
                                                            e.target.value
                                                          ),
                                                        children:
                                                          LEAD_TYPES.map((t) =>
                                                            /*#__PURE__*/ (0,
                                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                              "jsxDEV"
                                                            ])(
                                                              "option",
                                                              {
                                                                value: t,
                                                                children: t,
                                                              },
                                                              t,
                                                              false,
                                                              {
                                                                fileName:
                                                                  "[project]/src/app/pricing/page.jsx",
                                                                lineNumber: 312,
                                                                columnNumber: 25,
                                                              },
                                                              this
                                                            )
                                                          ),
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 306,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 304,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "div",
                                                {
                                                  children: [
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "label",
                                                      {
                                                        className:
                                                          "block text-xs mb-1",
                                                        children:
                                                          "Lead Quantity",
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 320,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "input",
                                                      {
                                                        type: "number",
                                                        min: 500,
                                                        step: 100,
                                                        className:
                                                          "w-full rounded-xl bg-[color:var(--panel)] border border-[color:var(--divider)] px-3 py-2",
                                                        value: quantity,
                                                        onChange: (e) =>
                                                          setQuantity(
                                                            Number(
                                                              e.target.value ||
                                                                0
                                                            )
                                                          ),
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 321,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "div",
                                                      {
                                                        className:
                                                          "mt-1 text-[11px] text-[color:var(--muted)]",
                                                        children:
                                                          "Minimum 500. For 100k+, choose Enterprise.",
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 329,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 319,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "div",
                                                {
                                                  children: [
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "label",
                                                      {
                                                        className:
                                                          "block text-xs mb-1",
                                                        children:
                                                          "Budget (optional)",
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 335,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "input",
                                                      {
                                                        type: "text",
                                                        placeholder:
                                                          "e.g., $3,000",
                                                        className:
                                                          "w-full rounded-xl bg-[color:var(--panel)] border border-[color:var(--divider)] px-3 py-2",
                                                        value: budget,
                                                        onChange: (e) =>
                                                          setBudget(
                                                            e.target.value
                                                          ),
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 336,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 334,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "div",
                                                {
                                                  className: "pt-1 flex gap-2",
                                                  children: [
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                        "default"
                                                      ],
                                                      {
                                                        href: buildOrderHref(),
                                                        prefetch: true,
                                                        className:
                                                          "inline-flex flex-1 items-center justify-center rounded-xl px-4 py-2.5 font-semibold bg-teal-500 text-neutral-900 hover:bg-teal-400 transition",
                                                        children: "Place Order",
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 346,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                        "default"
                                                      ],
                                                      {
                                                        href: "/contact",
                                                        prefetch: true,
                                                        className:
                                                          "inline-flex items-center justify-center rounded-xl px-4 py-2.5 font-semibold border border-[color:var(--divider)] hover:bg-[color:var(--panel)] transition",
                                                        children:
                                                          "Talk to Sales",
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 353,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 345,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                            ],
                                          },
                                          void 0,
                                          true,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 288,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "div",
                                          {
                                            className:
                                              "mt-6 border-t border-[color:var(--divider)] pt-4",
                                            children: [
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "div",
                                                {
                                                  className:
                                                    "text-xs font-medium mb-2",
                                                  children: "Bulk discount",
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 364,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "div",
                                                {
                                                  className:
                                                    "grid grid-cols-4 gap-2",
                                                  children: BULK_LEVELS.map(
                                                    (lvl) =>
                                                      /*#__PURE__*/ (0,
                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                        "jsxDEV"
                                                      ])(
                                                        "button",
                                                        {
                                                          onClick: () =>
                                                            setBulkLevel(
                                                              lvl.key
                                                            ),
                                                          className: `rounded-lg px-2 py-2 text-xs border transition ${
                                                            bulkLevel ===
                                                            lvl.key
                                                              ? "border-teal-500/60 bg-teal-500/10"
                                                              : "border-[color:var(--divider)] hover:bg-[color:var(--panel)]"
                                                          }`,
                                                          children: lvl.label,
                                                        },
                                                        lvl.key,
                                                        false,
                                                        {
                                                          fileName:
                                                            "[project]/src/app/pricing/page.jsx",
                                                          lineNumber: 367,
                                                          columnNumber: 23,
                                                        },
                                                        this
                                                      )
                                                  ),
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 365,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "p",
                                                {
                                                  className:
                                                    "text-[11px] text-[color:var(--muted)] mt-2",
                                                  children:
                                                    "Discount applies to all packages below.",
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 380,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                            ],
                                          },
                                          void 0,
                                          true,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 363,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                      ],
                                    },
                                    void 0,
                                    true,
                                    {
                                      fileName:
                                        "[project]/src/app/pricing/page.jsx",
                                      lineNumber: 278,
                                      columnNumber: 15,
                                    },
                                    this
                                  ),
                                  /*#__PURE__*/ (0,
                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                    "jsxDEV"
                                  ])(
                                    "div",
                                    {
                                      className: "space-y-5",
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "div",
                                          {
                                            className:
                                              "flex items-center justify-between",
                                            children: [
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "h2",
                                                {
                                                  className:
                                                    "text-xl md:text-2xl font-bold",
                                                  children: "Packages",
                                                },
                                                void 0,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 389,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "div",
                                                {
                                                  className:
                                                    "text-xs text-[color:var(--muted)]",
                                                  children: [
                                                    "Prices reflect:",
                                                    " ",
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "span",
                                                      {
                                                        className:
                                                          "text-teal-300/90",
                                                        children:
                                                          BULK_LEVELS[bulkLevel]
                                                            .label,
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/pricing/page.jsx",
                                                        lineNumber: 392,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 390,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                            ],
                                          },
                                          void 0,
                                          true,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 388,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "div",
                                          {
                                            className:
                                              "grid sm:grid-cols-2 xl:grid-cols-3 gap-4",
                                            children: plans.map((p) =>
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                PlanCard,
                                                {
                                                  plan: p,
                                                  discountPct: discountPct,
                                                  buildOrderHref: (extra) =>
                                                    buildOrderHref({
                                                      ...extra,
                                                    }),
                                                },
                                                p.sku,
                                                false,
                                                {
                                                  fileName:
                                                    "[project]/src/app/pricing/page.jsx",
                                                  lineNumber: 400,
                                                  columnNumber: 21,
                                                },
                                                this
                                              )
                                            ),
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/src/app/pricing/page.jsx",
                                            lineNumber: 398,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                      ],
                                    },
                                    void 0,
                                    true,
                                    {
                                      fileName:
                                        "[project]/src/app/pricing/page.jsx",
                                      lineNumber: 387,
                                      columnNumber: 15,
                                    },
                                    this
                                  ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName: "[project]/src/app/pricing/page.jsx",
                                lineNumber: 276,
                                columnNumber: 13,
                              },
                              this
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 275,
                            columnNumber: 11,
                          },
                          this
                        ),
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "div",
                          {
                            className: "h-10 md:h-0",
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/pricing/page.jsx",
                            lineNumber: 414,
                            columnNumber: 11,
                          },
                          this
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "[project]/src/app/pricing/page.jsx",
                      lineNumber: 243,
                      columnNumber: 9,
                    },
                    this
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/src/app/pricing/page.jsx",
                lineNumber: 240,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Footer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "default"
              ],
              {},
              void 0,
              false,
              {
                fileName: "[project]/src/app/pricing/page.jsx",
                lineNumber: 418,
                columnNumber: 7,
              },
              this
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/src/app/pricing/page.jsx",
          lineNumber: 237,
          columnNumber: 5,
        },
        this
      );
    }
    _s(PricingPage, "pjrJEd7TlOjEr2QIDJjcaxNtx3Y=");
    _c2 = PricingPage;
    var _c, _c1, _c2;
    __turbopack_context__.k.register(_c, "Check");
    __turbopack_context__.k.register(_c1, "PlanCard");
    __turbopack_context__.k.register(_c2, "PricingPage");
    if (
      typeof globalThis.$RefreshHelpers$ === "object" &&
      globalThis.$RefreshHelpers !== null
    ) {
      __turbopack_context__.k.registerExports(
        __turbopack_context__.m,
        globalThis.$RefreshHelpers$
      );
    }
  },
]);

//# sourceMappingURL=src_app_62b412d7._.js.map
