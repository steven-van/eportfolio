export type Lang = 'fr' | 'en'

export type Experience = {
  title: string
  company: string
  contract: string
  period: string
  points: string[]
  stack: string[]
}

export type Education = { degree: string; school: string; period: string }

export type Cv = {
  profile: {
    name: string
    role: string
    email: string
    phone: string
    phoneHref: string
    linkedin: string
    github: string
  }
  currentRole: {
    title: string
    company: string
    type: string
    since: string
    status: string
    stack: string[]
  }
  experiences: Experience[]
  skills: Record<string, string[]>
  education: Education[]
  languages: { label: string; detail: string }[]
  certifications: string[]
  engagement: string
  sports: string[]
}

const fr: Cv = {
  profile: {
    name: 'Steven Van',
    role: 'Développeur fullstack',
    email: 'steven-van@outlook.fr',
    phone: '06 51 55 87 33',
    phoneHref: '+33651558733',
    linkedin: 'https://linkedin.com/in/van-steven',
    github: 'https://github.com/steven-van',
  },
  currentRole: {
    title: 'Développeur fullstack',
    company: "L'Oréal",
    type: 'Contrat de prestation ESN',
    since: 'Mars 2026',
    status: 'en cours',
    stack: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'MongoDB'],
  },
  experiences: [
    {
      title: 'Développeur fullstack',
      company: "L'Oréal",
      contract: 'Contrat de prestation ESN',
      period: 'depuis mars 2026',
      points: [
        'Contribué au développement et à l’évolution d’une plateforme de gestion et d’analyse de contenus multimédias (DAM) pour les équipes du groupe.',
        'Modernisé les appels API avec TanStack Query pour optimiser la gestion du cache.',
        'Conçu une interface de gestion des marques, renforçant la cohérence entre marques et assets.',
        'Renforcé le backend avec un rate limiter et harmonisé les données échangées.',
      ],
      stack: ['React', 'TypeScript', 'Node.js', 'Express', 'TanStack', 'Python', 'FastAPI', 'MongoDB', 'Git'],
    },
    {
      title: 'Développeur front-end',
      company: 'EasyVista',
      contract: "Contrat d'apprentissage",
      period: 'septembre 2022 – août 2025',
      points: [
        'Migré progressivement les interfaces SaaS ITSM d’AngularJS vers React et TypeScript.',
        'Développé une bibliothèque de composants réutilisables pour harmoniser les interfaces entre produits.',
        'Enrichi une bibliothèque de grilles de données sur AG Grid : tri, filtrage, pagination.',
      ],
      stack: ['React', 'TypeScript', 'JavaScript', 'AngularJS', 'PHP', 'AG Grid', 'Bootstrap', 'SCSS', 'Storybook', 'Git'],
    },
    {
      title: 'Développeur web',
      company: 'Waldata',
      contract: 'Stage',
      period: 'juin – août 2022',
      points: [
        'Fiabilisé les indicateurs techniques d’une plateforme d’analyse boursière (TradeDCoder).',
        'Amélioré les outils graphiques d’analyse technique (affichage, sélection, déplacement de figures).',
        'Migré les pages du site de l’ancien ASP vers ASP.NET.',
        'Automatisé les parcours clés via des tests Cypress.',
      ],
      stack: ['JavaScript', 'Node.js', 'HTML/CSS', 'ASP.NET', 'C#', 'Cypress'],
    },
    {
      title: 'Développeur web & mobile',
      company: 'Beyowi',
      contract: "Contrat d'apprentissage",
      period: 'octobre 2020 – août 2021',
      points: [
        'Réalisé un site responsive et animé pour une campagne de prévention santé, optimisé après audit de performance.',
        'Développé une plateforme de mise en relation patients/professionnels pour la campagne de vaccination 2021 (COVID Anti-Gaspi).',
        'Testé l’application santé Medicamentum sur simulateurs iOS et Android, avec signalement détaillé des anomalies.',
        'Automatisé des parcours de bout en bout, dont l’authentification, via des tests Cypress.',
      ],
      stack: ['Svelte', 'JavaScript', 'HTML/CSS', 'TailwindCSS', 'GSAP', 'Figma', 'Cypress'],
    },
  ],
  skills: {
    Frameworks: ['React', 'Svelte', 'Vue', 'Node.js', 'Express', 'Socket.io', 'Flask', 'FastAPI', 'TailwindCSS', 'Bootstrap', 'Cypress'],
    Langages: ['HTML/CSS', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'C#', 'Java'],
    'Outils, concepts': ['SQL', 'NoSQL', 'ORM', 'Git', 'Docker', 'UML', 'MVC', 'Scrum', 'Atomic Design', 'API REST'],
  },
  education: [
    { degree: "Diplôme d'ingénieur – Logiciels et systèmes d'information", school: 'EFREI Paris – Panthéon-Assas Université', period: '2022 – 2025' },
    { degree: 'DUT Informatique', school: 'IUT de Paris – Rives de Seine – Université Paris Cité', period: '2019 – 2021' },
    { degree: 'Baccalauréat scientifique – mention bien', school: 'Lycée Le Corbusier', period: '2016 – 2019' },
  ],
  languages: [
    { label: 'Français', detail: 'langue maternelle' },
    { label: 'Anglais', detail: 'C1' },
    { label: 'Japonais', detail: 'N5' },
  ],
  certifications: ['TOEFL-ITP 577/677', 'TOEIC 915/990'],
  engagement: 'Mentorat avec Article 1, association française engagée pour l’égalité des chances.',
  sports: ['Taekwondo', 'Escalade', 'Course à pied', 'Sport en salle'],
}

const en: Cv = {
  profile: {
    name: 'Steven Van',
    role: 'Fullstack developer',
    email: 'steven-van@outlook.fr',
    phone: '06 51 55 87 33',
    phoneHref: '+33651558733',
    linkedin: 'https://linkedin.com/in/van-steven',
    github: 'https://github.com/steven-van',
  },
  currentRole: {
    title: 'Fullstack developer',
    company: "L'Oréal",
    type: 'IT consulting contract',
    since: 'March 2026',
    status: 'ongoing',
    stack: ['React', 'TypeScript', 'Node.js', 'FastAPI', 'MongoDB'],
  },
  experiences: [
    {
      title: 'Fullstack developer',
      company: "L'Oréal",
      contract: 'IT consulting contract',
      period: 'since March 2026',
      points: [
        'Contributed to the development and evolution of a digital asset management (DAM) platform for the group’s teams to manage and analyze multimedia content.',
        'Modernized API calls with TanStack Query to optimize cache management.',
        'Designed a brand management interface, reinforcing consistency between brands and assets.',
        'Strengthened the backend with a rate limiter and standardized exchanged data.',
      ],
      stack: ['React', 'TypeScript', 'Node.js', 'Express', 'TanStack', 'Python', 'FastAPI', 'MongoDB', 'Git'],
    },
    {
      title: 'Front-end developer',
      company: 'EasyVista',
      contract: 'Apprenticeship contract',
      period: 'September 2022 – August 2025',
      points: [
        'Progressively migrated ITSM SaaS interfaces from AngularJS to React and TypeScript.',
        'Built a reusable component library to standardize interfaces across products.',
        'Extended an AG Grid-based data grid library: sorting, filtering, pagination.',
      ],
      stack: ['React', 'TypeScript', 'JavaScript', 'AngularJS', 'PHP', 'AG Grid', 'Bootstrap', 'SCSS', 'Storybook', 'Git'],
    },
    {
      title: 'Web developer',
      company: 'Waldata',
      contract: 'Internship',
      period: 'June – August 2022',
      points: [
        'Improved the reliability of technical indicators on a stock market analysis platform (TradeDCoder).',
        'Enhanced graphical technical analysis tools (display, selection, moving chart patterns).',
        'Migrated site pages from legacy ASP to ASP.NET.',
        'Automated key user flows with Cypress tests.',
      ],
      stack: ['JavaScript', 'Node.js', 'HTML/CSS', 'ASP.NET', 'C#', 'Cypress'],
    },
    {
      title: 'Web & mobile developer',
      company: 'Beyowi',
      contract: 'Apprenticeship contract',
      period: 'October 2020 – August 2021',
      points: [
        'Built a responsive, animated site for a health prevention campaign, optimized after a performance audit.',
        'Developed a patient/healthcare professional matching platform for the 2021 vaccination campaign (COVID Anti-Gaspi).',
        'Tested the Medicamentum health app on iOS and Android simulators, with detailed bug reporting.',
        'Automated end-to-end flows, including authentication, with Cypress tests.',
      ],
      stack: ['Svelte', 'JavaScript', 'HTML/CSS', 'TailwindCSS', 'GSAP', 'Figma', 'Cypress'],
    },
  ],
  skills: {
    Frameworks: ['React', 'Svelte', 'Vue', 'Node.js', 'Express', 'Socket.io', 'Flask', 'FastAPI', 'TailwindCSS', 'Bootstrap', 'Cypress'],
    Languages: ['HTML/CSS', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'C#', 'Java'],
    'Tools, concepts': ['SQL', 'NoSQL', 'ORM', 'Git', 'Docker', 'UML', 'MVC', 'Scrum', 'Atomic Design', 'REST API'],
  },
  education: [
    { degree: 'Engineering degree – Software and information systems', school: 'EFREI Paris – Panthéon-Assas Université', period: '2022 – 2025' },
    { degree: 'Computer Science degree (DUT)', school: 'IUT de Paris – Rives de Seine – Université Paris Cité', period: '2019 – 2021' },
    { degree: 'Science Baccalaureate – with honors', school: 'Lycée Le Corbusier', period: '2016 – 2019' },
  ],
  languages: [
    { label: 'French', detail: 'native language' },
    { label: 'English', detail: 'C1' },
    { label: 'Japanese', detail: 'N5' },
  ],
  certifications: ['TOEFL-ITP 577/677', 'TOEIC 915/990'],
  engagement: 'Mentoring with Article 1, a French association committed to equal opportunity.',
  sports: ['Taekwondo', 'Climbing', 'Running', 'Gym workouts'],
}

export function getCv(lang: Lang): Cv {
  return lang === 'en' ? en : fr
}
