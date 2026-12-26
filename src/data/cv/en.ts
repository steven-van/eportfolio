import type { LocalizedCv } from './types'

export const en = {
  experiences: {
    loreal: {
      title: 'Fullstack developer',
      contract: 'IT consulting contract',
      period: 'since March 2026',
      points: [
        'Contributed to the development and evolution of a digital asset management (DAM) platform for the group’s teams to manage and analyze multimedia content.',
        'Modernized API calls with TanStack Query to optimize cache management.',
        'Designed a brand management interface, reinforcing consistency between brands and assets.',
        'Strengthened the backend with a rate limiter and standardized exchanged data.',
      ],
    },
    easyvista: {
      title: 'Front-end developer',
      contract: 'Apprenticeship contract',
      period: 'September 2022 – August 2025',
      points: [
        'Progressively migrated ITSM SaaS interfaces from AngularJS to React and TypeScript.',
        'Built a reusable component library to standardize interfaces across products.',
        'Extended an AG Grid-based data grid library: sorting, filtering, pagination.',
      ],
    },
    waldata: {
      title: 'Web developer',
      contract: 'Internship',
      period: 'June – August 2022',
      points: [
        'Improved the reliability of technical indicators on a stock market analysis platform (TradeDCoder).',
        'Enhanced graphical technical analysis tools (display, selection, moving chart patterns).',
        'Migrated site pages from legacy ASP to ASP.NET.',
        'Automated key user flows with Cypress tests.',
      ],
    },
    beyowi: {
      title: 'Web & mobile developer',
      contract: 'Apprenticeship contract',
      period: 'October 2020 – August 2021',
      points: [
        'Built a responsive, animated site for a health prevention campaign, optimized after a performance audit.',
        'Developed a patient/healthcare professional matching platform for the 2021 vaccination campaign (COVID Anti-Gaspi).',
        'Tested the Medicamentum health app on iOS and Android simulators, with detailed bug reporting.',
        'Automated end-to-end flows, including authentication, with Cypress tests.',
      ],
    },
  },
  education: {
    efrei: {
      degree: 'Engineering degree – Software and information systems',
      tag: 'ENG',
    },
    iut: {
      degree: 'Computer Science degree (DUT)',
      tag: 'DUT',
    },
    bac: {
      degree: 'Science Baccalaureate – with honors',
      tag: 'BAC',
    },
  },
  languages: {
    french: { label: 'French', level: 'native language' },
    english: { label: 'English', level: 'C1' },
    japanese: { label: 'Japanese', level: 'N5' },
  },
  interests: {
    taekwondo: 'Taekwondo',
    climbing: 'Climbing',
    running: 'Running',
    gym: 'Gym workouts',
    languages: 'Language learning',
  },
} satisfies LocalizedCv
