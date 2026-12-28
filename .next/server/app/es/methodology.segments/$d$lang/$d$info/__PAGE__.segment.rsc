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
10:Tc6f,<div class="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 shadow-sm space-y-6 text-sm text-[#d0d6e0] leading-relaxed">
      <h1 class="text-3xl font-semibold text-[#f7f8f8] tracking-tight">
        Editorial &amp; Mathematical Methodology
      </h1>
      <p class="text-xs font-mono text-[#62666d]">Published: November 9, 2026 • Lead Author: Chronometry Engineering Desk</p>

      <div class="space-y-3">
        <h2 class="text-lg font-semibold text-[#f7f8f8]">1. Calendar Borrow Algorithm</h2>
        <p class="text-[#8a8f98]">
          Unlike naive subtraction methods that assume every month consists of 30 or 30.4375 days, our engine implements exact Gregorian calendar borrow arithmetic:
        </p>
        <div class="p-4 bg-[#010102] border border-[#23252a] rounded-[8px] font-mono text-xs text-[#828fff] space-y-1">
          <div>if (target.day &lt; birth.day) &#123;</div>
          <div class="pl-4">const daysInPrevMonth = daysInMonth(target.year, target.month - 1);</div>
          <div class="pl-4">days = target.day + daysInPrevMonth - birth.day;</div>
          <div class="pl-4">months -= 1;</div>
          <div>&#125;</div>
        </div>
      </div>

      <div class="space-y-3 pt-4 border-t border-[#18191a]">
        <h2 class="text-lg font-semibold text-[#f7f8f8]">2. Leap Year &amp; Century Rules</h2>
        <p class="text-[#8a8f98]">
          A year is a leap year if it is divisible by 4, except for end-of-century years, which must be divisible by 400.
        </p>
        <ul class="list-disc pl-5 space-y-1 text-xs text-[#8a8f98]">
          <li><strong>1900:</strong> Non-leap year (February has 28 days).</li>
          <li><strong>2000:</strong> Leap year (February has 29 days).</li>
          <li><strong>2100:</strong> Non-leap year (February has 28 days).</li>
          <li><strong>2024:</strong> Leap year (February has 29 days).</li>
        </ul>
      </div>

      <div class="space-y-3 pt-4 border-t border-[#18191a]">
        <h2 class="text-lg font-semibold text-[#f7f8f8]">3. Astronomical &amp; Ephemeris Data Sources</h2>
        <p class="text-[#8a8f98]">
          Our Chinese Zodiac and astronomical benchmark engines rely on verified lookup tables and ephemerides:
        </p>
        <ul class="list-disc pl-5 space-y-1 text-xs text-[#8a8f98]">
          <li>Hong Kong Observatory (HKO) Gregorian-Lunar Calendar Conversion Tables (1901–2100).</li>
          <li>Purple Mountain Observatory, Chinese Academy of Sciences (standard astronomical ephemeris).</li>
          <li>Astronomical Applications Department of the U.S. Naval Observatory (USNO).</li>
        </ul>
      </div>

      <div class="space-y-3 pt-4 border-t border-[#18191a]">
        <h2 class="text-lg font-semibold text-[#f7f8f8]">4. DST-Immune Day Totals</h2>
        <p class="text-[#8a8f98]">
          Total elapsed days, weeks, hours, and minutes are computed using UTC midnight day numbers (<code>Date.UTC(y, m-1, d)</code>). Because UTC has no daylight saving shifts (every UTC day is exactly 86,400,000 ms), day counts never suffer from 23-hour or 25-hour local clock adjustments.
        </p>
      </div>
    </div>b:[["children",{"s":"__PAGE__","h":160,"d":{"r":["$","$2","c",{"children":[[[["$","script","0",{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Metodología Editorial y Matemática - Calculadora de Edad\",\"url\":\"https://yearsdays.com/es/methodology/\",\"inLanguage\":\"es\",\"description\":\"Nuestra metodología cronológica rigurosa, algoritmos de préstamo de calendario, reglas de años bisiestos y estándares UTC.\",\"isPartOf\":{\"@type\":\"WebSite\",\"name\":\"YearsDays\",\"url\":\"https://yearsdays.com\"}}"}}],["$","script","1",{"type":"application/ld+json","dangerouslySetInnerHTML":{"__html":"{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Inicio\",\"item\":\"https://yearsdays.com/es/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Metodología Editorial\",\"item\":\"https://yearsdays.com/es/methodology/\"}]}"}}]],["$","$Ld",null,{"currentLang":"es","currentPath":"/es/methodology/"}],["$","$Le",null,{"lang":"es","currentPath":"/es/methodology/"}],["$","main",null,{"className":"flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8","children":["$","div",null,{"className":"space-y-6","children":[["$","nav",null,{"aria-label":"Breadcrumb","className":"py-2 text-xs text-[#8a8f98]","children":["$","ol",null,{"className":"flex flex-wrap items-center gap-1.5 list-none p-0 m-0","children":[["$","li","Inicio-0",{"className":"flex items-center gap-1.5","children":[false,["$","$Lf",null,{"href":"/es/","className":"text-[#8a8f98] hover:text-[#f7f8f8] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5e6ad2] rounded","children":["$","span",null,{"children":"Inicio"}]}]]}],["$","li","Metodología Editorial-1",{"className":"flex items-center gap-1.5","children":[["$","span",null,{"className":"text-[#62666d] select-none text-[10px]","aria-hidden":"true","children":"/"}],["$","span",null,{"className":"font-medium text-[#f7f8f8]","children":"Metodología Editorial"}]]}]]}]}],["$","div",null,{"dangerouslySetInnerHTML":{"__html":"$10"}}]]}]}],"$L11","$L12"],["$L13"],"$L14"]}],"p":"$@15","v":null,"s":"$8"}}]]
9:[["children",{"s":{"n":"info","t":"d","k":"methodology","s":["tools"]},"h":96,"d":{"r":["$","$2","c",{"children":[null,["$","$L4",null,{"parallelRouterKey":"children","template":["$","$L5",null,{}]}]]}],"p":"$@a","v":"$7","s":"$8"},"c":"$Qb"}]]
1:[["children",{"s":{"n":"lang","t":"d","k":"es","s":["about","age-on-a-date","blog","contact","cookies","days-alive","es","methodology","privacy","pt","terms","tools","updates"]},"h":64,"d":{"r":["$","$2","c",{"children":[null,["$","$L4",null,{"parallelRouterKey":"children","template":["$","$L5",null,{}]}]]}],"p":"$@6","v":"$7","s":"$8"},"c":"$Q9"}]]
0:{"t":{"t":{"s":"","h":16,"c":"$Q1"},"h":{"r":["$","$2","h",{"children":[null,["$","$L17",null,{"children":[["$","meta","0",{"charSet":"utf-8"}],["$","meta","1",{"name":"viewport","content":"width=device-width, initial-scale=1"}]]}],["$","$L19",null,{"children":[["$","div",null,{"hidden":true,"children":["$","$1a",null,{"name":"Next.Metadata","children":[["$","title","0",{"children":"Metodología Editorial y Matemática - Calculadora de Edad"}],["$","meta","1",{"name":"description","content":"Nuestra metodología cronológica rigurosa, algoritmos de préstamo de calendario, reglas de años bisiestos y estándares UTC."}],["$","meta","2",{"name":"robots","content":"index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"}],["$","link","3",{"rel":"canonical","href":"https://yearsdays.com/es/methodology/"}],["$","link","4",{"rel":"alternate","hrefLang":"en","href":"https://yearsdays.com/methodology/"}],["$","link","5",{"rel":"alternate","hrefLang":"es","href":"https://yearsdays.com/es/methodology/"}],["$","link","6",{"rel":"alternate","hrefLang":"pt","href":"https://yearsdays.com/pt/methodology/"}],["$","link","7",{"rel":"alternate","hrefLang":"x-default","href":"https://yearsdays.com/methodology/"}],["$","meta","8",{"property":"og:title","content":"Metodología Editorial y Matemática - Calculadora de Edad"}],["$","meta","9",{"property":"og:description","content":"Nuestra metodología cronológica rigurosa, algoritmos de préstamo de calendario, reglas de años bisiestos y estándares UTC."}],["$","meta","10",{"property":"og:url","content":"https://yearsdays.com/es/methodology/"}],["$","meta","11",{"property":"og:site_name","content":"YearsDays"}],["$","meta","12",{"property":"og:locale","content":"es"}],["$","meta","13",{"property":"og:image","content":"https://yearsdays.com/og/og-es.svg"}],["$","meta","14",{"property":"og:image:width","content":"1200"}],["$","meta","15",{"property":"og:image:height","content":"630"}],["$","meta","16",{"property":"og:image:alt","content":"Metodología Editorial y Matemática - Calculadora de Edad"}],["$","meta","17",{"property":"og:type","content":"website"}],["$","meta","18",{"name":"twitter:card","content":"summary_large_image"}],["$","meta","19",{"name":"twitter:title","content":"Metodología Editorial y Matemática - Calculadora de Edad"}],["$","meta","20",{"name":"twitter:description","content":"Nuestra metodología cronológica rigurosa, algoritmos de préstamo de calendario, reglas de años bisiestos y estándares UTC."}],["$","meta","21",{"name":"twitter:image","content":"https://yearsdays.com/og/og-es.svg"}],["$","link","22",{"rel":"icon","href":"/favicon.svg"}],["$","$L1b","23",{}]]}]}],null]}],null]}],"p":"$@1c","v":null,"s":"$8"}},"u":"$@1d","b":"125Q_USa78YM7D5VJ-DAu"}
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
