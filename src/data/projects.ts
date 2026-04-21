export type ProjectCategory = 'Web' | 'Mobile' | 'Realtime'

export interface Project {
  id: string
  title: string
  description: string
  stack: string[]
  category: ProjectCategory[]
  featured?: boolean
  gradient: string
  liveUrl?: string
  githubUrl?: string
}

export const projects: Project[] = [
  {
    id: 'focuzed',
    title: 'Focuzed.io',
    description:
      'Cross-platform productivity app integrating mobile health data to visualize energy peaks in a dynamic calendar view. Shipped from initial concept to App Store with full CI/CD.',
    stack: ['Next.js', 'TypeScript', 'Capacitor', 'Firebase Functions'],
    category: ['Web', 'Mobile'],
    featured: true,
    gradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
  },
  {
    id: 'cabsdriver',
    title: 'CabsDriver',
    description:
      'Real-time fleet management platform with live GPS tracking across concurrent trips. Sub-second location updates via Socket.IO + MQTT message broker.',
    stack: ['React.js', 'Socket.IO', 'MQTT'],
    category: ['Realtime'],
    featured: true,
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
  },
  {
    id: 'tabora',
    title: 'Tabora Table',
    description:
      'Restaurant reservation platform supporting individual and group bookings with real-time table availability across multiple venues.',
    stack: ['React Native', 'React.js'],
    category: ['Mobile'],
    gradient: 'from-emerald-500/15 via-teal-500/10 to-transparent',
  },
  {
    id: 'almuqtadir',
    title: 'Al Muqtadir',
    description:
      'Jewellery inventory and appointment booking system with granular role-based access control for staff, managers, and owners.',
    stack: ['React.js'],
    category: ['Web'],
    gradient: 'from-yellow-500/15 via-amber-500/10 to-transparent',
  },
  {
    id: 'xtract-revarc',
    title: 'XTRACT & REVARC',
    description:
      'Dual healthcare platforms with complex multi-step form workflows, dynamic field validation, and clinical data management built type-safe end to end.',
    stack: ['React.js', 'TypeScript', 'React Hook Form'],
    category: ['Web'],
    gradient: 'from-violet-500/15 via-purple-500/10 to-transparent',
  },
  {
    id: 'qafnet',
    title: 'Qafnet',
    description:
      'Full-featured e-commerce platform with SSR product pages, cart management, and payment integration serving customers across the GCC region.',
    stack: ['React.js', 'Next.js'],
    category: ['Web'],
    gradient: 'from-sky-500/15 via-blue-500/10 to-transparent',
  },
  {
    id: 'hadia',
    title: 'Hadia.in',
    description:
      'E-commerce platform bridging a Laravel backend with a React storefront — featuring product search, wishlists, and order management.',
    stack: ['React.js', 'Laravel'],
    category: ['Web'],
    gradient: 'from-rose-500/15 via-pink-500/10 to-transparent',
  },
  {
    id: 'esim',
    title: 'eSIM',
    description:
      'Mobile app for discovering, purchasing, and activating eSIM profiles globally. Smooth onboarding flow with carrier configuration.',
    stack: ['React Native'],
    category: ['Mobile'],
    gradient: 'from-indigo-500/15 via-blue-500/10 to-transparent',
  },
  {
    id: 'business-apps',
    title: 'Nithish Associates & AMPF',
    description:
      'Business web applications — corporate site with CMS integration and a financial platform with document management and reporting dashboards.',
    stack: ['React.js', 'Laravel'],
    category: ['Web'],
    gradient: 'from-slate-500/15 via-gray-500/10 to-transparent',
  },
  {
    id: 'ecommerce-suite',
    title: 'E-commerce Suite',
    description:
      'Five production storefronts: Eatiko, Kulue.in, TawseelTalabat, SupplyKerala, and Grosav — built on a shared React component architecture adapted per brand.',
    stack: ['React.js', 'Next.js', 'Laravel'],
    category: ['Web'],
    gradient: 'from-fuchsia-500/15 via-pink-500/10 to-transparent',
  },
]
