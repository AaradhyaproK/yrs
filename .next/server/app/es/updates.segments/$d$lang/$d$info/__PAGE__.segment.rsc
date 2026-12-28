2:"$Sreact.fragment"
3:"/_next/static/chunks/3-gkfb79yplgw.js"
4:I[39756,["$3"],"default"]
5:I[37457,["$3"],"default"]
c:"/_next/static/chunks/42468iey_ofbe.js"
d:I[53933,["$3","$c"],"default"]
e:I[2971,["$3","$c"],"default"]
f:I[22016,["$3","$c"],""]
16:"ViewportBoundary"
17:I[97367,["$3"],"$16"]
18:"MetadataBoundary"
19:I[97367,["$3"],"$18"]
1a:"$Sreact.suspense"
1b:I[27201,["$3"],"IconMark"]
7:X
7:C
8:X
10:T19d0,<div class="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 shadow-sm space-y-8 text-sm text-[#d0d6e0] leading-relaxed">
      <div>
        <h1 class="text-3xl font-semibold text-[#f7f8f8] tracking-tight mb-3">
          Updates &amp; Changelog
        </h1>
        <p class="text-base text-[#8a8f98]">
          YearsDays chronological engine version history, feature releases, and technical SEO updates.
        </p>
      </div>

      <div class="space-y-6 border-t border-[#18191a] pt-6">
        <!-- Version 1.4 -->
        <section class="p-6 bg-[#141516] rounded-[8px] space-y-3 border border-[#23252a]">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#5e6ad2]/20 text-[#828fff]">
              Version 1.4 — Latest
            </span>
            <span class="text-xs text-[#8a8f98] font-mono">
              December 10, 2026 &bull; 10:34 PM IST (17:04 UTC)
            </span>
          </div>
          <h2 class="text-lg font-semibold text-[#f7f8f8]">
            Canonical Host Enforcement, Duplicate URL Consolidation &amp; Schema Optimization
          </h2>
          <p class="text-xs text-[#8a8f98] leading-relaxed">
            Enforced single-hop 301 redirects to <code>https://yearsdays.com</code> across HTTP and <code>www</code> via Cloudflare Worker edge routing, consolidated duplicate <code>/tools/days-alive/</code> routes into canonical URLs, refined JSON-LD structured data per page type, and localized all remaining tool labels across Spanish and Portuguese.
          </p>
          <ul class="text-xs text-[#8a8f98] list-disc list-inside space-y-1 pt-1">
            <li>Added single-hop <code>301</code> redirects for <code>http://</code>, <code>www.yearsdays.com</code>, and trailing slashes in <code>src/worker.ts</code>.</li>
            <li>Removed duplicate <code>/tools/days-alive/</code> pages and pruned sitemap to 48 canonical 200-status URLs.</li>
            <li>Updated page metadata, <code>noindex</code> on 404 routes, reciprocal <code>hreflang</code> (<code>en</code>, <code>es</code>, <code>pt</code>), and <code>WebPage</code>/<code>BreadcrumbList</code>/<code>WebApplication</code> schemas.</li>
            <li>Fully translated Birthday Countdown and Pet Age calculator interfaces for Spanish and Portuguese.</li>
          </ul>
        </section>

        <!-- Version 1.3 -->
        <section class="p-6 bg-[#141516] rounded-[8px] space-y-3 border border-[#23252a]">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#5e6ad2]/20 text-[#828fff]">
              Version 1.3
            </span>
            <span class="text-xs text-[#8a8f98] font-mono">
              November 26, 2026 &bull; 05:45 AM IST (00:15 UTC)
            </span>
          </div>
          <h2 class="text-lg font-semibold text-[#f7f8f8]">
            Technical SEO, Google Search Console Indexing &amp; Multi-Sitemap Patch
          </h2>
          <p class="text-xs text-[#8a8f98] leading-relaxed">
            Resolved 37 broken localized footer links across Spanish and Portuguese routes to eliminate crawl budget bottlenecks. Deployed a dedicated <code>/sitemap.xml</code> index alongside <code>sitemap-index.xml</code> and <code>sitemap-0.xml</code> with strict XML headers to fix 404 crawler lookups. Full technical audit confirmed at 0 errors, 0 warnings across all 54 routes.
          </p>
          <ul class="text-xs text-[#8a8f98] list-disc list-inside space-y-1 pt-1">
            <li>Fixed broken footer routes: generated <code>/es/updates/</code> and <code>/pt/updates/</code> with canonical tags.</li>
            <li>Created <code>public/sitemap.xml</code> and updated <code>robots.txt</code> with all three valid sitemaps.</li>
            <li>Updated <code>_headers</code> with immutable caching and proper <code>application/xml</code> MIME types.</li>
            <li>Passed 100% SEO validation and 102/102 test suite assertions.</li>
          </ul>
        </section>

        <!-- Version 1.2 -->
        <section class="p-6 bg-[#141516] rounded-[8px] space-y-3 border border-[#23252a]">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#5e6ad2]/20 text-[#828fff]">
              Version 1.2
            </span>
            <span class="text-xs text-[#8a8f98]">November 2026</span>
          </div>
          <h2 class="text-lg font-semibold text-[#f7f8f8]">Enhanced Tool Suite &amp; Multi-language Expansion</h2>
          <p class="text-xs text-[#8a8f98] leading-relaxed">
            Added Days Between Dates, Pet Age, Half-Birthday, and Birthday Countdown calculators. Deployed full Spanish and Portuguese language routing.
          </p>
        </section>

        <!-- Version 1.1 -->
        <section class="p-6 bg-[#141516] rounded-[8px] space-y-3 border border-[#23252a]">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#5e6ad2]/20 text-[#828fff]">
              Version 1.1
            </span>
            <span class="text-xs text-[#8a8f98]">November 2026</span>
          </div>
          <h2 class="text-lg font-semibold text-[#f7f8f8]">High-Precision UTC Chronology Engine</h2>
          <p class="text-xs text-[#8a8f98] leading-relaxed">
            Implemented leap century boundary validation (1900, 2000, 2100) and daylight saving invariant UTC midnight timestamps.
          </p>
        </section>

        <!-- Version 1.0 -->
        <section class="p-6 bg-[#141516] rounded-[8px] space-y-3 border border-[#23252a]">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#5e6ad2]/20 text-[#828fff]">
              Version 1.0
            </span>
            <span class="text-xs text-[#8a8f98]">November 2026</span>
          </div>
          <h2 class="text-lg font-semibold text-[#f7f8f8]">Initial Platform Launch</h2>
          <p class="text-xs text-[#8a8f98] leading-relaxed">
            Core chronological calculation tools launched with 100% in-browser client-side privacy architecture and zero server data retention.
          </p>
        </section>
      </div>
    </div>b:[["children",{"s":"__PAGE__","h":160,"d":{"r":["$","$2","c",{"children":[[[["$","script","0",{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Actualizaciones - YearsDays\",\"url\":\"https://yearsdays.com/es/updates/\",\"inLanguage\":\"es\",\"description\":\"Official changelog and version release history for YearsDays chronological calculation tools and features.\",\"isPartOf\":{\"@type\":\"WebSite\",\"name\":\"YearsDays\",\"url\":\"https://yearsdays.com\"}}"}}]],["$","$Ld",null,{"currentLang":"es","currentPath":"/es/updates/"}],["$","$Le",null,{"lang":"es","currentPath":"/es/updates/"}],["$","main",null,{"className":"flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8","children":["$","div",null,{"className":"space-y-6","children":[["$","nav",null,{"aria-label":"Breadcrumb","className":"py-2 text-xs text-[#8a8f98]","children":["$","ol",null,{"className":"flex flex-wrap items-center gap-1.5 list-none p-0 m-0","children":[["$","li","Inicio-0",{"className":"flex items-center gap-1.5","children":[false,["$","$Lf",null,{"href":"/es/","className":"text-[#8a8f98] hover:text-[#f7f8f8] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5e6ad2] rounded","children":["$","span",null,{"children":"Inicio"}]}]]}],["$","li","Actualizaciones-1",{"className":"flex items-center gap-1.5","children":[["$","span",null,{"className":"text-[#62666d] select-none text-[10px]","aria-hidden":"true","children":"/"}],["$","span",null,{"className":"font-medium text-[#f7f8f8]","children":"Actualizaciones"}]]}]]}]}],["$","div",null,{"dangerouslySetInnerHTML":{"__html":"$10"}}]]}]}],"$L11","$L12"],["$L13"],"$L14"]}],"p":"$@15","v":null,"s":"$8"}}]]
9:[["children",{"s":{"n":"info","t":"d","k":"updates","s":["tools"]},"h":96,"d":{"r":["$","$2","c",{"children":[null,["$","$L4",null,{"parallelRouterKey":"children","template":["$","$L5",null,{}]}]]}],"p":"$@a","v":"$7","s":"$8"},"c":"$Qb"}]]
1:[["children",{"s":{"n":"lang","t":"d","k":"es","s":["about","age-on-a-date","blog","contact","cookies","days-alive","es","methodology","privacy","pt","terms","tools","updates"]},"h":64,"d":{"r":["$","$2","c",{"children":[null,["$","$L4",null,{"parallelRouterKey":"children","template":["$","$L5",null,{}]}]]}],"p":"$@6","v":"$7","s":"$8"},"c":"$Q9"}]]
0:{"t":{"t":{"s":"","h":16,"c":"$Q1"},"h":{"r":["$","$2","h",{"children":[null,["$","$L17",null,{"children":[["$","meta","0",{"charSet":"utf-8"}],["$","meta","1",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]}],["$","$L19",null,{"children":[["$","div",null,{"hidden":true,"children":["$","$1a",null,{"name":"Next.Metadata","children":[["$","title","0",{"children":"Actualizaciones - YearsDays"}],["$","meta","1",{"name":"description","content":"Official changelog and version release history for YearsDays chronological calculation tools and features."}],["$","meta","2",{"name":"robots","content":"noindex, follow"}],["$","meta","3",{"property":"og:title","content":"Actualizaciones - YearsDays"}],["$","meta","4",{"property":"og:description","content":"Official changelog and version release history for YearsDays chronological calculation tools and features."}],["$","meta","5",{"property":"og:site_name","content":"YearsDays"}],["$","meta","6",{"property":"og:locale","content":"es"}],["$","meta","7",{"property":"og:image","content":"https://yearsdays.com/og/og-es.svg"}],["$","meta","8",{"property":"og:image:width","content":"1200"}],["$","meta","9",{"property":"og:image:height","content":"630"}],["$","meta","10",{"property":"og:image:alt","content":"Actualizaciones - YearsDays"}],["$","meta","11",{"property":"og:type","content":"website"}],["$","meta","12",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","13",{"name":"twitter:title","content":"Actualizaciones - YearsDays"}],["$","meta","14",{"name":"twitter:description","content":"Official changelog and version release history for YearsDays chronological calculation tools and features."}],["$","meta","15",{"name":"twitter:image","content":"https://yearsdays.com/og/og-es.svg"}],["$","link","16",{"rel":"icon","href":"/favicon.svg"}],["$","$L1b","17",{}]]}]}],null]}],null]}],"p":"$@1c","v":null,"s":"$8"}},"u":"$@1d","b":"125Q_USa78YM7D5VJ-DAu"}
1e:I[11015,["$3","$c"],"default"]
20:I[97367,["$3"],"OutletBoundary"]
11:["$","$L1e",null,{"lang":"es"}]
12:["$","footer",null,{"className":"mt-20 border-t border-[#23252a] bg-[#010102] py-12 sm:py-16 text-xs text-[#8a8f98]","children":["$","div",null,{"className":"max-w-5xl mx-auto px-4 sm:px-6 space-y-8","children":[["$","nav",null,{"aria-label":"Trust & Policy","className":"flex flex-wrap items-center justify-center gap-x-8 gap-y-3","children":[["$","$Lf","/es/tools/",{"href":"/es/tools/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Todas las Herramientas"}],["$","$Lf","/blog/",{"href":"/blog/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Guides"}],["$","$Lf","/es/about/",{"href":"/es/about/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Quiénes Somos"}],["$","$Lf","/es/contact/",{"href":"/es/contact/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Contacto"}],["$","$Lf","/es/updates/",{"href":"/es/updates/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Actualizaciones"}],["$","$Lf","/es/privacy/",{"href":"/es/privacy/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Política de Privacidad"}],["$","$Lf","/es/terms/",{"href":"/es/terms/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Términos de Servicio"}],["$","$Lf","/es/cookies/",{"href":"/es/cookies/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Política de Cookies"}],["$","$Lf","/es/methodology/",{"href":"/es/methodology/","className":"hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5","children":"Metodología Editorial"}]]}],["$","div",null,{"className":"text-center max-w-2xl mx-auto space-y-3 text-[#62666d] text-[12px] leading-relaxed","children":[["$","div",null,{"className":"flex items-center justify-center gap-2 text-[#8a8f98]","children":[["$","svg",null,{"className":"w-3.5 h-3.5 text-[#5e6ad2]","fill":"none","stroke":"currentColor","strokeWidth":1.75,"viewBox":"0 0 24 24","children":["$","path",null,{"strokeLinecap":"round","strokeLinejoin":"round","d":"M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"}]}],["$","span",null,{"className":"font-medium text-[#d0d6e0]","children":"Zero Data Retention Guarantee"}]]}],["$","p",null,{"children":"Calculations execute 100% locally in your browser. Birthdates and target dates are never stored, logged, or transmitted across any network."}],["$","p",null,{"className":"text-[11px] text-[#62666d]","children":"Legal Notice: Chronological thresholds and statutory milestones vary across jurisdictions. Always consult official government gazettes for legal and administrative requirements."}],"$L1f"]}]]}]}]
13:["$","script","script-0",{"src":"/_next/static/chunks/42468iey_ofbe.js","async":true}]
14:["$","$L20",null,{"children":["$","$1a",null,{"name":"Next.MetadataOutlet","children":"$@21"}]}]
1d:true
8:300
1f:["$","p",null,{"className":"pt-2 text-[11px] font-mono text-[#62666d]","children":["© ",2026," YearsDays (yearsdays.com). All rights reserved. Engineered with discrete calendar mathematics."]}]
21:null
8:C
a:"$undefined"
6:"$undefined"
1c:"$undefined"
15:"$undefined"
