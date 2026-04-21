export interface SkillGroup {
  id: string
  label: string
  icon: string
  skills: string[]
  span?: 'wide' | 'tall' | 'normal'
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: '⬡',
    skills: ['React.js', 'Next.js (SSR/SSG)', 'TypeScript', 'JavaScript ES6+', 'Tailwind CSS', 'Material UI', 'CSS3'],
    span: 'wide',
  },
  {
    id: 'mobile',
    label: 'Mobile',
    icon: '◈',
    skills: ['React Native (Expo & CLI)', 'Capacitor'],
    span: 'normal',
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    icon: '◎',
    skills: ['Node.js', 'Laravel', 'PHP', 'REST APIs', 'SQL'],
    span: 'normal',
  },
  {
    id: 'realtime',
    label: 'Realtime & Cloud',
    icon: '⟁',
    skills: ['Socket.IO', 'WebSocket', 'MQTT', 'Firebase Functions', 'Supabase'],
    span: 'normal',
  },
  {
    id: 'state',
    label: 'State & Data',
    icon: '▣',
    skills: ['Redux', 'Context API', 'TanStack Query', 'React Hook Form'],
    span: 'normal',
  },
  {
    id: 'tools',
    label: 'Tools & Process',
    icon: '⊕',
    skills: ['Git', 'Agile/Scrum', 'CI/CD', 'Performance Optimization'],
    span: 'normal',
  },
  {
    id: 'ai',
    label: 'AI Tools',
    icon: '✦',
    skills: ['Claude', 'Cursor', 'Aider', 'Lovable', 'Codex'],
    span: 'wide',
  },
]
