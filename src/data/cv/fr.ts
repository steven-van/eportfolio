import type { LocalizedCv } from './types'

export const fr = {
  experiences: {
    loreal: {
      title: 'Développeur fullstack',
      contract: 'Contrat de prestation ESN',
      period: 'depuis mars 2026',
      points: [
        'Contribué au développement et à l’évolution d’une plateforme de gestion et d’analyse de contenus multimédias (DAM) pour les équipes du groupe.',
        'Modernisé les appels API avec TanStack Query pour optimiser la gestion du cache.',
        'Conçu une interface de gestion des marques, renforçant la cohérence entre marques et assets.',
        'Renforcé le backend avec un rate limiter et harmonisé les données échangées.',
      ],
    },
    easyvista: {
      title: 'Développeur front-end',
      contract: "Contrat d'apprentissage",
      period: 'septembre 2022 – août 2025',
      points: [
        'Migré progressivement les interfaces SaaS ITSM d’AngularJS vers React et TypeScript.',
        'Développé une bibliothèque de composants réutilisables pour harmoniser les interfaces entre produits.',
        'Enrichi une bibliothèque de grilles de données sur AG Grid : tri, filtrage, pagination.',
      ],
    },
    waldata: {
      title: 'Développeur web',
      contract: 'Stage',
      period: 'juin – août 2022',
      points: [
        'Fiabilisé les indicateurs techniques d’une plateforme d’analyse boursière (TradeDCoder).',
        'Amélioré les outils graphiques d’analyse technique (affichage, sélection, déplacement de figures).',
        'Migré les pages du site de l’ancien ASP vers ASP.NET.',
        'Automatisé les parcours clés via des tests Cypress.',
      ],
    },
    beyowi: {
      title: 'Développeur web & mobile',
      contract: "Contrat d'apprentissage",
      period: 'octobre 2020 – août 2021',
      points: [
        'Réalisé un site responsive et animé pour une campagne de prévention santé, optimisé après audit de performance.',
        'Développé une plateforme de mise en relation patients/professionnels pour la campagne de vaccination 2021 (COVID Anti-Gaspi).',
        'Testé l’application santé Medicamentum sur simulateurs iOS et Android, avec signalement détaillé des anomalies.',
        'Automatisé des parcours de bout en bout, dont l’authentification, via des tests Cypress.',
      ],
    },
  },
  education: {
    efrei: {
      degree: "Diplôme d'ingénieur – Logiciels et systèmes d'information",
      tag: 'ING',
    },
    iut: {
      degree: 'DUT Informatique',
      tag: 'DUT',
    },
    bac: {
      degree: 'Baccalauréat scientifique – mention bien',
      tag: 'BAC',
    },
  },
  languages: [
    { label: 'Français', detail: 'langue maternelle' },
    { label: 'Anglais', detail: 'C1' },
    { label: 'Japonais', detail: 'N5' },
  ],
  engagement: 'Mentorat avec Article 1, association française engagée pour l’égalité des chances.',
  interests: ['Taekwondo', 'Escalade', 'Course à pied', 'Sport en salle', 'Apprentissage de langues'],
} satisfies LocalizedCv
