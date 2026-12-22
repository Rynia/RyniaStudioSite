export type Lang = 'en' | 'tr';

export interface Copy {
  nav: {
    flagship: string;
    projects: string;
    vision: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    titleEnd: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    statFlagshipLabel: string;
    statFlagshipValue: string;
    statLicenseLabel: string;
    statLicenseValue: string;
    statDepsLabel: string;
    statDepsValue: string;
    stat3dHint: string;
    pipelineHeader: string;
    pipelineLive: string;
    logLines: Array<{
      cmd: string;
      status: string;
      time: string;
    }>;
  };
  bento: {
    kicker: string;
    title: string;
    subtitle: string;
    coreLabel: string;
    coreSub: string;
    coreNodes: [string, string, string];
    metricsTitle: string;
    metrics: Array<{
      label: string;
      value: string;
      percent: number;
    }>;
    zeroLabel: string;
    zeroDesc: string;
    zeroFootnote: string;
  };
  flagship: {
    kicker: string;
    badge: string;
    title: string;
    tagline: string;
    description: string;
    highlights: string[];
    copyHint: string;
    copied: string;
    copyMcpHint: string;
    openStudio: string;
    viewGithub: string;
    viewNpm: string;
    viewAction: string;
    previewLabel: string;
    previewCaption: string;
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      name: string;
      category: string;
      status: string;
      description: string;
      tags: string[];
      url: string;
      linkLabel: string;
    }>;
    archiveKicker: string;
    archiveTitle: string;
    archiveBadge: string;
    archiveName: string;
    archiveDescription: string;
    archiveNote: string;
    archiveLink: string;
  };
  vision: {
    kicker: string;
    title: string;
    subtitle: string;
    pillars: Array<{
      num: string;
      title: string;
      body: string;
    }>;
  };
  ctaCard: {
    kicker: string;
    title: string;
    placeholder: string;
    button: string;
    hint: string;
    subject: string;
  };
  footer: {
    heading: string;
    subheading: string;
    copyEmail: string;
    emailCopied: string;
    rights: string;
    privacy: string;
  };
}

export const COPY: Record<Lang, Copy> = {
  en: {
    nav: {
      flagship: 'Flagship',
      projects: 'Work',
      vision: 'Vision',
      contact: 'Hire Us',
      cta: 'Start a Project',
    },
    hero: {
      eyebrow: 'INDEPENDENT WEB & SOFTWARE STUDIO · TURKEY',
      titleStart: 'The handoffs ',
      titleAccent: 'ship themselves.',
      titleEnd: '',
      subtitle:
        'Rynia Studios builds zero-bloat landing pages, bespoke e-commerce storefronts, and deterministic open-source tools — from idea to live production in days.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Our Work',
      statFlagshipLabel: 'Services',
      statFlagshipValue: 'Web, Storefronts & 3D',
      statLicenseLabel: 'Flagship OSS',
      statLicenseValue: 'wirepulse v0.5.1',
      statDepsLabel: 'Workflow',
      statDepsValue: 'Live Preview First',
      stat3dHint: 'Interactive 3D · Move cursor',
      pipelineHeader: 'RYNIA PIPELINE · LIVE',
      pipelineLive: 'READY',
      logLines: [
        { cmd: 'wirepulse compile --csp-safe', status: 'PASS', time: '14ms' },
        { cmd: 'lighthouse perf audit', status: '99/100', time: '1.2s' },
        { cmd: 'deploy -> production ready', status: 'LIVE', time: '200 OK' },
      ],
    },
    bento: {
      kicker: '01 · STUDIO TELEMETRY',
      title: 'A sprint, seen from Rynia.',
      subtitle:
        'Clean architecture, sharp motion, and zero wasted kilobytes — every release is measured before it ships.',
      coreLabel: 'RYNIA CORE',
      coreSub: 'Design · Build · Ship',
      coreNodes: ['Brand Brief', 'Vite + TS', 'Live CDN'],
      metricsTitle: 'Quality Benchmarks',
      metrics: [
        { label: 'Lighthouse Performance', value: '99%', percent: 99 },
        { label: 'GitHub CSP-Safe SVG', value: '100%', percent: 100 },
        { label: 'Mobile Responsiveness', value: '100%', percent: 100 },
      ],
      zeroLabel: 'runtime dependencies',
      zeroDesc: 'Runtime dependencies in our core open-source compilers.',
      zeroFootnote: 'Pure standard-library TypeScript · MIT',
    },
    flagship: {
      kicker: '02 · CURRENT FLAGSHIP · v0.5.1',
      badge: 'OPEN SOURCE · MIT · MCP',
      title: 'wirepulse',
      tagline: 'Zero-JS animated architecture SVGs & built-in MCP server.',
      description:
        'Compile a clean .wp DSL, Mermaid flowcharts, Docker Compose files, or any public GitHub repository into pure CSS-animated SVGs that run natively inside GitHub READMEs. v0.5.1 adds a Docker Compose importer, stack cards, and an Official MCP Registry-listed stdio server.',
      highlights: [
        'Pure SVG + CSS animations — 100% GitHub CSP-safe, zero JavaScript',
        'Built-in zero-dependency MCP server (npx -y wirepulse mcp) for AI agents',
        'Self-contained SVGs with extractable source (npx wirepulse extract)',
        'Automatic prefers-color-scheme light/dark themes & GitHub Marketplace Action',
      ],
      copyHint: 'Copy Studio CLI',
      copied: 'Copied!',
      copyMcpHint: 'Copy MCP CLI',
      openStudio: 'Open Live Studio',
      viewGithub: 'GitHub Repo',
      viewNpm: 'npm Package',
      viewAction: 'GitHub Action',
      previewLabel: 'LIVE ZERO-JS SVG PREVIEW',
      previewCaption: 'Rendered with pure SVG + CSS keyframes — zero scripts required.',
    },
    projects: {
      kicker: '03 · SELECTED WORK & SUITE',
      title: 'Built with restraint & zero bloat.',
      subtitle:
        'Live client storefronts, minimalist brand showcases, and focused open-source developer tools.',
      items: [
        {
          id: 'cunda-enginarcisi',
          name: 'Özmenler Cunda Enginarcısı',
          category: 'E-Commerce Storefront · Food & Harvest',
          status: 'Live Site',
          description:
            'Custom farm-to-table storefront for an Aegean family producer — official Shopier-linked cart flow, interactive 14-photo harvest carousel, TÜRKAK-accredited lab report lightbox, and Netlify Forms SMS waitlist.',
          tags: ['E-Commerce', 'Netlify Forms', 'SEO'],
          url: 'https://cunda-enginarcisi.netlify.app',
          linkLabel: 'Open Live Site',
        },
        {
          id: 'aurelia-dental',
          name: 'Aurelia Dental Studio',
          category: 'Client Concept · Healthcare Web',
          status: 'Live Demo',
          description:
            'Luxury medical-minimalist landing page for an aesthetic dental clinic — porcelain & deep teal editorial UI, interactive appointment request flow, and 100% mobile responsiveness.',
          tags: ['Landing Page', 'UI Design', 'Responsive'],
          url: './demos/aurelia/',
          linkLabel: 'Open Live Demo',
        },
        {
          id: 'local-first-kernel',
          name: 'local-first-kernel',
          category: 'Open Source · Core',
          status: 'Active',
          description:
            'A tiny, deterministic application kernel for local-first apps — event-log, schema migrations, undo/redo, and offline outbox with zero runtime dependencies.',
          tags: ['TypeScript', 'Local-First', 'Zero-Dep'],
          url: 'https://github.com/Rynia/local-first-kernel',
          linkLabel: 'View on GitHub',
        },
        {
          id: 'receipt-renderer',
          name: 'receipt-renderer',
          category: 'Open Source · Graphics',
          status: 'Active',
          description:
            'Deterministic, zero-dependency engine turning structured JSON into crisp retro 9:16 thermal receipts in SVG & ASCII for React Native, Node.js, and Web.',
          tags: ['SVG', 'ASCII', 'Deterministic'],
          url: 'https://github.com/Rynia/receipt-renderer',
          linkLabel: 'View on GitHub',
        },
        {
          id: 'expo-release-guard',
          name: 'expo-release-guard',
          category: 'CLI · Mobile Tooling',
          status: 'Active',
          description:
            'Pre-flight store safety, privacy manifest validation, and release readiness CLI built for Expo & React Native shipping pipelines.',
          tags: ['CLI', 'Expo', 'React Native'],
          url: 'https://github.com/Rynia/expo-release-guard',
          linkLabel: 'View on GitHub',
        },
      ],
      archiveKicker: 'EARLY CHAPTER · STUDIO ARCHIVE',
      archiveTitle: 'Where Rynia started',
      archiveBadge: 'FIRST PROJECT · ARCHIVED',
      archiveName: 'KALANLA',
      archiveDescription:
        'Our earliest studio project — a local-first, zero-waste smart kitchen assistant and pantry OS built with React Native & TypeScript.',
      archiveNote:
        'Shelved as an archived milestone as our studio shifted its focus toward open-source developer tools and web craftsmanship.',
      archiveLink: 'View Archive on GitHub',
    },
    vision: {
      kicker: '04 · STUDIO VISION',
      title: 'Why Rynia exists.',
      subtitle:
        'Software gets noisy when every small tool pulls in megabytes of bloat. We take the opposite path.',
      pillars: [
        {
          num: '01',
          title: 'Zero-Bloat Engineering',
          body: 'We prefer deterministic algorithms, clean standard-library TypeScript, and zero runtime dependencies whenever possible — tools that open instantly and never weigh down your stack.',
        },
        {
          num: '02',
          title: 'Open by Default',
          body: 'Developer tools thrive in daylight. Our core libraries, compilers, and GitHub Actions are MIT-licensed and built openly alongside contributors worldwide.',
        },
        {
          num: '03',
          title: 'Calm Craftsmanship',
          body: 'Inspired by industrial precision and restrained motion — every interface, scroll curve, and CLI flag is shaped to feel effortless.',
        },
      ],
    },
    ctaCard: {
      kicker: 'START A BUILD',
      title: '...the project you want shipped right.',
      placeholder: 'Tell us what you are building (e.g. brand site, storefront)...',
      button: 'Send Brief',
      hint: 'Opens your email client pre-filled to ryniastudios@gmail.com',
      subject: 'Project Inquiry — Rynia Studios',
    },
    footer: {
      heading: 'rynia studios',
      subheading:
        'Open to bespoke web projects, developer tool partnerships, and thoughtful open-source collaborations.',
      copyEmail: 'Copy email',
      emailCopied: 'Email copied!',
      rights: '© 2026 Rynia Studios · Craft over bloat.',
      privacy: 'Privacy Policy',
    },
  },
  tr: {
    nav: {
      flagship: 'Amiral Gemisi',
      projects: 'İşlerimiz',
      vision: 'Vizyon',
      contact: 'Teklif Al',
      cta: 'Proje Başlat',
    },
    hero: {
      eyebrow: 'BAĞIMSIZ WEB & YAZILIM STÜDYOSU · TÜRKİYE',
      titleStart: 'Fikirden yayına ',
      titleAccent: 'kusursuz akış.',
      titleEnd: '',
      subtitle:
        'Rynia Studios olarak markalar için sıfır şişkinlikli web siteleri, özel e-ticaret vitrinleri ve deterministik açık kaynak araçları inşa ediyoruz.',
      primaryCta: 'Proje Başlat',
      secondaryCta: 'İşlerimizi İncele',
      statFlagshipLabel: 'Hizmetler',
      statFlagshipValue: 'Web, E-Ticaret & 3D',
      statLicenseLabel: 'Amiral Gemisi',
      statLicenseValue: 'wirepulse v0.5.1',
      statDepsLabel: 'Süreç',
      statDepsValue: 'Teslim Öncesi Canlı Demo',
      stat3dHint: 'İnteraktif 3D · İmleci hareket ettir',
      pipelineHeader: 'RYNIA PIPELINE · CANLI',
      pipelineLive: 'HAZIR',
      logLines: [
        { cmd: 'wirepulse compile --csp-safe', status: 'PASS', time: '14ms' },
        { cmd: 'lighthouse perf audit', status: '99/100', time: '1.2s' },
        { cmd: 'deploy -> production ready', status: 'CANLI', time: '200 OK' },
      ],
    },
    bento: {
      kicker: '01 · STÜDYO TELEMETRİSİ',
      title: 'Rynia’da bir teslimat.',
      subtitle:
        'Temiz mimari, akıcı mikro animasyonlar ve gereksiz yük olmadan yüksek hız — her yayın ölçülerek çıkar.',
      coreLabel: 'RYNIA CORE',
      coreSub: 'Tasarla · Kodla · Yayınla',
      coreNodes: ['Marka Analizi', 'Vite + TS', 'Hızlı CDN'],
      metricsTitle: 'Kalite Standartları',
      metrics: [
        { label: 'Lighthouse Performans', value: '99%', percent: 99 },
        { label: 'GitHub CSP Güvenli SVG', value: '100%', percent: 100 },
        { label: 'Mobil Uyumluluk', value: '100%', percent: 100 },
      ],
      zeroLabel: 'harici bağımlılık',
      zeroDesc: 'Açık kaynak çekirdek araçlarımızda sıfır çalışma zamanı bağımlılığı.',
      zeroFootnote: 'Saf standart TypeScript · MIT',
    },
    flagship: {
      kicker: '02 · GÜNCEL AMİRAL GEMİSİ · v0.5.1',
      badge: 'AÇIK KAYNAK · MIT · MCP',
      title: 'wirepulse',
      tagline: 'Sıfır JS’li animasyonlu mimari SVG’ler ve dahili MCP sunucusu.',
      description:
        'Temiz bir .wp DSL’ini, Mermaid diyagramlarını, Docker Compose dosyalarını veya herhangi bir herkese açık GitHub reposunu saf CSS animasyonlu SVG’lere dönüştürür. v0.5.1 sürümü; Docker Compose içe aktarıcı, stack kartları ve Resmi MCP Registry’de yayınlanan sıfır bağımlılıklı stdio MCP sunucusuyla gelir.',
      highlights: [
        'Saf SVG + CSS animasyonu — GitHub CSP ile %100 uyumlu, sıfır JavaScript',
        'AI ajanları için dahili sıfır bağımlılıklı MCP sunucusu (npx -y wirepulse mcp)',
        'Kaynağını içinde taşıyan SVG çıktıları (npx wirepulse extract)',
        'Otomatik Light/Dark tema uyumu ve GitHub Marketplace Action desteği',
      ],
      copyHint: 'Studio CLI Kopyala',
      copied: 'Kopyalandı!',
      copyMcpHint: 'MCP CLI Kopyala',
      openStudio: 'Canlı Studio’yu Aç',
      viewGithub: 'GitHub Reposu',
      viewNpm: 'npm Paketi',
      viewAction: 'GitHub Action',
      previewLabel: 'CANLI SIFIR-JS SVG ÖNİZLEMESİ',
      previewCaption: 'Saf SVG + CSS keyframe ile çalışır — hiçbir JavaScript kodu gerekmez.',
    },
    projects: {
      kicker: '03 · SEÇİLMİŞ İŞLER & ARAÇLAR',
      title: 'Ölçülü, hızlı ve gereksiz yükten arınmış.',
      subtitle:
        'Canlı müşteri vitrinleri, minimalist marka siteleri ve odaklanmış açık kaynak geliştirici araçları.',
      items: [
        {
          id: 'cunda-enginarcisi',
          name: 'Özmenler Cunda Enginarcısı',
          category: 'E-Ticaret Vitrini · Gıda & Üretici',
          status: 'Canlı Site',
          description:
            'Ege aile üreticisi için özel e-ticaret vitrini: Shopier bağlantılı sepet akışı, 14 fotoğraflı interaktif hasat galerisi, büyütülebilir TÜRKAK onaylı laboratuvar raporu lightbox’ı ve Netlify Forms SMS bekleme listesi.',
          tags: ['E-Ticaret', 'Netlify Forms', 'SEO'],
          url: 'https://cunda-enginarcisi.netlify.app',
          linkLabel: 'Canlı Siteyi Aç',
        },
        {
          id: 'aurelia-dental',
          name: 'Aurelia Dental Studio',
          category: 'Konsept Vitrin · Sağlık & Klinik',
          status: 'Canlı Demo',
          description:
            'Estetik diş kliniği için lüks medikal-minimalist landing page: sıcak porselen ve çam yeşili arayüz, dijital gülüş analizi kartı, online randevu formu ve %100 mobil uyum.',
          tags: ['Landing Page', 'UI Tasarım', 'Mobil Uyumlu'],
          url: './demos/aurelia/',
          linkLabel: 'Canlı Demoyu Aç',
        },
        {
          id: 'local-first-kernel',
          name: 'local-first-kernel',
          category: 'Açık Kaynak · Çekirdek',
          status: 'Aktif',
          description:
            'Local-first uygulamalar için küçük ve deterministik uygulama çekirdeği: event-log, şema migrasyonları, undo/redo ve çevrimdışı outbox — sıfır bağımlılıkla.',
          tags: ['TypeScript', 'Local-First', 'Sıfır Bağımlılık'],
          url: 'https://github.com/Rynia/local-first-kernel',
          linkLabel: 'GitHub’da İncele',
        },
        {
          id: 'receipt-renderer',
          name: 'receipt-renderer',
          category: 'Açık Kaynak · Grafik',
          status: 'Aktif',
          description:
            'Yapılandırılmış JSON verisini React Native, Node.js ve Web için retro 9:16 termal fişlere (SVG & ASCII) çeviren sıfır bağımlılıklı deterministik motor.',
          tags: ['SVG', 'ASCII', 'Deterministik'],
          url: 'https://github.com/Rynia/receipt-renderer',
          linkLabel: 'GitHub’da İncele',
        },
        {
          id: 'expo-release-guard',
          name: 'expo-release-guard',
          category: 'CLI · Mobil Araçlar',
          status: 'Aktif',
          description:
            'Expo & React Native uygulamaları için mağaza öncesi güvenlik, gizlilik manifestosu doğrulaması ve sürüm hazırlık kontrol CLI aracı.',
          tags: ['CLI', 'Expo', 'React Native'],
          url: 'https://github.com/Rynia/expo-release-guard',
          linkLabel: 'GitHub’da İncele',
        },
      ],
      archiveKicker: 'İLK DÖNEM · STÜDYO ARŞİVİ',
      archiveTitle: 'Rynia’nın başlangıç noktası',
      archiveBadge: 'İLK PROJE · ARŞİV',
      archiveName: 'KALANLA',
      archiveDescription:
        'Stüdyonun ilk projesi — React Native ve TypeScript ile geliştirilmiş, local-first sıfır atık akıllı mutfak ve kiler asistanı.',
      archiveNote:
        'Odağımız açık kaynak geliştirici araçları ve web zanaatkârlığına kaydığı için stüdyo tarihçemizde arşivlenmiş bir ilk dönem projesi olarak yer alıyor.',
      archiveLink: 'Arşivi GitHub’da Gör',
    },
    vision: {
      kicker: '04 · STÜDYO VİZYONU',
      title: 'Rynia neden var?',
      subtitle:
        'Küçücük araçlar bile megabaytlarca gereksiz bağımlılıkla şişerken biz tam tersi yolu seçiyoruz.',
      pillars: [
        {
          num: '01',
          title: 'Sıfır Şişkinlik Mühendisliği',
          body: 'Deterministik algoritmalar, temiz standart kütüphane TypeScript’i ve mümkün olan her yerde sıfır çalışma zamanı bağımlılığı — anında açılan, sistemi yormayan araçlar.',
        },
        {
          num: '02',
          title: 'Varsayılan Olarak Açık Kaynak',
          body: 'Geliştirici araçları şeffaflıkla büyür. Çekirdek kütüphanelerimiz, derleyicilerimiz ve GitHub Action’larımız MIT lisanslıdır ve toplulukla birlikte gelişir.',
        },
        {
          num: '03',
          title: 'Sakin Zanaatkârlık',
          body: 'Hassas endüstriyel tasarımdan ve ölçülü hareketlerden ilham alıyoruz — her piksel, her geçiş ve her CLI komutu yalın bir güç taşır.',
        },
      ],
    },
    ctaCard: {
      kicker: 'PROJENİ BAŞLAT',
      title: '...kusursuzca yayına almak istediğin proje.',
      placeholder: 'Kısaca fikrinden bahset (ör. marka sitesi, e-ticaret)...',
      button: 'Özet Gönder',
      hint: 'ryniastudios@gmail.com adresine hazır e-posta taslağı açar',
      subject: 'Proje Talebi — Rynia Studios',
    },
    footer: {
      heading: 'rynia studios',
      subheading:
        'Özel web projelerine, geliştirici aracı ortaklıklarına ve anlamlı açık kaynak iş birliklerine her zaman açığız.',
      copyEmail: 'E-postayı kopyala',
      emailCopied: 'E-posta kopyalandı!',
      rights: '© 2026 Rynia Studios · Craft over bloat.',
      privacy: 'Gizlilik Politikası',
    },
  },
};
