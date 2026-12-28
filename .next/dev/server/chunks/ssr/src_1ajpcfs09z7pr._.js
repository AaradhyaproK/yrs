module.exports=[(()=>{"use strict";return["[project]/src/components/Calculator.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Calculator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/age.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$InterestingFactsCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/InterestingFactsCard.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
function Calculator({ lang, initialMode = 'today' }) {
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTranslations"])(lang);
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialMode);
    const today = new Date();
    const currentParts = {
        year: today.getFullYear(),
        month: today.getMonth() + 1,
        day: today.getDate()
    };
    // State for Person 1 (or single person)
    const [p1Year, setP1Year] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('2000');
    const [p1Month, setP1Month] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('1');
    const [p1Day, setP1Day] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('1');
    // State for Target Date (Mode B)
    const [targetYear, setTargetYear] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(String(currentParts.year));
    const [targetMonth, setTargetMonth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(String(currentParts.month));
    const [targetDay, setTargetDay] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(String(currentParts.day));
    // State for Person 2 (Mode C)
    const [p2Year, setP2Year] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('1995');
    const [p2Month, setP2Month] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('5');
    const [p2Day, setP2Day] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('15');
    // Calculation output state
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [ageResult, setAgeResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [totals, setTotals] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [nextBday, setNextBday] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [milestones, setMilestones] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [weekday, setWeekday] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [western, setWestern] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [chinese, setChinese] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [heartbeats, setHeartbeats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [breaths, setBreaths] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Compare mode output state
    const [compareResult, setCompareResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Share state
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // Re-run calculation whenever inputs or mode change
    const compute = ()=>{
        setError(null);
        const y1 = parseInt(p1Year, 10);
        const m1 = parseInt(p1Month, 10);
        const d1 = parseInt(p1Day, 10);
        try {
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateDate"])(y1, m1, d1);
        } catch (e) {
            setError(e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateValidationError"] ? e.message : t.errors.invalidDate);
            setAgeResult(null);
            return;
        }
        const birthParts = {
            year: y1,
            month: m1,
            day: d1
        };
        if (mode === 'today' || mode === 'on-date') {
            let targetParts;
            if (mode === 'today') {
                targetParts = currentParts;
            } else {
                const ty = parseInt(targetYear, 10);
                const tm = parseInt(targetMonth, 10);
                const td = parseInt(targetDay, 10);
                try {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateDate"])(ty, tm, td);
                    targetParts = {
                        year: ty,
                        month: tm,
                        day: td
                    };
                } catch (e) {
                    setError(e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateValidationError"] ? e.message : t.errors.invalidDate);
                    setAgeResult(null);
                    return;
                }
            }
            try {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateDateRange"])(birthParts, targetParts);
            } catch (e) {
                setError(e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateValidationError"] ? e.message : t.errors.futureBirth);
                setAgeResult(null);
                return;
            }
            const age = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateAge"])(birthParts, targetParts);
            const tot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTotals"])(birthParts, targetParts);
            const bday = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getNextBirthday"])(birthParts);
            const mls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getMilestones"])(birthParts);
            const wk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getWeekdayBorn"])(birthParts);
            const wz = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getWesternZodiac"])(birthParts);
            const cz = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getChineseZodiac"])(birthParts);
            const hb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["estimatedHeartbeats"])(tot.minutes);
            const br = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["estimatedBreaths"])(tot.minutes);
            setAgeResult(age);
            setTotals(tot);
            setNextBday(bday);
            setMilestones(mls);
            setWeekday(wk);
            setWestern(wz);
            setChinese(cz);
            setHeartbeats(hb);
            setBreaths(br);
            setCompareResult(null);
        } else {
            // Mode C: Compare Two People
            const y2 = parseInt(p2Year, 10);
            const m2 = parseInt(p2Month, 10);
            const d2 = parseInt(p2Day, 10);
            try {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateDate"])(y2, m2, d2);
            } catch (e) {
                setError(e instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DateValidationError"] ? e.message : t.errors.invalidDate);
                setCompareResult(null);
                return;
            }
            const p2Parts = {
                year: y2,
                month: m2,
                day: d2
            };
            const utc1 = Date.UTC(y1, m1 - 1, d1);
            const utc2 = Date.UTC(y2, m2 - 1, d2);
            if (utc1 === utc2) {
                setCompareResult({
                    olderPerson: 0,
                    diff: {
                        years: 0,
                        months: 0,
                        days: 0
                    },
                    totalDaysDiff: 0
                });
            } else if (utc1 < utc2) {
                // Person 1 was born earlier, so Person 1 is older
                const diff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateAge"])(birthParts, p2Parts);
                const tot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTotals"])(birthParts, p2Parts);
                setCompareResult({
                    olderPerson: 1,
                    diff,
                    totalDaysDiff: tot.days
                });
            } else {
                // Person 2 was born earlier, so Person 2 is older
                const diff = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateAge"])(p2Parts, birthParts);
                const tot = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTotals"])(p2Parts, birthParts);
                setCompareResult({
                    olderPerson: 2,
                    diff,
                    totalDaysDiff: tot.days
                });
            }
            setAgeResult(null);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        compute();
    }, [
        mode,
        p1Year,
        p1Month,
        p1Day,
        targetYear,
        targetMonth,
        targetDay,
        p2Year,
        p2Month,
        p2Day
    ]);
    // Live countdown timer that pauses when tab is hidden to conserve battery
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!nextBday || mode !== 'today') return;
        const interval = setInterval(()=>{
            if (document.visibilityState === 'visible') {
                const y1 = parseInt(p1Year, 10);
                const m1 = parseInt(p1Month, 10);
                const d1 = parseInt(p1Day, 10);
                if (!isNaN(y1) && !isNaN(m1) && !isNaN(d1)) {
                    const freshBday = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$age$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getNextBirthday"])({
                        year: y1,
                        month: m1,
                        day: d1
                    });
                    setNextBday(freshBday);
                }
            }
        }, 1000);
        return ()=>clearInterval(interval);
    }, [
        p1Year,
        p1Month,
        p1Day,
        mode
    ]);
    // Client-side text copy (zero URL pollution)
    const handleCopyText = async ()=>{
        if (!ageResult) return;
        const text = `${t.results.ageTitle}: ${ageResult.years} ${t.results.years}, ${ageResult.months} ${t.results.months}, ${ageResult.days} ${t.results.days}. (${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals?.days || 0, lang)} ${t.totals.totalDays})`;
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(()=>setCopied(false), 2500);
        } catch  {
        // Fallback
        }
    };
    // Client-side HTML5 Canvas card generation (no server, Linear software-craft palette)
    const handleDownloadImage = ()=>{
        if (!ageResult) return;
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 360;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        // Draw deep canvas background (#010102)
        ctx.fillStyle = '#010102';
        ctx.fillRect(0, 0, 640, 360);
        // Inner surface-1 card (#0f1011)
        ctx.fillStyle = '#0f1011';
        ctx.roundRect ? ctx.roundRect(16, 16, 608, 328, 12) : ctx.fillRect(16, 16, 608, 328);
        ctx.fill();
        // Hairline border (#23252a)
        ctx.strokeStyle = '#23252a';
        ctx.lineWidth = 1;
        ctx.stroke();
        // Header lavender indicator line (#5e6ad2)
        ctx.fillStyle = '#5e6ad2';
        ctx.fillRect(36, 36, 36, 4);
        // Brand tag
        ctx.fillStyle = '#8a8f98';
        ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif';
        ctx.fillText('AGE & DATE CALCULATOR • PRECISION ENGINE', 36, 62);
        // Main age numbers in crisp light gray (#f7f8f8)
        ctx.fillStyle = '#f7f8f8';
        ctx.font = '600 40px -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif';
        ctx.fillText(`${ageResult.years} ${t.results.years}, ${ageResult.months} ${t.results.months}, ${ageResult.days} ${t.results.days}`, 36, 125);
        // Secondary metrics
        ctx.fillStyle = '#d0d6e0';
        ctx.font = '400 17px -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif';
        ctx.fillText(`• ${t.totals.totalDays}: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals?.days || 0, lang)}`, 36, 180);
        ctx.fillText(`• ${t.totals.totalHours}: ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals?.hours || 0, lang)}`, 36, 215);
        if (western) {
            ctx.fillText(`• ${t.funFacts.westernZodiac}: ${western.sign} (${western.element})`, 36, 250);
        }
        if (chinese) {
            ctx.fillText(`• ${t.funFacts.chineseZodiac}: ${chinese.element} ${chinese.animal}`, 36, 285);
        }
        // Footer note
        ctx.fillStyle = '#62666d';
        ctx.font = '400 12px -apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif';
        ctx.fillText('Client-Side Discrete Calendar Arithmetic • Zero Server Logs', 36, 324);
        // Trigger local download
        const link = document.createElement('a');
        link.download = `chronological-age-${ageResult.years}y.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "tablist",
                "aria-label": "Calculator Modes",
                className: "grid grid-cols-3 p-1 bg-[#010102] [html.light_&]:bg-[#edf1f5] border border-[#23252a] [html.light_&]:border-[#dbe0e8] rounded-[10px] sm:rounded-full gap-1 text-[11px] sm:text-xs font-medium max-w-lg mx-auto shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        role: "tab",
                        "aria-selected": mode === 'today',
                        onClick: ()=>setMode('today'),
                        className: `py-2 px-1 sm:px-3 rounded-[7px] sm:rounded-full transition-all text-center flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] ${mode === 'today' ? 'bg-[#141516] [html.light_&]:bg-[#ffffff] text-[#f7f8f8] [html.light_&]:text-[#0f1011] border border-[#23252a] [html.light_&]:border-[#dbe0e8] shadow-sm font-semibold' : 'text-[#8a8f98] [html.light_&]:text-[#6b7280] hover:text-[#f7f8f8] [html.light_&]:hover:text-[#0f1011]'}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: t.modes.ageToday
                        }, void 0, false, {
                            fileName: "[project]/src/components/Calculator.tsx",
                            lineNumber: 310,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 300,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        role: "tab",
                        "aria-selected": mode === 'on-date',
                        onClick: ()=>setMode('on-date'),
                        className: `py-2 px-1 sm:px-3 rounded-[7px] sm:rounded-full transition-all text-center flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] ${mode === 'on-date' ? 'bg-[#141516] [html.light_&]:bg-[#ffffff] text-[#f7f8f8] [html.light_&]:text-[#0f1011] border border-[#23252a] [html.light_&]:border-[#dbe0e8] shadow-sm font-semibold' : 'text-[#8a8f98] [html.light_&]:text-[#6b7280] hover:text-[#f7f8f8] [html.light_&]:hover:text-[#0f1011]'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sm:hidden",
                                children: lang === 'es' ? 'En Fecha' : lang === 'pt' ? 'Em Data' : 'Specific Date'
                            }, void 0, false, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 322,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hidden sm:inline",
                                children: t.modes.ageOnDate
                            }, void 0, false, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 323,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 312,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        role: "tab",
                        "aria-selected": mode === 'compare',
                        onClick: ()=>setMode('compare'),
                        className: `py-2 px-1 sm:px-3 rounded-[7px] sm:rounded-full transition-all text-center flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] ${mode === 'compare' ? 'bg-[#141516] [html.light_&]:bg-[#ffffff] text-[#f7f8f8] [html.light_&]:text-[#0f1011] border border-[#23252a] [html.light_&]:border-[#dbe0e8] shadow-sm font-semibold' : 'text-[#8a8f98] [html.light_&]:text-[#6b7280] hover:text-[#f7f8f8] [html.light_&]:hover:text-[#0f1011]'}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sm:hidden",
                                children: lang === 'es' ? 'Comparar' : lang === 'pt' ? 'Comparar' : 'Compare'
                            }, void 0, false, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 335,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hidden sm:inline",
                                children: t.modes.compareTwo
                            }, void 0, false, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 336,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 325,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Calculator.tsx",
                lineNumber: 295,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-xs uppercase font-medium text-[#8a8f98] tracking-wider mb-2",
                                        children: mode === 'compare' ? t.labels.person1 : t.labels.birthDate
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 345,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.day
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 350,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1",
                                                        max: "31",
                                                        value: p1Day,
                                                        onChange: (e)=>setP1Day(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.day} of birth`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 351,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 349,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.month
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 362,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1",
                                                        max: "12",
                                                        value: p1Month,
                                                        onChange: (e)=>setP1Month(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.month} of birth`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 363,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 361,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.year
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 374,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1900",
                                                        max: "2100",
                                                        value: p1Year,
                                                        onChange: (e)=>setP1Year(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.year} of birth`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 375,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 373,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 348,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 344,
                                columnNumber: 11
                            }, this),
                            mode === 'on-date' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-xs uppercase font-medium text-[#8a8f98] tracking-wider mb-2",
                                        children: t.labels.targetDate
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 391,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.day
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 396,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1",
                                                        max: "31",
                                                        value: targetDay,
                                                        onChange: (e)=>setTargetDay(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.day} of target date`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 397,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 395,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.month
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 408,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1",
                                                        max: "12",
                                                        value: targetMonth,
                                                        onChange: (e)=>setTargetMonth(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.month} of target date`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 409,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 407,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.year
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 420,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1900",
                                                        max: "2100",
                                                        value: targetYear,
                                                        onChange: (e)=>setTargetYear(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.year} of target date`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 421,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 419,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 394,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 390,
                                columnNumber: 13
                            }, this),
                            mode === 'compare' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "block text-xs uppercase font-medium text-[#8a8f98] tracking-wider mb-2",
                                        children: t.labels.person2
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 437,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.day
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 442,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1",
                                                        max: "31",
                                                        value: p2Day,
                                                        onChange: (e)=>setP2Day(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.day} of second person`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 443,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 441,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.month
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 454,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1",
                                                        max: "12",
                                                        value: p2Month,
                                                        onChange: (e)=>setP2Month(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.month} of second person`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 455,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 453,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[11px] font-mono text-[#62666d] uppercase mb-1",
                                                        children: t.labels.year
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 466,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1900",
                                                        max: "2100",
                                                        value: p2Year,
                                                        onChange: (e)=>setP2Year(e.target.value),
                                                        className: "w-full px-3 py-2 text-center rounded-[8px] border border-[#23252a] bg-[#010102] text-[#f7f8f8] font-mono text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                                        "aria-label": `${t.labels.year} of second person`
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Calculator.tsx",
                                                        lineNumber: 467,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 465,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 440,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 436,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 342,
                        columnNumber: 9
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "alert",
                        "aria-live": "polite",
                        className: "mt-4 p-3 bg-[#191a1b] border border-red-900/60 rounded-[8px] text-xs text-red-400 flex items-center gap-2 font-mono",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                className: "w-4 h-4 shrink-0 text-red-400",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "1.75",
                                viewBox: "0 0 24 24",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "12",
                                        cy: "12",
                                        r: "10"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 490,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "12",
                                        y1: "8",
                                        x2: "12",
                                        y2: "12"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 491,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "12",
                                        y1: "16",
                                        x2: "12.01",
                                        y2: "16"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 492,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 489,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: error
                            }, void 0, false, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 494,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 484,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Calculator.tsx",
                lineNumber: 341,
                columnNumber: 7
            }, this),
            ageResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-8 text-[#f7f8f8] shadow-sm space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-2 h-2 rounded-full bg-[#5e6ad2]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 504,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs uppercase tracking-wider font-mono text-[#8a8f98]",
                                        children: t.results.ageTitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 505,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 503,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleCopyText,
                                        className: "px-3 py-1.5 text-xs font-medium rounded-[8px] bg-[#141516] hover:bg-[#18191a] text-[#d0d6e0] hover:text-[#f7f8f8] border border-[#23252a] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                        "aria-label": t.share.copyText,
                                        children: copied ? t.share.copied : t.share.copyText
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 510,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleDownloadImage,
                                        className: "px-3 py-1.5 text-xs font-medium rounded-[8px] bg-[#5e6ad2] hover:bg-[#828fff] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]",
                                        "aria-label": t.share.downloadImage,
                                        children: t.share.downloadImage
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 517,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 509,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 502,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-3 gap-3 text-center py-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#141516] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "data-testid": "hero-years",
                                        className: "text-3xl sm:text-5xl font-mono font-semibold tracking-tight text-[#f7f8f8]",
                                        children: ageResult.years
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 529,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] font-mono text-[#8a8f98] mt-1.5 uppercase",
                                        children: t.results.years
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 532,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 528,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#141516] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-3xl sm:text-5xl font-mono font-semibold tracking-tight text-[#f7f8f8]",
                                        children: ageResult.months
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 537,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] font-mono text-[#8a8f98] mt-1.5 uppercase",
                                        children: t.results.months
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 540,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 536,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#141516] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-3xl sm:text-5xl font-mono font-semibold tracking-tight text-[#f7f8f8]",
                                        children: ageResult.days
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 545,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] font-mono text-[#8a8f98] mt-1.5 uppercase",
                                        children: t.results.days
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 548,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 544,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 527,
                        columnNumber: 11
                    }, this),
                    nextBday && mode === 'today' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pt-4 border-t border-[#18191a] flex flex-wrap items-center justify-between gap-2 text-xs text-[#8a8f98]",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-1.5 h-1.5 rounded-full bg-[#27a644]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 558,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-medium text-[#d0d6e0]",
                                        children: [
                                            t.nextBirthday.title,
                                            ":"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 559,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 557,
                                columnNumber: 15
                            }, this),
                            nextBday.isToday ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-semibold text-[#f7f8f8]",
                                children: t.nextBirthday.todayIsBirthday
                            }, void 0, false, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 562,
                                columnNumber: 17
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 font-mono font-medium text-[#f7f8f8]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            nextBday.daysRemaining,
                                            " ",
                                            t.nextBirthday.days
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 565,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            nextBday.hoursRemaining,
                                            " ",
                                            t.nextBirthday.hours
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 566,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            nextBday.minutesRemaining,
                                            " ",
                                            t.nextBirthday.minutes
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 567,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            nextBday.secondsRemaining,
                                            " ",
                                            t.nextBirthday.seconds
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 568,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 564,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 556,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Calculator.tsx",
                lineNumber: 501,
                columnNumber: 9
            }, this),
            compareResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-8 text-[#f7f8f8] shadow-sm space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs uppercase tracking-wider font-mono text-[#5e6ad2] font-semibold",
                        children: t.compare.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 579,
                        columnNumber: 11
                    }, this),
                    compareResult.olderPerson === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-xl sm:text-2xl font-medium py-4 text-center text-[#f7f8f8]",
                        children: t.compare.sameAge
                    }, void 0, false, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 583,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "py-2 space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xl sm:text-2xl font-medium text-[#d0d6e0]",
                                children: [
                                    compareResult.olderPerson === 1 ? t.labels.person1 : t.labels.person2,
                                    ' ',
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#8a8f98] font-normal",
                                        children: t.compare.olderBy
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 590,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 588,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-3xl sm:text-4xl font-mono font-semibold text-[#f7f8f8]",
                                children: [
                                    compareResult.diff.years,
                                    " ",
                                    t.results.years,
                                    ", ",
                                    compareResult.diff.months,
                                    " ",
                                    t.results.months,
                                    ", ",
                                    compareResult.diff.days,
                                    " ",
                                    t.results.days
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 592,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs font-mono text-[#8a8f98]",
                                children: [
                                    "(",
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(compareResult.totalDaysDiff, lang),
                                    " ",
                                    t.totals.totalDays,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 595,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 587,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Calculator.tsx",
                lineNumber: 578,
                columnNumber: 9
            }, this),
            totals && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xs uppercase font-medium text-[#8a8f98] tracking-wider font-mono",
                        children: t.totals.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 606,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#0f1011] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-[#8a8f98] font-mono uppercase",
                                        children: t.totals.totalDays
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 611,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-lg sm:text-xl font-semibold text-[#f7f8f8] font-mono mt-1",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals.days, lang)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 612,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 610,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#0f1011] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-[#8a8f98] font-mono uppercase",
                                        children: t.totals.totalWeeks
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 617,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-lg sm:text-xl font-semibold text-[#f7f8f8] font-mono mt-1",
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals.weeks, lang),
                                            ' ',
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-[#8a8f98] font-normal",
                                                children: [
                                                    "(+",
                                                    totals.remainingDays,
                                                    " ",
                                                    t.totals.remainingDays,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 620,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 618,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 616,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#0f1011] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-[#8a8f98] font-mono uppercase",
                                        children: t.totals.totalMonths
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 626,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-lg sm:text-xl font-semibold text-[#f7f8f8] font-mono mt-1",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals.months, lang)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 627,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 625,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#0f1011] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-[#8a8f98] font-mono uppercase",
                                        children: t.totals.totalHours
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 632,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-lg sm:text-xl font-semibold text-[#f7f8f8] font-mono mt-1",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals.hours, lang)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 633,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 631,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#0f1011] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-[#8a8f98] font-mono uppercase",
                                        children: t.totals.totalMinutes
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 638,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-lg sm:text-xl font-semibold text-[#f7f8f8] font-mono mt-1",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals.minutes, lang)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 639,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 637,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#0f1011] border border-[#23252a] rounded-[8px] p-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[11px] text-[#8a8f98] font-mono uppercase",
                                        children: t.totals.totalSeconds
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 644,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-lg sm:text-xl font-semibold text-[#f7f8f8] font-mono mt-1",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(totals.seconds, lang)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 645,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 643,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 609,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Calculator.tsx",
                lineNumber: 605,
                columnNumber: 9
            }, this),
            (western || chinese || heartbeats) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xs uppercase font-medium text-[#8a8f98] tracking-wider font-mono",
                        children: t.funFacts.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 656,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs",
                        children: [
                            weekday && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between p-3.5 bg-[#141516] border border-[#23252a] rounded-[8px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#8a8f98]",
                                        children: t.funFacts.weekdayBorn
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 662,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-medium text-[#f7f8f8]",
                                        children: weekday.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 663,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 661,
                                columnNumber: 15
                            }, this),
                            western && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between p-3.5 bg-[#141516] border border-[#23252a] rounded-[8px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#8a8f98]",
                                        children: t.funFacts.westernZodiac
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 668,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-medium text-[#f7f8f8]",
                                        children: [
                                            western.sign,
                                            " (",
                                            western.element,
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 669,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 667,
                                columnNumber: 15
                            }, this),
                            chinese && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between p-3.5 bg-[#141516] border border-[#23252a] rounded-[8px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[#8a8f98]",
                                        children: t.funFacts.chineseZodiac
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 676,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-medium text-[#f7f8f8]",
                                        children: [
                                            chinese.element,
                                            " ",
                                            chinese.animal
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 677,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 675,
                                columnNumber: 15
                            }, this),
                            heartbeats && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between p-3.5 bg-[#141516] border border-[#23252a] rounded-[8px]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[#8a8f98]",
                                                children: t.funFacts.heartbeats
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 685,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[10px] text-[#62666d]",
                                                children: [
                                                    "(",
                                                    t.funFacts.roughEstimate,
                                                    ")"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 686,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 684,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono font-medium text-[#f7f8f8]",
                                        children: [
                                            "≈ ",
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(heartbeats.average, lang)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 688,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 683,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 659,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Calculator.tsx",
                lineNumber: 655,
                columnNumber: 9
            }, this),
            totals?.days && totals.days > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$InterestingFactsCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                days: totals.days,
                lang: lang
            }, void 0, false, {
                fileName: "[project]/src/components/Calculator.tsx",
                lineNumber: 699,
                columnNumber: 9
            }, this),
            milestones.length > 0 && mode === 'today' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 space-y-4 mb-8 sm:mb-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xs uppercase font-medium text-[#8a8f98] tracking-wider font-mono",
                        children: t.milestones.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 705,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "divide-y divide-[#18191a]",
                        children: milestones.map((m)=>{
                            const isPassed = m.targetDate <= today;
                            const dateStr = m.targetDate.toISOString().slice(0, 10);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "py-3 flex items-center justify-between text-xs",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "font-medium text-[#f7f8f8]",
                                                children: m.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 715,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[#8a8f98] mt-0.5",
                                                children: m.description
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 716,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 714,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-[#8a8f98]",
                                                children: dateStr
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 719,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `px-2 py-0.5 rounded-[4px] text-[10px] font-mono ${isPassed ? 'bg-[#27a644]/10 text-[#27a644] border border-[#27a644]/30' : 'bg-[#141516] text-[#8a8f98] border border-[#23252a]'}`,
                                                children: isPassed ? t.milestones.passed : t.milestones.upcoming
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Calculator.tsx",
                                                lineNumber: 720,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Calculator.tsx",
                                        lineNumber: 718,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, m.id, true, {
                                fileName: "[project]/src/components/Calculator.tsx",
                                lineNumber: 713,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/Calculator.tsx",
                        lineNumber: 708,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Calculator.tsx",
                lineNumber: 704,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Calculator.tsx",
        lineNumber: 293,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/CookieConsent.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/components/InterestingFactsCard.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>InterestingFactsCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$interestingFacts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/interestingFacts.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function InterestingFactsCard({ days, lang }) {
    const fact = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$interestingFacts$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getBestChronologicalFact"])({
            days,
            lang
        }), [
        days,
        lang
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-7 space-y-4 shadow-sm mt-6 sm:mt-8 mb-6 sm:mb-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-block w-1.5 h-1.5 rounded-full bg-[#5e6ad2]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/InterestingFactsCard.tsx",
                                lineNumber: 19,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-[11px] uppercase font-mono tracking-wider text-[#5e6ad2] font-medium",
                                children: fact.categoryLabel
                            }, void 0, false, {
                                fileName: "[project]/src/components/InterestingFactsCard.tsx",
                                lineNumber: 20,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/InterestingFactsCard.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-right",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono text-sm sm:text-base font-semibold text-[#f7f8f8]",
                            children: fact.statValue
                        }, void 0, false, {
                            fileName: "[project]/src/components/InterestingFactsCard.tsx",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/InterestingFactsCard.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/InterestingFactsCard.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-sm sm:text-base font-medium text-[#f7f8f8] leading-snug",
                        children: fact.headline
                    }, void 0, false, {
                        fileName: "[project]/src/components/InterestingFactsCard.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs sm:text-sm text-[#8a8f98] leading-relaxed",
                        children: fact.explanation
                    }, void 0, false, {
                        fileName: "[project]/src/components/InterestingFactsCard.tsx",
                        lineNumber: 35,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/InterestingFactsCard.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-3.5 pb-2 border-t border-[#18191a] flex items-center justify-between text-[11px] font-mono text-[#62666d]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: fact.statLabel
                }, void 0, false, {
                    fileName: "[project]/src/components/InterestingFactsCard.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/InterestingFactsCard.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/InterestingFactsCard.tsx",
        lineNumber: 16,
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
}),"[project]/src/lib/age.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


/**
 * High-Precision Pure Calculation Engine for Multilingual Age & Date Calculator
 *
 * Rules & Guarantees:
 * - 100% pure client-side functions with zero side effects.
 * - Local midnight Date construction: `new Date(year, month - 1, day, 0, 0, 0, 0)` (never Date.parse).
 * - Exact calendar borrow arithmetic: if target day < birth day, borrow the length of the month
 *   BEFORE the target's month and decrement months; if months go negative, add 12 and decrement years.
 * - Feb 29 births: In non-leap years, birthday is treated as Feb 28 for age calculation.
 * - Total units (days, weeks, hours, minutes, seconds) are calculated via UTC day numbers to be DST-safe.
 * - Chinese Zodiac: Driven by authoritative Lunar New Year (LNY) dates 1900-2100.
 */ __turbopack_context__.s([
    "DateValidationError",
    ()=>DateValidationError,
    "LUNAR_NEW_YEAR_TABLE",
    ()=>LUNAR_NEW_YEAR_TABLE,
    "calculateAge",
    ()=>calculateAge,
    "createLocalDate",
    ()=>createLocalDate,
    "daysInMonth",
    ()=>daysInMonth,
    "estimatedBreaths",
    ()=>estimatedBreaths,
    "estimatedHeartbeats",
    ()=>estimatedHeartbeats,
    "getChineseZodiac",
    ()=>getChineseZodiac,
    "getMilestones",
    ()=>getMilestones,
    "getNextBirthday",
    ()=>getNextBirthday,
    "getTotals",
    ()=>getTotals,
    "getWeekdayBorn",
    ()=>getWeekdayBorn,
    "getWesternZodiac",
    ()=>getWesternZodiac,
    "isLeapYear",
    ()=>isLeapYear,
    "normalizeDateInput",
    ()=>normalizeDateInput,
    "validateDate",
    ()=>validateDate,
    "validateDateRange",
    ()=>validateDateRange
]);
class DateValidationError extends Error {
    constructor(message){
        super(message);
        this.name = 'DateValidationError';
    }
}
function normalizeDateInput(input) {
    if (input instanceof Date) {
        if (isNaN(input.getTime())) {
            throw new DateValidationError('Invalid Date object provided');
        }
        return {
            year: input.getFullYear(),
            month: input.getMonth() + 1,
            day: input.getDate()
        };
    }
    return {
        year: input.year,
        month: input.month,
        day: input.day
    };
}
function createLocalDate(year, month, day) {
    return new Date(year, month - 1, day, 0, 0, 0, 0);
}
function isLeapYear(year) {
    return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
}
function daysInMonth(year, month) {
    if (month < 1 || month > 12) {
        return 0;
    }
    // Passing 0 as day to Date returns the last day of previous month
    return new Date(year, month, 0).getDate();
}
function validateDate(year, month, day) {
    if (!Number.isInteger(year) || year < 1900 || year > 2100) {
        throw new DateValidationError(`Year ${year} is outside the supported range [1900 - 2100]`);
    }
    if (!Number.isInteger(month) || month < 1 || month > 12) {
        throw new DateValidationError(`Month ${month} is invalid; must be between 1 and 12`);
    }
    const maxDays = daysInMonth(year, month);
    if (!Number.isInteger(day) || day < 1 || day > maxDays) {
        throw new DateValidationError(`Day ${day} is invalid for month ${month} in year ${year} (max days: ${maxDays})`);
    }
}
function validateDateRange(birthInput, targetInput) {
    const birth = normalizeDateInput(birthInput);
    const target = normalizeDateInput(targetInput);
    validateDate(birth.year, birth.month, birth.day);
    validateDate(target.year, target.month, target.day);
    const birthUtc = Date.UTC(birth.year, birth.month - 1, birth.day);
    const targetUtc = Date.UTC(target.year, target.month - 1, target.day);
    if (birthUtc > targetUtc) {
        throw new DateValidationError('Birth date cannot be after target date');
    }
}
function calculateAge(birthInput, targetInput) {
    validateDateRange(birthInput, targetInput);
    const birth = normalizeDateInput(birthInput);
    const target = normalizeDateInput(targetInput);
    // Feb 29 birth rule: in non-leap target years, treated as Feb 28
    let effectiveBirthDay = birth.day;
    if (birth.month === 2 && birth.day === 29) {
        if (!isLeapYear(target.year)) {
            effectiveBirthDay = 28;
        }
    }
    let y = target.year - birth.year;
    let m = target.month - birth.month;
    let d = target.day - effectiveBirthDay;
    if (d < 0) {
        m -= 1;
        // Length of the month BEFORE target's month
        let prevM = target.month - 1;
        let prevY = target.year;
        if (prevM === 0) {
            prevM = 12;
            prevY -= 1;
        }
        const daysInPrev = daysInMonth(prevY, prevM);
        d += daysInPrev;
        // In case where previous month is shorter than the effective birth day
        // (e.g. born Jan 31, target in early March where February has only 28 days),
        // borrow one more month to maintain unbroken monotonically advancing day sequence.
        if (d < 0) {
            m -= 1;
            let prevPrevM = prevM - 1;
            let prevPrevY = prevY;
            if (prevPrevM === 0) {
                prevPrevM = 12;
                prevPrevY -= 1;
            }
            d += daysInMonth(prevPrevY, prevPrevM);
        }
    }
    if (m < 0) {
        m += 12;
        y -= 1;
    }
    return {
        years: y,
        months: m,
        days: d
    };
}
function getTotals(birthInput, targetInput) {
    validateDateRange(birthInput, targetInput);
    const birth = normalizeDateInput(birthInput);
    const target = normalizeDateInput(targetInput);
    const birthUtc = Date.UTC(birth.year, birth.month - 1, birth.day);
    const targetUtc = Date.UTC(target.year, target.month - 1, target.day);
    const diffMs = targetUtc - birthUtc;
    const MS_PER_DAY = 86_400_000;
    const totalDays = Math.round(diffMs / MS_PER_DAY);
    const totalWeeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;
    const age = calculateAge(birth, target);
    const totalMonths = age.years * 12 + age.months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;
    return {
        months: totalMonths,
        weeks: totalWeeks,
        remainingDays,
        days: totalDays,
        hours: totalHours,
        minutes: totalMinutes,
        seconds: totalSeconds
    };
}
function getNextBirthday(birthInput, fromDateInput) {
    const birth = normalizeDateInput(birthInput);
    validateDate(birth.year, birth.month, birth.day);
    let fromDate;
    if (!fromDateInput) {
        fromDate = new Date();
    } else if (fromDateInput instanceof Date) {
        fromDate = fromDateInput;
    } else {
        fromDate = createLocalDate(fromDateInput.year, fromDateInput.month, fromDateInput.day);
    }
    const currentYear = fromDate.getFullYear();
    function getBdayForYear(year) {
        let day = birth.day;
        if (birth.month === 2 && birth.day === 29) {
            day = isLeapYear(year) ? 29 : 28;
        }
        return createLocalDate(year, birth.month, day);
    }
    const thisYearBday = getBdayForYear(currentYear);
    const isToday = fromDate.getMonth() === thisYearBday.getMonth() && fromDate.getDate() === thisYearBday.getDate();
    // If fromDate is on or after the end of today's birthday midnight + 1 day
    // (or fromDate is already past this year's birthday midnight):
    let nextBirthday;
    const endOfThisYearBday = new Date(thisYearBday.getTime() + 86_400_000 - 1);
    if (fromDate > endOfThisYearBday) {
        nextBirthday = getBdayForYear(currentYear + 1);
    } else {
        nextBirthday = thisYearBday;
    }
    const diffMs = Math.max(0, nextBirthday.getTime() - fromDate.getTime());
    const daysRemaining = Math.floor(diffMs / 86_400_000);
    const hoursRemaining = Math.floor(diffMs % 86_400_000 / 3_600_000);
    const minutesRemaining = Math.floor(diffMs % 3_600_000 / 60_000);
    const secondsRemaining = Math.floor(diffMs % 60_000 / 1000);
    return {
        nextBirthday,
        isToday,
        daysRemaining,
        hoursRemaining,
        minutesRemaining,
        secondsRemaining
    };
}
function getMilestones(birthInput) {
    const birth = normalizeDateInput(birthInput);
    validateDate(birth.year, birth.month, birth.day);
    const birthUtc = Date.UTC(birth.year, birth.month - 1, birth.day);
    const MS_PER_DAY = 86_400_000;
    function dateFromDays(days) {
        return new Date(birthUtc + days * MS_PER_DAY);
    }
    function dateFromSeconds(seconds) {
        return new Date(birthUtc + seconds * 1000);
    }
    function yearMilestone(years, id, name) {
        const targetYear = birth.year + years;
        let day = birth.day;
        if (birth.month === 2 && birth.day === 29 && !isLeapYear(targetYear)) {
            day = 28;
        }
        return {
            id,
            name,
            targetDate: createLocalDate(targetYear, birth.month, day),
            description: `Turns ${years} years old`
        };
    }
    // Half-birthday calculation: 6 calendar months after birth
    let halfMonth = birth.month + 6;
    let halfYear = birth.year;
    if (halfMonth > 12) {
        halfMonth -= 12;
        halfYear += 1;
    }
    const maxHalfDays = daysInMonth(halfYear, halfMonth);
    const halfDay = Math.min(birth.day, maxHalfDays);
    return [
        {
            id: 'half-birthday',
            name: 'Half-Birthday',
            targetDate: createLocalDate(halfYear, halfMonth, halfDay),
            description: '6 months after birth date'
        },
        {
            id: '10000-days',
            name: '10,000 Days',
            targetDate: dateFromDays(10_000),
            description: 'Exactly 10,000 days lived on Earth'
        },
        {
            id: '1-billion-seconds',
            name: '1 Billion Seconds',
            targetDate: dateFromSeconds(1_000_000_000),
            description: '1,000,000,000 seconds of life (~31.7 years)'
        },
        {
            id: '15000-days',
            name: '15,000 Days',
            targetDate: dateFromDays(15_000),
            description: '15,000 days milestone (~41 years)'
        },
        {
            id: '20000-days',
            name: '20,000 Days',
            targetDate: dateFromDays(20_000),
            description: '20,000 days milestone (~54.7 years)'
        },
        yearMilestone(18, '18-years', '18th Birthday (Adulthood)'),
        yearMilestone(21, '21-years', '21st Birthday (Full Legal Age)'),
        yearMilestone(50, '50-years', '50th Birthday (Golden Jubilee)'),
        yearMilestone(65, '65-years', '65th Birthday (Senior Age)')
    ];
}
function getWeekdayBorn(birthInput) {
    const birth = normalizeDateInput(birthInput);
    validateDate(birth.year, birth.month, birth.day);
    const date = createLocalDate(birth.year, birth.month, birth.day);
    const dayOfWeek = date.getDay();
    const isoDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;
    const names = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
    ];
    return {
        dayOfWeek,
        isoDayOfWeek,
        name: names[dayOfWeek]
    };
}
function getWesternZodiac(birthInput) {
    const birth = normalizeDateInput(birthInput);
    validateDate(birth.year, birth.month, birth.day);
    const { month, day } = birth;
    if (month === 3 && day >= 21 || month === 4 && day <= 19) {
        return {
            sign: 'Aries',
            symbol: '',
            element: 'Fire',
            modality: 'Cardinal'
        };
    }
    if (month === 4 && day >= 20 || month === 5 && day <= 20) {
        return {
            sign: 'Taurus',
            symbol: '',
            element: 'Earth',
            modality: 'Fixed'
        };
    }
    if (month === 5 && day >= 21 || month === 6 && day <= 20) {
        return {
            sign: 'Gemini',
            symbol: '',
            element: 'Air',
            modality: 'Mutable'
        };
    }
    if (month === 6 && day >= 21 || month === 7 && day <= 22) {
        return {
            sign: 'Cancer',
            symbol: '',
            element: 'Water',
            modality: 'Cardinal'
        };
    }
    if (month === 7 && day >= 23 || month === 8 && day <= 22) {
        return {
            sign: 'Leo',
            symbol: '',
            element: 'Fire',
            modality: 'Fixed'
        };
    }
    if (month === 8 && day >= 23 || month === 9 && day <= 22) {
        return {
            sign: 'Virgo',
            symbol: '',
            element: 'Earth',
            modality: 'Mutable'
        };
    }
    if (month === 9 && day >= 23 || month === 10 && day <= 22) {
        return {
            sign: 'Libra',
            symbol: '',
            element: 'Air',
            modality: 'Cardinal'
        };
    }
    if (month === 10 && day >= 23 || month === 11 && day <= 21) {
        return {
            sign: 'Scorpio',
            symbol: '',
            element: 'Water',
            modality: 'Fixed'
        };
    }
    if (month === 11 && day >= 22 || month === 12 && day <= 21) {
        return {
            sign: 'Sagittarius',
            symbol: '',
            element: 'Fire',
            modality: 'Mutable'
        };
    }
    if (month === 12 && day >= 22 || month === 1 && day <= 19) {
        return {
            sign: 'Capricorn',
            symbol: '',
            element: 'Earth',
            modality: 'Cardinal'
        };
    }
    if (month === 1 && day >= 20 || month === 2 && day <= 18) {
        return {
            sign: 'Aquarius',
            symbol: '',
            element: 'Air',
            modality: 'Fixed'
        };
    }
    return {
        sign: 'Pisces',
        symbol: '',
        element: 'Water',
        modality: 'Mutable'
    };
}
const LUNAR_NEW_YEAR_TABLE = {
    1900: [
        1,
        31
    ],
    1901: [
        2,
        19
    ],
    1902: [
        2,
        8
    ],
    1903: [
        1,
        29
    ],
    1904: [
        2,
        16
    ],
    1905: [
        2,
        4
    ],
    1906: [
        1,
        25
    ],
    1907: [
        2,
        13
    ],
    1908: [
        2,
        2
    ],
    1909: [
        1,
        22
    ],
    1910: [
        2,
        10
    ],
    1911: [
        1,
        30
    ],
    1912: [
        2,
        18
    ],
    1913: [
        2,
        6
    ],
    1914: [
        1,
        26
    ],
    1915: [
        2,
        14
    ],
    1916: [
        2,
        3
    ],
    1917: [
        1,
        23
    ],
    1918: [
        2,
        11
    ],
    1919: [
        2,
        1
    ],
    1920: [
        2,
        20
    ],
    1921: [
        2,
        8
    ],
    1922: [
        1,
        28
    ],
    1923: [
        2,
        16
    ],
    1924: [
        2,
        5
    ],
    1925: [
        1,
        24
    ],
    1926: [
        2,
        13
    ],
    1927: [
        2,
        2
    ],
    1928: [
        1,
        23
    ],
    1929: [
        2,
        10
    ],
    1930: [
        1,
        30
    ],
    1931: [
        2,
        17
    ],
    1932: [
        2,
        6
    ],
    1933: [
        1,
        26
    ],
    1934: [
        2,
        14
    ],
    1935: [
        2,
        4
    ],
    1936: [
        1,
        24
    ],
    1937: [
        2,
        11
    ],
    1938: [
        1,
        31
    ],
    1939: [
        2,
        19
    ],
    1940: [
        2,
        8
    ],
    1941: [
        1,
        27
    ],
    1942: [
        2,
        15
    ],
    1943: [
        2,
        5
    ],
    1944: [
        1,
        25
    ],
    1945: [
        2,
        13
    ],
    1946: [
        2,
        2
    ],
    1947: [
        1,
        22
    ],
    1948: [
        2,
        10
    ],
    1949: [
        1,
        29
    ],
    1950: [
        2,
        17
    ],
    1951: [
        2,
        6
    ],
    1952: [
        1,
        27
    ],
    1953: [
        2,
        14
    ],
    1954: [
        2,
        3
    ],
    1955: [
        1,
        24
    ],
    1956: [
        2,
        12
    ],
    1957: [
        1,
        31
    ],
    1958: [
        2,
        18
    ],
    1959: [
        2,
        8
    ],
    1960: [
        1,
        28
    ],
    1961: [
        2,
        15
    ],
    1962: [
        2,
        5
    ],
    1963: [
        1,
        25
    ],
    1964: [
        2,
        13
    ],
    1965: [
        2,
        2
    ],
    1966: [
        1,
        21
    ],
    1967: [
        2,
        9
    ],
    1968: [
        1,
        30
    ],
    1969: [
        2,
        17
    ],
    1970: [
        2,
        6
    ],
    1971: [
        1,
        27
    ],
    1972: [
        2,
        15
    ],
    1973: [
        2,
        3
    ],
    1974: [
        1,
        23
    ],
    1975: [
        2,
        11
    ],
    1976: [
        1,
        31
    ],
    1977: [
        2,
        18
    ],
    1978: [
        2,
        7
    ],
    1979: [
        1,
        28
    ],
    1980: [
        2,
        16
    ],
    1981: [
        2,
        5
    ],
    1982: [
        1,
        25
    ],
    1983: [
        2,
        13
    ],
    1984: [
        2,
        2
    ],
    1985: [
        2,
        20
    ],
    1986: [
        2,
        9
    ],
    1987: [
        1,
        29
    ],
    1988: [
        2,
        17
    ],
    1989: [
        2,
        6
    ],
    1990: [
        1,
        27
    ],
    1991: [
        2,
        15
    ],
    1992: [
        2,
        4
    ],
    1993: [
        1,
        23
    ],
    1994: [
        2,
        10
    ],
    1995: [
        1,
        31
    ],
    1996: [
        2,
        19
    ],
    1997: [
        2,
        7
    ],
    1998: [
        1,
        28
    ],
    1999: [
        2,
        16
    ],
    2000: [
        2,
        5
    ],
    2001: [
        1,
        24
    ],
    2002: [
        2,
        12
    ],
    2003: [
        2,
        1
    ],
    2004: [
        1,
        22
    ],
    2005: [
        2,
        9
    ],
    2006: [
        1,
        29
    ],
    2007: [
        2,
        18
    ],
    2008: [
        2,
        7
    ],
    2009: [
        1,
        26
    ],
    2010: [
        2,
        14
    ],
    2011: [
        2,
        3
    ],
    2012: [
        1,
        23
    ],
    2013: [
        2,
        10
    ],
    2014: [
        1,
        31
    ],
    2015: [
        2,
        19
    ],
    2016: [
        2,
        8
    ],
    2017: [
        1,
        28
    ],
    2018: [
        2,
        16
    ],
    2019: [
        2,
        5
    ],
    2020: [
        1,
        25
    ],
    2021: [
        2,
        12
    ],
    2022: [
        2,
        1
    ],
    2023: [
        1,
        22
    ],
    2024: [
        2,
        10
    ],
    2025: [
        1,
        29
    ],
    2026: [
        2,
        17
    ],
    2027: [
        2,
        6
    ],
    2028: [
        1,
        26
    ],
    2029: [
        2,
        13
    ],
    2030: [
        2,
        3
    ],
    2031: [
        1,
        23
    ],
    2032: [
        2,
        11
    ],
    2033: [
        1,
        31
    ],
    2034: [
        2,
        19
    ],
    2035: [
        2,
        8
    ],
    2036: [
        1,
        28
    ],
    2037: [
        2,
        15
    ],
    2038: [
        2,
        4
    ],
    2039: [
        1,
        24
    ],
    2040: [
        2,
        12
    ],
    2041: [
        2,
        1
    ],
    2042: [
        1,
        22
    ],
    2043: [
        2,
        10
    ],
    2044: [
        1,
        30
    ],
    2045: [
        2,
        17
    ],
    2046: [
        2,
        6
    ],
    2047: [
        1,
        26
    ],
    2048: [
        2,
        14
    ],
    2049: [
        2,
        2
    ],
    2050: [
        1,
        23
    ],
    2051: [
        2,
        11
    ],
    2052: [
        2,
        1
    ],
    2053: [
        2,
        19
    ],
    2054: [
        2,
        8
    ],
    2055: [
        1,
        28
    ],
    2056: [
        2,
        15
    ],
    2057: [
        2,
        4
    ],
    2058: [
        1,
        24
    ],
    2059: [
        2,
        12
    ],
    2060: [
        2,
        2
    ],
    2061: [
        1,
        21
    ],
    2062: [
        2,
        9
    ],
    2063: [
        1,
        29
    ],
    2064: [
        2,
        17
    ],
    2065: [
        2,
        5
    ],
    2066: [
        1,
        26
    ],
    2067: [
        2,
        14
    ],
    2068: [
        2,
        3
    ],
    2069: [
        1,
        23
    ],
    2070: [
        2,
        11
    ],
    2071: [
        1,
        31
    ],
    2072: [
        2,
        19
    ],
    2073: [
        2,
        7
    ],
    2074: [
        1,
        27
    ],
    2075: [
        2,
        15
    ],
    2076: [
        2,
        5
    ],
    2077: [
        1,
        24
    ],
    2078: [
        2,
        12
    ],
    2079: [
        2,
        2
    ],
    2080: [
        1,
        22
    ],
    2081: [
        2,
        9
    ],
    2082: [
        1,
        29
    ],
    2083: [
        2,
        17
    ],
    2084: [
        2,
        6
    ],
    2085: [
        1,
        26
    ],
    2086: [
        2,
        14
    ],
    2087: [
        2,
        3
    ],
    2088: [
        1,
        24
    ],
    2089: [
        2,
        10
    ],
    2090: [
        1,
        30
    ],
    2091: [
        2,
        18
    ],
    2092: [
        2,
        7
    ],
    2093: [
        1,
        27
    ],
    2094: [
        2,
        15
    ],
    2095: [
        2,
        5
    ],
    2096: [
        1,
        25
    ],
    2097: [
        2,
        12
    ],
    2098: [
        2,
        1
    ],
    2099: [
        1,
        21
    ],
    2100: [
        2,
        9
    ]
};
function getChineseZodiac(birthInput) {
    const birth = normalizeDateInput(birthInput);
    validateDate(birth.year, birth.month, birth.day);
    const lnyDate = LUNAR_NEW_YEAR_TABLE[birth.year];
    let lunarYear = birth.year;
    if (lnyDate) {
        const [lnyMonth, lnyDay] = lnyDate;
        if (birth.month < lnyMonth || birth.month === lnyMonth && birth.day < lnyDay) {
            lunarYear = birth.year - 1;
        }
    }
    const animals = [
        'Rat',
        'Ox',
        'Tiger',
        'Rabbit',
        'Dragon',
        'Snake',
        'Horse',
        'Goat',
        'Monkey',
        'Rooster',
        'Dog',
        'Pig'
    ];
    // Year 1900 LNY is Rat: (1900 - 4) % 12 = 0 -> Rat
    const animalIndex = ((lunarYear - 4) % 12 + 12) % 12;
    // 10 Heavenly Stems and 5 Elements
    // (lunarYear - 4) % 10:
    // 0: Wood (Yang), 1: Wood (Yin), 2: Fire (Yang), 3: Fire (Yin)
    // 4: Earth (Yang), 5: Earth (Yin), 6: Metal (Yang), 7: Metal (Yin), 8: Water (Yang), 9: Water (Yin)
    const stemIndex = ((lunarYear - 4) % 10 + 10) % 10;
    const elements = [
        'Wood',
        'Wood',
        'Fire',
        'Fire',
        'Earth',
        'Earth',
        'Metal',
        'Metal',
        'Water',
        'Water'
    ];
    const stems = [
        'Yang Wood (Jia)',
        'Yin Wood (Yi)',
        'Yang Fire (Bing)',
        'Yin Fire (Ding)',
        'Yang Earth (Wu)',
        'Yin Earth (Ji)',
        'Yang Metal (Geng)',
        'Yin Metal (Xin)',
        'Yang Water (Ren)',
        'Yin Water (Gui)'
    ];
    const earthlyBranches = [
        'Zi',
        'Chou',
        'Yin',
        'Mao',
        'Chen',
        'Si',
        'Wu',
        'Wei',
        'Shen',
        'You',
        'Xu',
        'Hai'
    ];
    return {
        animal: animals[animalIndex],
        element: elements[stemIndex],
        heavenlyStem: stems[stemIndex],
        earthlyBranch: earthlyBranches[animalIndex],
        lunarYear
    };
}
function estimatedHeartbeats(totalMinutes) {
    const minBpm = 70;
    const maxBpm = 80;
    return {
        label: 'rough estimate',
        minBpm,
        maxBpm,
        minTotal: totalMinutes * minBpm,
        maxTotal: totalMinutes * maxBpm,
        average: totalMinutes * 75
    };
}
function estimatedBreaths(totalMinutes) {
    const minBpm = 12;
    const maxBpm = 20;
    return {
        label: 'rough estimate',
        minBpm,
        maxBpm,
        minTotal: totalMinutes * minBpm,
        maxTotal: totalMinutes * maxBpm,
        average: totalMinutes * 16
    };
}
}),"[project]/src/lib/interestingFacts.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getBestChronologicalFact",
    ()=>getBestChronologicalFact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/utils.ts [app-ssr] (ecmascript)");
;
function getBestChronologicalFact({ days, lang }) {
    const safeDays = Math.max(1, Math.round(days || 1));
    const isEs = lang === 'es';
    const isPt = lang === 'pt';
    // Earth travels ~107,200 km/h around the Sun = 2,572,800 km/day
    const orbitalKm = safeDays * 2_572_800;
    const orbitalMillions = (orbitalKm / 1_000_000).toFixed(1);
    const orbitPercent = (safeDays / 365.2422 * 100).toFixed(1);
    // Planetary periods
    const venusYears = (safeDays / 224.7).toFixed(1);
    const mercuryYears = (safeDays / 87.97).toFixed(1);
    const marsYears = (safeDays / 686.98).toFixed(1);
    // Lunar synodic months (29.53059 days)
    const lunarCycles = (safeDays / 29.53059).toFixed(1);
    // Light travel (25.902 billion km/day)
    const lightBillions = (safeDays * 25.902).toFixed(1);
    // Case 1: Over 1 year (>= 365 days) -> Earth's cosmic voyage in space
    if (safeDays >= 365) {
        const orbitCount = (safeDays / 365.25).toFixed(1);
        return {
            id: 'cosmic-orbit',
            category: 'cosmic',
            categoryLabel: isEs ? 'Perspectiva Cósmica' : isPt ? 'Perspectiva Cósmica' : 'Cosmic Perspective',
            headline: isEs ? `La Tierra ha navegado ${orbitalMillions} millones de km en este tiempo` : isPt ? `A Terra viajou ${orbitalMillions} milhões de km neste período` : `Earth traveled ${orbitalMillions} million km in this exact time`,
            explanation: isEs ? `En estos ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} días exactos, nuestro planeta se ha desplazado ${orbitalMillions} millones de kilómetros por el espacio en su órbita alrededor del Sol (a 107.200 km/h), completando ${orbitCount} órbitas solares completas.` : isPt ? `Nestes ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} dias exatos, nosso planeta percorreu ${orbitalMillions} milhões de quilômetros pelo espaço em sua translação ao redor do Sol (a 107.200 km/h), completando ${orbitCount} órbitas solares.` : `Across these exact ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} days, our planet traveled approximately ${orbitalMillions} million kilometers through space in its annual orbit around the Sun (cruising at 107,200 km/h), completing ${orbitCount} full solar orbits.`,
            statValue: `${orbitalMillions}M km`,
            statLabel: isEs ? 'Distancia orbital recorrida' : isPt ? 'Distância orbital percorrida' : 'Orbital distance traveled in space'
        };
    }
    // Case 2: Between 200 and 364 days -> Venus / Mercury orbital comparison + partial Earth orbit
    if (safeDays >= 200) {
        return {
            id: 'planetary-orbit',
            category: 'planetary',
            categoryLabel: isEs ? 'Mecánica Celeste' : isPt ? 'Mecânica Celeste' : 'Planetary Motion',
            headline: isEs ? `Equivale al ${orbitPercent}% de la órbita de la Tierra y a ${venusYears} años en Venus` : isPt ? `Equivale a ${orbitPercent}% da órbita da Terra e ${venusYears} anos em Vênus` : `Equals ${orbitPercent}% of Earth's solar orbit and ${venusYears} Venusian years`,
            explanation: isEs ? `Un intervalo de ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} días representa el ${orbitPercent}% del viaje anual de la Tierra alrededor del Sol (${orbitalMillions} millones de km recorridos). En Venus (año de 224,7 días), ya se ha completado más de un año planetario completo.` : isPt ? `O intervalo de ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} dias representa ${orbitPercent}% da translação anual da Terra ao redor do Sol (${orbitalMillions} milhões de km percorridos). Em Vênus (cujo ano dura 224,7 dias), mais de um ano planetário inteiro já transcorreu.` : `An interval of ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} days represents ${orbitPercent}% of Earth's annual circuit around the Sun (${orbitalMillions} million km traveled). On Venus (which orbits in 224.7 Earth days), more than an entire planetary year has already elapsed.`,
            statValue: `${orbitPercent}%`,
            statLabel: isEs ? 'De la órbita solar de la Tierra' : isPt ? 'Da órbita solar da Terra' : "Of Earth's annual solar journey"
        };
    }
    // Case 3: Between 88 and 199 days -> Mercury year threshold
    if (safeDays >= 88) {
        return {
            id: 'mercury-year',
            category: 'planetary',
            categoryLabel: isEs ? 'Tiempo Planetario' : isPt ? 'Tempo Planetário' : 'Planetary Time',
            headline: isEs ? `En este tiempo, Mercurio ha completado ${mercuryYears} años solares` : isPt ? `Neste período, Mercúrio completou ${mercuryYears} anos solares` : `In this time, Mercury completed ${mercuryYears} full planetary years`,
            explanation: isEs ? `Mercurio orbita el Sol en tan solo 87,97 días terrestres. Durante estos ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} días, Mercurio completó ${mercuryYears} vueltas completas al Sol, mientras la Tierra recorrió ${orbitalMillions} millones de km en el espacio.` : isPt ? `Mercúrio orbita o Sol em apenas 87,97 dias terrestres. Durante estes ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} dias, Mercúrio completou ${mercuryYears} voltas inteiras ao redor do Sol, enquanto a Terra percorreu ${orbitalMillions} milhões de km.` : `Mercury circles the Sun in just 87.97 Earth days. During these ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} days, Mercury completed ${mercuryYears} entire orbits around the Sun, while Earth traveled ${orbitalMillions} million km through space.`,
            statValue: `${mercuryYears} yrs`,
            statLabel: isEs ? 'Años en Mercurio' : isPt ? 'Anos em Mercúrio' : 'Mercurian solar years completed'
        };
    }
    // Case 4: Between 28 and 87 days -> Lunar synodic cycles
    if (safeDays >= 28) {
        return {
            id: 'lunar-cycles',
            category: 'astronomical',
            categoryLabel: isEs ? 'Ciclo Lunar' : isPt ? 'Ciclo Lunar' : 'Lunar Cycle',
            headline: isEs ? `La Luna completó ${lunarCycles} ciclos de fases en este intervalo` : isPt ? `A Lua completou ${lunarCycles} ciclos de fases neste intervalo` : `The Moon completed ${lunarCycles} full phase cycles in this interval`,
            explanation: isEs ? `La Luna tarda 29,53 días en pasar de una luna nueva a la siguiente (mes sinódico). En estos ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} días se han sucedido ${lunarCycles} lunaciones completas en el cielo nocturno, mientras la Tierra recorrió ${orbitalMillions} millones de km.` : isPt ? `A Lua leva 29,53 dias para ir de uma lua nova à seguinte (mês sinódico). Nestes ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} dias, ocorreram ${lunarCycles} lunações completas no céu, enquanto a Terra percorreu ${orbitalMillions} milhões de km.` : `It takes the Moon 29.53 days to cycle from one new moon to the next (synodic month). Over these ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} days, ${lunarCycles} full lunar cycles elapsed in the night sky as Earth traveled ${orbitalMillions} million km.`,
            statValue: `${lunarCycles}`,
            statLabel: isEs ? 'Lunaciones completas' : isPt ? 'Ciclos lunares completos' : 'Synodic lunar cycles completed'
        };
    }
    // Case 5: Less than 28 days -> Daily orbital speed & Earth rotation
    return {
        id: 'daily-orbital',
        category: 'cosmic',
        categoryLabel: isEs ? 'Velocidad Cósmica' : isPt ? 'Velocidade Cósmica' : 'Orbital Motion',
        headline: isEs ? `La Tierra recorrió ${orbitalMillions} millones de km a 107.200 km/h` : isPt ? `A Terra percorreu ${orbitalMillions} milhões de km a 107.200 km/h` : `Earth traversed ${orbitalMillions} million km at 107,200 km/h`,
        explanation: isEs ? `En solo ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} días, la Tierra completó ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} rotaciones sobre su eje y nos transportó ${orbitalMillions} millones de kilómetros por el espacio interplanetario a una velocidad orbital constante de 29,78 km/s.` : isPt ? `Em apenas ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} dias, a Terra completou ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} rotações em seu eixo e nos transportou ${orbitalMillions} milhões de quilômetros pelo espaço a 29,78 km/s.` : `In just ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} days, the Earth completed ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatNumber"])(safeDays, lang)} full axial rotations and carried us across ${orbitalMillions} million kilometers through interplanetary space at 29.78 km/s.`,
        statValue: `${orbitalMillions}M km`,
        statLabel: isEs ? 'Distancia espacial recorrida' : isPt ? 'Distância percorrida no espaço' : 'Traversed through interplanetary space'
    };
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

//# sourceMappingURL=src_1ajpcfs09z7pr._.js.map