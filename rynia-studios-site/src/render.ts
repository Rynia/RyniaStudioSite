// Build-time HTML renderer. Runs in vite.config.ts and never ships to the browser.
import { AURELIA, CONTRIBUTIONS, CUNDA, SITE, SOCIAL, WIREPULSE, type Lang } from './data.ts';
import { COPY, type Copy } from './copy.ts';

const esc = (value: string | number): string =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

// U+FE0E keeps iOS from drawing the arrow as an emoji.
const OUT = '<span class="arrow" aria-hidden="true">↗&#xFE0E;</span>';
const DOWN = '<span class="arrow" aria-hidden="true">↓</span>';

const external = (href: string, label: string, t: Copy, className = 'link'): string =>
  `<a class="${className}" href="${href}" target="_blank" rel="noopener noreferrer">${esc(label)} ${OUT}<span class="sr-only"> ${esc(t.newTab)}</span></a>`;

const copyButton = (value: string, label: string, t: Copy): string =>
  `<button class="copy" type="button" data-copy="${esc(value)}" data-done="${esc(t.copy.done)}" data-failed="${esc(t.copy.failed)}" aria-label="${esc(label)}" hidden>${esc(t.copy.action)}</button>`;

// Stops Cloudflare from rewriting the address into a /cdn-cgi/ link that returns 404 without JS.
const plainEmail = (html: string): string => `<!--email_off-->${html}<!--/email_off-->`;

const work = (name: string, width: number, height: number, alt: string, sizes: string): string =>
  `<img src="/assets/work/${name}-1440.webp" srcset="/assets/work/${name}-800.webp 800w, /assets/work/${name}-1440.webp 1440w" sizes="${sizes}" width="${width}" height="${height}" alt="${esc(alt)}" loading="lazy" decoding="async" />`;

export function renderHead(lang: Lang): string {
  const t = COPY[lang];
  const url = SITE.origin + SITE.paths[lang];
  const image = SITE.origin + SITE.ogImage;
  const other: Lang = lang === 'tr' ? 'en' : 'tr';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE.origin}/#organization`,
        name: SITE.name,
        url: `${SITE.origin}/`,
        logo: `${SITE.origin}/rynia-icon.png`,
        slogan: SITE.slogan,
        email: SITE.email,
        sameAs: Object.values(SOCIAL),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE.origin}/#website`,
        name: SITE.name,
        url: `${SITE.origin}/`,
        inLanguage: ['tr', 'en'],
        publisher: { '@id': `${SITE.origin}/#organization` },
      },
    ],
  };

  return `<title>${esc(t.meta.title)}</title>
    <meta name="description" content="${esc(t.meta.description)}" />
    <meta name="theme-color" content="${SITE.themeColor}" />
    <meta name="color-scheme" content="dark" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="tr" href="${SITE.origin}${SITE.paths.tr}" />
    <link rel="alternate" hreflang="en" href="${SITE.origin}${SITE.paths.en}" />
    <link rel="alternate" hreflang="x-default" href="${SITE.origin}${SITE.paths.tr}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${SITE.name}" />
    <meta property="og:locale" content="${t.meta.ogLocale}" />
    <meta property="og:locale:alternate" content="${COPY[other].meta.ogLocale}" />
    <meta property="og:title" content="${esc(t.meta.title)}" />
    <meta property="og:description" content="${esc(t.meta.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(t.meta.ogAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@RyniaStudio" />
    <meta name="twitter:title" content="${esc(t.meta.title)}" />
    <meta name="twitter:description" content="${esc(t.meta.description)}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${esc(t.meta.ogAlt)}" />
    <link rel="icon" type="image/png" sizes="64x64" href="/favicon.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;
}

function header(lang: Lang, t: Copy): string {
  const language = (code: Lang): string =>
    `<a href="${SITE.paths[code]}" lang="${code}" hreflang="${code}" aria-label="${code === 'tr' ? 'Türkçe' : 'English'}"${code === lang ? ' aria-current="page"' : ''}>${code.toUpperCase()}</a>`;

  return `<header class="site-header">
      <div class="container site-header__inner">
        <a class="brand" href="${SITE.paths[lang]}" aria-label="${esc(t.nav.home)}">
          <img src="/assets/rynia-mascot.svg" width="22" height="35" alt="" />
          <span>${SITE.name}</span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${esc(t.nav.open)}" data-open="${esc(t.nav.open)}" data-close="${esc(t.nav.close)}">
          <span class="menu-toggle__bars" aria-hidden="true"></span>
        </button>
        <nav class="site-nav" id="site-nav" aria-label="${esc(t.nav.label)}">
          <a href="#work">${esc(t.nav.work)}</a>
          <a href="#wirepulse">Wirepulse</a>
          <a href="#open-source">${esc(t.nav.openSource)}</a>
          <div class="language" role="group" aria-label="${esc(t.nav.language)}">${language('tr')}<span aria-hidden="true">/</span>${language('en')}</div>
          <a class="site-nav__contact" href="#contact">${esc(t.nav.contact)}</a>
        </nav>
      </div>
    </header>`;
}

function hero(lang: Lang, t: Copy): string {
  return `<section class="hero" aria-labelledby="hero-title">
        <div class="container hero__grid">
          <div class="hero__text">
            <p class="eyebrow">${esc(t.hero.eyebrow.toLocaleUpperCase(lang))}</p>
            <h1 id="hero-title" lang="en">${SITE.slogan}</h1>
            <p class="lead">${esc(t.hero.lead)}</p>
            <div class="actions">
              <a class="button button--primary" href="#contact">${esc(t.hero.primary)} ${OUT}</a>
              <a class="button" href="#work">${esc(t.hero.secondary)} ${DOWN}</a>
            </div>
            <p class="hero__note">wirepulse v${WIREPULSE.version} · ${external(WIREPULSE.repo, 'GitHub', t)}</p>
          </div>
          <figure class="hero__visual">
            <div class="hero__shots">
              <img class="hero__desktop" src="/assets/work/cunda-desktop-1440.webp" srcset="/assets/work/cunda-desktop-800.webp 800w, /assets/work/cunda-desktop-1440.webp 1440w" sizes="(min-width: 960px) 560px, 88vw" width="1440" height="900" alt="${esc(t.hero.desktopAlt)}" fetchpriority="high" />
              <img class="hero__mobile" src="/assets/work/cunda-mobile-520.webp" width="520" height="1125" alt="${esc(t.hero.mobileAlt)}" />
            </div>
            <figcaption>${esc(CUNDA.name)}, ${esc(t.hero.caption)}</figcaption>
          </figure>
        </div>
      </section>`;
}

function cunda(t: Copy): string {
  const facts = t.cunda.facts
    .map(([term, detail]) => `<div><dt>${esc(term)}</dt><dd>${esc(detail)}</dd></div>`)
    .join('');
  return `<article class="case" id="cunda" aria-labelledby="cunda-title">
            <div class="case__media case__media--pair">
              ${work('cunda-catalog', 1440, 900, t.cunda.catalogAlt, '(min-width: 1200px) 740px, (min-width: 768px) 62vw, 92vw')}
              ${work('cunda-reports', 1440, 900, t.cunda.reportsAlt, '(min-width: 1200px) 440px, (min-width: 768px) 38vw, 92vw')}
            </div>
            <div class="case__body">
              <div>
                <p class="case__kind"><span>01</span> ${esc(t.cunda.kind)}</p>
                <h3 id="cunda-title" lang="tr">${esc(CUNDA.name)}</h3>
                <p class="body">${esc(t.cunda.body)}</p>
                <div class="actions">
                  ${external(CUNDA.url, t.cunda.visit, t, 'button')}
                  <a class="link" href="#contact">${esc(t.cunda.similar)}</a>
                </div>
              </div>
              <dl class="facts">${facts}</dl>
            </div>
          </article>`;
}

function wirepulse(t: Copy): string {
  const w = WIREPULSE;
  const values = [t.wirepulse.downloads, w.contributors, `${w.testsPassed}/${w.testsTotal}`, w.runtimeDependencies];
  const metrics = values
    .map((value, i) => `<div><dt>${esc(t.wirepulse.metrics[i])}</dt><dd>${esc(value)}</dd></div>`)
    .join('');
  const features = t.wirepulse.features.map((item) => `<li>${esc(item)}</li>`).join('');
  return `<article class="case" id="wirepulse" aria-labelledby="wirepulse-title">
            <figure class="diagram">
              <div class="diagram__scroll" tabindex="0" role="region" aria-label="${esc(t.wirepulse.diagramRegion)}">
                <img src="/assets/wirepulse-demo.svg" width="1292" height="538" alt="${esc(t.wirepulse.diagramAlt)}" loading="lazy" decoding="async" />
              </div>
              <figcaption>${esc(t.wirepulse.diagramCaption)}</figcaption>
            </figure>
            <dl class="metrics" aria-label="${esc(t.wirepulse.metricsLabel)}">${metrics}</dl>
            <div class="case__body">
              <div>
                <p class="case__kind"><span>02</span> ${esc(t.wirepulse.kind)}</p>
                <h3 id="wirepulse-title">wirepulse <span class="version">v${w.version}</span></h3>
                <p class="body">${esc(t.wirepulse.body)}</p>
                <div class="actions">
                  ${external(w.studio, t.wirepulse.studio, t, 'button')}
                  ${external(w.repo, 'GitHub', t)}
                  ${external(w.npm, 'npm', t)}
                  ${external(SOCIAL.discord, 'Discord', t)}
                </div>
              </div>
              <div>
                <ul class="features">${features}</ul>
                <p class="command__label">${esc(t.wirepulse.commandLabel)}</p>
                <div class="command"><code>${w.command}</code>${copyButton(w.command, t.copy.command, t)}</div>
              </div>
            </div>
          </article>`;
}

function openSource(lang: Lang, t: Copy): string {
  const rows = CONTRIBUTIONS.items
    .map(
      (pr) => `<li>
              <a href="https://github.com/${pr.repo}/pull/${pr.number}" target="_blank" rel="noopener noreferrer">
                <span class="pr__repo">${esc(pr.repo)}</span>
                <span class="pr__title" lang="en">${esc(pr.title)}</span>
                <span class="pr__number">PR #${pr.number} ${OUT}</span>
                <span class="status${pr.status === 'Merged' ? ' status--merged' : ''}" lang="en">${pr.status}</span>
                <span class="sr-only">${esc(t.newTab)}</span>
              </a>
            </li>`,
    )
    .join('');
  const date = new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(CONTRIBUTIONS.checkedAt));
  return `<section class="section" id="open-source" aria-labelledby="open-source-title">
        <div class="container">
          <div class="section__head">
            <h2 id="open-source-title">${esc(t.openSource.title)}</h2>
            <p class="body">${esc(t.openSource.body)}</p>
          </div>
          <ul class="prs">${rows}</ul>
          <p class="note">${esc(t.openSource.checked)} <time datetime="${CONTRIBUTIONS.checkedAt}">${date}</time></p>
        </div>
      </section>`;
}

function aurelia(t: Copy): string {
  return `<section class="concept" aria-labelledby="aurelia-title">
        <div class="container concept__row">
          ${work('aurelia', 1440, 900, t.aurelia.alt, '(min-width: 1200px) 680px, (min-width: 768px) 55vw, 92vw')}
          <div>
            <p class="case__kind">${esc(t.aurelia.kind)}</p>
            <h2 id="aurelia-title" lang="en">${AURELIA.name}</h2>
            <p class="body">${esc(t.aurelia.body)}</p>
            ${external(AURELIA.url, t.aurelia.link, t, 'button')}
          </div>
        </div>
      </section>`;
}

function studio(lang: Lang, t: Copy): string {
  const principles = t.studio.principles
    .map(([title, body]) => `<li><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`)
    .join('');
  const direction = t.studio.direction
    .map(([label, body]) => `<div><dt>${esc(label.toLocaleUpperCase(lang))}</dt><dd>${esc(body)}</dd></div>`)
    .join('');
  const storyParagraphs = t.studio.story.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
  return `<section class="section studio" id="studio" aria-labelledby="studio-title">
        <div class="container">
          <div class="section__head">
            <h2 id="studio-title">${esc(t.studio.title)}</h2>
            <p class="statement">${esc(t.studio.body)}</p>
          </div>
          <ul class="principles">${principles}</ul>
          <dl class="direction">${direction}</dl>
          <div class="origin">
            <div class="origin__head">
              <p class="eyebrow">${esc(t.studio.story.eyebrow.toLocaleUpperCase(lang))}</p>
              <h3>${esc(t.studio.story.title)}</h3>
            </div>
            <div class="origin__body">
              ${storyParagraphs}
            </div>
          </div>
        </div>
      </section>`;
}

function contact(t: Copy): string {
  return `<section class="section contact" id="contact" aria-labelledby="contact-title">
        <div class="container">
          <h2 id="contact-title">${esc(t.contact.title)}</h2>
          <p class="lead">${esc(t.contact.body)}</p>
          <div class="actions">
            ${external(SOCIAL.instagram, t.contact.instagram, t, 'button button--primary')}
            ${plainEmail(`<a class="button" href="mailto:${SITE.email}">${esc(t.contact.email)} ${OUT}</a>`)}
          </div>
          <div class="email">${plainEmail(`<span>${SITE.email}</span>`)}${copyButton(SITE.email, t.copy.email, t)}</div>
        </div>
      </section>`;
}

function footer(t: Copy): string {
  const links = (
    [
      ['GitHub', SOCIAL.github],
      ['Discord', SOCIAL.discord],
      ['Instagram', SOCIAL.instagram],
      ['X', SOCIAL.x],
      ['Fiverr', SOCIAL.fiverr],
      ['Bionluk', SOCIAL.bionluk],
    ] as const
  )
    .map(([label, href]) => `<li><a href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> ${esc(t.newTab)}</span></a></li>`)
    .join('');
  const legal = (['privacy', 'cookies', 'terms'] as const)
    .map((key) => `<li><a href="${SITE[key]}">${esc(t.footer[key])}</a></li>`)
    .join('');
  return `<footer class="site-footer">
      <div class="container site-footer__inner">
        <p>© 2026 ${SITE.name}</p>
        <nav aria-label="${esc(t.footer.label)}"><ul>${links}${legal}</ul></nav>
      </div>
    </footer>`;
}

export function renderBody(lang: Lang): string {
  const t = COPY[lang];
  return `<a class="skip" href="#main">${esc(t.skip)}</a>
    ${header(lang, t)}
    <main id="main" tabindex="-1">
      ${hero(lang, t)}
      <section class="section" id="work" aria-labelledby="work-title">
        <div class="container">
          <h2 id="work-title">${esc(t.work.title)}</h2>
          ${cunda(t)}
          ${wirepulse(t)}
        </div>
      </section>
      ${openSource(lang, t)}
      ${aurelia(t)}
      ${studio(lang, t)}
      ${contact(t)}
    </main>
    ${footer(t)}
    <p class="sr-only" id="live" role="status"></p>`;
}
