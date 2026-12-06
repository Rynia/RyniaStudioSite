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
      titleStart: 'Crafting fast, minimalist ',
      titleAccent: 'websites',
      titleEnd: ' & open-source tools.',
      subtitle:
        'We design zero-bloat landing pages, interactive 3D web showcases, and deterministic TypeScript software with calm craftsmanship.',
      primaryCta: 'Start a Project',
      secondaryCta: 'Explore Our Work',
      statFlagshipLabel: 'Services',
      statFlagshipValue: 'Landing Pages & 3D Web',
      statLicenseLabel: 'Flagship OSS',
      statLicenseValue: 'wirepulse (MIT)',
      statDepsLabel: 'Workflow',
      statDepsValue: 'Live Preview First',
      stat3dHint: 'Interactive 3D · Move cursor',
    },
    flagship: {
      kicker: '01 · CURRENT FLAGSHIP',
      badge: 'OPEN SOURCE · MIT',
      title: 'wirepulse',
      tagline: 'Zero-JS animated architecture SVGs for GitHub READMEs.',
      description:
        'Compile a clean .wp DSL, Mermaid flowcharts, or any public GitHub repository into pure CSS-animated SVGs that run natively inside GitHub READMEs — with automatic Light & Dark mode adaptation and a zero-backend visual studio.',
      highlights: [
        'Pure SVG + CSS animations — 100% GitHub CSP-safe, zero JavaScript',
        'Auto-analyzes any GitHub repository or Mermaid diagram in seconds',
        'Ships as CLI, TypeScript library, GitHub Marketplace Action & Web Studio',
        'Automatic prefers-color-scheme light/dark themes & reduced-motion support',
      ],
      copyHint: 'Copy CLI command',
      copied: 'Copied!',
      openStudio: 'Open Live Studio',
      viewGithub: 'GitHub Repo',
      viewNpm: 'npm Package',
      viewAction: 'GitHub Action',
      previewLabel: 'LIVE ZERO-JS SVG PREVIEW',
      previewCaption: 'Rendered with pure SVG + CSS keyframes — zero scripts required.',
    },
    projects: {
      kicker: '02 · ENGINEERING SUITE',
      title: 'Built with restraint & zero bloat.',
      subtitle:
        'Focused open-source packages, developer CLIs, and calm interactive experiments.',
      items: [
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
        'Shelved as an archived milestone as our studio shifted its focus toward open-source developer tools and compilers.',
      archiveLink: 'View Archive on GitHub',
    },
    vision: {
      kicker: '03 · STUDIO VISION',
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
          body: 'Inspired by botanical minimalism and precision industrial design — every interface, motion curve, and CLI flag is shaped with restraint.',
        },
      ],
    },
    footer: {
      heading: 'Craft over bloat.',
      subheading:
        'Open to open-source collaboration, developer tool partnerships, and thoughtful conversations.',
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
      titleStart: 'Hızlı, minimalist ',
      titleAccent: 'web siteleri',
      titleEnd: ' ve açık kaynak yazılımlar.',
      subtitle:
        'Markalar ve girişimler için sıfır şişkinlikli landing page’ler, 60fps interaktif 3D vitrinler ve deterministik TypeScript araçları üretiyoruz.',
      primaryCta: 'Proje Başlat',
      secondaryCta: 'İşlerimizi İncele',
      statFlagshipLabel: 'Hizmetler',
      statFlagshipValue: 'Landing Page & 3D Web',
      statLicenseLabel: 'Amiral Gemisi',
      statLicenseValue: 'wirepulse (MIT)',
      statDepsLabel: 'Süreç',
      statDepsValue: 'Teslim Öncesi Canlı Demo',
      stat3dHint: 'İnteraktif 3D · İmleci hareket ettir',
    },
    flagship: {
      kicker: '01 · GÜNCEL AMİRAL GEMİSİ',
      badge: 'AÇIK KAYNAK · MIT',
      title: 'wirepulse',
      tagline: 'GitHub README’leri için sıfır JS’li animasyonlu mimari SVG’ler.',
      description:
        'Temiz bir .wp DSL’ini, Mermaid diyagramlarını veya herhangi bir herkese açık GitHub reposunu; GitHub README içinde doğal olarak çalışan, Light/Dark moda otomatik uyum sağlayan saf CSS animasyonlu SVG’lere dönüştürür.',
      highlights: [
        'Saf SVG + CSS animasyonu — GitHub CSP ile %100 uyumlu, sıfır JavaScript',
        'Herhangi bir GitHub reposunu veya Mermaid akışını saniyeler içinde analiz eder',
        'CLI, TypeScript kütüphanesi, GitHub Marketplace Action ve Web Studio bir arada',
        'Otomatik açık/koyu tema uyumu ve reduced-motion erişilebilirlik desteği',
      ],
      copyHint: 'CLI komutunu kopyala',
      copied: 'Kopyalandı!',
      openStudio: 'Canlı Studio’yu Aç',
      viewGithub: 'GitHub Reposu',
      viewNpm: 'npm Paketi',
      viewAction: 'GitHub Action',
      previewLabel: 'CANLI SIFIR-JS SVG ÖNİZLEMESİ',
      previewCaption: 'Saf SVG + CSS keyframe ile çalışır — hiçbir JavaScript kodu gerekmez.',
    },
    projects: {
      kicker: '02 · MÜHENDİSLİK PAKETLERİ',
      title: 'Ölçülü, hızlı ve gereksiz yükten arınmış.',
      subtitle:
        'Odaklanmış açık kaynak kütüphaneler, geliştirici CLI araçları ve sakin interaktif deneyler.',
      items: [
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
        'Odağımız açık kaynak geliştirici araçları ve derleyicilere kaydığı için stüdyo tarihçemizde arşivlenmiş bir ilk dönem projesi olarak yer alıyor.',
      archiveLink: 'Arşivi GitHub’da Gör',
    },
    vision: {
      kicker: '03 · STÜDYO VİZYONU',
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
          body: 'Botanik minimalizmden ve hassas endüstriyel tasarımdan ilham alıyoruz — her piksel, her geçiş ve her CLI komutu ölçülü bir sadelikle şekillenir.',
        },
      ],
    },
    footer: {
      heading: 'Craft over bloat.',
      subheading:
        'Açık kaynak iş birliklerine, geliştirici aracı ortaklıklarına ve anlamlı sohbetlere her zaman açığız.',
      copyEmail: 'E-postayı kopyala',
      emailCopied: 'E-posta kopyalandı!',
      rights: '© 2026 Rynia Studios · Craft over bloat.',
      privacy: 'Gizlilik Politikası',
    },
  },
};
