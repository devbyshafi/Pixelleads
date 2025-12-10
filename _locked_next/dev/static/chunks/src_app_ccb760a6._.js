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
  "[project]/src/app/order/page.jsx [app-client] (ecmascript)",
  (__turbopack_context__) => {
    "use strict";

    __turbopack_context__.s(["default", () => OrderPage]);
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/styled-jsx/style.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/next/navigation.js [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)"
      );
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)"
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
    var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ =
      __turbopack_context__.i(
        "[project]/node_modules/react-icons/fi/index.mjs [app-client] (ecmascript)"
      );
    var _s = __turbopack_context__.k.signature();
    ("use client");
    const steps = [
      {
        key: "contact",
        label: "Contact",
        icon: /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "FiUser"
          ],
          {},
          void 0,
          false,
          {
            fileName: "[project]/src/app/order/page.jsx",
            lineNumber: 15,
            columnNumber: 48,
          },
          ("TURBOPACK compile-time value", void 0)
        ),
      },
      {
        key: "company",
        label: "Company",
        icon: /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "FiBriefcase"
          ],
          {},
          void 0,
          false,
          {
            fileName: "[project]/src/app/order/page.jsx",
            lineNumber: 16,
            columnNumber: 48,
          },
          ("TURBOPACK compile-time value", void 0)
        ),
      },
      {
        key: "dataset",
        label: "Dataset",
        icon: /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "FiDatabase"
          ],
          {},
          void 0,
          false,
          {
            fileName: "[project]/src/app/order/page.jsx",
            lineNumber: 17,
            columnNumber: 48,
          },
          ("TURBOPACK compile-time value", void 0)
        ),
      },
      {
        key: "delivery",
        label: "Delivery",
        icon: /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "FiSliders"
          ],
          {},
          void 0,
          false,
          {
            fileName: "[project]/src/app/order/page.jsx",
            lineNumber: 18,
            columnNumber: 48,
          },
          ("TURBOPACK compile-time value", void 0)
        ),
      },
      {
        key: "review",
        label: "Review",
        icon: /*#__PURE__*/ (0,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "jsxDEV"
        ])(
          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
            "FiCheckCircle"
          ],
          {},
          void 0,
          false,
          {
            fileName: "[project]/src/app/order/page.jsx",
            lineNumber: 19,
            columnNumber: 48,
          },
          ("TURBOPACK compile-time value", void 0)
        ),
      },
    ];
    const emptyForm = {
      // Contact
      name: "",
      email: "",
      phone: "",
      whatsapp: "",
      // Company
      company: "",
      website: "",
      country: "",
      // Dataset
      category: "",
      region: "",
      volume: "",
      filters: "",
      // Delivery
      deadline: "",
      format: "CSV",
      budget: "",
      // Meta
      agree: false,
      // From pricing (optional)
      plan: "",
      price: "",
    };
    const PLAN_LABELS = {
      starter: "Starter",
      growth: "Growth",
      pro: "Pro",
      scale: "Scale",
      business: "Business",
      enterprise: "Enterprise",
      enterprise_plus: "Enterprise+",
    };
    const fade = {
      initial: {
        opacity: 0,
        y: 12,
      },
      animate: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.28,
        },
      },
      exit: {
        opacity: 0,
        y: -12,
        transition: {
          duration: 0.2,
        },
      },
    };
    // Converts "US,CA,UK:Auto Dealers" -> { region: "US, CA, UK", category: "Auto Dealers" }
    function parseIndustryParam(raw = "") {
      if (!raw)
        return {
          region: "",
          category: "",
        };
      const [left, right] = raw.split(":");
      return {
        region: (left || "").replaceAll(",", ", ").trim(),
        category: (right || "").trim(),
      };
    }
    function OrderPage() {
      _s();
      const params = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useSearchParams"
      ])();
      const [stepIndex, setStepIndex] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(0);
      const [form, setForm] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(emptyForm);
      const [loading, setLoading] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(false);
      const [result, setResult] = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useState"
      ])(null); // {ok, message}
      // ---- Prefill from pricing page (runs once) ----
      (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useEffect"
      ])(
        {
          "OrderPage.useEffect": () => {
            if (!params) return;
            const industry = params.get("industry") || "";
            const leadType = params.get("leadType") || "";
            const quantity = params.get("quantity") || "";
            const budget = params.get("budget") || "";
            const plan = params.get("plan") || "";
            const price = params.get("price") || "";
            const intent = params.get("intent") || ""; // optional
            const { region, category: categoryFromIndustry } =
              parseIndustryParam(industry);
            setForm(
              {
                "OrderPage.useEffect": (f) => ({
                  ...f,
                  // dataset from query
                  category: categoryFromIndustry || leadType || f.category,
                  region: region || f.region,
                  volume: quantity ? `${quantity}` : f.volume,
                  budget: budget || f.budget,
                  // plan info
                  plan: plan || f.plan,
                  price: price ? String(price) : f.price,
                }),
              }["OrderPage.useEffect"]
            );
            // Optional UX: if user clicked “Questions?” jump to Contact step; else jump to Dataset
            if (intent === "question") {
              setStepIndex(0);
            } else if (industry || leadType || quantity || budget || plan) {
              setStepIndex(2); // take them straight to Dataset to review the prefilled fields
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
          },
        }["OrderPage.useEffect"],
        []
      ); // once on mount
      const current = steps[stepIndex];
      const set = (patch) =>
        setForm((f) => ({
          ...f,
          ...patch,
        }));
      const isStepValid = (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "useMemo"
      ])(
        {
          "OrderPage.useMemo[isStepValid]": () => {
            switch (current.key) {
              case "contact":
                return form.name.trim() && /\S+@\S+\.\S+/.test(form.email);
              case "company":
                return form.company.trim() && form.country.trim();
              case "dataset":
                return (
                  form.category.trim() &&
                  form.region.trim() &&
                  form.volume.trim()
                );
              case "delivery":
                return form.format && form.budget.trim();
              case "review":
                return form.agree;
              default:
                return true;
            }
          },
        }["OrderPage.useMemo[isStepValid]"],
        [current.key, form]
      );
      const next = () => setStepIndex((i) => Math.min(i + 1, steps.length - 1));
      const prev = () => setStepIndex((i) => Math.max(i - 1, 0));
      async function onSubmit() {
        if (!isStepValid) return;
        setLoading(true);
        setResult(null);
        try {
          const res = await fetch("/api/order", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
          });
          const ct = res.headers.get("content-type") || "";
          const payload = ct.includes("application/json")
            ? await res.json()
            : {
                error: (await res.text()).slice(0, 300),
              };
          if (res.ok && payload.ok) {
            setResult({
              ok: true,
              message: "Request sent. We’ll reply shortly.",
            });
            setForm(emptyForm);
            setStepIndex(0);
          } else {
            throw new Error(payload?.error || `HTTP ${res.status}`);
          }
        } catch (e) {
          setResult({
            ok: false,
            message: e.message || "Failed to send.",
          });
        } finally {
          setLoading(false);
        }
      }
      const hasPlan = Boolean(form.plan);
      const planLabel = PLAN_LABELS[form.plan] || "";
      const priceLabel = form.price ? `$${form.price}` : "";
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "main",
        {
          className:
            "jsx-d9fa1a2574ee410e" +
            " " +
            "min-h-screen bg-[var(--bg)] text-[var(--text)]",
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
                fileName: "[project]/src/app/order/page.jsx",
                lineNumber: 166,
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
                className:
                  "jsx-d9fa1a2574ee410e" +
                  " " +
                  "lg:grid lg:grid-cols-[240px_1fr]",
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
                      fileName: "[project]/src/app/order/page.jsx",
                      lineNumber: 168,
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
                      className: "jsx-d9fa1a2574ee410e" + " " + "w-full",
                      children: [
                        /*#__PURE__*/ (0,
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                          "jsxDEV"
                        ])(
                          "section",
                          {
                            className:
                              "jsx-d9fa1a2574ee410e" +
                              " " +
                              "max-w-7xl mx-auto px-6 md:px-10 pt-8 md:pt-10 pb-6",
                            children: /*#__PURE__*/ (0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                              "jsxDEV"
                            ])(
                              "div",
                              {
                                className:
                                  "jsx-d9fa1a2574ee410e" +
                                  " " +
                                  "rounded-3xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-6 md:p-8",
                                children: [
                                  hasPlan &&
                                    /*#__PURE__*/ (0,
                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                      "jsxDEV"
                                    ])(
                                      "div",
                                      {
                                        className:
                                          "jsx-d9fa1a2574ee410e" +
                                          " " +
                                          "mb-4 flex items-center gap-2 text-sm",
                                        children: [
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "span",
                                            {
                                              className:
                                                "jsx-d9fa1a2574ee410e" +
                                                " " +
                                                "inline-flex items-center gap-2 rounded-full border border-[color:var(--divider)] bg-[color:var(--chip-bg)] px-3 py-1",
                                              children: [
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                    "FiPackage"
                                                  ],
                                                  {
                                                    className: "opacity-80",
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName:
                                                      "[project]/src/app/order/page.jsx",
                                                    lineNumber: 179,
                                                    columnNumber: 21,
                                                  },
                                                  this
                                                ),
                                                "Selected: ",
                                                /*#__PURE__*/ (0,
                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                  "jsxDEV"
                                                ])(
                                                  "strong",
                                                  {
                                                    className:
                                                      "jsx-d9fa1a2574ee410e" +
                                                      " " +
                                                      "font-semibold",
                                                    children: planLabel,
                                                  },
                                                  void 0,
                                                  false,
                                                  {
                                                    fileName:
                                                      "[project]/src/app/order/page.jsx",
                                                    lineNumber: 180,
                                                    columnNumber: 31,
                                                  },
                                                  this
                                                ),
                                                priceLabel &&
                                                  /*#__PURE__*/ (0,
                                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                    "jsxDEV"
                                                  ])(
                                                    "span",
                                                    {
                                                      className:
                                                        "jsx-d9fa1a2574ee410e" +
                                                        " " +
                                                        "text-[color:var(--muted)]",
                                                      children: [
                                                        "(",
                                                        priceLabel,
                                                        ")",
                                                      ],
                                                    },
                                                    void 0,
                                                    true,
                                                    {
                                                      fileName:
                                                        "[project]/src/app/order/page.jsx",
                                                      lineNumber: 181,
                                                      columnNumber: 36,
                                                    },
                                                    this
                                                  ),
                                              ],
                                            },
                                            void 0,
                                            true,
                                            {
                                              fileName:
                                                "[project]/src/app/order/page.jsx",
                                              lineNumber: 178,
                                              columnNumber: 19,
                                            },
                                            this
                                          ),
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "button",
                                            {
                                              onClick: () =>
                                                set({
                                                  plan: "",
                                                  price: "",
                                                }),
                                              className:
                                                "jsx-d9fa1a2574ee410e" +
                                                " " +
                                                "text-xs underline decoration-dotted opacity-80 hover:opacity-100",
                                              children: "clear",
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/src/app/order/page.jsx",
                                              lineNumber: 183,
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
                                          "[project]/src/app/order/page.jsx",
                                        lineNumber: 177,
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
                                        "jsx-d9fa1a2574ee410e" +
                                        " " +
                                        "relative",
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "div",
                                          {
                                            className:
                                              "jsx-d9fa1a2574ee410e" +
                                              " " +
                                              "absolute left-0 right-0 top-5 h-[2px] bg-white/5",
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/src/app/order/page.jsx",
                                            lineNumber: 194,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          "ol",
                                          {
                                            className:
                                              "jsx-d9fa1a2574ee410e" +
                                              " " +
                                              "relative z-10 grid grid-cols-5 gap-3",
                                            children: steps.map((s, i) => {
                                              const active = i === stepIndex;
                                              const done = i < stepIndex;
                                              return /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "li",
                                                {
                                                  className:
                                                    "jsx-d9fa1a2574ee410e" +
                                                    " " +
                                                    "flex flex-col items-center",
                                                  children: [
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "button",
                                                      {
                                                        onClick: () =>
                                                          done
                                                            ? setStepIndex(i)
                                                            : null,
                                                        "aria-current": active
                                                          ? "step"
                                                          : undefined,
                                                        className:
                                                          "jsx-d9fa1a2574ee410e" +
                                                          " " +
                                                          `flex items-center justify-center w-10 h-10 rounded-full border transition
                            ${
                              active
                                ? "border-teal-400 text-teal-300"
                                : done
                                ? "border-teal-500/60 bg-teal-500/10 text-teal-200"
                                : "border-white/10 text-[color:var(--muted)]"
                            }`,
                                                        children: s.icon,
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/order/page.jsx",
                                                        lineNumber: 201,
                                                        columnNumber: 25,
                                                      },
                                                      this
                                                    ),
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "span",
                                                      {
                                                        className:
                                                          "jsx-d9fa1a2574ee410e" +
                                                          " " +
                                                          `mt-2 text-xs ${
                                                            active
                                                              ? "text-teal-300"
                                                              : "text-[color:var(--muted)]"
                                                          }`,
                                                        children: s.label,
                                                      },
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/order/page.jsx",
                                                        lineNumber: 211,
                                                        columnNumber: 25,
                                                      },
                                                      this
                                                    ),
                                                  ],
                                                },
                                                s.key,
                                                true,
                                                {
                                                  fileName:
                                                    "[project]/src/app/order/page.jsx",
                                                  lineNumber: 200,
                                                  columnNumber: 23,
                                                },
                                                this
                                              );
                                            }),
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/src/app/order/page.jsx",
                                            lineNumber: 195,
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
                                        "[project]/src/app/order/page.jsx",
                                      lineNumber: 193,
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
                                        "jsx-d9fa1a2574ee410e" +
                                        " " +
                                        "mt-8 rounded-2xl border border-[color:var(--card-border)] bg-[color:var(--panel)] p-6",
                                      children: [
                                        /*#__PURE__*/ (0,
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                          "jsxDEV"
                                        ])(
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "AnimatePresence"
                                          ],
                                          {
                                            mode: "wait",
                                            children: /*#__PURE__*/ (0,
                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                              "jsxDEV"
                                            ])(
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "motion"
                                              ].div,
                                              {
                                                ...fade,
                                                children: [
                                                  current.key === "contact" &&
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "div",
                                                      {
                                                        className:
                                                          "jsx-d9fa1a2574ee410e" +
                                                          " " +
                                                          "grid md:grid-cols-2 gap-4",
                                                        children: [
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Full Name *",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.name,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        name: e
                                                                          .target
                                                                          .value,
                                                                      }),
                                                                    placeholder:
                                                                      "Your name",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 227,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 226,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label: "Email *",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.email,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        email:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "you@company.com",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 230,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 229,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label: "Phone",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.phone,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        phone:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "+60 111 290 7182",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 233,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 232,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label: "WhatsApp",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.whatsapp,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        whatsapp:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "+60 111 290 7182",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 236,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 235,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                        ],
                                                      },
                                                      void 0,
                                                      true,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/order/page.jsx",
                                                        lineNumber: 225,
                                                        columnNumber: 23,
                                                      },
                                                      this
                                                    ),
                                                  current.key === "company" &&
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "div",
                                                      {
                                                        className:
                                                          "jsx-d9fa1a2574ee410e" +
                                                          " " +
                                                          "grid md:grid-cols-3 gap-4",
                                                        children: [
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Company *",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.company,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        company:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "PixelLeads",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 244,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 243,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label: "Website",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.website,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        website:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "https://pixelleads.store",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 247,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 246,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Country *",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.country,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        country:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "Malaysia",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 250,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 249,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                        ],
                                                      },
                                                      void 0,
                                                      true,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/order/page.jsx",
                                                        lineNumber: 242,
                                                        columnNumber: 23,
                                                      },
                                                      this
                                                    ),
                                                  current.key === "dataset" &&
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "div",
                                                      {
                                                        className:
                                                          "jsx-d9fa1a2574ee410e" +
                                                          " " +
                                                          "grid md:grid-cols-3 gap-4",
                                                        children: [
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Category *",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.category,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        category:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "e.g., B2B emails, E-commerce sellers",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 258,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 257,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Target Region *",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.region,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        region:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "e.g., Malaysia + SG",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 261,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 260,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Desired Volume *",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.volume,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        volume:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "e.g., 50k records",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 264,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 263,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Filters / Criteria",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "textarea",
                                                                  {
                                                                    value:
                                                                      form.filters,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        filters:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "Titles, industries, revenue, tech stack, etc.",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp min-h-[110px]",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 267,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 266,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                        ],
                                                      },
                                                      void 0,
                                                      true,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/order/page.jsx",
                                                        lineNumber: 256,
                                                        columnNumber: 23,
                                                      },
                                                      this
                                                    ),
                                                  current.key === "delivery" &&
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "div",
                                                      {
                                                        className:
                                                          "jsx-d9fa1a2574ee410e" +
                                                          " " +
                                                          "grid md:grid-cols-3 gap-4",
                                                        children: [
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Deadline (target)",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    type: "date",
                                                                    value:
                                                                      form.deadline,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        deadline:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 275,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 274,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label: "Format",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "select",
                                                                  {
                                                                    value:
                                                                      form.format,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        format:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                    children: [
                                                                      /*#__PURE__*/ (0,
                                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                        "jsxDEV"
                                                                      ])(
                                                                        "option",
                                                                        {
                                                                          className:
                                                                            "jsx-d9fa1a2574ee410e",
                                                                          children:
                                                                            "CSV",
                                                                        },
                                                                        void 0,
                                                                        false,
                                                                        {
                                                                          fileName:
                                                                            "[project]/src/app/order/page.jsx",
                                                                          lineNumber: 279,
                                                                          columnNumber: 29,
                                                                        },
                                                                        this
                                                                      ),
                                                                      /*#__PURE__*/ (0,
                                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                        "jsxDEV"
                                                                      ])(
                                                                        "option",
                                                                        {
                                                                          className:
                                                                            "jsx-d9fa1a2574ee410e",
                                                                          children:
                                                                            "XLSX",
                                                                        },
                                                                        void 0,
                                                                        false,
                                                                        {
                                                                          fileName:
                                                                            "[project]/src/app/order/page.jsx",
                                                                          lineNumber: 280,
                                                                          columnNumber: 29,
                                                                        },
                                                                        this
                                                                      ),
                                                                      /*#__PURE__*/ (0,
                                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                        "jsxDEV"
                                                                      ])(
                                                                        "option",
                                                                        {
                                                                          className:
                                                                            "jsx-d9fa1a2574ee410e",
                                                                          children:
                                                                            "Google Sheet",
                                                                        },
                                                                        void 0,
                                                                        false,
                                                                        {
                                                                          fileName:
                                                                            "[project]/src/app/order/page.jsx",
                                                                          lineNumber: 281,
                                                                          columnNumber: 29,
                                                                        },
                                                                        this
                                                                      ),
                                                                      /*#__PURE__*/ (0,
                                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                        "jsxDEV"
                                                                      ])(
                                                                        "option",
                                                                        {
                                                                          className:
                                                                            "jsx-d9fa1a2574ee410e",
                                                                          children:
                                                                            "JSON",
                                                                        },
                                                                        void 0,
                                                                        false,
                                                                        {
                                                                          fileName:
                                                                            "[project]/src/app/order/page.jsx",
                                                                          lineNumber: 282,
                                                                          columnNumber: 29,
                                                                        },
                                                                        this
                                                                      ),
                                                                    ],
                                                                  },
                                                                  void 0,
                                                                  true,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 278,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 277,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            Field,
                                                            {
                                                              label:
                                                                "Budget (USD) *",
                                                              children:
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    value:
                                                                      form.budget,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        budget:
                                                                          e
                                                                            .target
                                                                            .value,
                                                                      }),
                                                                    placeholder:
                                                                      "e.g., 300–800",
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "inp",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 286,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 285,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                        ],
                                                      },
                                                      void 0,
                                                      true,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/order/page.jsx",
                                                        lineNumber: 273,
                                                        columnNumber: 23,
                                                      },
                                                      this
                                                    ),
                                                  current.key === "review" &&
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      "div",
                                                      {
                                                        className:
                                                          "jsx-d9fa1a2574ee410e" +
                                                          " " +
                                                          "space-y-4",
                                                        children: [
                                                          hasPlan &&
                                                            /*#__PURE__*/ (0,
                                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                              "jsxDEV"
                                                            ])(
                                                              "div",
                                                              {
                                                                className:
                                                                  "jsx-d9fa1a2574ee410e" +
                                                                  " " +
                                                                  "rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-4",
                                                                children: [
                                                                  /*#__PURE__*/ (0,
                                                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                    "jsxDEV"
                                                                  ])(
                                                                    "div",
                                                                    {
                                                                      className:
                                                                        "jsx-d9fa1a2574ee410e" +
                                                                        " " +
                                                                        "text-sm text-[color:var(--muted)] mb-1",
                                                                      children:
                                                                        "Package",
                                                                    },
                                                                    void 0,
                                                                    false,
                                                                    {
                                                                      fileName:
                                                                        "[project]/src/app/order/page.jsx",
                                                                      lineNumber: 295,
                                                                      columnNumber: 29,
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
                                                                        "jsx-d9fa1a2574ee410e" +
                                                                        " " +
                                                                        "text-sm",
                                                                      children:
                                                                        [
                                                                          planLabel,
                                                                          " ",
                                                                          priceLabel &&
                                                                            /*#__PURE__*/ (0,
                                                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                              "jsxDEV"
                                                                            ])(
                                                                              "span",
                                                                              {
                                                                                className:
                                                                                  "jsx-d9fa1a2574ee410e",
                                                                                children:
                                                                                  [
                                                                                    "— ",
                                                                                    priceLabel,
                                                                                  ],
                                                                              },
                                                                              void 0,
                                                                              true,
                                                                              {
                                                                                fileName:
                                                                                  "[project]/src/app/order/page.jsx",
                                                                                lineNumber: 297,
                                                                                columnNumber: 58,
                                                                              },
                                                                              this
                                                                            ),
                                                                        ],
                                                                    },
                                                                    void 0,
                                                                    true,
                                                                    {
                                                                      fileName:
                                                                        "[project]/src/app/order/page.jsx",
                                                                      lineNumber: 296,
                                                                      columnNumber: 29,
                                                                    },
                                                                    this
                                                                  ),
                                                                ],
                                                              },
                                                              void 0,
                                                              true,
                                                              {
                                                                fileName:
                                                                  "[project]/src/app/order/page.jsx",
                                                                lineNumber: 294,
                                                                columnNumber: 27,
                                                              },
                                                              this
                                                            ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            ReviewRow,
                                                            {
                                                              title: "Contact",
                                                              lines: [
                                                                form.name ||
                                                                  "—",
                                                                form.email ||
                                                                  "—",
                                                                form.phone ||
                                                                  "—",
                                                                form.whatsapp ||
                                                                  "—",
                                                              ],
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 302,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            ReviewRow,
                                                            {
                                                              title: "Company",
                                                              lines: [
                                                                form.company ||
                                                                  "—",
                                                                form.website ||
                                                                  "—",
                                                                form.country ||
                                                                  "—",
                                                              ],
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 308,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            ReviewRow,
                                                            {
                                                              title: "Dataset",
                                                              lines: [
                                                                `Category: ${
                                                                  form.category ||
                                                                  "—"
                                                                }`,
                                                                `Region: ${
                                                                  form.region ||
                                                                  "—"
                                                                }`,
                                                                `Volume: ${
                                                                  form.volume ||
                                                                  "—"
                                                                }`,
                                                                `Filters: ${
                                                                  form.filters ||
                                                                  "—"
                                                                }`,
                                                              ],
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 313,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            ReviewRow,
                                                            {
                                                              title: "Delivery",
                                                              lines: [
                                                                `Deadline: ${
                                                                  form.deadline ||
                                                                  "—"
                                                                }`,
                                                                `Format: ${
                                                                  form.format ||
                                                                  "—"
                                                                }`,
                                                                `Budget: ${
                                                                  form.budget ||
                                                                  "—"
                                                                }`,
                                                              ],
                                                            },
                                                            void 0,
                                                            false,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 319,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                          /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            "label",
                                                            {
                                                              className:
                                                                "jsx-d9fa1a2574ee410e" +
                                                                " " +
                                                                "flex items-start gap-3 text-sm",
                                                              children: [
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "input",
                                                                  {
                                                                    type: "checkbox",
                                                                    checked:
                                                                      form.agree,
                                                                    onChange: (
                                                                      e
                                                                    ) =>
                                                                      set({
                                                                        agree:
                                                                          e
                                                                            .target
                                                                            .checked,
                                                                      }),
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e" +
                                                                      " " +
                                                                      "mt-1 h-4 w-4 rounded border-[color:var(--card-border)] bg-[color:var(--card-bg)]",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 325,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  "span",
                                                                  {
                                                                    className:
                                                                      "jsx-d9fa1a2574ee410e",
                                                                    children:
                                                                      "I confirm these details are correct and agree to be contacted about this order.",
                                                                  },
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 331,
                                                                    columnNumber: 27,
                                                                  },
                                                                  this
                                                                ),
                                                              ],
                                                            },
                                                            void 0,
                                                            true,
                                                            {
                                                              fileName:
                                                                "[project]/src/app/order/page.jsx",
                                                              lineNumber: 324,
                                                              columnNumber: 25,
                                                            },
                                                            this
                                                          ),
                                                        ],
                                                      },
                                                      void 0,
                                                      true,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/order/page.jsx",
                                                        lineNumber: 292,
                                                        columnNumber: 23,
                                                      },
                                                      this
                                                    ),
                                                ],
                                              },
                                              current.key,
                                              true,
                                              {
                                                fileName:
                                                  "[project]/src/app/order/page.jsx",
                                                lineNumber: 223,
                                                columnNumber: 19,
                                              },
                                              this
                                            ),
                                          },
                                          void 0,
                                          false,
                                          {
                                            fileName:
                                              "[project]/src/app/order/page.jsx",
                                            lineNumber: 222,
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
                                              "jsx-d9fa1a2574ee410e" +
                                              " " +
                                              "mt-6 flex items-center justify-between",
                                            children: [
                                              /*#__PURE__*/ (0,
                                              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                "jsxDEV"
                                              ])(
                                                "button",
                                                {
                                                  onClick: prev,
                                                  disabled: stepIndex === 0,
                                                  className:
                                                    "jsx-d9fa1a2574ee410e" +
                                                    " " +
                                                    "btn-secondary disabled:opacity-50",
                                                  children: [
                                                    /*#__PURE__*/ (0,
                                                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                      "jsxDEV"
                                                    ])(
                                                      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                        "FiArrowLeft"
                                                      ],
                                                      {},
                                                      void 0,
                                                      false,
                                                      {
                                                        fileName:
                                                          "[project]/src/app/order/page.jsx",
                                                        lineNumber: 341,
                                                        columnNumber: 21,
                                                      },
                                                      this
                                                    ),
                                                    " Back",
                                                  ],
                                                },
                                                void 0,
                                                true,
                                                {
                                                  fileName:
                                                    "[project]/src/app/order/page.jsx",
                                                  lineNumber: 340,
                                                  columnNumber: 19,
                                                },
                                                this
                                              ),
                                              current.key !== "review"
                                                ? /*#__PURE__*/ (0,
                                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                    "jsxDEV"
                                                  ])(
                                                    "button",
                                                    {
                                                      onClick: next,
                                                      disabled: !isStepValid,
                                                      className:
                                                        "jsx-d9fa1a2574ee410e" +
                                                        " " +
                                                        "btn-primary disabled:opacity-50",
                                                      children: [
                                                        "Next ",
                                                        /*#__PURE__*/ (0,
                                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                          "jsxDEV"
                                                        ])(
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "FiArrowRight"
                                                          ],
                                                          {},
                                                          void 0,
                                                          false,
                                                          {
                                                            fileName:
                                                              "[project]/src/app/order/page.jsx",
                                                            lineNumber: 346,
                                                            columnNumber: 28,
                                                          },
                                                          this
                                                        ),
                                                      ],
                                                    },
                                                    void 0,
                                                    true,
                                                    {
                                                      fileName:
                                                        "[project]/src/app/order/page.jsx",
                                                      lineNumber: 345,
                                                      columnNumber: 21,
                                                    },
                                                    this
                                                  )
                                                : /*#__PURE__*/ (0,
                                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                    "jsxDEV"
                                                  ])(
                                                    "button",
                                                    {
                                                      onClick: onSubmit,
                                                      disabled:
                                                        !isStepValid || loading,
                                                      className:
                                                        "jsx-d9fa1a2574ee410e" +
                                                        " " +
                                                        "btn-primary disabled:opacity-50",
                                                      children: loading
                                                        ? "Sending..."
                                                        : /*#__PURE__*/ (0,
                                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                            "jsxDEV"
                                                          ])(
                                                            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                              "Fragment"
                                                            ],
                                                            {
                                                              children: [
                                                                "Submit Order ",
                                                                /*#__PURE__*/ (0,
                                                                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                  "jsxDEV"
                                                                ])(
                                                                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                                                    "FiSend"
                                                                  ],
                                                                  {},
                                                                  void 0,
                                                                  false,
                                                                  {
                                                                    fileName:
                                                                      "[project]/src/app/order/page.jsx",
                                                                    lineNumber: 350,
                                                                    columnNumber: 64,
                                                                  },
                                                                  this
                                                                ),
                                                              ],
                                                            },
                                                            void 0,
                                                            true
                                                          ),
                                                    },
                                                    void 0,
                                                    false,
                                                    {
                                                      fileName:
                                                        "[project]/src/app/order/page.jsx",
                                                      lineNumber: 349,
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
                                              "[project]/src/app/order/page.jsx",
                                            lineNumber: 339,
                                            columnNumber: 17,
                                          },
                                          this
                                        ),
                                        result &&
                                          /*#__PURE__*/ (0,
                                          __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                                            "jsxDEV"
                                          ])(
                                            "div",
                                            {
                                              className:
                                                "jsx-d9fa1a2574ee410e" +
                                                " " +
                                                `mt-4 rounded-xl border p-3 text-sm ${
                                                  result.ok
                                                    ? "border-teal-500/40 bg-teal-500/10"
                                                    : "border-rose-500/40 bg-rose-500/10"
                                                }`,
                                              children: result.message,
                                            },
                                            void 0,
                                            false,
                                            {
                                              fileName:
                                                "[project]/src/app/order/page.jsx",
                                              lineNumber: 357,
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
                                        "[project]/src/app/order/page.jsx",
                                      lineNumber: 221,
                                      columnNumber: 15,
                                    },
                                    this
                                  ),
                                ],
                              },
                              void 0,
                              true,
                              {
                                fileName: "[project]/src/app/order/page.jsx",
                                lineNumber: 173,
                                columnNumber: 13,
                              },
                              this
                            ),
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/order/page.jsx",
                            lineNumber: 172,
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
                            className: "jsx-d9fa1a2574ee410e" + " " + "h-6",
                          },
                          void 0,
                          false,
                          {
                            fileName: "[project]/src/app/order/page.jsx",
                            lineNumber: 365,
                            columnNumber: 11,
                          },
                          this
                        ),
                      ],
                    },
                    void 0,
                    true,
                    {
                      fileName: "[project]/src/app/order/page.jsx",
                      lineNumber: 170,
                      columnNumber: 9,
                    },
                    this
                  ),
                ],
              },
              void 0,
              true,
              {
                fileName: "[project]/src/app/order/page.jsx",
                lineNumber: 167,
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
                fileName: "[project]/src/app/order/page.jsx",
                lineNumber: 369,
                columnNumber: 7,
              },
              this
            ),
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                "default"
              ],
              {
                id: "d9fa1a2574ee410e",
                children:
                  ".inp{background:var(--card-bg);border:1px solid var(--card-border);border-radius:.75rem;outline:none;width:100%;padding:.7rem .9rem}.inp:focus{border-color:#2dd4bf99;box-shadow:0 0 0 3px #2dd4bf1f}.btn-primary{color:#0b0f19;background:#072F1F;border-radius:.75rem;align-items:center;gap:.5rem;padding:.7rem 1rem;font-weight:600;display:inline-flex}.btn-primary:hover{background:#2dd4bf}.btn-secondary{border:1px solid var(--card-border);background:var(--card-bg);color:var(--text);border-radius:.75rem;align-items:center;gap:.5rem;padding:.7rem 1rem;font-weight:600;display:inline-flex}.btn-secondary:hover{border-color:#2dd4bf80}",
              },
              void 0,
              false,
              void 0,
              this
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/src/app/order/page.jsx",
          lineNumber: 165,
          columnNumber: 5,
        },
        this
      );
    }
    _s(OrderPage, "oWgahxjC8SVnrNDoqtjvVc4E59M=", false, function () {
      return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
          "useSearchParams"
        ],
      ];
    });
    _c = OrderPage;
    function Field({ label, children }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "label",
        {
          className: "flex flex-col gap-2",
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "span",
              {
                className: "text-sm text-[color:var(--muted)]",
                children: label,
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/order/page.jsx",
                lineNumber: 403,
                columnNumber: 7,
              },
              this
            ),
            children,
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/src/app/order/page.jsx",
          lineNumber: 402,
          columnNumber: 5,
        },
        this
      );
    }
    _c1 = Field;
    function ReviewRow({ title, lines }) {
      return /*#__PURE__*/ (0,
      __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
        "jsxDEV"
      ])(
        "div",
        {
          className:
            "rounded-xl border border-[color:var(--card-border)] bg-[color:var(--card-bg)] p-4",
          children: [
            /*#__PURE__*/ (0,
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
              "jsxDEV"
            ])(
              "div",
              {
                className: "text-sm text-[color:var(--muted)] mb-1",
                children: title,
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/order/page.jsx",
                lineNumber: 412,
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
                className: "text-sm space-y-1",
                children: lines.map((t, i) =>
                  /*#__PURE__*/ (0,
                  __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__[
                    "jsxDEV"
                  ])(
                    "li",
                    {
                      children: t,
                    },
                    i,
                    false,
                    {
                      fileName: "[project]/src/app/order/page.jsx",
                      lineNumber: 413,
                      columnNumber: 59,
                    },
                    this
                  )
                ),
              },
              void 0,
              false,
              {
                fileName: "[project]/src/app/order/page.jsx",
                lineNumber: 413,
                columnNumber: 7,
              },
              this
            ),
          ],
        },
        void 0,
        true,
        {
          fileName: "[project]/src/app/order/page.jsx",
          lineNumber: 411,
          columnNumber: 5,
        },
        this
      );
    }
    _c2 = ReviewRow;
    var _c, _c1, _c2;
    __turbopack_context__.k.register(_c, "OrderPage");
    __turbopack_context__.k.register(_c1, "Field");
    __turbopack_context__.k.register(_c2, "ReviewRow");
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

//# sourceMappingURL=src_app_ccb760a6._.js.map
