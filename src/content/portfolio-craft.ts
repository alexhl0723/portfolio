type Case = {
  title: string;
  problem: string;
  approach: string;
  impact: string;
  steps: readonly [string, string, string];
};

type CraftText = {
  external: string; labNav: string; caseHeading: string; caseIntro: string;
  labels: readonly [string, string, string];
  cases: readonly [Case, Case];
  labTitle: string; labIntro: string; labDescription: string; repo: string;
  roomLabel: string; bed: string; desk: string; windowLabel: string;
  blocked: string; clear: string; blockedNote: string; clearNote: string;
  channels: string; code: string; profile: string;
};

export const craftText: Record<'es'|'en'|'fr'|'ja', CraftText> = {
  es: {
    external: 'abre en una pestaña nueva', labNav: 'Laboratorio', channels: 'Perfiles y contacto', code: 'Código y proyectos', profile: 'Perfil profesional',
    caseHeading: 'Cómo resolví dos problemas en producción',
    caseIntro: 'Dos casos de Myper Software: uno de datos y otro de flujos que necesitan dejar evidencia.',
    labels: ['El problema', 'Lo que hice', 'El resultado'],
    cases: [
      {
        title: 'Sincronizar padrones sin duplicar trabajadores',
        problem: 'Cargar y depurar por mano los padrones de distintas empresas podía tomar horas. Cada actualización debía conservar las relaciones de los registros existentes.',
        approach: 'Usé tablas temporales y parámetros de tabla (TVP) para procesar los cambios por lotes. Validé los registros antes de sincronizar el padrón en SQL Server.',
        impact: 'Hasta 7.000 trabajadores por padrón. De horas a segundos, sin duplicados en la sincronización.',
        steps: ['Recibir el padrón', 'Validar y depurar', 'Sincronizar cambios'],
      },
      {
        title: 'Firmas y trazabilidad para permisos de alto riesgo',
        problem: 'Los permisos de trabajo de alto riesgo (PETAR) necesitan dejar claro quién revisó y firmó en cada etapa.',
        approach: 'Amplié el flujo con revisiones y firmas por etapas. La evidencia se puede consultar en actas PDF y reportes Excel para auditoría.',
        impact: 'Flujo desplegado para seis empresas, con un historial de aprobación consultable.',
        steps: ['Revisar el permiso', 'Firmar por etapas', 'Exportar la evidencia'],
      },
    ],
    labTitle: 'KovaSpace: un cuarto que sí puedes usar',
    labIntro: 'Un proyecto que hice para Deskathon. Parte de fotos, medidas y presupuesto para proponer un rediseño, un plano y una lista de compras.',
    labDescription: 'Este ejemplo de Lima mide 2,80 × 3,40 m y tiene un presupuesto de S/ 1.400. Cambia la posición del escritorio y mira qué pasa con el giro de la puerta.',
    repo: 'Ver el repositorio de KovaSpace', roomLabel: 'Plano interactivo del dormitorio', bed: 'Cama', desk: 'Escritorio', windowLabel: 'Ventana',
    blocked: 'Giro bloqueado', clear: 'Paso libre',
    blockedNote: 'El escritorio invade el giro de la puerta de 85 cm.',
    clearNote: 'Al mover el escritorio junto a la ventana, la puerta tiene espacio para abrir.',
  },
  en: {
    external: 'opens in a new tab', labNav: 'Lab', channels: 'Profiles and contact', code: 'Code and projects', profile: 'Professional profile',
    caseHeading: 'How I solved two production problems',
    caseIntro: 'Two cases from Myper Software: one about data, the other about workflows with an audit trail.',
    labels: ['The problem', 'What I built', 'The outcome'],
    cases: [
      {
        title: 'Sync employee rosters without duplicates',
        problem: 'Loading and cleaning rosters for different companies by hand could take hours. Updates also had to preserve relationships between existing records.',
        approach: 'I used staging tables and table-valued parameters to process changes in batches, validating records before syncing them in SQL Server.',
        impact: 'Up to 7,000 workers per roster. Down from hours to seconds, without duplicates in the sync.',
        steps: ['Intake roster', 'Validate and clean', 'Sync changes'],
      },
      {
        title: 'Signatures and audit trails for high-risk permits',
        problem: 'High-risk work permits (PETAR) need a clear record of who reviewed and signed at each stage.',
        approach: 'I expanded the workflow with staged reviews and signatures. Teams can access the evidence in PDF records and Excel reports.',
        impact: 'Rolled out to six companies, with an approval history teams can review.',
        steps: ['Review permit', 'Sign in stages', 'Export evidence'],
      },
    ],
    labTitle: 'KovaSpace: a room you can actually use',
    labIntro: 'A project I built for Deskathon. It uses photos, dimensions, and a budget to propose a redesign, a floor plan, and a shopping list.',
    labDescription: 'This example room in Lima measures 2.80 × 3.40 m and has a S/ 1,400 budget. Move the desk and see what happens to the door swing.',
    repo: 'View the KovaSpace repository', roomLabel: 'Interactive bedroom floor plan', bed: 'Bed', desk: 'Desk', windowLabel: 'Window',
    blocked: 'Door blocked', clear: 'Clear swing',
    blockedNote: 'The desk cuts into the swing of the 85 cm door.',
    clearNote: 'Moving the desk near the window gives the door space to open.',
  },
  fr: {
    external: 'ouvre un nouvel onglet', labNav: 'Laboratoire', channels: 'Profils et contact', code: 'Code et projets', profile: 'Profil professionnel',
    caseHeading: 'Deux problèmes résolus en production',
    caseIntro: 'Deux cas chez Myper Software : l’un sur les données, l’autre sur la traçabilité des validations.',
    labels: ['Le problème', 'Ma solution', 'Le résultat'],
    cases: [
      {
        title: 'Synchroniser les registres sans doublons',
        problem: 'Importer et nettoyer manuellement les registres prenait parfois des heures. Il fallait préserver les relations entre les enregistrements existants.',
        approach: 'J’ai traité les modifications par lots avec des tables temporaires et des paramètres de type table, en validant les données avant la synchronisation SQL Server.',
        impact: 'Jusqu’à 7 000 personnes par registre. De plusieurs heures à quelques secondes, sans doublons.',
        steps: ['Importer le registre', 'Valider et nettoyer', 'Synchroniser'],
      },
      {
        title: 'Signatures et traçabilité des permis à haut risque',
        problem: 'Pour les permis de travail à haut risque (PETAR), il faut savoir qui a vérifié et signé à chaque étape.',
        approach: 'J’ai ajouté la validation et les signatures par étape. Les équipes peuvent retrouver les preuves dans les documents PDF et les rapports Excel.',
        impact: 'Déployé chez six entreprises, avec un historique des validations consultable.',
        steps: ['Vérifier le permis', 'Signer par étape', 'Exporter les preuves'],
      },
    ],
    labTitle: 'KovaSpace : une pièce vraiment utilisable',
    labIntro: 'Un projet créé pour le Deskathon. Des photos, des mesures et un budget permettent de proposer un aménagement, un plan et une liste d’achats.',
    labDescription: 'Cette chambre de Lima mesure 2,80 × 3,40 m pour un budget de S/ 1 400. Déplacez le bureau pour observer le débattement de la porte.',
    repo: 'Voir le dépôt de KovaSpace', roomLabel: 'Plan interactif de la chambre', bed: 'Lit', desk: 'Bureau', windowLabel: 'Fenêtre',
    blocked: 'Porte bloquée', clear: 'Passage libre',
    blockedNote: 'Le bureau empiète sur le débattement de la porte de 85 cm.',
    clearNote: 'Près de la fenêtre, le bureau laisse la porte s’ouvrir.',
  },
  ja: {
    external: '新しいタブで開きます', labNav: 'ラボ', channels: 'プロフィールと連絡先', code: 'コードと制作物', profile: '職務プロフィール',
    caseHeading: '本番で解決した2つの課題',
    caseIntro: 'Myper Software で取り組んだ、データ処理と監査に関する事例です。',
    labels: ['課題', '実装', '成果'],
    cases: [
      {
        title: '重複なしで従業員台帳を同期',
        problem: '台帳を手作業で取り込み、整える作業には数時間かかることがありました。既存レコードの関係も維持する必要がありました。',
        approach: '一時テーブルとテーブル値パラメーターを使い、変更を一括処理。SQL Server で同期する前にデータを検証しました。',
        impact: '台帳あたり最大7,000人分を処理。手作業で数時間かかる処理を、重複なしで数秒に短縮しました。',
        steps: ['台帳を受け付ける', '検証・整形する', '変更を同期する'],
      },
      {
        title: '高リスク作業許可の署名と監査記録',
        problem: '高リスク作業許可（PETAR）では、各段階で誰が確認し、署名したのかを追跡する必要があります。',
        approach: '段階別のレビューと署名を追加し、記録を PDF や Excel で確認できるようにしました。',
        impact: '6社に展開し、承認履歴を確認できるようにしました。',
        steps: ['許可を確認する', '段階ごとに署名する', '記録を出力する'],
      },
    ],
    labTitle: 'KovaSpace：使いやすい部屋に',
    labIntro: 'Deskathon 向けの作品です。写真、寸法、予算から、模様替えの提案、間取り図、買い物リストを作ります。',
    labDescription: 'リマのサンプル寝室は 2.80 × 3.40 m、予算は S/ 1,400 です。机を動かして、ドアの開き方を確認できます。',
    repo: 'KovaSpace のリポジトリを見る', roomLabel: '操作できる寝室の間取り図', bed: 'ベッド', desk: '机', windowLabel: '窓',
    blocked: 'ドアが開かない', clear: '開閉できる',
    blockedNote: '机が幅85 cmのドアの開閉範囲に入っています。',
    clearNote: '机を窓側に移すと、ドアを開けるスペースが確保できます。',
  },
};
