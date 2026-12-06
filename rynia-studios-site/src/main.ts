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

function ryniaMarkSvg(): string {
  return `
    <svg class="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#f4f1ea"/>
      <path d="M21 48V27c0-4.4 3.4-7.5 7.8-7.5h11.7v7.4H30v21.1h-9z" fill="#151c16"/>
      <path d="M30 20c0-7.4 6.2-11.8 13.8-11.8 0 7.4-4.6 12.6-13.8 11.8z" fill="#16a34a"/>
      <path d="M29.2 20c-5.4 0-9.6-3.2-10.6-8.4 5.4-1 9.6 2.2 10.6 8.4z" fill="#4ade80"/>
    </svg>
  `;
}

function wirepulseLiveSvg(): string {
  return `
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

  // Preserve mounted WebGL canvas across language toggles so 3D never restarts or flickers
  const existingCanvas = document.querySelector<HTMLCanvasElement>('.hero-webgl-canvas');

  app.innerHTML = `
    <header class="site-header">
      <nav class="nav-pill" aria-label="Primary navigation">
        <a class="brand-link" href="#top">
          ${ryniaMarkSvg()}
          <span>rynia <span class="brand-sub">studios</span></span>
        </a>

        <div class="nav-links">
          <a href="#flagship">${t.nav.flagship}</a>
          <a href="#projects">${t.nav.projects}</a>
          <a href="#vision">${t.nav.vision}</a>
          <a href="#contact">${t.nav.contact}</a>
        </div>

        <div class="nav-actions">
          <div class="lang-switch" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn ${currentLang === 'en' ? 'is-active' : ''}" data-lang="en">EN</button>
            <button type="button" class="lang-btn ${currentLang === 'tr' ? 'is-active' : ''}" data-lang="tr">TR</button>
          </div>
          <a class="btn btn-nav" href="https://rynia.github.io/wirepulse/" target="_blank" rel="noopener noreferrer">
            ${t.nav.cta} ↗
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
              <span>${t.hero.eyebrow}</span>
            </div>

            <h1 class="hero-title">
              ${t.hero.titleStart}<em>${t.hero.titleAccent}</em>${t.hero.titleEnd}
            </h1>

            <p class="hero-subtitle">${t.hero.subtitle}</p>

            <div class="hero-actions">
              <a class="btn btn-primary" href="https://rynia.github.io/wirepulse/" target="_blank" rel="noopener noreferrer">
                ${t.hero.primaryCta} ↗
              </a>
              <a class="btn btn-secondary" href="#projects">
                ${t.hero.secondaryCta} ↓
              </a>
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

              <div class="flagship-links">
                <a class="btn btn-dark" href="https://rynia.github.io/wirepulse/" target="_blank" rel="noopener noreferrer">
                  ${t.flagship.openStudio} ↗
                </a>
                <a class="btn btn-cream-outline" href="https://github.com/Rynia/wirepulse" target="_blank" rel="noopener noreferrer">
                  ${t.flagship.viewGithub}
                </a>
                <a class="btn btn-cream-outline" href="https://www.npmjs.com/package/wirepulse" target="_blank" rel="noopener noreferrer">
                  ${t.flagship.viewNpm}
                </a>
                <a class="btn btn-cream-outline" href="https://github.com/marketplace/actions/wirepulse-animated-readme-svgs" target="_blank" rel="noopener noreferrer">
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

    <footer class="site-footer" id="contact">
      <div class="container">
        <div class="footer-top reveal">
          <div>
            <h2 class="footer-heading">${t.footer.heading}</h2>
            <p class="footer-sub">${t.footer.subheading}</p>
          </div>
          <div class="footer-email-row">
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

  // Re-attach existing 3D canvas & observers seamlessly if already created
  const canvasWrap = document.getElementById('hero-canvas-wrap');
  if (sceneHandle && canvasWrap) {
    sceneHandle.rebindContainer(canvasWrap);
  } else if (existingCanvas && canvasWrap) {
    canvasWrap.appendChild(existingCanvas);
  } else if (canvasWrap && !sceneMountRequested) {
    sceneMountRequested = true;
    // Defer 3D WebGL chunk loading until after first paint for instant load
    const bootScene = () => {
      import('./scene3d')
        .then(({ mountHeroScene }) => {
          const target = document.getElementById('hero-canvas-wrap');
          if (target && !sceneHandle) {
            sceneHandle = mountHeroScene(target);
          }
        })
        .catch(() => {
          // Graceful fallback: hero remains crisp without WebGL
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

  // Lightweight scroll reveal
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

  // Subtle GPU-accelerated 3D tilt on project cards (desktop pointers only)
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
          card.style.transform = `perspective(900px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-3px)`;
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
