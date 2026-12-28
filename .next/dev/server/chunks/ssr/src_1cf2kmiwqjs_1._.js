module.exports=[(()=>{"use strict";return["[project]/src/components/CookieConsent.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>CookieConsent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function CookieConsent({ lang }) {
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTranslations"])(lang);
    const cookiesPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLocalizedPath"])('cookies', lang);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
        const consent = undefined;
    }, []);
    if (!visible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "cookie-consent-banner",
        role: "region",
        "aria-label": t.cookie.heading,
        className: "fixed bottom-0 inset-x-0 z-50 p-4 bg-[#0f1011]/95 border-t border-[#23252a] shadow-2xl backdrop-blur-md transition-transform duration-300 text-[#d0d6e0]",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-xs space-y-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "font-semibold text-[#f7f8f8] flex items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4 text-[#5e6ad2]",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: 1.75,
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        d: "M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CookieConsent.tsx",
                                        lineNumber: 44,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CookieConsent.tsx",
                                    lineNumber: 37,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: t.cookie.heading
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CookieConsent.tsx",
                                    lineNumber: 50,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CookieConsent.tsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "max-w-2xl leading-relaxed text-[#8a8f98]",
                            children: [
                                t.cookie.text,
                                ' ',
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: cookiesPath,
                                    className: "underline font-medium text-[#5e6ad2] hover:text-[#828fff] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5e6ad2] rounded",
                                    children: t.cookie.learnMore
                                }, void 0, false, {
                                    fileName: "[project]/src/components/CookieConsent.tsx",
                                    lineNumber: 54,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/CookieConsent.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/CookieConsent.tsx",
                    lineNumber: 35,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2.5 shrink-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        id: "cookie-accept-btn",
                        type: "button",
                        onClick: ()=>{
                            localStorage.setItem('user_consent_status', 'essential_accepted');
                            setVisible(false);
                        },
                        className: "px-4 py-2 text-xs font-medium rounded-[8px] bg-[#5e6ad2] hover:bg-[#828fff] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                        children: t.cookie.accept
                    }, void 0, false, {
                        fileName: "[project]/src/components/CookieConsent.tsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/CookieConsent.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/CookieConsent.tsx",
            lineNumber: 34,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/CookieConsent.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/Header.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LanguageSwitcher.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function Header({ lang, currentPath = '/' }) {
    const homePath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLocalizedPath"])('', lang);
    const toolsPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLocalizedPath"])('tools', lang);
    const isToolsActive = currentPath.includes('/tools');
    const toggleTheme = ()=>{
        const isLight = document.documentElement.classList.toggle('light');
        document.documentElement.classList.toggle('dark', !isLight);
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "border-b border-[#23252a] [html.light_&]:border-[#dbe0e8] bg-[#010102]/95 [html.light_&]:bg-[#f8f9fc]/95 backdrop-blur-xl sticky top-0 z-40 transition-colors w-full",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-5xl mx-auto px-2.5 sm:px-6 h-14 flex items-center justify-between gap-1.5 sm:gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    href: homePath,
                    className: "flex items-center gap-1.5 sm:gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-md p-0.5 sm:p-1 transition-opacity hover:opacity-90 shrink-0",
                    "aria-label": "YearsDays Home",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-7 h-7 sm:w-8 sm:h-8 rounded-[7px] sm:rounded-[8px] bg-[#0f1011] [html.light_&]:bg-[#edf1f5] border border-[#23252a] [html.light_&]:border-[#dbe0e8] flex items-center justify-center shadow-sm relative group-hover:border-[#34343a] [html.light_&]:group-hover:border-[#cdd3dd] transition-colors shrink-0 overflow-hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                viewBox: "0 0 32 32",
                                className: "w-4 h-4 sm:w-[22px] sm:h-[22px]",
                                fill: "none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                            id: "header-yd-grad",
                                            x1: "4",
                                            y1: "4",
                                            x2: "28",
                                            y2: "28",
                                            gradientUnits: "userSpaceOnUse",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                    offset: "0%",
                                                    stopColor: "#5e6ad2"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header.tsx",
                                                    lineNumber: 47,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                    offset: "100%",
                                                    stopColor: "#828fff"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Header.tsx",
                                                    lineNumber: 48,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 39,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 38,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "16",
                                        cy: "16",
                                        r: "10.5",
                                        stroke: "#2a2c33",
                                        className: "[html.light_&]:stroke-[#cdd3dd]",
                                        strokeWidth: "1.25",
                                        strokeDasharray: "2 2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 51,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M16 5.5 A10.5 10.5 0 1 1 5.5 16",
                                        stroke: "url(#header-yd-grad)",
                                        strokeWidth: "2",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 60,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M10.5 10.5 L16 16",
                                        stroke: "#f7f8f8",
                                        className: "[html.light_&]:stroke-[#0f1011]",
                                        strokeWidth: "2",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 66,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M21.5 10.5 L16 16",
                                        stroke: "url(#header-yd-grad)",
                                        strokeWidth: "2",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 73,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M16 16 L16 22.5",
                                        stroke: "#f7f8f8",
                                        className: "[html.light_&]:stroke-[#0f1011]",
                                        strokeWidth: "2",
                                        strokeLinecap: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 79,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "16",
                                        cy: "16",
                                        r: "2.5",
                                        fill: "url(#header-yd-grad)"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 86,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "16",
                                        cy: "16",
                                        r: "1.2",
                                        fill: "#ffffff"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 87,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "16",
                                        cy: "5.5",
                                        r: "1.5",
                                        fill: "#828fff",
                                        className: "[html.light_&]:fill-[#5e6ad2]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 88,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Header.tsx",
                                lineNumber: 32,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 31,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1 sm:gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold text-sm sm:text-base text-[#f7f8f8] [html.light_&]:text-[#0f1011] tracking-tight block leading-tight",
                                    children: [
                                        "Years",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[#828fff] [html.light_&]:text-[#5e6ad2]",
                                            children: "Days"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Header.tsx",
                                            lineNumber: 99,
                                            columnNumber: 20
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden sm:inline-block text-[9px] font-mono tracking-wider text-[#8a8f98] [html.light_&]:text-[#6b7280] bg-[#141516] [html.light_&]:bg-[#e5e9f0] border border-[#23252a] [html.light_&]:border-[#dbe0e8] px-1.5 py-0.5 rounded-[4px] leading-none",
                                    children: ".com"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 101,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Header.tsx",
                    lineNumber: 26,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: toolsPath,
                            className: `text-xs sm:text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[6px] h-8 px-2 sm:px-2.5 border flex items-center gap-1 sm:gap-1.5 ${isToolsActive ? 'bg-[#5e6ad2]/15 border-[#5e6ad2] text-[#828fff] [html.light_&]:bg-[#5e6ad2]/10 [html.light_&]:text-[#5e6ad2] [html.light_&]:border-[#5e6ad2] font-semibold shadow-sm' : 'text-[#d0d6e0] [html.light_&]:text-[#374151] hover:text-[#f7f8f8] [html.light_&]:hover:text-[#0f1011] border-[#23252a] [html.light_&]:border-[#dbe0e8] bg-[#0f1011] [html.light_&]:bg-[#edf1f5] hover:bg-[#141516] [html.light_&]:hover:bg-[#e2e7ec]'}`,
                            "aria-label": "View All Chronological Tools",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: `w-3.5 h-3.5 shrink-0 ${isToolsActive ? 'text-[#828fff] [html.light_&]:text-[#5e6ad2]' : 'text-[#5e6ad2]'}`,
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: 1.75,
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        d: "M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 128,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 117,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hidden sm:inline",
                                    children: "All "
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 134,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Tools"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 135,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 108,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LanguageSwitcher$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            currentLang: lang,
                            currentPath: currentPath
                        }, void 0, false, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 138,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            id: "theme-toggle",
                            type: "button",
                            onClick: toggleTheme,
                            className: "w-8 h-8 rounded-[6px] border border-[#23252a] [html.light_&]:border-[#dbe0e8] bg-[#0f1011] [html.light_&]:bg-[#edf1f5] text-[#8a8f98] [html.light_&]:text-[#6b7280] hover:text-[#f7f8f8] [html.light_&]:hover:text-[#0f1011] hover:border-[#34343a] [html.light_&]:hover:border-[#cdd3dd] transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] shrink-0",
                            "aria-label": "Toggle visual theme",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4 hidden [html.light_&]:block text-[#5e6ad2]",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: 2,
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        d: "M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 154,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 147,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4 block [html.light_&]:hidden text-[#f59e0b]",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: 2,
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        d: "M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Header.tsx",
                                        lineNumber: 167,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Header.tsx",
                                    lineNumber: 160,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Header.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Header.tsx",
                    lineNumber: 107,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Header.tsx",
            lineNumber: 25,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Header.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/LanguageBanner.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LanguageBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function LanguageBanner({ currentLang, currentPath = '/' }) {
    const [suggestion, setSuggestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
        const browserLang = undefined;
    }, [
        currentLang,
        currentPath
    ]);
    if (!suggestion) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "language-suggestion-banner",
        className: "bg-[#0f1011] border-b border-[#23252a] py-2 px-4 text-xs text-[#f7f8f8]",
        role: "region",
        "aria-label": "Language Suggestion",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-5xl mx-auto flex items-center justify-between gap-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            className: "w-3.5 h-3.5 text-[#5e6ad2]",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: 1.75,
                            viewBox: "0 0 24 24",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "12",
                                    cy: "12",
                                    r: "10"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LanguageBanner.tsx",
                                    lineNumber: 60,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M12 2a14.5 14.5 0 0 0 0 20M12 2a14.5 14.5 0 0 1 0 20M2 12h20",
                                    strokeLinecap: "round"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LanguageBanner.tsx",
                                    lineNumber: 61,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LanguageBanner.tsx",
                            lineNumber: 53,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-[#d0d6e0]",
                            children: suggestion.message
                        }, void 0, false, {
                            fileName: "[project]/src/components/LanguageBanner.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LanguageBanner.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: suggestion.href,
                            className: "font-medium text-[#5e6ad2] hover:text-[#828fff] underline underline-offset-2",
                            children: suggestion.linkText
                        }, void 0, false, {
                            fileName: "[project]/src/components/LanguageBanner.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                sessionStorage.setItem('dismiss_lang_banner', '1');
                                setSuggestion(null);
                            },
                            className: "text-[#8a8f98] hover:text-[#f7f8f8] font-mono text-xs px-1.5 py-0.5 rounded-[4px] hover:bg-[#141516] transition-colors",
                            "aria-label": "Dismiss language suggestion",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "w-3.5 h-3.5",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: 2,
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "18",
                                        y1: "6",
                                        x2: "6",
                                        y2: "18"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LanguageBanner.tsx",
                                        lineNumber: 94,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "6",
                                        y1: "6",
                                        x2: "18",
                                        y2: "18"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LanguageBanner.tsx",
                                        lineNumber: 95,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/LanguageBanner.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/LanguageBanner.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LanguageBanner.tsx",
                    lineNumber: 68,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/LanguageBanner.tsx",
            lineNumber: 51,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/LanguageBanner.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/LanguageSwitcher.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LanguageSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const LAUNCH_LANGS = [
    'en',
    'es',
    'pt'
];
function LanguageSwitcher({ currentLang, currentPath = '/' }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const currentInfo = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LOCALES"][currentLang] || {
        nativeName: currentLang.toUpperCase()
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative inline-block text-left shrink-0",
        id: "language-switcher",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: "lang-select",
                className: "sr-only",
                children: "Select Language"
            }, void 0, false, {
                fileName: "[project]/src/components/LanguageSwitcher.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-1 sm:gap-1.5 h-8 px-2 sm:px-2.5 rounded-[6px] border border-[#23252a] [html.light_&]:border-[#dbe0e8] bg-[#0f1011] [html.light_&]:bg-[#edf1f5] text-xs font-medium text-[#f7f8f8] [html.light_&]:text-[#0f1011] shadow-sm hover:border-[#34343a] [html.light_&]:hover:border-[#cdd3dd] transition-colors pointer-events-none",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "w-3.5 h-3.5 text-[#8a8f98] [html.light_&]:text-[#6b7280] shrink-0",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            strokeWidth: 1.75,
                            d: "M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LanguageSwitcher.tsx",
                            lineNumber: 34,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/LanguageSwitcher.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "sm:hidden font-semibold tracking-wide uppercase text-[11px] text-[#f7f8f8] [html.light_&]:text-[#0f1011]",
                        children: currentLang
                    }, void 0, false, {
                        fileName: "[project]/src/components/LanguageSwitcher.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hidden sm:inline font-medium text-xs text-[#f7f8f8] [html.light_&]:text-[#0f1011]",
                        children: currentInfo.nativeName
                    }, void 0, false, {
                        fileName: "[project]/src/components/LanguageSwitcher.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "w-3 h-3 text-[#8a8f98] [html.light_&]:text-[#6b7280] shrink-0 opacity-70",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 2,
                        viewBox: "0 0 24 24",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            d: "m19.5 8.25-7.5 7.5-7.5-7.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LanguageSwitcher.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/LanguageSwitcher.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LanguageSwitcher.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                id: "lang-select",
                "aria-label": "Change Language",
                className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer text-base",
                value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLocalizedPath"])(currentPath, currentLang),
                onChange: (e)=>{
                    if (e.target.value) {
                        router.push(e.target.value);
                    }
                },
                children: LAUNCH_LANGS.map((lang)=>{
                    const info = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LOCALES"][lang];
                    if (!info) return null;
                    const targetUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getLocalizedPath"])(currentPath, lang);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: targetUrl,
                        children: info.nativeName
                    }, lang, false, {
                        fileName: "[project]/src/components/LanguageSwitcher.tsx",
                        lineNumber: 74,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/LanguageSwitcher.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/LanguageSwitcher.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
}),"[project]/src/i18n/utils.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LOCALES",
    ()=>LOCALES,
    "SLUG_MAP",
    ()=>SLUG_MAP,
    "formatNumber",
    ()=>formatNumber,
    "getLocalizedPath",
    ()=>getLocalizedPath,
    "getTranslations",
    ()=>getTranslations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$en$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/en.json.[json].cjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$es$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/es.json.[json].cjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$pt$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/pt.json.[json].cjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$de$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/de.json.[json].cjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$fr$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/fr.json.[json].cjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$it$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/it.json.[json].cjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$tr$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/tr.json.[json].cjs [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
const LOCALES = {
    en: {
        name: 'English',
        nativeName: 'English',
        bcp47: 'en',
        dir: 'ltr'
    },
    es: {
        name: 'Spanish',
        nativeName: 'Español',
        bcp47: 'es',
        dir: 'ltr'
    },
    pt: {
        name: 'Portuguese',
        nativeName: 'Português',
        bcp47: 'pt-BR',
        dir: 'ltr'
    },
    de: {
        name: 'German',
        nativeName: 'Deutsch',
        bcp47: 'de',
        dir: 'ltr'
    },
    fr: {
        name: 'French',
        nativeName: 'Français',
        bcp47: 'fr',
        dir: 'ltr'
    },
    it: {
        name: 'Italian',
        nativeName: 'Italiano',
        bcp47: 'it',
        dir: 'ltr'
    },
    tr: {
        name: 'Turkish',
        nativeName: 'Türkçe',
        bcp47: 'tr',
        dir: 'ltr'
    }
};
const translations = {
    en: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$en$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    es: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$es$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    pt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$pt$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    de: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$de$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    fr: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$fr$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    it: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$it$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"],
    tr: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$tr$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"]
};
function getTranslations(lang) {
    const code = lang in translations ? lang : 'en';
    return translations[code];
}
const SLUG_MAP = {
    'days-alive': {
        en: 'days-alive',
        es: 'dias-de-vida',
        pt: 'dias-de-vida'
    },
    'dias-de-vida': {
        en: 'days-alive',
        es: 'dias-de-vida',
        pt: 'dias-de-vida'
    },
    'age-on-a-date': {
        en: 'age-on-a-date',
        es: 'edad-en-una-fecha',
        pt: 'idade-em-uma-data'
    },
    'edad-en-una-fecha': {
        en: 'age-on-a-date',
        es: 'edad-en-una-fecha',
        pt: 'idade-em-uma-data'
    },
    'idade-em-uma-data': {
        en: 'age-on-a-date',
        es: 'edad-en-una-fecha',
        pt: 'idade-em-uma-data'
    }
};
function getLocalizedPath(path, lang) {
    const cleanPath = path.replace(/^\/([a-z]{2}\/)?/, '').replace(/^\//, '').replace(/\/$/, '');
    // Check if cleanPath matches a known tool slug in SLUG_MAP
    const slugKey = Object.keys(SLUG_MAP).find((k)=>cleanPath === k || cleanPath === `tools/${k}`);
    let localizedSlug = cleanPath;
    if (slugKey && SLUG_MAP[slugKey]?.[lang]) {
        localizedSlug = SLUG_MAP[slugKey][lang];
    }
    const prefix = lang === 'en' ? '' : `/${lang}`;
    const slug = localizedSlug ? `/${localizedSlug}` : '';
    return `${prefix}${slug}/`;
}
function formatNumber(num, lang) {
    if (num === undefined || num === null || Number.isNaN(num)) {
        return '0';
    }
    const bcp47 = LOCALES[lang]?.bcp47 || 'en';
    return new Intl.NumberFormat(bcp47).format(num);
}
})]})(),"[project]/src/i18n/de.json.[json].cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "modes": {
        "ageToday": "Alter Heute",
        "ageOnDate": "Alter an einem bestimmten Datum",
        "compareTwo": "Zwei Personen vergleichen"
    },
    "labels": {
        "birthDate": "Geburtsdatum",
        "targetDate": "Zieldatum",
        "person1": "Erste Person",
        "person2": "Zweite Person",
        "day": "Tag",
        "month": "Monat",
        "year": "Jahr",
        "calculate": "Alter berechnen",
        "clear": "Zurücksetzen",
        "today": "Heute"
    },
    "results": {
        "ageTitle": "Berechnetes Alter",
        "years": "Jahre",
        "months": "Monate",
        "days": "Tage",
        "yearsOld": "Jahre alt",
        "bornOn": "Geboren am",
        "targetDateIs": "Stichtag"
    },
    "totals": {
        "title": "Gesamtlebenszeit",
        "totalMonths": "Monate gesamt",
        "totalWeeks": "Wochen gesamt",
        "totalDays": "Tage gesamt",
        "totalHours": "Stunden gesamt",
        "totalMinutes": "Minuten gesamt",
        "totalSeconds": "Sekunden gesamt",
        "remainingDays": "Tage"
    },
    "nextBirthday": {
        "title": "Countdown zum nächsten Geburtstag",
        "days": "Tage",
        "hours": "Std",
        "minutes": "Min",
        "seconds": "Sek",
        "todayIsBirthday": "Herzlichen Glückwunsch zum Geburtstag!"
    },
    "milestones": {
        "title": "Lebensmeilensteine",
        "upcoming": "Bevorstehend",
        "passed": "Erreicht",
        "date": "Datum"
    },
    "funFacts": {
        "title": "Astrologie & Vitalwerte",
        "weekdayBorn": "Wochentag der Geburt",
        "westernZodiac": "Sternzeichen",
        "chineseZodiac": "Chinesisches Tierkreiszeichen",
        "element": "Element",
        "modality": "Modalität",
        "heartbeats": "Geschätzte Herzschläge",
        "breaths": "Geschätzte Atemzüge",
        "roughEstimate": "grobe Schätzung (basierend auf durchschnittlichem Ruhepuls)"
    },
    "share": {
        "shareResults": "Ergebnis teilen",
        "copyText": "Text kopieren",
        "downloadImage": "Als Bildkarte speichern",
        "copied": "In die Zwischenablage kopiert!"
    },
    "compare": {
        "title": "Altersvergleich",
        "olderBy": "ist älter um",
        "sameAge": "Beide Personen wurden am selben Tag geboren."
    },
    "errors": {
        "invalidDate": "Bitte geben Sie ein gültiges Kalenderdatum ein.",
        "futureBirth": "Das Geburtsdatum darf nicht nach dem Zieldatum liegen.",
        "yearRange": "Das Jahr muss zwischen 1900 und 2100 liegen."
    },
    "ad": {
        "advertisement": "Anzeige"
    },
    "nav": {
        "home": "Startseite",
        "calculator": "Altersrechner",
        "tools": "Alle Rechner",
        "about": "Über uns",
        "contact": "Kontakt",
        "privacy": "Datenschutzerklärung",
        "terms": "Nutzungsbedingungen",
        "cookies": "Cookie-Richtlinie",
        "methodology": "Redaktionelle Methodik",
        "updates": "Aktualisierungen"
    },
    "cookie": {
        "heading": "Datenschutz & Cookies",
        "text": "Diese Website führt alle Berechnungen zu 100% lokal im Browser durch. Geburtsdaten werden niemals an Server übertragen.",
        "accept": "Essenzielle akzeptieren",
        "learnMore": "Mehr erfahren"
    }
};
}),"[project]/src/i18n/en.json.[json].cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "modes": {
        "ageToday": "Age Today",
        "ageOnDate": "Age on Specific Date",
        "compareTwo": "Compare Two People"
    },
    "labels": {
        "birthDate": "Date of Birth",
        "targetDate": "Target Date",
        "person1": "First Person",
        "person2": "Second Person",
        "day": "Day",
        "month": "Month",
        "year": "Year",
        "calculate": "Calculate Age",
        "clear": "Clear",
        "today": "Today"
    },
    "results": {
        "ageTitle": "Calculated Age",
        "years": "years",
        "months": "months",
        "days": "days",
        "yearsOld": "years old",
        "bornOn": "Born on",
        "targetDateIs": "As of"
    },
    "totals": {
        "title": "Lifetime Totals",
        "totalMonths": "Total Months",
        "totalWeeks": "Total Weeks",
        "totalDays": "Total Days",
        "totalHours": "Total Hours",
        "totalMinutes": "Total Minutes",
        "totalSeconds": "Total Seconds",
        "remainingDays": "days"
    },
    "nextBirthday": {
        "title": "Next Birthday Countdown",
        "days": "Days",
        "hours": "Hours",
        "minutes": "Mins",
        "seconds": "Secs",
        "todayIsBirthday": "Happy Birthday! Today is your special day!"
    },
    "milestones": {
        "title": "Life Milestones",
        "upcoming": "Upcoming",
        "passed": "Passed",
        "date": "Date"
    },
    "funFacts": {
        "title": "Astrology & Vital Estimates",
        "weekdayBorn": "Day of the Week",
        "westernZodiac": "Western Zodiac",
        "chineseZodiac": "Chinese Zodiac",
        "element": "Element",
        "modality": "Modality",
        "heartbeats": "Estimated Heartbeats",
        "breaths": "Estimated Breaths",
        "roughEstimate": "rough estimate (based on average resting rates)"
    },
    "share": {
        "shareResults": "Share Summary",
        "copyText": "Copy Summary",
        "downloadImage": "Download Card Image",
        "copied": "Copied to clipboard!"
    },
    "compare": {
        "title": "Age Comparison",
        "olderBy": "is older by",
        "sameAge": "Both people were born on the exact same date."
    },
    "errors": {
        "invalidDate": "Please enter a valid calendar date.",
        "futureBirth": "Birth date cannot be after the target date.",
        "yearRange": "Year must be between 1900 and 2100."
    },
    "ad": {
        "advertisement": "Advertisement"
    },
    "nav": {
        "home": "Home",
        "calculator": "Age Calculator",
        "tools": "All Tools",
        "about": "About",
        "contact": "Contact",
        "updates": "Updates",
        "privacy": "Privacy Policy",
        "terms": "Terms of Service",
        "cookies": "Cookie Policy",
        "methodology": "Editorial Methodology"
    },
    "cookie": {
        "heading": "Privacy & Cookies",
        "text": "This site performs 100% client-side calculations. Your birthdates are never sent to a server, never stored in cookies, and never tracked.",
        "accept": "Accept Essential",
        "learnMore": "Learn More"
    }
};
}),"[project]/src/i18n/es.json.[json].cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "modes": {
        "ageToday": "Edad Hoy",
        "ageOnDate": "Edad en Fecha Específica",
        "compareTwo": "Comparar Dos Personas"
    },
    "labels": {
        "birthDate": "Fecha de Nacimiento",
        "targetDate": "Fecha de Destino",
        "person1": "Primera Persona",
        "person2": "Segunda Persona",
        "day": "Día",
        "month": "Mes",
        "year": "Año",
        "calculate": "Calcular Edad",
        "clear": "Borrar",
        "today": "Hoy"
    },
    "results": {
        "ageTitle": "Edad Calculada",
        "years": "años",
        "months": "meses",
        "days": "días",
        "yearsOld": "años de edad",
        "bornOn": "Nacido/a el",
        "targetDateIs": "A fecha de"
    },
    "totals": {
        "title": "Totales Acumulados",
        "totalMonths": "Meses Totales",
        "totalWeeks": "Semanas Totales",
        "totalDays": "Días Totales",
        "totalHours": "Horas Totales",
        "totalMinutes": "Minutos Totales",
        "totalSeconds": "Segundos Totales",
        "remainingDays": "días"
    },
    "nextBirthday": {
        "title": "Cuenta Regresiva para el Próximo Cumpleaños",
        "days": "Días",
        "hours": "Horas",
        "minutes": "Min",
        "seconds": "Seg",
        "todayIsBirthday": "¡Feliz Cumpleaños! ¡Hoy es tu día especial!"
    },
    "milestones": {
        "title": "Hitos de Vida",
        "upcoming": "Próximo",
        "passed": "Cumplido",
        "date": "Fecha"
    },
    "funFacts": {
        "title": "Astrología y Estimaciones Vitales",
        "weekdayBorn": "Día de la Semana",
        "westernZodiac": "Signo Zodiacal",
        "chineseZodiac": "Horóscopo Chino",
        "element": "Elemento",
        "modality": "Modalidad",
        "heartbeats": "Latidos Cardíacos Estimados",
        "breaths": "Respiraciones Estimadas",
        "roughEstimate": "estimación aproximada (frecuencia media en reposo)"
    },
    "share": {
        "shareResults": "Compartir Resumen",
        "copyText": "Copiar Texto",
        "downloadImage": "Descargar Tarjeta",
        "copied": "¡Copiado al portapapeles!"
    },
    "compare": {
        "title": "Comparativa de Edades",
        "olderBy": "es mayor por",
        "sameAge": "Ambas personas nacieron en la misma fecha exacta."
    },
    "errors": {
        "invalidDate": "Por favor, introduce una fecha de calendario válida.",
        "futureBirth": "La fecha de nacimiento no puede ser posterior a la fecha de destino.",
        "yearRange": "El año debe estar comprendido entre 1900 y 2100."
    },
    "ad": {
        "advertisement": "Publicidad"
    },
    "nav": {
        "home": "Inicio",
        "calculator": "Calculadora de Edad",
        "tools": "Todas las Herramientas",
        "about": "Quiénes Somos",
        "contact": "Contacto",
        "updates": "Actualizaciones",
        "privacy": "Política de Privacidad",
        "terms": "Términos de Servicio",
        "cookies": "Política de Cookies",
        "methodology": "Metodología Editorial"
    },
    "cookie": {
        "heading": "Privacidad y Cookies",
        "text": "Este sitio web realiza cálculos 100% en el navegador. Las fechas nunca se envían a ningún servidor ni se guardan en cookies.",
        "accept": "Aceptar Esenciales",
        "learnMore": "Más Información"
    }
};
}),"[project]/src/i18n/fr.json.[json].cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "modes": {
        "ageToday": "Âge Aujourd'hui",
        "ageOnDate": "Âge à une date précise",
        "compareTwo": "Comparer deux personnes"
    },
    "labels": {
        "birthDate": "Date de naissance",
        "targetDate": "Date cible",
        "person1": "Première personne",
        "person2": "Deuxième personne",
        "day": "Jour",
        "month": "Mois",
        "year": "Année",
        "calculate": "Calculer l'âge",
        "clear": "Effacer",
        "today": "Aujourd'hui"
    },
    "results": {
        "ageTitle": "Âge Calculé",
        "years": "ans",
        "months": "mois",
        "days": "jours",
        "yearsOld": "ans",
        "bornOn": "Né(e) le",
        "targetDateIs": "À la date du"
    },
    "totals": {
        "title": "Totaux cumulés de vie",
        "totalMonths": "Total de mois",
        "totalWeeks": "Total de semaines",
        "totalDays": "Total de jours",
        "totalHours": "Total d'heures",
        "totalMinutes": "Total de minutes",
        "totalSeconds": "Total de secondes",
        "remainingDays": "jours"
    },
    "nextBirthday": {
        "title": "Compte à rebours du prochain anniversaire",
        "days": "Jours",
        "hours": "Heures",
        "minutes": "Min",
        "seconds": "Sec",
        "todayIsBirthday": "Joyeux anniversaire ! C'est votre journée spéciale !"
    },
    "milestones": {
        "title": "Grandes étapes de vie",
        "upcoming": "À venir",
        "passed": "Atteint",
        "date": "Date"
    },
    "funFacts": {
        "title": "Astrologie et données vitales",
        "weekdayBorn": "Jour de naissance",
        "westernZodiac": "Signe astrologique",
        "chineseZodiac": "Signe chinois",
        "element": "Élément",
        "modality": "Modalité",
        "heartbeats": "Battements de cœur estimés",
        "breaths": "Respirations estimées",
        "roughEstimate": "estimation approximative (fréquence moyenne au repos)"
    },
    "share": {
        "shareResults": "Partager le résumé",
        "copyText": "Copier le texte",
        "downloadImage": "Télécharger la carte",
        "copied": "Copié dans le presse-papiers !"
    },
    "compare": {
        "title": "Comparaison d'âges",
        "olderBy": "est plus âgé(e) de",
        "sameAge": "Les deux personnes sont nées exactement le même jour."
    },
    "errors": {
        "invalidDate": "Veuillez saisir une date valide.",
        "futureBirth": "La date de naissance ne peut pas être postérieure à la date cible.",
        "yearRange": "L'année doit être comprise entre 1900 et 2100."
    },
    "ad": {
        "advertisement": "Publicité"
    },
    "nav": {
        "home": "Accueil",
        "calculator": "Calculateur d'Âge",
        "tools": "Tous les outils",
        "about": "À propos",
        "contact": "Contact",
        "privacy": "Politique de confidentialité",
        "terms": "Conditions d'utilisation",
        "cookies": "Politique des cookies",
        "methodology": "Méthodologie éditoriale",
        "updates": "Mises à jour"
    },
    "cookie": {
        "heading": "Confidentialité & Cookies",
        "text": "Ce site effectue ses calculs exclusivement sur votre appareil. Vos dates ne sont jamais transmises à des serveurs.",
        "accept": "Accepter l'essentiel",
        "learnMore": "En savoir plus"
    }
};
}),"[project]/src/i18n/it.json.[json].cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "modes": {
        "ageToday": "Età Oggi",
        "ageOnDate": "Età a una data specifica",
        "compareTwo": "Confronta due persone"
    },
    "labels": {
        "birthDate": "Data di nascita",
        "targetDate": "Data di riferimento",
        "person1": "Prima persona",
        "person2": "Seconda persona",
        "day": "Giorno",
        "month": "Mese",
        "year": "Anno",
        "calculate": "Calcola età",
        "clear": "Cancella",
        "today": "Oggi"
    },
    "results": {
        "ageTitle": "Età Calcolata",
        "years": "anni",
        "months": "mesi",
        "days": "giorni",
        "yearsOld": "anni compiuti",
        "bornOn": "Nato/a il",
        "targetDateIs": "Al giorno"
    },
    "totals": {
        "title": "Totali di vita accumulati",
        "totalMonths": "Mesi totali",
        "totalWeeks": "Settimane totali",
        "totalDays": "Giorni totali",
        "totalHours": "Ore totali",
        "totalMinutes": "Minuti totali",
        "totalSeconds": "Secondi totali",
        "remainingDays": "giorni"
    },
    "nextBirthday": {
        "title": "Conto alla rovescia prossimo compleanno",
        "days": "Giorni",
        "hours": "Ore",
        "minutes": "Min",
        "seconds": "Sec",
        "todayIsBirthday": "Buon Compleanno! Oggi è il tuo giorno speciale!"
    },
    "milestones": {
        "title": "Traguardi di vita",
        "upcoming": "In arrivo",
        "passed": "Raggiunto",
        "date": "Data"
    },
    "funFacts": {
        "title": "Astrologia e stime vitali",
        "weekdayBorn": "Giorno della settimana",
        "westernZodiac": "Segno zodiacale",
        "chineseZodiac": "Zodiaco cinese",
        "element": "Elemento",
        "modality": "Modalità",
        "heartbeats": "Battiti cardiaci stimati",
        "breaths": "Respiri stimati",
        "roughEstimate": "stima approssimativa (frequenza media a riposo)"
    },
    "share": {
        "shareResults": "Condividi riepilogo",
        "copyText": "Copia testo",
        "downloadImage": "Scarica scheda",
        "copied": "Copiato negli appunti!"
    },
    "compare": {
        "title": "Confronto d'età",
        "olderBy": "è più anziano/a di",
        "sameAge": "Entrambe le persone sono nate esattamente lo stesso giorno."
    },
    "errors": {
        "invalidDate": "Inserisci una data valida dal calendario.",
        "futureBirth": "La data di nascita non può essere successiva alla data di riferimento.",
        "yearRange": "L'anno deve essere compreso tra il 1900 e il 2100."
    },
    "ad": {
        "advertisement": "Pubblicità"
    },
    "nav": {
        "home": "Home",
        "calculator": "Calcolatore Età",
        "tools": "Tutti gli strumenti",
        "about": "Chi siamo",
        "contact": "Contatti",
        "privacy": "Privacy Policy",
        "terms": "Termini di servizio",
        "cookies": "Informativa Cookie",
        "methodology": "Metodologia Editoriale",
        "updates": "Aggiornamenti"
    },
    "cookie": {
        "heading": "Privacy & Cookie",
        "text": "Questo sito esegue calcoli 100% nel tuo browser. Le date di nascita non vengono mai inviate a server esterni.",
        "accept": "Accetta essenziali",
        "learnMore": "Maggiori informazioni"
    }
};
}),"[project]/src/i18n/pt.json.[json].cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "modes": {
        "ageToday": "Idade Hoje",
        "ageOnDate": "Idade em Data Específica",
        "compareTwo": "Comparar Duas Pessoas"
    },
    "labels": {
        "birthDate": "Data de Nascimento",
        "targetDate": "Data de Destino",
        "person1": "Primeira Pessoa",
        "person2": "Segunda Pessoa",
        "day": "Dia",
        "month": "Mês",
        "year": "Ano",
        "calculate": "Calcular Idade",
        "clear": "Limpar",
        "today": "Hoje"
    },
    "results": {
        "ageTitle": "Idade Calculada",
        "years": "anos",
        "months": "meses",
        "days": "dias",
        "yearsOld": "anos de idade",
        "bornOn": "Nascido(a) em",
        "targetDateIs": "Na data de"
    },
    "totals": {
        "title": "Totais Acumulados de Vida",
        "totalMonths": "Total de Meses",
        "totalWeeks": "Total de Semanas",
        "totalDays": "Total de Dias",
        "totalHours": "Total de Horas",
        "totalMinutes": "Total de Minutos",
        "totalSeconds": "Total de Segundos",
        "remainingDays": "dias"
    },
    "nextBirthday": {
        "title": "Contagem Regressiva para o Próximo Aniversário",
        "days": "Dias",
        "hours": "Horas",
        "minutes": "Min",
        "seconds": "Seg",
        "todayIsBirthday": "Parabéns! Hoje é o seu aniversário!"
    },
    "milestones": {
        "title": "Marcos de Vida",
        "upcoming": "Próximo",
        "passed": "Concluído",
        "date": "Data"
    },
    "funFacts": {
        "title": "Astrologia e Estimativas Vitais",
        "weekdayBorn": "Dia da Semana",
        "westernZodiac": "Signo Ocidental",
        "chineseZodiac": "Signo Chinês",
        "element": "Elemento",
        "modality": "Modalidade",
        "heartbeats": "Batimentos Cardíacos Estimados",
        "breaths": "Respirações Estimadas",
        "roughEstimate": "estimativa aproximada (média em repouso)"
    },
    "share": {
        "shareResults": "Compartilhar Resultado",
        "copyText": "Copiar Texto",
        "downloadImage": "Baixar Cartão",
        "copied": "Copiado para a área de transferência!"
    },
    "compare": {
        "title": "Comparação de Idades",
        "olderBy": "é mais velho(a) por",
        "sameAge": "Ambas as pessoas nasceram exatamente na mesma data."
    },
    "errors": {
        "invalidDate": "Por favor, insira uma data de calendário válida.",
        "futureBirth": "A data de nascimento não pode ser posterior à data de referência.",
        "yearRange": "O ano deve estar entre 1900 e 2100."
    },
    "ad": {
        "advertisement": "Publicidade"
    },
    "nav": {
        "home": "Início",
        "calculator": "Calculadora de Idade",
        "tools": "Todas as Ferramentas",
        "about": "Sobre Nós",
        "contact": "Contato",
        "updates": "Atualizações",
        "privacy": "Política de Privacidade",
        "terms": "Termos de Uso",
        "cookies": "Política de Cookies",
        "methodology": "Metodologia Editorial"
    },
    "cookie": {
        "heading": "Privacidade e Cookies",
        "text": "Este site realiza cálculos 100% no seu navegador. Suas datas nunca são enviadas a servidores, nem gravadas em cookies.",
        "accept": "Aceitar Essenciais",
        "learnMore": "Saiba Mais"
    }
};
}),"[project]/src/i18n/tr.json.[json].cjs [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = {
    "modes": {
        "ageToday": "Bugünkü Yaş",
        "ageOnDate": "Belirli Bir Tarihteki Yaş",
        "compareTwo": "İki Kişiyi Karşılaştır"
    },
    "labels": {
        "birthDate": "Doğum Tarihi",
        "targetDate": "Hedef Tarih",
        "person1": "Birinci Kişi",
        "person2": "İkinci Kişi",
        "day": "Gün",
        "month": "Ay",
        "year": "Yıl",
        "calculate": "Yaş Hesapla",
        "clear": "Temizle",
        "today": "Bugün"
    },
    "results": {
        "ageTitle": "Hesaplanan Yaş",
        "years": "yıl",
        "months": "ay",
        "days": "gün",
        "yearsOld": "yaşında",
        "bornOn": "Doğum tarihi:",
        "targetDateIs": "İtibarıyla:"
    },
    "totals": {
        "title": "Toplam Yaşam Süresi",
        "totalMonths": "Toplam Ay",
        "totalWeeks": "Toplam Hafta",
        "totalDays": "Toplam Gün",
        "totalHours": "Toplam Saat",
        "totalMinutes": "Toplam Dakika",
        "totalSeconds": "Toplam Saniye",
        "remainingDays": "gün"
    },
    "nextBirthday": {
        "title": "Sonraki Doğum Günü Geri Sayımı",
        "days": "Gün",
        "hours": "Saat",
        "minutes": "Dakika",
        "seconds": "Saniye",
        "todayIsBirthday": "Doğum Gününüz Kutlu Olsun! Bugün sizin özel gününüz!"
    },
    "milestones": {
        "title": "Yaşam Dönüm Noktaları",
        "upcoming": "Gelecek",
        "passed": "Tamamlandı",
        "date": "Tarih"
    },
    "funFacts": {
        "title": "Astroloji ve Yaşam İstatistikleri",
        "weekdayBorn": "Doğduğu Gün",
        "westernZodiac": "Burç",
        "chineseZodiac": "Çin Burcu",
        "element": "Element",
        "modality": "Nitelik",
        "heartbeats": "Tahmini Kalp Atışı",
        "breaths": "Tahmini Nefes Sayısı",
        "roughEstimate": "kaba tahmin (ortalama dinlenme nabzına dayalı)"
    },
    "share": {
        "shareResults": "Özeti Paylaş",
        "copyText": "Metni Kopyala",
        "downloadImage": "Kart Görselini İndir",
        "copied": "Panoya kopyalandı!"
    },
    "compare": {
        "title": "Yaş Karşılaştırması",
        "olderBy": "daha büyüktür, fark:",
        "sameAge": "Her iki kişi de tamamen aynı tarihte doğmuştur."
    },
    "errors": {
        "invalidDate": "Lütfen geçerli bir takvim tarihi giriniz.",
        "futureBirth": "Doğum tarihi hedef tarihten sonra olamaz.",
        "yearRange": "Yıl 1900 ile 2100 arasında olmalıdır."
    },
    "ad": {
        "advertisement": "Reklam"
    },
    "nav": {
        "home": "Ana Sayfa",
        "calculator": "Yaş Hesaplama",
        "tools": "Tüm Araçlar",
        "about": "Hakkımızda",
        "contact": "İletişim",
        "privacy": "Gizlilik Politikası",
        "terms": "Kullanım Koşulları",
        "cookies": "Çerez Politikası",
        "methodology": "Yayın İlkeleri ve Metodoloji",
        "updates": "Güncellemeler"
    },
    "cookie": {
        "heading": "Gizlilik ve Çerezler",
        "text": "Bu web sitesi tüm hesaplamaları yalnızca tarayıcınızda gerçekleştirir. Doğum tarihiniz hiçbir zaman bir sunucuya gönderilmez.",
        "accept": "Zorunlu Çerezleri Kabul Et",
        "learnMore": "Daha Fazla Bilgi"
    }
};
})];

//# sourceMappingURL=src_1cf2kmiwqjs_1._.js.map