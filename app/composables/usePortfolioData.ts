export interface ProjectItem {
  id: string
  title: string
  category: 'Web' | 'Mobile' | 'API & System'
  summary: string
  stack: string[]
  highlight: string
  demoUrl?: string
  repoUrl?: string
}

export interface SkillGroup {
  title: string
  subtitle: string
  items: string[]
}

export const usePortfolioData = () => {
  const profile = {
    brandName: 'FIELD & TRACK',
    roleTag: 'Full-Stack & Mobile Builder • Sport & Nature Enthusiast',
    headline: 'Membangun aplikasi yang presisi, tangguh, dan tumbuh berkelanjutan.',
    subheadline:
      'Saya merancang antarmuka responsif dan sistem yang rapi dengan disiplin latihan rutin serta ketelitian mengamati pola alam—dari ritme gerak hingga ekosistem flora dan fauna.',
    highlights: [
      { label: 'Disiplin Latihan', value: 'Konsisten & Terukur' },
      { label: 'Observasi Alam', value: 'Flora & Fauna' },
      { label: 'Fokus Build', value: 'Web & Mobile Apps' }
    ],
    aboutParagraphs: [
      'Bagi saya, menulis kode dan berolahraga punya pola yang mirip: butuh pemanasan yang tepat, teknik yang bersih, dan konsistensi jangka panjang daripada sekadar terburu-buru.',
      'Di luar layar, saya menikmati waktu berolahraga untuk menjaga stamina dan fokus, sekaligus tertarik mempelajari keunikan flora dan fauna yang mengingatkan saya pada pentingnya keseimbangan dan adaptasi.'
    ]
  }

  const skillGroups: SkillGroup[] = [
    {
      title: 'Frontend & Mobile UI',
      subtitle: 'Antarmuka responsif, rapi, dan nyaman dipakai',
      items: ['Nuxt / Vue', 'Tailwind CSS', 'Flutter', 'Responsive Design']
    },
    {
      title: 'Backend & Data',
      subtitle: 'Struktur logika, API, dan pengelolaan data',
      items: ['Laravel / PHP', 'REST API', 'MySQL', 'Authentication']
    },
    {
      title: 'Workflow & Tools',
      subtitle: 'Pengujian, kolaborasi, dan produktivitas',
      items: ['Git & GitHub', 'Postman', 'VS Code', 'UI Polish']
    }
  ]

  const projects: ProjectItem[] = [
    {
      id: 'proj-1',
      title: 'Proyek Aplikasi Web 01',
      category: 'Web',
      summary:
        'Aplikasi web dengan navigasi responsif, alur pengguna yang jelas, serta pengelolaan data terstruktur.',
      stack: ['Nuxt', 'Tailwind CSS', 'REST API'],
      highlight: 'Fokus UX & performa cepat',
      repoUrl: 'https://github.com'
    },
    {
      id: 'proj-2',
      title: 'Proyek Aplikasi Mobile 02',
      category: 'Mobile',
      summary:
        'Aplikasi mobile yang menampilkan data dinamis, penyaringan cepat, dan tata letak yang nyaman di layar ponsel.',
      stack: ['Flutter', 'API Integration', 'State Management'],
      highlight: 'Alur interaktif & catatan personal',
      repoUrl: 'https://github.com'
    },
    {
      id: 'proj-3',
      title: 'Layanan Backend & Relasi Data 03',
      category: 'API & System',
      summary:
        'Perancangan endpoint API, validasi data, dan relasi basis data yang teruji untuk kebutuhan multi-entitas.',
      stack: ['PHP / Laravel', 'MySQL', 'Postman'],
      highlight: 'Struktur data bersih & terukur',
      repoUrl: 'https://github.com'
    }
  ]

  return {
    profile,
    skillGroups,
    projects
  }
}