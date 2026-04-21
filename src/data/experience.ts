export interface ExperienceItem {
  id: string
  company: string
  role: string
  location: string
  period: string
  start: string
  end: string
  current: boolean
  highlights: string[]
  award?: string
}

export const experience: ExperienceItem[] = [
  {
    id: 'codevantage',
    company: 'CodeVantage',
    role: 'React.js & Next.js Developer',
    location: 'Coimbatore, TN',
    period: 'Jun 2025 – Jan 2026',
    start: 'Jun 2025',
    end: 'Jan 2026',
    current: false,
    highlights: [
      'Built Focuzed.io, a cross-platform productivity app with health data integration',
      'Reduced technical debt by ~40% via modular architecture refactor',
      'Optimized load times with lazy loading, code splitting, and TanStack Query',
      'Maintained CI/CD pipelines and 99%+ uptime across production deployments',
    ],
  },
  {
    id: 'qnlsoftwares',
    company: 'QNLSOFTWARES',
    role: 'React.js & React Native Developer',
    location: 'Ernakulam, KL',
    period: 'Oct 2024 – May 2025',
    start: 'Oct 2024',
    end: 'May 2025',
    current: false,
    highlights: [
      'Built CabsDriver real-time fleet management with Socket.IO + MQTT live GPS tracking',
      'Shipped Tabora Table restaurant reservation system on React Native',
      'Delivered across 4 concurrent client projects using Agile/Scrum methodology',
      'Authored shared component library reducing cross-project duplication by 60%',
    ],
  },
  {
    id: 'aventus',
    company: 'Aventus Informatics',
    role: 'React.js Developer',
    location: 'Koratty, Thrissur',
    period: 'Oct 2023 – Aug 2024',
    start: 'Oct 2023',
    end: 'Aug 2024',
    current: false,
    highlights: [
      'Built healthcare platforms XTRACT and REVARC with complex multi-step form workflows',
      'Created reusable UI component libraries with Tailwind CSS and Material UI',
      'Enforced type-safe development with TypeScript and React Hook Form validation',
      'Collaborated closely with clinical teams to meet compliance requirements',
    ],
  },
  {
    id: 'howincloud',
    company: 'HowinCloud',
    role: 'Team Lead / Software Developer',
    location: 'Malappuram, KL',
    period: 'Dec 2020 – Sep 2023',
    start: 'Dec 2020',
    end: 'Sep 2023',
    current: false,
    highlights: [
      'Led a team of 5, shipping 6+ production projects including Hadia.in, eSIM, and AMPF',
      'Promoted from Intern → Developer → Team Lead in under 2 years',
      'Won the Best Leader Award (2022) for engineering excellence and team development',
      'Mentored junior developers via structured code reviews and pair programming sessions',
    ],
    award: 'Best Leader Award 2022',
  },
]
