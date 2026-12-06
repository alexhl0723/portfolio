const myper = {
  company: 'Myper Software',
  type: 'work',
  skills: ['C#', '.NET 8', 'ASP.NET Core Web API', 'Entity Framework Core', 'SQL Server', 'Angular', 'Azure'],
  current: true,
} as const;

const cibertec = {
  company: 'Instituto Cibertec',
  type: 'study',
} as const;

const upc = {
  company: 'Universidad Peruana de Ciencias Aplicadas (UPC)',
  type: 'plannedStudy',
} as const;

type TimelineItem = {
  type: 'work' | 'study' | 'plannedStudy';
  date: string;
  title: string;
  company: string;
  location?: string;
  description?: string;
  skills?: readonly string[];
  current?: boolean;
};

export const timelineData: Record<'es' | 'en' | 'fr' | 'ja', TimelineItem[]> = {
  es: [
    {
      ...myper,
      date: 'Agosto de 2024 – actualidad',
      title: 'Analista Programador',
      location: 'Lima, Perú',
      description: 'Como principal desarrollador backend de una plataforma de seguridad, salud ocupacional y medio ambiente (SSOMA), entregué 11 módulos con APIs REST e interfaces Angular. Automaticé la carga de trabajadores en SQL Server y desplegué APIs en Azure.',
    },
    {
      ...cibertec,
      date: 'Egresado',
      title: 'Computación e Informática',
      location: 'Lima, Perú',
    },
    {
      ...upc,
      date: 'Inicio previsto en 2027',
      title: 'Ingeniería de Sistemas',
    },
  ],
  en: [
    {
      ...myper,
      date: 'August 2024 – present',
      title: 'Programmer Analyst',
      location: 'Lima, Peru',
      description: 'As the primary backend developer for an occupational health, safety and environment platform, I delivered 11 modules with REST APIs and Angular interfaces. I automated employee data imports in SQL Server and deployed APIs to Azure.',
    },
    {
      ...cibertec,
      date: 'Graduated',
      title: 'Computing and Information Technology',
      location: 'Lima, Peru',
    },
    {
      ...upc,
      date: 'Expected start in 2027',
      title: 'Systems Engineering',
    },
  ],
  fr: [
    {
      ...myper,
      date: 'Août 2024 – aujourd’hui',
      title: 'Analyste-programmeur',
      location: 'Lima, Pérou',
      description: 'En tant que développeur backend principal d’une plateforme de santé et de sécurité au travail et de gestion environnementale, j’ai livré 11 modules avec des API REST et des interfaces Angular. J’ai automatisé l’import des données du personnel dans SQL Server et déployé des API sur Azure.',
    },
    {
      ...cibertec,
      date: 'Formation terminée',
      title: 'Informatique et technologies de l’information',
      location: 'Lima, Pérou',
    },
    {
      ...upc,
      date: 'Début prévu en 2027',
      title: 'Ingénierie des systèmes',
    },
  ],
  ja: [
    {
      ...myper,
      date: '2024年8月〜現在',
      title: 'プログラマーアナリスト',
      location: 'ペルー、リマ',
      description: '労働安全衛生・環境管理プラットフォームの主担当バックエンド開発者として、REST APIとAngularの画面を備えた11のモジュールを開発しました。SQL Serverへの従業員データの取り込みを自動化し、APIをAzureにデプロイしました。',
    },
    {
      ...cibertec,
      date: '卒業',
      title: 'コンピューティングと情報技術',
      location: 'ペルー、リマ',
    },
    {
      ...upc,
      date: '2027年入学予定',
      title: 'システム工学',
    },
  ],
};
