export interface EducationItem {
  id: string
  degree: string
  institution: string
  location: string
  period: string
}

export const education: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Application',
    institution: 'Grace Valley College of Arts and Science',
    location: 'Malappuram, KL',
    period: '2017 – 2020',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary, Computer Science',
    institution: 'IKTHSS Cherukulamba',
    location: 'Malappuram, KL',
    period: '2015 – 2017',
  },
]
