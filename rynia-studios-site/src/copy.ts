import { CUNDA, WIREPULSE, type Lang } from './data.ts';

const tr = {
  meta: {
    title: 'Rynia Studios | Bağımsız web ve yazılım stüdyosu',
    description:
      'Markalar için hızlı web vitrinleri, geliştiriciler için sıfır runtime bağımlılıklı açık kaynak araçları.',
    ogLocale: 'tr_TR',
    ogAlt: 'Rynia Studios: Craft over bloat.',
  },
  skip: 'İçeriğe geç',
  newTab: '(yeni sekmede açılır)',
  nav: {
    label: 'Ana menü',
    home: 'Rynia Studios ana sayfa',
    open: 'Menüyü aç',
    close: 'Menüyü kapat',
    work: 'İşler',
    openSource: 'Açık Kaynak',
    contact: 'İletişim',
    language: 'Dil',
  },
  hero: {
    eyebrow: 'Bağımsız web & yazılım stüdyosu',
    lead: 'Markalar için hızlı web vitrinleri, geliştiriciler için sıfır runtime bağımlılıklı açık kaynak araçları üretiyorum.',
    primary: 'Projeni konuşalım',
    secondary: 'İşleri incele',
    desktopAlt: 'Özmenler Cunda Enginarcısı sitesinin masaüstü ana sayfası',
    mobileAlt: 'Aynı sitenin mobil ana sayfası',
    caption: 'yayındaki site',
  },
  work: { title: 'Seçili işler' },
  cunda: {
    kind: 'Web vitrini',
    body: 'Ayvalık ve Gömeç’te üreten bir aile markası için hazırladığım sipariş vitrini. Ürünü fotoğraflar, kısa videolar ve müşterilerin kendi mesajları anlatıyor.',
    facts: [
      ['Görseller', `WebP optimizasyonuyla %${String(CUNDA.imageReduction).replace('.', ',')} küçülme`],
      ['Video', 'Üzerine gelince oynayan Reels'],
      ['Yorumlar', `${CUNDA.reviews} gerçek müşteri yorumu`],
      ['Şeffaflık', 'Sayfada açılan analiz raporları'],
      ['Altyapı', 'Sıfır framework'],
    ],
    visit: 'Canlı siteyi incele',
    similar: 'Benzer bir site istiyorum',
    catalogAlt: 'Sitenin ürün kataloğu: zeytinyağı seçenekleri, fiyatlar ve stok durumu',
    reportsAlt: 'Sitenin analiz raporları bölümü: 2026 ve 2025 raporları',
  },
  wirepulse: {
    kind: 'Açık kaynak araç',
    body: 'Kod depolarını, Mermaid şemalarını ve Docker Compose dosyalarını README içinde çalışan animasyonlu mimari diyagramlarına çeviriyor.',
    metricsLabel: 'wirepulse metrikleri',
    downloads: WIREPULSE.downloads.replace(',', '.'),
    metrics: ['npm indirmesi', 'dış katkıcı', 'test geçiyor', 'runtime bağımlılığı'],
    features: [
      'Monorepo workspace desteği',
      'GitHub CSP ile uyumlu animasyonlu SVG',
      'Official MCP Registry kaydı',
      'Glama Grade A',
      'OIDC Provenance ile npm yayını',
    ],
    commandLabel: 'Görsel editörü yerelde aç',
    diagramAlt: 'wirepulse ile üretilmiş animasyonlu diyagram: AI kodlama ajanı ve MCP çalışma ortamı',
    diagramRegion: 'wirepulse diyagramı, yatay kaydırılabilir',
    diagramCaption: 'wirepulse çıktısı. Yalnızca SVG ve CSS, JavaScript yok.',
    studio: 'Canlı stüdyo',
  },
  openSource: {
    title: 'Açık kaynak katkıları',
    body: 'Başka projelere gönderdiğim pull request’ler.',
    checked: 'Durumların kontrol tarihi:',
  },
  aurelia: {
    kind: 'Konsept çalışma · Klinik web tasarımı',
    body: 'Hayali bir diş kliniği için tasarım demosu. Gerçek bir müşteri işi değil.',
    link: 'Demoyu aç',
    alt: 'Aurelia Dental Studio demosunun masaüstü ana sayfası',
  },
  studio: {
    title: 'Stüdyo',
    body: 'Rynia Studios’u tek başıma yürütüyorum. Seninle yazışan, sayfayı tasarlayan ve kodunu yazan aynı kişi. Bir yandan web siteleri hazırlıyor, bir yandan kendi kullandığım araçları açık kaynak olarak yayımlıyorum.',
    principles: [
      ['Doğrudan iletişim', 'Arada başka biri yok. Soruyu bana sorarsın, cevabı benden alırsın.'],
      ['Canlı önizleme', 'İşin gidişatını açıp gezebildiğin bir bağlantıdan takip edersin.'],
      ['Yalın geliştirme', 'Siteye yalnızca gereken kod girer. Bu sayfada da UI framework’ü yok.'],
    ],
    direction: [
      [
        'Misyon',
        'Markalar için gereksiz ağırlıklardan arınmış, hızlı ve anlaşılır web vitrinleri; geliştiriciler içinse sıfır bağımlılıklı, kurulumsuz çalışan açık kaynak araçları üretmek.',
      ],
      [
        'Vizyon',
        'Büyük ajans kalabalığına ya da şişkin yazılım yığınlarına ihtiyaç duymadan; Türkiye’den çıkıp hem yerel üreticilere hem de küresel açık kaynak ekosistemine güven veren bağımsız bir mühendislik stüdyosu olarak büyümek.',
      ],
    ],
    story: {
      eyebrow: 'İsim hikâyesi',
      title: 'Rynia nereden geliyor?',
      paragraphs: [
        'Rynia öyle derin ya da mistik bir anlam peşinde koşarken ortaya çıkmadı; her şey oldukça basit bir kullanıcı adı arayışıyla başladı.',
        '2019 civarlarında, özellikle pandemi döneminde Discord’da ve internet ortamında çok fazla vakit geçiriyordum. O dönem dikkatimi çeken bir şey vardı: bazı insanların kullandığı takma isimler o kadar oturmuş ve kendilerine yakışıyordu ki, sıradan bir kullanıcı adı olmaktan çıkıp doğrudan kimliklerinin bir parçası hâline gelmişti.',
        'Ben de üzerime tam oturacak, uzun süre sıkılmadan kullanabileceğim sade bir isim aramaya başladım. Pek çok isim denedim, beğenmeyip sildim, yenilerini türettim. Bu arayışta Polonya’nın Mazovya Voyvodalığı’nda, Varşova’nın kuzeyindeki Zegrzyńskie Gölü kıyısında yer alan Rynia köyünün adıyla karşılaştım. Hem bu sakin göl kıyısı yerleşiminin hissinden hem de kelimenin harflerinden ve telaffuzundan etkilenip kullanıcı adımı Rynia koydum.',
        'Zaman geçtikçe bu ismi her yerde kullanmaya başladım. Bulunduğum sunucularda, sohbetlerde ve ilk projelerimde artık adım Rynia olmuştu. Yıllar içinde hayatımda pek çok şey değişti ama bu isim hep sabit kaldı.',
        'Rynia Studios’u kurarken bu ismi taşımamın sebebi de tam olarak bu geçmiş. Bana başladığım bir işi yarıda bırakmamayı, sabırla üzerine katarak inşa etmeyi hatırlatıyor. Her şey ilk günden kusursuz olmak zorunda değil; adım adım deneyerek ve geliştirerek ilerlemek yeterli.',
        'Kısacası internette ufak bir takma isim arayışıyla başlayan bu hikâye, önce yıllarca taşıdığım bir kimliğe, bugün de açık kaynak yazılım araçları ve hızlı web ürünleri geliştirdiğim stüdyomun adına dönüştü.',
      ],
    },
  },
  contact: {
    title: 'Projeni konuşalım.',
    body: 'Ne yapmak istediğini birkaç cümleyle yaz. Mesajını doğrudan ben okurum.',
    instagram: 'Instagram’dan yaz',
    email: 'E-posta gönder',
  },
  copy: {
    action: 'Kopyala',
    done: 'Kopyalandı',
    failed: 'Kopyalanamadı',
    email: 'E-posta adresini kopyala',
    command: 'Komutu kopyala',
  },
  footer: { label: 'Alt bağlantılar', privacy: 'Gizlilik', cookies: 'Çerez', terms: 'Kullanım Koşulları' },
};

export type Copy = typeof tr;

const en: Copy = {
  meta: {
    title: 'Rynia Studios | Independent web and software studio',
    description:
      'Fast websites for brands and zero-runtime-dependency open-source tools for developers.',
    ogLocale: 'en_US',
    ogAlt: 'Rynia Studios: Craft over bloat.',
  },
  skip: 'Skip to content',
  newTab: '(opens in a new tab)',
  nav: {
    label: 'Main menu',
    home: 'Rynia Studios home',
    open: 'Open menu',
    close: 'Close menu',
    work: 'Work',
    openSource: 'Open Source',
    contact: 'Contact',
    language: 'Language',
  },
  hero: {
    eyebrow: 'Independent web & software studio',
    lead: 'I build fast websites for brands and zero-runtime-dependency open-source tools for developers.',
    primary: 'Discuss your project',
    secondary: 'See the work',
    desktopAlt: 'Desktop home page of the Özmenler Cunda Enginarcısı website',
    mobileAlt: 'Mobile home page of the same website',
    caption: 'live website',
  },
  work: { title: 'Selected work' },
  cunda: {
    kind: 'Brand website',
    body: 'An ordering site for a family brand that grows artichokes and olives around Ayvalık and Gömeç, on Türkiye’s Aegean coast. Photos, short videos and customers’ own messages present the products.',
    facts: [
      ['Images', `${CUNDA.imageReduction}% smaller after WebP optimization`],
      ['Video', 'Reels that play on hover'],
      ['Reviews', `${CUNDA.reviews} real customer reviews`],
      ['Transparency', 'Lab reports that open on the page'],
      ['Stack', 'Zero frameworks'],
    ],
    visit: 'Visit the live site',
    similar: 'I want a similar site',
    catalogAlt: 'Product catalog on the site: olive oil options with prices and stock status',
    reportsAlt: 'Lab reports section on the site, listing the 2026 and 2025 reports',
  },
  wirepulse: {
    kind: 'Open-source tool',
    body: 'Turns code repositories, Mermaid charts and Docker Compose files into animated architecture diagrams that run inside a README.',
    metricsLabel: 'wirepulse metrics',
    downloads: WIREPULSE.downloads,
    metrics: ['npm downloads', 'external contributors', 'tests passing', 'runtime dependencies'],
    features: [
      'Monorepo workspace support',
      'Animated SVG that is safe under GitHub’s CSP',
      'Listed in the Official MCP Registry',
      'Glama Grade A',
      'Published to npm with OIDC Provenance',
    ],
    commandLabel: 'Open the visual editor locally',
    diagramAlt: 'Animated diagram made with wirepulse: an AI coding agent and its MCP runtime',
    diagramRegion: 'wirepulse diagram, scrolls horizontally',
    diagramCaption: 'wirepulse output. SVG and CSS only, no JavaScript.',
    studio: 'Live studio',
  },
  openSource: {
    title: 'Open-source contributions',
    body: 'Pull requests I have sent to other projects.',
    checked: 'Status checked on',
  },
  aurelia: {
    kind: 'Concept work · Clinic web design',
    body: 'A design demo for a fictional dental clinic in Turkish and English. Not client work.',
    link: 'Open the demo',
    alt: 'Desktop home page of the Aurelia Dental Studio demo',
  },
  studio: {
    title: 'Studio',
    body: 'I run Rynia Studios on my own. The person who answers your messages also designs the page and writes the code. Alongside websites, I publish the tools I use myself as open source.',
    principles: [
      ['Direct contact', 'Nobody sits in between. You ask me, and I answer.'],
      ['Live preview', 'You follow progress through a link you can open and click around.'],
      ['Lean development', 'Only the code a site needs goes in. This page has no UI framework either.'],
    ],
    direction: [
      [
        'Mission',
        'Build fast, uncluttered web storefronts for brands and zero-dependency open-source tools for developers.',
      ],
      [
        'Vision',
        'Grow as an independent engineering studio from Türkiye — earning trust from local producers and the global open-source community alike, without agency bloat or heavy stacks.',
      ],
    ],
    story: {
      eyebrow: 'Origin story',
      title: 'Where does “Rynia” come from?',
      paragraphs: [
        'Rynia did not start as a deep or mystical concept — it began with a simple search for a nickname.',
        'Around 2019, especially during the pandemic, I was spending a lot of time on Discord and online communities. One thing stood out to me: some people had handles that fit them so naturally that they stopped feeling like usernames and became part of who they were.',
        'I wanted a clean name I could stick with for years. After trying and discarding plenty of ideas, I came across Rynia, a small village in Poland’s Masovian Voivodeship on the shore of Lake Zegrzyńskie, north of Warsaw. Drawn to both the quiet feel of the place and the simplicity of the word itself, I made it my handle.',
        'Over time, it followed me into every server, conversation and project. A lot changed over the years, but the name stayed constant.',
        'Carrying it into Rynia Studios is a reminder not to abandon what I start, and to keep building patiently layer by layer. Nothing has to be perfect on day one — steady iteration is enough. What began as a small nickname search grew into an identity I carried for years, and today into the name of the studio where I build open-source tools and fast web products.',
      ],
    },
  },
  contact: {
    title: 'Let’s talk about your project.',
    body: 'Tell me what you want to build in a few sentences. I read every message myself.',
    instagram: 'Message on Instagram',
    email: 'Send an email',
  },
  copy: {
    action: 'Copy',
    done: 'Copied',
    failed: 'Copy failed',
    email: 'Copy email address',
    command: 'Copy command',
  },
  footer: { label: 'Footer links', privacy: 'Privacy', cookies: 'Cookies', terms: 'Terms of Use' },
};

export const COPY: Record<Lang, Copy> = { tr, en };
