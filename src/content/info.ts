export type Translation = {
  es: string;
  en: string;
  ja: string;
  fr: string;
};

type Project = {
  name: string;
  image: string;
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
