const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene3d-Ba0qMiMA.js","./three-DMbEsFdw.js"])))=>i.map(i=>d[i]);
(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function n(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(t){if(t.ep)return;t.ep=!0;const i=n(t);fetch(t.href,i)}})();const L="modulepreload",C=function(e,o){return new URL(e,o).href},y={},E=function(o,n,s){let t=Promise.resolve();if(n&&n.length>0){let a=function(l){return Promise.all(l.map(p=>Promise.resolve(p).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const r=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),m=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));t=a(n.map(l=>{if(l=C(l,s),l in y)return;y[l]=!0;const p=l.endsWith(".css"),u=p?'[rel="stylesheet"]':"";if(!!s)for(let h=r.length-1;h>=0;h--){const v=r[h];if(v.href===l&&(!p||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const d=document.createElement("link");if(d.rel=p?"stylesheet":L,p||(d.as="script"),d.crossOrigin="",d.href=l,m&&d.setAttribute("nonce",m),document.head.appendChild(d),p)return new Promise((h,v)=>{d.addEventListener("load",h),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(a){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=a,window.dispatchEvent(r),!r.defaultPrevented)throw a}return t.then(a=>{for(const r of a||[])r.status==="rejected"&&i(r.reason);return o().catch(i)})},w={en:{nav:{flagship:"Flagship",projects:"Work",vision:"Vision",contact:"Hire Us",cta:"Start a Project"},hero:{eyebrow:"INDEPENDENT WEB & SOFTWARE STUDIO · TURKEY",titleStart:"The handoffs ",titleAccent:"ship themselves.",titleEnd:"",subtitle:"Rynia Studios builds zero-bloat landing pages, bespoke e-commerce storefronts, and deterministic open-source tools — from idea to live production in days.",primaryCta:"Start a Project",secondaryCta:"Explore Our Work",statFlagshipLabel:"Services",statFlagshipValue:"Web, Storefronts & 3D",statLicenseLabel:"Flagship OSS",statLicenseValue:"wirepulse v0.5.1",statDepsLabel:"Workflow",statDepsValue:"Live Preview First",stat3dHint:"Interactive 3D · Move cursor",pipelineHeader:"RYNIA PIPELINE · LIVE",pipelineLive:"READY",logLines:[{cmd:"wirepulse compile --csp-safe",status:"PASS",time:"14ms"},{cmd:"lighthouse perf audit",status:"99/100",time:"1.2s"},{cmd:"deploy -> production ready",status:"LIVE",time:"200 OK"}]},bento:{kicker:"01 · STUDIO TELEMETRY",title:"A sprint, seen from Rynia.",subtitle:"Clean architecture, sharp motion, and zero wasted kilobytes — every release is measured before it ships.",coreLabel:"RYNIA CORE",coreSub:"Design · Build · Ship",coreNodes:["Brand Brief","Vite + TS","Live CDN"],metricsTitle:"Quality Benchmarks",metrics:[{label:"Lighthouse Performance",value:"99%",percent:99},{label:"GitHub CSP-Safe SVG",value:"100%",percent:100},{label:"Mobile Responsiveness",value:"100%",percent:100}],zeroLabel:"runtime dependencies",zeroDesc:"Runtime dependencies in our core open-source compilers.",zeroFootnote:"Pure standard-library TypeScript · MIT"},flagship:{kicker:"02 · CURRENT FLAGSHIP · v0.5.1",badge:"OPEN SOURCE · MIT · MCP",title:"wirepulse",tagline:"Zero-JS animated architecture SVGs & built-in MCP server.",description:"Compile a clean .wp DSL, Mermaid flowcharts, Docker Compose files, or any public GitHub repository into pure CSS-animated SVGs that run natively inside GitHub READMEs. v0.5.1 adds a Docker Compose importer, stack cards, and an Official MCP Registry-listed stdio server.",highlights:["Pure SVG + CSS animations — 100% GitHub CSP-safe, zero JavaScript","Built-in zero-dependency MCP server (npx -y wirepulse mcp) for AI agents","Self-contained SVGs with extractable source (npx wirepulse extract)","Automatic prefers-color-scheme light/dark themes & GitHub Marketplace Action"],copyHint:"Copy Studio CLI",copied:"Copied!",copyMcpHint:"Copy MCP CLI",openStudio:"Open Live Studio",viewGithub:"GitHub Repo",viewNpm:"npm Package",viewAction:"GitHub Action",previewLabel:"LIVE ZERO-JS SVG PREVIEW",previewCaption:"Rendered with pure SVG + CSS keyframes — zero scripts required."},projects:{kicker:"03 · SELECTED WORK & SUITE",title:"Built with restraint & zero bloat.",subtitle:"Live client storefronts, minimalist brand showcases, and focused open-source developer tools.",items:[{id:"cunda-enginarcisi",name:"Özmenler Cunda Enginarcısı",category:"E-Commerce Storefront · Food & Harvest",status:"Live Site",description:"Custom farm-to-table storefront for an Aegean family producer — official Shopier-linked cart flow, interactive 14-photo harvest carousel, TÜRKAK-accredited lab report lightbox, and Netlify Forms SMS waitlist.",tags:["E-Commerce","Netlify Forms","SEO"],url:"https://cunda-enginarcisi.netlify.app",linkLabel:"Open Live Site"},{id:"aurelia-dental",name:"Aurelia Dental Studio",category:"Client Concept · Healthcare Web",status:"Live Demo",description:"Luxury medical-minimalist landing page for an aesthetic dental clinic — porcelain & deep teal editorial UI, interactive appointment request flow, and 100% mobile responsiveness.",tags:["Landing Page","UI Design","Responsive"],url:"./demos/aurelia/",linkLabel:"Open Live Demo"},{id:"local-first-kernel",name:"local-first-kernel",category:"Open Source · Core",status:"Active",description:"A tiny, deterministic application kernel for local-first apps — event-log, schema migrations, undo/redo, and offline outbox with zero runtime dependencies.",tags:["TypeScript","Local-First","Zero-Dep"],url:"https://github.com/Rynia/local-first-kernel",linkLabel:"View on GitHub"},{id:"receipt-renderer",name:"receipt-renderer",category:"Open Source · Graphics",status:"Active",description:"Deterministic, zero-dependency engine turning structured JSON into crisp retro 9:16 thermal receipts in SVG & ASCII for React Native, Node.js, and Web.",tags:["SVG","ASCII","Deterministic"],url:"https://github.com/Rynia/receipt-renderer",linkLabel:"View on GitHub"},{id:"expo-release-guard",name:"expo-release-guard",category:"CLI · Mobile Tooling",status:"Active",description:"Pre-flight store safety, privacy manifest validation, and release readiness CLI built for Expo & React Native shipping pipelines.",tags:["CLI","Expo","React Native"],url:"https://github.com/Rynia/expo-release-guard",linkLabel:"View on GitHub"}],archiveKicker:"EARLY CHAPTER · STUDIO ARCHIVE",archiveTitle:"Where Rynia started",archiveBadge:"FIRST PROJECT · ARCHIVED",archiveName:"KALANLA",archiveDescription:"Our earliest studio project — a local-first, zero-waste smart kitchen assistant and pantry OS built with React Native & TypeScript.",archiveNote:"Shelved as an archived milestone as our studio shifted its focus toward open-source developer tools and web craftsmanship.",archiveLink:"View Archive on GitHub"},vision:{kicker:"04 · STUDIO VISION",title:"Why Rynia exists.",subtitle:"Software gets noisy when every small tool pulls in megabytes of bloat. We take the opposite path.",pillars:[{num:"01",title:"Zero-Bloat Engineering",body:"We prefer deterministic algorithms, clean standard-library TypeScript, and zero runtime dependencies whenever possible — tools that open instantly and never weigh down your stack."},{num:"02",title:"Open by Default",body:"Developer tools thrive in daylight. Our core libraries, compilers, and GitHub Actions are MIT-licensed and built openly alongside contributors worldwide."},{num:"03",title:"Calm Craftsmanship",body:"Inspired by industrial precision and restrained motion — every interface, scroll curve, and CLI flag is shaped to feel effortless."}]},ctaCard:{kicker:"START A BUILD",title:"...the project you want shipped right.",placeholder:"Tell us what you are building (e.g. brand site, storefront)...",button:"Send Brief",hint:"Opens your email client pre-filled to ryniastudios@gmail.com",subject:"Project Inquiry — Rynia Studios"},footer:{heading:"rynia studios",subheading:"Open to bespoke web projects, developer tool partnerships, and thoughtful open-source collaborations.",copyEmail:"Copy email",emailCopied:"Email copied!",rights:"© 2026 Rynia Studios · Craft over bloat.",privacy:"Privacy Policy"}},tr:{nav:{flagship:"Amiral Gemisi",projects:"İşlerimiz",vision:"Vizyon",contact:"Teklif Al",cta:"Proje Başlat"},hero:{eyebrow:"BAĞIMSIZ WEB & YAZILIM STÜDYOSU · TÜRKİYE",titleStart:"Fikirden yayına ",titleAccent:"kusursuz akış.",titleEnd:"",subtitle:"Rynia Studios olarak markalar için sıfır şişkinlikli web siteleri, özel e-ticaret vitrinleri ve deterministik açık kaynak araçları inşa ediyoruz.",primaryCta:"Proje Başlat",secondaryCta:"İşlerimizi İncele",statFlagshipLabel:"Hizmetler",statFlagshipValue:"Web, E-Ticaret & 3D",statLicenseLabel:"Amiral Gemisi",statLicenseValue:"wirepulse v0.5.1",statDepsLabel:"Süreç",statDepsValue:"Teslim Öncesi Canlı Demo",stat3dHint:"İnteraktif 3D · İmleci hareket ettir",pipelineHeader:"RYNIA PIPELINE · CANLI",pipelineLive:"HAZIR",logLines:[{cmd:"wirepulse compile --csp-safe",status:"PASS",time:"14ms"},{cmd:"lighthouse perf audit",status:"99/100",time:"1.2s"},{cmd:"deploy -> production ready",status:"CANLI",time:"200 OK"}]},bento:{kicker:"01 · STÜDYO TELEMETRİSİ",title:"Rynia’da bir teslimat.",subtitle:"Temiz mimari, akıcı mikro animasyonlar ve gereksiz yük olmadan yüksek hız — her yayın ölçülerek çıkar.",coreLabel:"RYNIA CORE",coreSub:"Tasarla · Kodla · Yayınla",coreNodes:["Marka Analizi","Vite + TS","Hızlı CDN"],metricsTitle:"Kalite Standartları",metrics:[{label:"Lighthouse Performans",value:"99%",percent:99},{label:"GitHub CSP Güvenli SVG",value:"100%",percent:100},{label:"Mobil Uyumluluk",value:"100%",percent:100}],zeroLabel:"harici bağımlılık",zeroDesc:"Açık kaynak çekirdek araçlarımızda sıfır çalışma zamanı bağımlılığı.",zeroFootnote:"Saf standart TypeScript · MIT"},flagship:{kicker:"02 · GÜNCEL AMİRAL GEMİSİ · v0.5.1",badge:"AÇIK KAYNAK · MIT · MCP",title:"wirepulse",tagline:"Sıfır JS’li animasyonlu mimari SVG’ler ve dahili MCP sunucusu.",description:"Temiz bir .wp DSL’ini, Mermaid diyagramlarını, Docker Compose dosyalarını veya herhangi bir herkese açık GitHub reposunu saf CSS animasyonlu SVG’lere dönüştürür. v0.5.1 sürümü; Docker Compose içe aktarıcı, stack kartları ve Resmi MCP Registry’de yayınlanan sıfır bağımlılıklı stdio MCP sunucusuyla gelir.",highlights:["Saf SVG + CSS animasyonu — GitHub CSP ile %100 uyumlu, sıfır JavaScript","AI ajanları için dahili sıfır bağımlılıklı MCP sunucusu (npx -y wirepulse mcp)","Kaynağını içinde taşıyan SVG çıktıları (npx wirepulse extract)","Otomatik Light/Dark tema uyumu ve GitHub Marketplace Action desteği"],copyHint:"Studio CLI Kopyala",copied:"Kopyalandı!",copyMcpHint:"MCP CLI Kopyala",openStudio:"Canlı Studio’yu Aç",viewGithub:"GitHub Reposu",viewNpm:"npm Paketi",viewAction:"GitHub Action",previewLabel:"CANLI SIFIR-JS SVG ÖNİZLEMESİ",previewCaption:"Saf SVG + CSS keyframe ile çalışır — hiçbir JavaScript kodu gerekmez."},projects:{kicker:"03 · SEÇİLMİŞ İŞLER & ARAÇLAR",title:"Ölçülü, hızlı ve gereksiz yükten arınmış.",subtitle:"Canlı müşteri vitrinleri, minimalist marka siteleri ve odaklanmış açık kaynak geliştirici araçları.",items:[{id:"cunda-enginarcisi",name:"Özmenler Cunda Enginarcısı",category:"E-Ticaret Vitrini · Gıda & Üretici",status:"Canlı Site",description:"Ege aile üreticisi için özel e-ticaret vitrini: Shopier bağlantılı sepet akışı, 14 fotoğraflı interaktif hasat galerisi, büyütülebilir TÜRKAK onaylı laboratuvar raporu lightbox’ı ve Netlify Forms SMS bekleme listesi.",tags:["E-Ticaret","Netlify Forms","SEO"],url:"https://cunda-enginarcisi.netlify.app",linkLabel:"Canlı Siteyi Aç"},{id:"aurelia-dental",name:"Aurelia Dental Studio",category:"Konsept Vitrin · Sağlık & Klinik",status:"Canlı Demo",description:"Estetik diş kliniği için lüks medikal-minimalist landing page: sıcak porselen ve çam yeşili arayüz, dijital gülüş analizi kartı, online randevu formu ve %100 mobil uyum.",tags:["Landing Page","UI Tasarım","Mobil Uyumlu"],url:"./demos/aurelia/",linkLabel:"Canlı Demoyu Aç"},{id:"local-first-kernel",name:"local-first-kernel",category:"Açık Kaynak · Çekirdek",status:"Aktif",description:"Local-first uygulamalar için küçük ve deterministik uygulama çekirdeği: event-log, şema migrasyonları, undo/redo ve çevrimdışı outbox — sıfır bağımlılıkla.",tags:["TypeScript","Local-First","Sıfır Bağımlılık"],url:"https://github.com/Rynia/local-first-kernel",linkLabel:"GitHub’da İncele"},{id:"receipt-renderer",name:"receipt-renderer",category:"Açık Kaynak · Grafik",status:"Aktif",description:"Yapılandırılmış JSON verisini React Native, Node.js ve Web için retro 9:16 termal fişlere (SVG & ASCII) çeviren sıfır bağımlılıklı deterministik motor.",tags:["SVG","ASCII","Deterministik"],url:"https://github.com/Rynia/receipt-renderer",linkLabel:"GitHub’da İncele"},{id:"expo-release-guard",name:"expo-release-guard",category:"CLI · Mobil Araçlar",status:"Aktif",description:"Expo & React Native uygulamaları için mağaza öncesi güvenlik, gizlilik manifestosu doğrulaması ve sürüm hazırlık kontrol CLI aracı.",tags:["CLI","Expo","React Native"],url:"https://github.com/Rynia/expo-release-guard",linkLabel:"GitHub’da İncele"}],archiveKicker:"İLK DÖNEM · STÜDYO ARŞİVİ",archiveTitle:"Rynia’nın başlangıç noktası",archiveBadge:"İLK PROJE · ARŞİV",archiveName:"KALANLA",archiveDescription:"Stüdyonun ilk projesi — React Native ve TypeScript ile geliştirilmiş, local-first sıfır atık akıllı mutfak ve kiler asistanı.",archiveNote:"Odağımız açık kaynak geliştirici araçları ve web zanaatkârlığına kaydığı için stüdyo tarihçemizde arşivlenmiş bir ilk dönem projesi olarak yer alıyor.",archiveLink:"Arşivi GitHub’da Gör"},vision:{kicker:"04 · STÜDYO VİZYONU",title:"Rynia neden var?",subtitle:"Küçücük araçlar bile megabaytlarca gereksiz bağımlılıkla şişerken biz tam tersi yolu seçiyoruz.",pillars:[{num:"01",title:"Sıfır Şişkinlik Mühendisliği",body:"Deterministik algoritmalar, temiz standart kütüphane TypeScript’i ve mümkün olan her yerde sıfır çalışma zamanı bağımlılığı — anında açılan, sistemi yormayan araçlar."},{num:"02",title:"Varsayılan Olarak Açık Kaynak",body:"Geliştirici araçları şeffaflıkla büyür. Çekirdek kütüphanelerimiz, derleyicilerimiz ve GitHub Action’larımız MIT lisanslıdır ve toplulukla birlikte gelişir."},{num:"03",title:"Sakin Zanaatkârlık",body:"Hassas endüstriyel tasarımdan ve ölçülü hareketlerden ilham alıyoruz — her piksel, her geçiş ve her CLI komutu yalın bir güç taşır."}]},ctaCard:{kicker:"PROJENİ BAŞLAT",title:"...kusursuzca yayına almak istediğin proje.",placeholder:"Kısaca fikrinden bahset (ör. marka sitesi, e-ticaret)...",button:"Özet Gönder",hint:"ryniastudios@gmail.com adresine hazır e-posta taslağı açar",subject:"Proje Talebi — Rynia Studios"},footer:{heading:"rynia studios",subheading:"Özel web projelerine, geliştirici aracı ortaklıklarına ve anlamlı açık kaynak iş birliklerine her zaman açığız.",copyEmail:"E-postayı kopyala",emailCopied:"E-posta kopyalandı!",rights:"© 2026 Rynia Studios · Craft over bloat.",privacy:"Gizlilik Politikası"}}},S="rynia-studio-lang";function $(){try{const e=localStorage.getItem(S);if(e==="en"||e==="tr")return e}catch{}return"en"}function g(){return`
    <span class="brand-chevron" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 6.5L10.5 12L4.5 17.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12.5 6.5L18.5 12L12.5 17.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  `}function A(){return`
    <svg class="hero-flow-svg" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rynia Studios delivery workflow diagram">
      <defs>
        <linearGradient id="rf-bg" x1="0" y1="0" x2="500" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#111712"/>
          <stop offset="100%" stop-color="#090c0a"/>
        </linearGradient>
        <linearGradient id="rf-lime" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a3e635"/>
          <stop offset="100%" stop-color="#bef264"/>
        </linearGradient>
      </defs>

      <rect width="500" height="220" rx="12" fill="url(#rf-bg)"/>

      <g stroke="#ffffff" stroke-opacity="0.04" stroke-width="1">
        <path d="M0 55H500M0 110H500M0 165H500"/>
        <path d="M100 0V220M200 0V220M300 0V220M400 0V220"/>
      </g>

      <!-- Static rails -->
      <path d="M136 62 C175 62, 175 110, 200 110" stroke="#bef264" stroke-opacity="0.2" stroke-width="2"/>
      <path d="M136 158 C175 158, 175 110, 200 110" stroke="#bef264" stroke-opacity="0.2" stroke-width="2"/>
      <path d="M300 110 L358 110" stroke="#bef264" stroke-opacity="0.2" stroke-width="2"/>

      <!-- Animated lime data pulses -->
      <path class="wp-flow" d="M136 62 C175 62, 175 110, 200 110" stroke="url(#rf-lime)" stroke-width="2.2" stroke-linecap="round"/>
      <path class="wp-flow-slow" d="M136 158 C175 158, 175 110, 200 110" stroke="#a3e635" stroke-width="2.2" stroke-linecap="round"/>
      <path class="wp-flow" d="M300 110 L358 110" stroke="#bef264" stroke-width="2.4" stroke-linecap="round"/>

      <!-- Input 1 -->
      <g>
        <rect x="20" y="38" width="116" height="48" rx="10" fill="#141b15" stroke="#ffffff" stroke-opacity="0.14"/>
        <text x="34" y="58" fill="#bef264" font-family="JetBrains Mono, monospace" font-size="9.5">INPUT</text>
        <text x="34" y="75" fill="#f5f7f4" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">Design Brief</text>
      </g>

      <!-- Input 2 -->
      <g>
        <rect x="20" y="134" width="116" height="48" rx="10" fill="#141b15" stroke="#ffffff" stroke-opacity="0.14"/>
        <text x="34" y="154" fill="#bef264" font-family="JetBrains Mono, monospace" font-size="9.5">SOURCE</text>
        <text x="34" y="171" fill="#f5f7f4" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">TypeScript / 3D</text>
      </g>

      <!-- Center Node -->
      <g>
        <rect class="wp-node-glow" x="196" y="74" width="108" height="72" rx="14" fill="#bef264" fill-opacity="0.14"/>
        <rect x="200" y="78" width="100" height="64" rx="12" fill="#162118" stroke="#bef264" stroke-width="1.6"/>
        <text x="250" y="104" text-anchor="middle" fill="#bef264" font-family="JetBrains Mono, monospace" font-size="9.5">0-BLOAT</text>
        <text x="250" y="123" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="700">rynia</text>
      </g>

      <!-- Output Node -->
      <g>
        <rect x="358" y="78" width="122" height="64" rx="12" fill="#bef264"/>
        <text x="374" y="103" fill="#1a2610" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">PRODUCTION</text>
        <text x="374" y="123" fill="#090c0a" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="800">Shipped Live</text>
      </g>
    </svg>
  `}function M(){return`
    <svg class="wirepulse-live-svg" viewBox="0 0 540 310" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="wirepulse zero-JS animated architecture diagram">
      <defs>
        <linearGradient id="wp-bg" x1="0" y1="0" x2="540" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#111712"/>
          <stop offset="100%" stop-color="#090c0a"/>
        </linearGradient>
        <linearGradient id="wp-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#a3e635"/>
          <stop offset="100%" stop-color="#bef264"/>
        </linearGradient>
      </defs>

      <rect width="540" height="310" rx="12" fill="url(#wp-bg)"/>

      <g stroke="#ffffff" stroke-opacity="0.045" stroke-width="1">
        <path d="M0 62H540M0 124H540M0 186H540M0 248H540"/>
        <path d="M90 0V310M180 0V310M270 0V310M360 0V310M450 0V310"/>
      </g>

      <path d="M148 82 C192 82, 192 155, 224 155" stroke="#bef264" stroke-opacity="0.2" stroke-width="2.2"/>
      <path d="M148 155 L224 155" stroke="#bef264" stroke-opacity="0.2" stroke-width="2.2"/>
      <path d="M148 228 C192 228, 192 155, 224 155" stroke="#bef264" stroke-opacity="0.2" stroke-width="2.2"/>
      <path d="M336 155 C368 155, 368 106, 396 106" stroke="#bef264" stroke-opacity="0.2" stroke-width="2.2"/>
      <path d="M336 155 C368 155, 368 204, 396 204" stroke="#bef264" stroke-opacity="0.2" stroke-width="2.2"/>

      <path class="wp-flow" d="M148 82 C192 82, 192 155, 224 155" stroke="url(#wp-line)" stroke-width="2.4" stroke-linecap="round"/>
      <path class="wp-flow-slow" d="M148 155 L224 155" stroke="#bef264" stroke-width="2.4" stroke-linecap="round"/>
      <path class="wp-flow" d="M148 228 C192 228, 192 155, 224 155" stroke="url(#wp-line)" stroke-width="2.4" stroke-linecap="round"/>
      <path class="wp-flow" d="M336 155 C368 155, 368 106, 396 106" stroke="#bef264" stroke-width="2.4" stroke-linecap="round"/>
      <path class="wp-flow-slow" d="M336 155 C368 155, 368 204, 396 204" stroke="#ffffff" stroke-opacity="0.75" stroke-width="2.2" stroke-linecap="round"/>

      <g>
        <rect x="24" y="58" width="124" height="48" rx="10" fill="#141b15" stroke="#ffffff" stroke-opacity="0.14"/>
        <text x="40" y="79" fill="#bef264" font-family="JetBrains Mono, monospace" font-size="10">INPUT</text>
        <text x="40" y="95" fill="#f5f7f4" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">.wp DSL</text>
      </g>

      <g>
        <rect x="24" y="131" width="124" height="48" rx="10" fill="#141b15" stroke="#ffffff" stroke-opacity="0.14"/>
        <text x="40" y="152" fill="#bef264" font-family="JetBrains Mono, monospace" font-size="10">IMPORT</text>
        <text x="40" y="168" fill="#f5f7f4" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">Mermaid .mmd</text>
      </g>

      <g>
        <rect x="24" y="204" width="124" height="48" rx="10" fill="#141b15" stroke="#ffffff" stroke-opacity="0.14"/>
        <text x="40" y="225" fill="#bef264" font-family="JetBrains Mono, monospace" font-size="10">AGENT</text>
        <text x="40" y="241" fill="#f5f7f4" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">MCP Server</text>
      </g>

      <g>
        <rect class="wp-node-glow" x="220" y="114" width="120" height="82" rx="14" fill="#bef264" fill-opacity="0.14"/>
        <rect x="224" y="118" width="112" height="74" rx="12" fill="#152017" stroke="#bef264" stroke-width="1.6"/>
        <text x="280" y="146" text-anchor="middle" fill="#bef264" font-family="JetBrains Mono, monospace" font-size="10">v0.5.1 CORE</text>
        <text x="280" y="166" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">wirepulse</text>
        <text x="280" y="182" text-anchor="middle" fill="#a8b3a8" font-family="JetBrains Mono, monospace" font-size="9.5">0-Dep Engine</text>
      </g>

      <g>
        <rect x="396" y="76" width="122" height="60" rx="10" fill="#bef264"/>
        <text x="411" y="99" fill="#1a2610" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700">GITHUB SAFE</text>
        <text x="411" y="117" fill="#090c0a" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="800">README SVG</text>
      </g>

      <g>
        <rect x="396" y="174" width="122" height="60" rx="10" fill="#141b15" stroke="#bef264" stroke-opacity="0.35"/>
        <text x="411" y="197" fill="#bef264" font-family="JetBrains Mono, monospace" font-size="9.5">EXPORT</text>
        <text x="411" y="215" fill="#f5f7f4" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">PNG / WebM</text>
      </g>
    </svg>
  `}let f=$(),b=null,k=!1;function x(){const e=w[f];document.documentElement.lang=f;const o=document.getElementById("app");if(!o)return;const n=document.querySelector(".hero-webgl-canvas");o.innerHTML=`
    <header class="site-header">
      <nav class="nav-pill" aria-label="Primary navigation">
        <a class="brand-link" href="#top">
          ${g()}
          <span>rynia <span class="brand-sub">studios</span></span>
        </a>

        <div class="nav-links">
          <a href="#bento">${e.nav.flagship}</a>
          <a href="#projects">${e.nav.projects}</a>
          <a href="#vision">${e.nav.vision}</a>
          <a href="#contact">${e.nav.contact}</a>
        </div>

        <div class="nav-actions">
          <div class="lang-switch" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn ${f==="en"?"is-active":""}" data-lang="en">EN</button>
            <button type="button" class="lang-btn ${f==="tr"?"is-active":""}" data-lang="tr">TR</button>
          </div>
          <a class="btn btn-lime btn-nav" href="#contact">
            ${e.nav.cta}
          </a>
        </div>
      </nav>
    </header>

    <main id="top">
      <!-- Split Relay-Style Hero -->
      <section class="hero">
        <div class="hero-canvas-wrap" id="hero-canvas-wrap"></div>

        <div class="container">
          <div class="hero-split">
            <div class="hero-content">
              <div class="eyebrow">
                <span class="pulse-dot" aria-hidden="true"></span>
                <span>${e.hero.eyebrow}</span>
              </div>

              <h1 class="hero-title">
                ${e.hero.titleStart}<em>${e.hero.titleAccent}</em>${e.hero.titleEnd}
              </h1>

              <p class="hero-subtitle">${e.hero.subtitle}</p>

              <div class="hero-actions">
                <a class="btn btn-lime btn-lg" href="#contact">
                  ${e.hero.primaryCta} →
                </a>
                <a class="btn btn-secondary btn-lg" href="#projects">
                  ${e.hero.secondaryCta} ↓
                </a>
              </div>
            </div>

            <div class="hero-terminal-card">
              <div class="preview-chrome">
                <div class="chrome-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="preview-label">${e.hero.pipelineHeader}</span>
                <span class="status-pill-lime">${e.hero.pipelineLive}</span>
              </div>

              ${A()}

              <div class="terminal-logs" aria-label="Pipeline execution log">
                ${e.hero.logLines.map((t,i)=>`
                  <div class="log-row" style="animation-delay: ${i*180}ms">
                    <span class="log-prompt">›</span>
                    <code class="log-cmd">${t.cmd}</code>
                    <span class="log-status">${t.status}</span>
                    <span class="log-time">${t.time}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>

          <div class="telemetry-bar">
            <div class="telemetry-item">
              <span class="telemetry-label">${e.hero.statFlagshipLabel}</span>
              <span class="telemetry-value">${e.hero.statFlagshipValue}</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">${e.hero.statLicenseLabel}</span>
              <span class="telemetry-value">${e.hero.statLicenseValue}</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">${e.hero.statDepsLabel}</span>
              <span class="telemetry-value">${e.hero.statDepsValue}</span>
            </div>
            <div class="telemetry-item telemetry-hint">
              <span>◎ ${e.hero.stat3dHint}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Relay-Style Glowing Bento Telemetry Section -->
      <section class="section bento-section" id="bento">
        <div class="bento-glow" aria-hidden="true"></div>
        <div class="container">
          <div class="section-kicker reveal">${e.bento.kicker}</div>
          <h2 class="section-title reveal">${e.bento.title}</h2>
          <p class="section-subtitle reveal">${e.bento.subtitle}</p>

          <div class="bento-grid">
            <article class="bento-card bento-core reveal">
              <div class="bento-core-ring">
                <div class="bento-core-emblem">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M4.5 6.5L10.5 12L4.5 17.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12.5 6.5L18.5 12L12.5 17.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </div>
              <div class="bento-core-meta">
                <span class="bento-tag">${e.bento.coreLabel}</span>
                <h3>${e.bento.coreSub}</h3>
              </div>
              <div class="bento-flow-chips">
                ${e.bento.coreNodes.map(t=>`<span>${t}</span>`).join("")}
              </div>
            </article>

            <article class="bento-card bento-metrics reveal">
              <div class="bento-card-head">
                <span class="bento-tag">${e.bento.metricsTitle}</span>
              </div>
              <div class="metric-bars">
                ${e.bento.metrics.map(t=>`
                  <div class="metric-row">
                    <div class="metric-label-row">
                      <span>${t.label}</span>
                      <strong>${t.value}</strong>
                    </div>
                    <div class="metric-track">
                      <div class="metric-fill" style="--target: ${t.percent}%"></div>
                    </div>
                  </div>
                `).join("")}
              </div>
            </article>

            <article class="bento-card bento-zero reveal">
              <div class="zero-figure">0</div>
              <div class="zero-copy">
                <span class="bento-tag">${e.bento.zeroLabel}</span>
                <p>${e.bento.zeroDesc}</p>
                <span class="zero-footnote">${e.bento.zeroFootnote}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Cohesive Obsidian Flagship Card -->
      <section class="section" id="flagship">
        <div class="container">
          <div class="section-kicker reveal">${e.flagship.kicker}</div>

          <article class="flagship-card reveal">
            <div>
              <span class="flagship-badge">● ${e.flagship.badge}</span>
              <h2 class="flagship-title">${e.flagship.title}</h2>
              <p class="flagship-tagline">${e.flagship.tagline}</p>
              <p class="flagship-desc">${e.flagship.description}</p>

              <ul class="flagship-list">
                ${e.flagship.highlights.map(t=>`<li>${t}</li>`).join("")}
              </ul>

              <div class="cli-group">
                <div class="cli-pill">
                  <code>npx wirepulse studio</code>
                  <button
                    type="button"
                    class="cli-copy-btn"
                    data-copy="npx wirepulse studio"
                    data-copied-label="${e.flagship.copied}"
                    data-default-label="${e.flagship.copyHint}"
                  >
                    ${e.flagship.copyHint}
                  </button>
                </div>
                <div class="cli-pill">
                  <code>npx -y wirepulse mcp</code>
                  <button
                    type="button"
                    class="cli-copy-btn"
                    data-copy="npx -y wirepulse mcp"
                    data-copied-label="${e.flagship.copied}"
                    data-default-label="${e.flagship.copyMcpHint}"
                  >
                    ${e.flagship.copyMcpHint}
                  </button>
                </div>
              </div>

              <div class="flagship-links">
                <a class="btn btn-lime" href="https://rynia.github.io/wirepulse/" target="_blank" rel="noopener noreferrer">
                  ${e.flagship.openStudio} ↗
                </a>
                <a class="btn btn-secondary" href="https://github.com/Rynia/wirepulse" target="_blank" rel="noopener noreferrer">
                  ${e.flagship.viewGithub}
                </a>
                <a class="btn btn-secondary" href="https://www.npmjs.com/package/wirepulse" target="_blank" rel="noopener noreferrer">
                  ${e.flagship.viewNpm}
                </a>
                <a class="btn btn-secondary" href="https://github.com/marketplace/actions/wirepulse-animated-readme-svgs" target="_blank" rel="noopener noreferrer">
                  ${e.flagship.viewAction}
                </a>
              </div>
            </div>

            <div class="flagship-preview-panel">
              <div class="preview-chrome">
                <div class="chrome-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="preview-label">${e.flagship.previewLabel}</span>
              </div>

              ${M()}

              <p class="preview-caption">${e.flagship.previewCaption}</p>
            </div>
          </article>
        </div>
      </section>

      <!-- Projects Suite -->
      <section class="section" id="projects">
        <div class="container">
          <div class="section-kicker reveal">${e.projects.kicker}</div>
          <h2 class="section-title reveal">${e.projects.title}</h2>
          <p class="section-subtitle reveal">${e.projects.subtitle}</p>

          <div class="projects-grid">
            ${e.projects.items.map(t=>`
              <article class="project-card reveal" data-tilt>
                <div>
                  <div class="project-top">
                    <span class="project-category">${t.category}</span>
                    <span class="project-status">${t.status}</span>
                  </div>
                  <h3 class="project-name">${t.name}</h3>
                  <p class="project-desc">${t.description}</p>
                </div>
                <div class="project-footer">
                  <div class="tag-row">
                    ${t.tags.map(i=>`<span class="tag">${i}</span>`).join("")}
                  </div>
                  <a class="project-link" href="${t.url}" target="_blank" rel="noopener noreferrer">
                    ${t.linkLabel} ↗
                  </a>
                </div>
              </article>
            `).join("")}
          </div>

          <aside class="archive-box reveal" aria-label="${e.projects.archiveTitle}">
            <img class="archive-icon" src="./kalanla-icon.png" alt="KALANLA app icon" width="54" height="54" loading="lazy" />
            <div>
              <div class="archive-meta">
                <h3 class="archive-name">${e.projects.archiveName}</h3>
                <span class="archive-badge">${e.projects.archiveBadge}</span>
              </div>
              <p class="archive-desc">${e.projects.archiveDescription}</p>
              <p class="archive-note">${e.projects.archiveNote}</p>
            </div>
            <a class="btn btn-secondary" href="https://github.com/Rynia/KALANLA" target="_blank" rel="noopener noreferrer">
              ${e.projects.archiveLink} ↗
            </a>
          </aside>
        </div>
      </section>

      <!-- Studio Vision -->
      <section class="section" id="vision">
        <div class="container">
          <div class="section-kicker reveal">${e.vision.kicker}</div>
          <h2 class="section-title reveal">${e.vision.title}</h2>
          <p class="section-subtitle reveal">${e.vision.subtitle}</p>

          <div class="vision-grid">
            ${e.vision.pillars.map(t=>`
              <article class="vision-card reveal">
                <div class="vision-num">${t.num}</div>
                <h3>${t.title}</h3>
                <p>${t.body}</p>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
    </main>

    <!-- Relay-Style Split Dark + Electric-Lime Closing CTA Footer -->
    <footer class="site-footer" id="contact">
      <div class="container">
        <div class="cta-split reveal">
          <div class="cta-brand-card">
            <div class="brand-link cta-brand-mark">
              ${g()}
              <span>${e.footer.heading}</span>
            </div>
            <p class="footer-sub">${e.footer.subheading}</p>

            <div class="footer-email-row">
              <a class="btn btn-secondary" href="https://www.fiverr.com/ryniastudio" target="_blank" rel="noopener noreferrer">Fiverr ↗</a>
              <a class="btn btn-secondary" href="https://bionluk.com/ryniaa" target="_blank" rel="noopener noreferrer">Bionluk ↗</a>
              <a class="email-chip" href="mailto:ryniastudios@gmail.com">ryniastudios@gmail.com</a>
              <button
                type="button"
                class="btn btn-secondary"
                data-copy="ryniastudios@gmail.com"
                data-copied-label="${e.footer.emailCopied}"
                data-default-label="${e.footer.copyEmail}"
              >
                ${e.footer.copyEmail}
              </button>
            </div>
          </div>

          <div class="cta-lime-card">
            <span class="cta-lime-kicker">${e.ctaCard.kicker}</span>
            <h2 class="cta-lime-title">${e.ctaCard.title}</h2>

            <form class="cta-brief-form" id="ctaBriefForm">
              <input
                type="text"
                id="ctaBriefInput"
                class="cta-brief-input"
                placeholder="${e.ctaCard.placeholder}"
                aria-label="${e.ctaCard.placeholder}"
              />
              <button type="submit" class="btn btn-obsidian">
                ${e.ctaCard.button} →
              </button>
            </form>
            <p class="cta-lime-hint">${e.ctaCard.hint}</p>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${e.footer.rights}</span>
          <div class="social-links">
            <a href="https://github.com/Rynia" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://x.com/RyniaStudio" target="_blank" rel="noopener noreferrer">X / Twitter</a>
            <a href="https://www.instagram.com/ryniastudio/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.npmjs.com/package/wirepulse" target="_blank" rel="noopener noreferrer">npm</a>
            <a href="https://dev.to/rynia" target="_blank" rel="noopener noreferrer">DEV.to</a>
            <a href="./privacy.html">${e.footer.privacy}</a>
          </div>
        </div>
      </div>
    </footer>
  `;const s=document.getElementById("hero-canvas-wrap");if(b&&s)b.rebindContainer(s);else if(n&&s)s.appendChild(n);else if(s&&!k){k=!0;const t=()=>{E(async()=>{const{mountHeroScene:i}=await import("./scene3d-Ba0qMiMA.js");return{mountHeroScene:i}},__vite__mapDeps([0,1]),import.meta.url).then(({mountHeroScene:i})=>{const a=document.getElementById("hero-canvas-wrap");a&&!b&&(b=i(a))}).catch(()=>{})};typeof window.requestIdleCallback=="function"?window.requestIdleCallback(t,{timeout:220}):globalThis.setTimeout(t,40)}R()}function R(){const e=w[f];document.querySelectorAll("[data-lang]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.lang;if(i&&i!==f){f=i;try{localStorage.setItem(S,i)}catch{}x()}})}),document.querySelectorAll("[data-copy]").forEach(t=>{t.addEventListener("click",async()=>{const i=t.dataset.copy??"",a=t.dataset.copiedLabel??"Copied!",r=t.dataset.defaultLabel??"Copy";try{await navigator.clipboard.writeText(i),t.textContent=a,window.setTimeout(()=>{t.textContent=r},1800)}catch{}})});const o=document.getElementById("ctaBriefForm");o&&o.addEventListener("submit",t=>{t.preventDefault();const i=document.getElementById("ctaBriefInput"),a=(i==null?void 0:i.value.trim())||"",r=`mailto:ryniastudios@gmail.com?subject=${encodeURIComponent(e.ctaCard.subject)}&body=${encodeURIComponent(a)}`;window.location.href=r});const n=document.querySelectorAll(".reveal"),s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(s||!("IntersectionObserver"in window))n.forEach(t=>t.classList.add("is-visible"));else{const t=new IntersectionObserver((i,a)=>{i.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-visible"),a.unobserve(r.target))})},{threshold:.08,rootMargin:"0px 0px -30px 0px"});n.forEach(i=>t.observe(i))}!s&&window.matchMedia("(pointer: fine)").matches&&document.querySelectorAll("[data-tilt]").forEach(t=>{let i=0;t.addEventListener("pointermove",a=>{i||(i=requestAnimationFrame(()=>{i=0;const r=t.getBoundingClientRect(),c=(a.clientX-r.left)/r.width-.5,m=(a.clientY-r.top)/r.height-.5;t.style.transform=`perspective(900px) rotateX(${(-m*4).toFixed(2)}deg) rotateY(${(c*5).toFixed(2)}deg) translateY(-3px)`}))}),t.addEventListener("pointerleave",()=>{i&&(cancelAnimationFrame(i),i=0),t.style.transform=""})})}x();
