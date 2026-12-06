export type Translation = {
  es: string;
  en: string;
  ja: string;
  fr: string;
};

type Project = {
  name: string;
  image: string;
  iconCover?: boolean;
  github?: string;
  preview?: string;
  technologies: string[];
  description: Translation;
};

export const projectsData: Project[] = [
  {
    name: "Ztrix Labs",
    image: "/ztrix-labs.webp",
    preview: "https://ztrixlabs.com/",
    technologies: ["Next.js", "React", "TypeScript", "Playwright"],
    description: {
      es: "Sitio bilingüe para presentar servicios de diseño web y software a medida, mostrar proyectos y recibir consultas.",
      en: "Bilingual website for promoting web design and custom software services, showcasing projects and receiving inquiries.",
      ja: "ウェブデザインとカスタムソフトウェア開発のサービスや制作事例を紹介し、問い合わせを受け付ける二言語サイト。",
      fr: "Site bilingue qui présente des services de conception web et de développement sur mesure, ainsi que des réalisations et un formulaire de contact."
    }
  },
  {
    name: "Audio Transcriber",
    image: "/audio-transcriber.png",
    preview: "https://translate.alexhl.me/",
    technologies: ["Next.js", "Express", "OpenAI", "Supabase"],
    description: {
      es: "Aplicación para subir o grabar audio, transcribirlo y traducirlo. Incluye historial por usuario y recargas con Mercado Pago.",
      en: "Web app for uploading or recording audio, transcribing it, and translating it. It includes a per-user history and Mercado Pago top-ups.",
      ja: "音声のアップロードや録音から文字起こしと翻訳ができるアプリ。ユーザーごとの履歴とMercado Pagoによるチャージに対応しています。",
      fr: "Application pour importer ou enregistrer un audio, le transcrire et le traduire. Elle propose un historique par utilisateur et des recharges via Mercado Pago."
    }
  },
  {
    name: "Luvia",
    image: "/luvia.webp",
    preview: "https://ztrixlabs.com/proyectos/luvia",
    technologies: ["Next.js", "Python", "FastAPI", "PostgreSQL"],
    description: {
      es: "SaaS de reservas para salones de belleza. Cada salón publica su catálogo y gestiona su agenda. La ficha muestra un salón de demostración.",
      en: "Booking SaaS for beauty salons. Each salon can publish its catalog and manage its schedule. The project page shows a demo salon.",
      ja: "美容サロン向けの予約SaaS。各店舗がメニューを公開し、予約を管理できます。紹介ページではデモ用のサロンを掲載しています。",
      fr: "SaaS de réservation pour les salons de beauté. Chaque salon peut publier son catalogue et gérer son agenda. La fiche présente un salon de démonstration."
    }
  },
  {
    name: "Shalom API",
    image: "/shalom-api.webp",
    preview: "https://ztrixlabs.com/proyectos/shalom-api",
    technologies: ["Node.js", "TypeScript", "Next.js", "API REST"],
    description: {
      es: "Integración logística para cotizar envíos, consultar agencias, generar rótulos y recibir novedades de seguimiento mediante webhooks.",
      en: "Shipping integration for getting quotes, finding agencies, generating labels, and receiving tracking updates via webhooks.",
      ja: "配送見積もり、営業所の検索、配送ラベルの生成、Webhookによる追跡通知に対応する物流連携サービス。",
      fr: "Intégration logistique pour obtenir des devis, trouver des agences, générer des étiquettes et recevoir les mises à jour du suivi par webhooks."
    }
  },
  {
    name: "Mar a la vista",
    image: "/mar-a-la-vista.webp",
    preview: "https://mar.ztrixlabs.com/",
    technologies: ["Next.js", "React", "TypeScript"],
    description: {
      es: "Visor del mar peruano que reúne mapas oficiales de oleaje y temperatura, con filtros por zona y fecha y contexto sobre El Niño.",
      en: "A viewer for Peru’s coastal waters with official wave and temperature maps, area and date filters, and context on El Niño.",
      ja: "ペルー沿岸の公式な波浪・海水温マップを地域と日付で確認できるビューア。エルニーニョの解説も掲載しています。",
      fr: "Visualiseur des eaux côtières péruviennes. Il rassemble des cartes officielles de houle et de température, filtrables par zone et par date, et explique le phénomène El Niño."
    }
  },
  {
    name: "Kova",
    image: "/kova.webp",
    preview: "https://ztrixlabs.com/proyectos/kova",
    technologies: ["Next.js", "TypeScript", "Supabase"],
    description: {
      es: "Plataforma de tiendas peruanas en desarrollo. Reúne catálogo, variantes e inventario y registra el pedido antes de abrir WhatsApp.",
      en: "An e-commerce platform in development for Peruvian stores. It brings together catalog, variants, and inventory and saves the order before opening WhatsApp.",
      ja: "ペルーの店舗向けに開発中のECプラットフォーム。商品カタログ、バリエーション、在庫を管理し、WhatsAppを開く前に注文を記録します。",
      fr: "Plateforme e-commerce en cours de développement pour les boutiques péruviennes. Elle réunit catalogue, variantes et stock, et enregistre la commande avant d’ouvrir WhatsApp."
    }
  },
  {
    name: "CobroAlerta",
    image: "/skills/android.svg",
    iconCover: true,
    preview: "https://ztrixlabs.com/proyectos/cobroalerta",
    technologies: ["Kotlin", "Jetpack Compose", "Android", "Telegram"],
    description: {
      es: "App Android que anuncia por voz las notificaciones de cobro y ayuda a consultar movimientos y preparar el cierre de caja.",
      en: "Android app that reads payment notifications aloud and helps users review transactions and prepare to close the register.",
      ja: "入金通知を音声で読み上げ、取引の確認やレジ締めをサポートするAndroidアプリ。",
      fr: "Application Android qui annonce les notifications de paiement à voix haute et facilite la consultation des mouvements et la clôture de caisse."
    }
  },
  {
    name: "Plataforma de bodas",
    image: "/plataforma-bodas.webp",
    preview: "https://ztrixlabs.com/proyectos/invitaciones",
    technologies: ["Next.js", "React", "Supabase"],
    description: {
      es: "Plataforma de invitaciones de boda con diseños personalizables, pases familiares, confirmaciones por invitado y un panel para organizar el evento.",
      en: "Wedding invitation platform with custom designs, household passes, per-guest RSVPs, and an event management dashboard.",
      ja: "デザインを選べる結婚式の招待プラットフォーム。家族ごとの招待リンク、ゲスト別の出欠確認、イベント管理画面を備えています。",
      fr: "Plateforme d’invitations de mariage avec modèles personnalisables, invitations par famille, confirmation par invité et tableau de bord pour les organisateurs."
    }
  },
  {
    name: "Homologa",
    image: "/skills/fastapi.svg",
    iconCover: true,
    preview: "https://ztrixlabs.com/proyectos/homologa",
    technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
    description: {
      es: "Plataforma en desarrollo para organizar requisitos y evidencias de contratistas, revisar documentos y consultar la habilitación por sede.",
      en: "A platform in development for organizing contractor requirements and evidence, reviewing documents, and checking clearance by site.",
      ja: "業者の要件や証拠書類を整理し、書類の審査と拠点ごとの入場資格確認を行う開発中のプラットフォーム。",
      fr: "Plateforme en cours de développement pour organiser les exigences et justificatifs des prestataires, examiner les documents et vérifier les habilitations par site."
    }
  },
  {
    name: "Nautica Plus",
    image: "/reservaRes.webp",
    github: "https://github.com/alexhl0723/ReservaRestaurante",
    technologies: ["Java", "JavaScript", "Tailwind CSS", "MySQL"],
    description: {
      es: "Aplicación web para registrar y gestionar reservas de restaurante.",
      en: "Web application for booking and managing restaurant reservations.",
      ja: "レストランの予約を登録・管理するウェブアプリ。",
      fr: "Application web pour effectuer et gérer des réservations de restaurant."
    }
  }
];
