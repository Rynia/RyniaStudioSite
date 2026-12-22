import './style.css';
import { COPY, type Lang } from './i18n';
import type { SceneHandle } from './scene3d';

const STORAGE_KEY = 'rynia-studio-lang';

function detectInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'tr') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function ryniaChevronLogo(): string {
  return `
    <span class="brand-chevron" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 6.5L10.5 12L4.5 17.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12.5 6.5L18.5 12L12.5 17.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  `;
}

function heroWorkflowSvg(): string {
  return `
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
  `;
}

function wirepulseLiveSvg(): string {
  return `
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
  `;
}

let currentLang: Lang = detectInitialLang();
let sceneHandle: SceneHandle | null = null;
let sceneMountRequested = false;

function renderApp(): void {
  const t = COPY[currentLang];
  document.documentElement.lang = currentLang;

  const app = document.getElementById('app');
  if (!app) return;

  const existingCanvas = document.querySelector<HTMLCanvasElement>('.hero-webgl-canvas');

  app.innerHTML = `
    <header class="site-header">
      <nav class="nav-pill" aria-label="Primary navigation">
        <a class="brand-link" href="#top">
          ${ryniaChevronLogo()}
          <span>rynia <span class="brand-sub">studios</span></span>
        </a>

        <div class="nav-links">
          <a href="#bento">${t.nav.flagship}</a>
          <a href="#projects">${t.nav.projects}</a>
          <a href="#vision">${t.nav.vision}</a>
          <a href="#contact">${t.nav.contact}</a>
        </div>

        <div class="nav-actions">
          <div class="lang-switch" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn ${currentLang === 'en' ? 'is-active' : ''}" data-lang="en">EN</button>
            <button type="button" class="lang-btn ${currentLang === 'tr' ? 'is-active' : ''}" data-lang="tr">TR</button>
          </div>
          <a class="btn btn-lime btn-nav" href="#contact">
            ${t.nav.cta}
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
                <span>${t.hero.eyebrow}</span>
              </div>

              <h1 class="hero-title">
                ${t.hero.titleStart}<em>${t.hero.titleAccent}</em>${t.hero.titleEnd}
              </h1>

              <p class="hero-subtitle">${t.hero.subtitle}</p>

              <div class="hero-actions">
                <a class="btn btn-lime btn-lg" href="#contact">
                  ${t.hero.primaryCta} →
                </a>
                <a class="btn btn-secondary btn-lg" href="#projects">
                  ${t.hero.secondaryCta} ↓
                </a>
              </div>
            </div>

            <div class="hero-terminal-card">
              <div class="preview-chrome">
                <div class="chrome-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="preview-label">${t.hero.pipelineHeader}</span>
                <span class="status-pill-lime">${t.hero.pipelineLive}</span>
              </div>

              ${heroWorkflowSvg()}

              <div class="terminal-logs" aria-label="Pipeline execution log">
                ${t.hero.logLines
                  .map(
                    (line, idx) => `
                  <div class="log-row" style="animation-delay: ${idx * 180}ms">
                    <span class="log-prompt">›</span>
                    <code class="log-cmd">${line.cmd}</code>
                    <span class="log-status">${line.status}</span>
                    <span class="log-time">${line.time}</span>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div class="telemetry-bar">
            <div class="telemetry-item">
              <span class="telemetry-label">${t.hero.statFlagshipLabel}</span>
              <span class="telemetry-value">${t.hero.statFlagshipValue}</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">${t.hero.statLicenseLabel}</span>
              <span class="telemetry-value">${t.hero.statLicenseValue}</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-label">${t.hero.statDepsLabel}</span>
              <span class="telemetry-value">${t.hero.statDepsValue}</span>
            </div>
            <div class="telemetry-item telemetry-hint">
              <span>◎ ${t.hero.stat3dHint}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Relay-Style Glowing Bento Telemetry Section -->
      <section class="section bento-section" id="bento">
        <div class="bento-glow" aria-hidden="true"></div>
        <div class="container">
          <div class="section-kicker reveal">${t.bento.kicker}</div>
          <h2 class="section-title reveal">${t.bento.title}</h2>
          <p class="section-subtitle reveal">${t.bento.subtitle}</p>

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
                <span class="bento-tag">${t.bento.coreLabel}</span>
                <h3>${t.bento.coreSub}</h3>
              </div>
              <div class="bento-flow-chips">
                ${t.bento.coreNodes.map((node) => `<span>${node}</span>`).join('')}
              </div>
            </article>

            <article class="bento-card bento-metrics reveal">
              <div class="bento-card-head">
                <span class="bento-tag">${t.bento.metricsTitle}</span>
              </div>
              <div class="metric-bars">
                ${t.bento.metrics
                  .map(
                    (m) => `
                  <div class="metric-row">
                    <div class="metric-label-row">
                      <span>${m.label}</span>
                      <strong>${m.value}</strong>
                    </div>
                    <div class="metric-track">
                      <div class="metric-fill" style="--target: ${m.percent}%"></div>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </article>

            <article class="bento-card bento-zero reveal">
              <div class="zero-figure">0</div>
              <div class="zero-copy">
                <span class="bento-tag">${t.bento.zeroLabel}</span>
                <p>${t.bento.zeroDesc}</p>
                <span class="zero-footnote">${t.bento.zeroFootnote}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Cohesive Obsidian Flagship Card -->
      <section class="section" id="flagship">
        <div class="container">
          <div class="section-kicker reveal">${t.flagship.kicker}</div>

          <article class="flagship-card reveal">
            <div>
              <span class="flagship-badge">● ${t.flagship.badge}</span>
              <h2 class="flagship-title">${t.flagship.title}</h2>
              <p class="flagship-tagline">${t.flagship.tagline}</p>
              <p class="flagship-desc">${t.flagship.description}</p>

              <ul class="flagship-list">
                ${t.flagship.highlights.map((item) => `<li>${item}</li>`).join('')}
              </ul>

              <div class="cli-group">
                <div class="cli-pill">
                  <code>npx wirepulse studio</code>
                  <button
                    type="button"
                    class="cli-copy-btn"
                    data-copy="npx wirepulse studio"
                    data-copied-label="${t.flagship.copied}"
                    data-default-label="${t.flagship.copyHint}"
                  >
                    ${t.flagship.copyHint}
                  </button>
                </div>
                <div class="cli-pill">
                  <code>npx -y wirepulse mcp</code>
                  <button
                    type="button"
                    class="cli-copy-btn"
                    data-copy="npx -y wirepulse mcp"
                    data-copied-label="${t.flagship.copied}"
                    data-default-label="${t.flagship.copyMcpHint}"
                  >
                    ${t.flagship.copyMcpHint}
                  </button>
                </div>
              </div>

              <div class="flagship-links">
                <a class="btn btn-lime" href="https://rynia.github.io/wirepulse/" target="_blank" rel="noopener noreferrer">
                  ${t.flagship.openStudio} ↗
                </a>
                <a class="btn btn-secondary" href="https://github.com/Rynia/wirepulse" target="_blank" rel="noopener noreferrer">
                  ${t.flagship.viewGithub}
                </a>
                <a class="btn btn-secondary" href="https://www.npmjs.com/package/wirepulse" target="_blank" rel="noopener noreferrer">
                  ${t.flagship.viewNpm}
                </a>
                <a class="btn btn-secondary" href="https://github.com/marketplace/actions/wirepulse-animated-readme-svgs" target="_blank" rel="noopener noreferrer">
                  ${t.flagship.viewAction}
                </a>
              </div>
            </div>

            <div class="flagship-preview-panel">
              <div class="preview-chrome">
                <div class="chrome-dots" aria-hidden="true">
                  <span></span><span></span><span></span>
                </div>
                <span class="preview-label">${t.flagship.previewLabel}</span>
              </div>

              ${wirepulseLiveSvg()}

              <p class="preview-caption">${t.flagship.previewCaption}</p>
            </div>
          </article>
        </div>
      </section>

      <!-- Projects Suite -->
      <section class="section" id="projects">
        <div class="container">
          <div class="section-kicker reveal">${t.projects.kicker}</div>
          <h2 class="section-title reveal">${t.projects.title}</h2>
          <p class="section-subtitle reveal">${t.projects.subtitle}</p>

          <div class="projects-grid">
            ${t.projects.items
              .map(
                (p) => `
              <article class="project-card reveal" data-tilt>
                <div>
                  <div class="project-top">
                    <span class="project-category">${p.category}</span>
                    <span class="project-status">${p.status}</span>
                  </div>
                  <h3 class="project-name">${p.name}</h3>
                  <p class="project-desc">${p.description}</p>
                </div>
                <div class="project-footer">
                  <div class="tag-row">
                    ${p.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
                  </div>
                  <a class="project-link" href="${p.url}" target="_blank" rel="noopener noreferrer">
                    ${p.linkLabel} ↗
                  </a>
                </div>
              </article>
            `
              )
              .join('')}
          </div>

          <aside class="archive-box reveal" aria-label="${t.projects.archiveTitle}">
            <img class="archive-icon" src="./kalanla-icon.png" alt="KALANLA app icon" width="54" height="54" loading="lazy" />
            <div>
              <div class="archive-meta">
                <h3 class="archive-name">${t.projects.archiveName}</h3>
                <span class="archive-badge">${t.projects.archiveBadge}</span>
              </div>
              <p class="archive-desc">${t.projects.archiveDescription}</p>
              <p class="archive-note">${t.projects.archiveNote}</p>
            </div>
            <a class="btn btn-secondary" href="https://github.com/Rynia/KALANLA" target="_blank" rel="noopener noreferrer">
              ${t.projects.archiveLink} ↗
            </a>
          </aside>
        </div>
      </section>

      <!-- Studio Vision -->
      <section class="section" id="vision">
        <div class="container">
          <div class="section-kicker reveal">${t.vision.kicker}</div>
          <h2 class="section-title reveal">${t.vision.title}</h2>
          <p class="section-subtitle reveal">${t.vision.subtitle}</p>

          <div class="vision-grid">
            ${t.vision.pillars
              .map(
                (pillar) => `
              <article class="vision-card reveal">
                <div class="vision-num">${pillar.num}</div>
                <h3>${pillar.title}</h3>
                <p>${pillar.body}</p>
              </article>
            `
              )
              .join('')}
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
              ${ryniaChevronLogo()}
              <span>${t.footer.heading}</span>
            </div>
            <p class="footer-sub">${t.footer.subheading}</p>

            <div class="footer-email-row">
              <a class="btn btn-secondary" href="https://www.fiverr.com/ryniastudio" target="_blank" rel="noopener noreferrer">Fiverr ↗</a>
              <a class="btn btn-secondary" href="https://bionluk.com/ryniaa" target="_blank" rel="noopener noreferrer">Bionluk ↗</a>
              <a class="email-chip" href="mailto:ryniastudios@gmail.com">ryniastudios@gmail.com</a>
              <button
                type="button"
                class="btn btn-secondary"
                data-copy="ryniastudios@gmail.com"
                data-copied-label="${t.footer.emailCopied}"
                data-default-label="${t.footer.copyEmail}"
              >
                ${t.footer.copyEmail}
              </button>
            </div>
          </div>

          <div class="cta-lime-card">
            <span class="cta-lime-kicker">${t.ctaCard.kicker}</span>
            <h2 class="cta-lime-title">${t.ctaCard.title}</h2>

            <form class="cta-brief-form" id="ctaBriefForm">
              <input
                type="text"
                id="ctaBriefInput"
                class="cta-brief-input"
                placeholder="${t.ctaCard.placeholder}"
                aria-label="${t.ctaCard.placeholder}"
              />
              <button type="submit" class="btn btn-obsidian">
                ${t.ctaCard.button} →
              </button>
            </form>
            <p class="cta-lime-hint">${t.ctaCard.hint}</p>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${t.footer.rights}</span>
          <div class="social-links">
            <a href="https://github.com/Rynia" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://x.com/RyniaStudio" target="_blank" rel="noopener noreferrer">X / Twitter</a>
            <a href="https://www.instagram.com/ryniastudio/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.npmjs.com/package/wirepulse" target="_blank" rel="noopener noreferrer">npm</a>
            <a href="https://dev.to/rynia" target="_blank" rel="noopener noreferrer">DEV.to</a>
            <a href="./privacy.html">${t.footer.privacy}</a>
          </div>
        </div>
      </div>
    </footer>
  `;

  const canvasWrap = document.getElementById('hero-canvas-wrap');
  if (sceneHandle && canvasWrap) {
    sceneHandle.rebindContainer(canvasWrap);
  } else if (existingCanvas && canvasWrap) {
    canvasWrap.appendChild(existingCanvas);
  } else if (canvasWrap && !sceneMountRequested) {
    sceneMountRequested = true;
    const bootScene = () => {
      import('./scene3d')
        .then(({ mountHeroScene }) => {
          const target = document.getElementById('hero-canvas-wrap');
          if (target && !sceneHandle) {
            sceneHandle = mountHeroScene(target);
          }
        })
        .catch(() => {
          // Graceful fallback without WebGL
        });
    };

    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(bootScene, { timeout: 220 });
    } else {
      globalThis.setTimeout(bootScene, 40);
    }
  }

  wireInteractions();
}

function wireInteractions(): void {
  const t = COPY[currentLang];

  // Language switcher
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang as Lang;
      if (next && next !== currentLang) {
        currentLang = next;
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // ignore
        }
        renderApp();
      }
    });
  });

  // Copy buttons
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy ?? '';
      const copiedLabel = btn.dataset.copiedLabel ?? 'Copied!';
      const defaultLabel = btn.dataset.defaultLabel ?? 'Copy';
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = copiedLabel;
        window.setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 1800);
      } catch {
        // fallback no-op
      }
    });
  });

  // Quick brief mailto form
  const briefForm = document.getElementById('ctaBriefForm') as HTMLFormElement | null;
  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('ctaBriefInput') as HTMLInputElement | null;
      const body = input?.value.trim() || '';
      const mailto = `mailto:ryniastudios@gmail.com?subject=${encodeURIComponent(t.ctaCard.subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });
  }

  // Scroll reveal
  const reveals = document.querySelectorAll<HTMLElement>('.reveal');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  // Subtle GPU-accelerated 3D tilt on project cards
  if (!reduced && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((card) => {
      let frame = 0;
      card.addEventListener('pointermove', (e) => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width - 0.5;
          const py = (e.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-3px)`;
        });
      });
      card.addEventListener('pointerleave', () => {
        if (frame) {
          cancelAnimationFrame(frame);
          frame = 0;
        }
        card.style.transform = '';
      });
    });
  }
}

renderApp();
