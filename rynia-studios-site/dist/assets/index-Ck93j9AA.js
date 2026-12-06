const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene3d-Ba0qMiMA.js","./three-DMbEsFdw.js"])))=>i.map(i=>d[i]);
(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function r(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(t){if(t.ep)return;t.ep=!0;const a=r(t);fetch(t.href,a)}})();const S="modulepreload",L=function(e,n){return new URL(e,n).href},y={},x=function(n,r,i){let t=Promise.resolve();if(r&&r.length>0){let s=function(l){return Promise.all(l.map(d=>Promise.resolve(d).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const o=document.getElementsByTagName("link"),p=document.querySelector("meta[property=csp-nonce]"),g=(p==null?void 0:p.nonce)||(p==null?void 0:p.getAttribute("nonce"));t=s(r.map(l=>{if(l=L(l,i),l in y)return;y[l]=!0;const d=l.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(!!i)for(let m=o.length-1;m>=0;m--){const f=o[m];if(f.href===l&&(!d||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${h}`))return;const c=document.createElement("link");if(c.rel=d?"stylesheet":S,d||(c.as="script"),c.crossOrigin="",c.href=l,g&&c.setAttribute("nonce",g),document.head.appendChild(c),d)return new Promise((m,f)=>{c.addEventListener("load",m),c.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(s){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s}return t.then(s=>{for(const o of s||[])o.status==="rejected"&&a(o.reason);return n().catch(a)})},C={en:{nav:{flagship:"Flagship",projects:"Work",vision:"Vision",contact:"Hire Us",cta:"Start a Project"},hero:{eyebrow:"INDEPENDENT WEB & SOFTWARE STUDIO · TURKEY",titleStart:"Crafting fast, minimalist ",titleAccent:"websites",titleEnd:" & open-source tools.",subtitle:"We design zero-bloat landing pages, interactive 3D web showcases, and deterministic TypeScript software with calm craftsmanship.",primaryCta:"Start a Project",secondaryCta:"Explore Our Work",statFlagshipLabel:"Services",statFlagshipValue:"Landing Pages & 3D Web",statLicenseLabel:"Flagship OSS",statLicenseValue:"wirepulse (MIT)",statDepsLabel:"Workflow",statDepsValue:"Live Preview First",stat3dHint:"Interactive 3D · Move cursor"},flagship:{kicker:"01 · CURRENT FLAGSHIP",badge:"OPEN SOURCE · MIT",title:"wirepulse",tagline:"Zero-JS animated architecture SVGs for GitHub READMEs.",description:"Compile a clean .wp DSL, Mermaid flowcharts, or any public GitHub repository into pure CSS-animated SVGs that run natively inside GitHub READMEs — with automatic Light & Dark mode adaptation and a zero-backend visual studio.",highlights:["Pure SVG + CSS animations — 100% GitHub CSP-safe, zero JavaScript","Auto-analyzes any GitHub repository or Mermaid diagram in seconds","Ships as CLI, TypeScript library, GitHub Marketplace Action & Web Studio","Automatic prefers-color-scheme light/dark themes & reduced-motion support"],copyHint:"Copy CLI command",copied:"Copied!",openStudio:"Open Live Studio",viewGithub:"GitHub Repo",viewNpm:"npm Package",viewAction:"GitHub Action",previewLabel:"LIVE ZERO-JS SVG PREVIEW",previewCaption:"Rendered with pure SVG + CSS keyframes — zero scripts required."},projects:{kicker:"02 · ENGINEERING SUITE",title:"Built with restraint & zero bloat.",subtitle:"Focused open-source packages, developer CLIs, and calm interactive experiments.",items:[{id:"aurelia-dental",name:"Aurelia Dental Studio",category:"Client Concept · Healthcare Web",status:"Live Demo",description:"Luxury medical-minimalist landing page for an aesthetic dental clinic — porcelain & deep teal editorial UI, interactive appointment request flow, and 100% mobile responsiveness.",tags:["Landing Page","UI Design","Responsive"],url:"./demos/aurelia/",linkLabel:"Open Live Demo"},{id:"local-first-kernel",name:"local-first-kernel",category:"Open Source · Core",status:"Active",description:"A tiny, deterministic application kernel for local-first apps — event-log, schema migrations, undo/redo, and offline outbox with zero runtime dependencies.",tags:["TypeScript","Local-First","Zero-Dep"],url:"https://github.com/Rynia/local-first-kernel",linkLabel:"View on GitHub"},{id:"receipt-renderer",name:"receipt-renderer",category:"Open Source · Graphics",status:"Active",description:"Deterministic, zero-dependency engine turning structured JSON into crisp retro 9:16 thermal receipts in SVG & ASCII for React Native, Node.js, and Web.",tags:["SVG","ASCII","Deterministic"],url:"https://github.com/Rynia/receipt-renderer",linkLabel:"View on GitHub"},{id:"expo-release-guard",name:"expo-release-guard",category:"CLI · Mobile Tooling",status:"Active",description:"Pre-flight store safety, privacy manifest validation, and release readiness CLI built for Expo & React Native shipping pipelines.",tags:["CLI","Expo","React Native"],url:"https://github.com/Rynia/expo-release-guard",linkLabel:"View on GitHub"}],archiveKicker:"EARLY CHAPTER · STUDIO ARCHIVE",archiveTitle:"Where Rynia started",archiveBadge:"FIRST PROJECT · ARCHIVED",archiveName:"KALANLA",archiveDescription:"Our earliest studio project — a local-first, zero-waste smart kitchen assistant and pantry OS built with React Native & TypeScript.",archiveNote:"Shelved as an archived milestone as our studio shifted its focus toward open-source developer tools and compilers.",archiveLink:"View Archive on GitHub"},vision:{kicker:"03 · STUDIO VISION",title:"Why Rynia exists.",subtitle:"Software gets noisy when every small tool pulls in megabytes of bloat. We take the opposite path.",pillars:[{num:"01",title:"Zero-Bloat Engineering",body:"We prefer deterministic algorithms, clean standard-library TypeScript, and zero runtime dependencies whenever possible — tools that open instantly and never weigh down your stack."},{num:"02",title:"Open by Default",body:"Developer tools thrive in daylight. Our core libraries, compilers, and GitHub Actions are MIT-licensed and built openly alongside contributors worldwide."},{num:"03",title:"Calm Craftsmanship",body:"Inspired by botanical minimalism and precision industrial design — every interface, motion curve, and CLI flag is shaped with restraint."}]},footer:{heading:"Craft over bloat.",subheading:"Open to open-source collaboration, developer tool partnerships, and thoughtful conversations.",copyEmail:"Copy email",emailCopied:"Email copied!",rights:"© 2026 Rynia Studios · Craft over bloat.",privacy:"Privacy Policy"}},tr:{nav:{flagship:"Amiral Gemisi",projects:"İşlerimiz",vision:"Vizyon",contact:"Teklif Al",cta:"Proje Başlat"},hero:{eyebrow:"BAĞIMSIZ WEB & YAZILIM STÜDYOSU · TÜRKİYE",titleStart:"Hızlı, minimalist ",titleAccent:"web siteleri",titleEnd:" ve açık kaynak yazılımlar.",subtitle:"Markalar ve girişimler için sıfır şişkinlikli landing page’ler, 60fps interaktif 3D vitrinler ve deterministik TypeScript araçları üretiyoruz.",primaryCta:"Proje Başlat",secondaryCta:"İşlerimizi İncele",statFlagshipLabel:"Hizmetler",statFlagshipValue:"Landing Page & 3D Web",statLicenseLabel:"Amiral Gemisi",statLicenseValue:"wirepulse (MIT)",statDepsLabel:"Süreç",statDepsValue:"Teslim Öncesi Canlı Demo",stat3dHint:"İnteraktif 3D · İmleci hareket ettir"},flagship:{kicker:"01 · GÜNCEL AMİRAL GEMİSİ",badge:"AÇIK KAYNAK · MIT",title:"wirepulse",tagline:"GitHub README’leri için sıfır JS’li animasyonlu mimari SVG’ler.",description:"Temiz bir .wp DSL’ini, Mermaid diyagramlarını veya herhangi bir herkese açık GitHub reposunu; GitHub README içinde doğal olarak çalışan, Light/Dark moda otomatik uyum sağlayan saf CSS animasyonlu SVG’lere dönüştürür.",highlights:["Saf SVG + CSS animasyonu — GitHub CSP ile %100 uyumlu, sıfır JavaScript","Herhangi bir GitHub reposunu veya Mermaid akışını saniyeler içinde analiz eder","CLI, TypeScript kütüphanesi, GitHub Marketplace Action ve Web Studio bir arada","Otomatik açık/koyu tema uyumu ve reduced-motion erişilebilirlik desteği"],copyHint:"CLI komutunu kopyala",copied:"Kopyalandı!",openStudio:"Canlı Studio’yu Aç",viewGithub:"GitHub Reposu",viewNpm:"npm Paketi",viewAction:"GitHub Action",previewLabel:"CANLI SIFIR-JS SVG ÖNİZLEMESİ",previewCaption:"Saf SVG + CSS keyframe ile çalışır — hiçbir JavaScript kodu gerekmez."},projects:{kicker:"02 · MÜHENDİSLİK PAKETLERİ",title:"Ölçülü, hızlı ve gereksiz yükten arınmış.",subtitle:"Odaklanmış açık kaynak kütüphaneler, geliştirici CLI araçları ve sakin interaktif deneyler.",items:[{id:"aurelia-dental",name:"Aurelia Dental Studio",category:"Konsept Vitrin · Sağlık & Klinik",status:"Canlı Demo",description:"Estetik diş kliniği için lüks medikal-minimalist landing page: sıcak porselen ve çam yeşili arayüz, dijital gülüş analizi kartı, online randevu formu ve %100 mobil uyum.",tags:["Landing Page","UI Tasarım","Mobil Uyumlu"],url:"./demos/aurelia/",linkLabel:"Canlı Demoyu Aç"},{id:"local-first-kernel",name:"local-first-kernel",category:"Açık Kaynak · Çekirdek",status:"Aktif",description:"Local-first uygulamalar için küçük ve deterministik uygulama çekirdeği: event-log, şema migrasyonları, undo/redo ve çevrimdışı outbox — sıfır bağımlılıkla.",tags:["TypeScript","Local-First","Sıfır Bağımlılık"],url:"https://github.com/Rynia/local-first-kernel",linkLabel:"GitHub’da İncele"},{id:"receipt-renderer",name:"receipt-renderer",category:"Açık Kaynak · Grafik",status:"Aktif",description:"Yapılandırılmış JSON verisini React Native, Node.js ve Web için retro 9:16 termal fişlere (SVG & ASCII) çeviren sıfır bağımlılıklı deterministik motor.",tags:["SVG","ASCII","Deterministik"],url:"https://github.com/Rynia/receipt-renderer",linkLabel:"GitHub’da İncele"},{id:"expo-release-guard",name:"expo-release-guard",category:"CLI · Mobil Araçlar",status:"Aktif",description:"Expo & React Native uygulamaları için mağaza öncesi güvenlik, gizlilik manifestosu doğrulaması ve sürüm hazırlık kontrol CLI aracı.",tags:["CLI","Expo","React Native"],url:"https://github.com/Rynia/expo-release-guard",linkLabel:"GitHub’da İncele"}],archiveKicker:"İLK DÖNEM · STÜDYO ARŞİVİ",archiveTitle:"Rynia’nın başlangıç noktası",archiveBadge:"İLK PROJE · ARŞİV",archiveName:"KALANLA",archiveDescription:"Stüdyonun ilk projesi — React Native ve TypeScript ile geliştirilmiş, local-first sıfır atık akıllı mutfak ve kiler asistanı.",archiveNote:"Odağımız açık kaynak geliştirici araçları ve derleyicilere kaydığı için stüdyo tarihçemizde arşivlenmiş bir ilk dönem projesi olarak yer alıyor.",archiveLink:"Arşivi GitHub’da Gör"},vision:{kicker:"03 · STÜDYO VİZYONU",title:"Rynia neden var?",subtitle:"Küçücük araçlar bile megabaytlarca gereksiz bağımlılıkla şişerken biz tam tersi yolu seçiyoruz.",pillars:[{num:"01",title:"Sıfır Şişkinlik Mühendisliği",body:"Deterministik algoritmalar, temiz standart kütüphane TypeScript’i ve mümkün olan her yerde sıfır çalışma zamanı bağımlılığı — anında açılan, sistemi yormayan araçlar."},{num:"02",title:"Varsayılan Olarak Açık Kaynak",body:"Geliştirici araçları şeffaflıkla büyür. Çekirdek kütüphanelerimiz, derleyicilerimiz ve GitHub Action’larımız MIT lisanslıdır ve toplulukla birlikte gelişir."},{num:"03",title:"Sakin Zanaatkârlık",body:"Botanik minimalizmden ve hassas endüstriyel tasarımdan ilham alıyoruz — her piksel, her geçiş ve her CLI komutu ölçülü bir sadelikle şekillenir."}]},footer:{heading:"Craft over bloat.",subheading:"Açık kaynak iş birliklerine, geliştirici aracı ortaklıklarına ve anlamlı sohbetlere her zaman açığız.",copyEmail:"E-postayı kopyala",emailCopied:"E-posta kopyalandı!",rights:"© 2026 Rynia Studios · Craft over bloat.",privacy:"Gizlilik Politikası"}}},b="rynia-studio-lang";function E(){try{const e=localStorage.getItem(b);if(e==="en"||e==="tr")return e}catch{}return"en"}function A(){return`
    <img
      class="brand-mark"
      src="./rynia-icon.webp"
      alt="Rynia Studios"
      width="32"
      height="32"
      decoding="async"
    />
  `}function I(){return`
    <svg class="wirepulse-live-svg" viewBox="0 0 540 310" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="wirepulse zero-JS animated architecture diagram">
      <defs>
        <linearGradient id="wp-bg" x1="0" y1="0" x2="540" y2="310" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#141c15"/>
          <stop offset="100%" stop-color="#0d130e"/>
        </linearGradient>
        <linearGradient id="wp-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#16a34a"/>
          <stop offset="100%" stop-color="#4ade80"/>
        </linearGradient>
      </defs>

      <rect width="540" height="310" rx="12" fill="url(#wp-bg)"/>

      <!-- Subtle grid -->
      <g stroke="#f4f1ea" stroke-opacity="0.045" stroke-width="1">
        <path d="M0 62H540M0 124H540M0 186H540M0 248H540"/>
        <path d="M90 0V310M180 0V310M270 0V310M360 0V310M450 0V310"/>
      </g>

      <!-- Connecting static guide rails -->
      <path d="M148 82 C192 82, 192 155, 224 155" stroke="#22c55e" stroke-opacity="0.22" stroke-width="2.2"/>
      <path d="M148 155 L224 155" stroke="#22c55e" stroke-opacity="0.22" stroke-width="2.2"/>
      <path d="M148 228 C192 228, 192 155, 224 155" stroke="#22c55e" stroke-opacity="0.22" stroke-width="2.2"/>
      <path d="M336 155 C368 155, 368 106, 396 106" stroke="#22c55e" stroke-opacity="0.22" stroke-width="2.2"/>
      <path d="M336 155 C368 155, 368 204, 396 204" stroke="#22c55e" stroke-opacity="0.22" stroke-width="2.2"/>

      <!-- Pure CSS animated data pulses -->
      <path class="wp-flow" d="M148 82 C192 82, 192 155, 224 155" stroke="url(#wp-line)" stroke-width="2.4" stroke-linecap="round"/>
      <path class="wp-flow-slow" d="M148 155 L224 155" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>
      <path class="wp-flow" d="M148 228 C192 228, 192 155, 224 155" stroke="url(#wp-line)" stroke-width="2.4" stroke-linecap="round"/>
      <path class="wp-flow" d="M336 155 C368 155, 368 106, 396 106" stroke="#4ade80" stroke-width="2.4" stroke-linecap="round"/>
      <path class="wp-flow-slow" d="M336 155 C368 155, 368 204, 396 204" stroke="#f4f1ea" stroke-opacity="0.85" stroke-width="2.2" stroke-linecap="round"/>

      <!-- Input Nodes -->
      <g>
        <rect x="24" y="58" width="124" height="48" rx="10" fill="#1a241c" stroke="#f4f1ea" stroke-opacity="0.16"/>
        <text x="40" y="79" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="10">INPUT</text>
        <text x="40" y="95" fill="#f4f1ea" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">.wp DSL</text>
      </g>

      <g>
        <rect x="24" y="131" width="124" height="48" rx="10" fill="#1a241c" stroke="#f4f1ea" stroke-opacity="0.16"/>
        <text x="40" y="152" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="10">IMPORT</text>
        <text x="40" y="168" fill="#f4f1ea" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">Mermaid .mmd</text>
      </g>

      <g>
        <rect x="24" y="204" width="124" height="48" rx="10" fill="#1a241c" stroke="#f4f1ea" stroke-opacity="0.16"/>
        <text x="40" y="225" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="10">SCAN</text>
        <text x="40" y="241" fill="#f4f1ea" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">GitHub Repo</text>
      </g>

      <!-- Compiler Center Node -->
      <g>
        <rect class="wp-node-glow" x="220" y="114" width="120" height="82" rx="14" fill="#22c55e" fill-opacity="0.14"/>
        <rect x="224" y="118" width="112" height="74" rx="12" fill="#162319" stroke="#4ade80" stroke-width="1.6"/>
        <text x="280" y="146" text-anchor="middle" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="10">0-DEP CORE</text>
        <text x="280" y="166" text-anchor="middle" fill="#f4f1ea" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700">wirepulse</text>
        <text x="280" y="182" text-anchor="middle" fill="#b9c0b5" font-family="JetBrains Mono, monospace" font-size="9.5">CSS Compiler</text>
      </g>

      <!-- Output Nodes -->
      <g>
        <rect x="396" y="76" width="122" height="60" rx="10" fill="#f4f1ea"/>
        <text x="411" y="99" fill="#16a34a" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">GITHUB SAFE</text>
        <text x="411" y="117" fill="#151c16" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">README SVG</text>
      </g>

      <g>
        <rect x="396" y="174" width="122" height="60" rx="10" fill="#1a241c" stroke="#4ade80" stroke-opacity="0.35"/>
        <text x="411" y="197" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="9.5">EXPORT</text>
        <text x="411" y="215" fill="#f4f1ea" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">PNG / WebM</text>
      </g>
    </svg>
  `}let u=E(),v=null,k=!1;function w(){const e=C[u];document.documentElement.lang=u;const n=document.getElementById("app");if(!n)return;const r=document.querySelector(".hero-webgl-canvas");n.innerHTML=`
    <header class="site-header">
      <nav class="nav-pill" aria-label="Primary navigation">
        <a class="brand-link" href="#top">
          ${A()}
          <span>rynia <span class="brand-sub">studios</span></span>
        </a>

        <div class="nav-links">
          <a href="#flagship">${e.nav.flagship}</a>
          <a href="#projects">${e.nav.projects}</a>
          <a href="#vision">${e.nav.vision}</a>
          <a href="#contact">${e.nav.contact}</a>
        </div>

        <div class="nav-actions">
          <div class="lang-switch" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn ${u==="en"?"is-active":""}" data-lang="en">EN</button>
            <button type="button" class="lang-btn ${u==="tr"?"is-active":""}" data-lang="tr">TR</button>
          </div>
          <a class="btn btn-nav" href="#contact">
            ${e.nav.cta} →
          </a>
        </div>
      </nav>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-canvas-wrap" id="hero-canvas-wrap"></div>

        <div class="container">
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
              <a class="btn btn-primary" href="#contact">
                ${e.hero.primaryCta} →
              </a>
              <a class="btn btn-secondary" href="#projects">
                ${e.hero.secondaryCta} ↓
              </a>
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

              <div class="flagship-links">
                <a class="btn btn-dark" href="https://rynia.github.io/wirepulse/" target="_blank" rel="noopener noreferrer">
                  ${e.flagship.openStudio} ↗
                </a>
                <a class="btn btn-cream-outline" href="https://github.com/Rynia/wirepulse" target="_blank" rel="noopener noreferrer">
                  ${e.flagship.viewGithub}
                </a>
                <a class="btn btn-cream-outline" href="https://www.npmjs.com/package/wirepulse" target="_blank" rel="noopener noreferrer">
                  ${e.flagship.viewNpm}
                </a>
                <a class="btn btn-cream-outline" href="https://github.com/marketplace/actions/wirepulse-animated-readme-svgs" target="_blank" rel="noopener noreferrer">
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

              ${I()}

              <p class="preview-caption">${e.flagship.previewCaption}</p>
            </div>
          </article>
        </div>
      </section>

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
                    ${t.tags.map(a=>`<span class="tag">${a}</span>`).join("")}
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

    <footer class="site-footer" id="contact">
      <div class="container">
        <div class="footer-top reveal">
          <div>
            <h2 class="footer-heading">${e.footer.heading}</h2>
            <p class="footer-sub">${e.footer.subheading}</p>
          </div>
          <div class="footer-email-row">
            <a class="btn btn-nav" href="https://www.fiverr.com/ryniastudio" target="_blank" rel="noopener noreferrer">Fiverr ↗</a>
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
  `;const i=document.getElementById("hero-canvas-wrap");if(v&&i)v.rebindContainer(i);else if(r&&i)i.appendChild(r);else if(i&&!k){k=!0;const t=()=>{x(async()=>{const{mountHeroScene:a}=await import("./scene3d-Ba0qMiMA.js");return{mountHeroScene:a}},__vite__mapDeps([0,1]),import.meta.url).then(({mountHeroScene:a})=>{const s=document.getElementById("hero-canvas-wrap");s&&!v&&(v=a(s))}).catch(()=>{})};typeof window.requestIdleCallback=="function"?window.requestIdleCallback(t,{timeout:220}):globalThis.setTimeout(t,40)}$()}function $(){document.querySelectorAll("[data-lang]").forEach(r=>{r.addEventListener("click",()=>{const i=r.dataset.lang;if(i&&i!==u){u=i;try{localStorage.setItem(b,i)}catch{}w()}})}),document.querySelectorAll("[data-copy]").forEach(r=>{r.addEventListener("click",async()=>{const i=r.dataset.copy??"",t=r.dataset.copiedLabel??"Copied!",a=r.dataset.defaultLabel??"Copy";try{await navigator.clipboard.writeText(i),r.textContent=t,window.setTimeout(()=>{r.textContent=a},1800)}catch{}})});const e=document.querySelectorAll(".reveal"),n=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(n||!("IntersectionObserver"in window))e.forEach(r=>r.classList.add("is-visible"));else{const r=new IntersectionObserver((i,t)=>{i.forEach(a=>{a.isIntersecting&&(a.target.classList.add("is-visible"),t.unobserve(a.target))})},{threshold:.08,rootMargin:"0px 0px -30px 0px"});e.forEach(i=>r.observe(i))}!n&&window.matchMedia("(pointer: fine)").matches&&document.querySelectorAll("[data-tilt]").forEach(r=>{let i=0;r.addEventListener("pointermove",t=>{i||(i=requestAnimationFrame(()=>{i=0;const a=r.getBoundingClientRect(),s=(t.clientX-a.left)/a.width-.5,o=(t.clientY-a.top)/a.height-.5;r.style.transform=`perspective(900px) rotateX(${(-o*5).toFixed(2)}deg) rotateY(${(s*6).toFixed(2)}deg) translateY(-3px)`}))}),r.addEventListener("pointerleave",()=>{i&&(cancelAnimationFrame(i),i=0),r.style.transform=""})})}w();
