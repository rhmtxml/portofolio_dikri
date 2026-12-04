export interface SkillEntry {
  name: string
  nameEn?: string
  category:
    | 'Frontend Development'
    | 'Backend Development'
    | 'Programming'
    | 'Database'
    | 'UI/UX Design'
    | 'Tools & Technologies'
  levelPercent?: number
  note?: string
  noteEn?: string
}

export interface ProjectEntry {
  id: string
  title: string
  titleEn?: string
  category: string
  description: string
  descriptionEn?: string
  stack: string[]
  stackEn?: string[]
  image: string
  liveUrl?: string
  repoUrl?: string
  highlights: string[]
  highlightsEn?: string[]
}

export interface ExperienceEntry {
  id: string
  role: string
  roleEn?: string
  organization: string
  period: string
  periodEn?: string
  type: 'PKL' | 'Organisasi'
  description: string
  descriptionEn?: string
}

export interface CertificateEntry {
  id: string
  title: string
  titleEn?: string
  issuer: string
  issuerEn?: string
  year: string
  statusNote: string
  statusNoteEn?: string
  image?: string
  credentialId?: string
  description?: string
  descriptionEn?: string
}

export interface NatureSpecimen {
  id: string
  image: string
  name: string
  group: 'Flora' | 'Fauna'
  subCategory: string
  caption: string
  notes: string
}

export interface SportActivity {
  id: string
  image: string
  name: string
  category: string
  summary: string
  gallery: string[]
  experienceNote: string
  achievementNote?: string
}

export interface SportMilestone {
  title: string
  period: string
  detail: string
}

export const portfolioData = {
  brand: {
    mark: 'WILD MOTION',
    tagline: 'WILD MOTION — WHERE NATURE MEETS PERFORMANCE',
    taglineEn: 'WILD MOTION — WHERE NATURE MEETS PERFORMANCE',
    heroPill: 'PASSION • PERFORMANCE • NATURE'
  },
  owner: {
    name: 'Dikri Nur Rohmat',
    fullName: 'Dikri Nur Rohmat',
    classAndMajor: 'Kelas XII RPL 1 • SMK Assalaam Bandung',
    classAndMajorEn: 'Grade XII Software Engineering (RPL) 1 • SMK Assalaam Bandung',
    roles: [
      'Creative Developer & Nature Enthusiast',
      'Athletic Mind & Future Founder',
      'Sport, Flora, Fauna & Nature Explorer'
    ],
    rolesEn: [
      'Creative Developer & Nature Enthusiast',
      'Athletic Mind & Future Founder',
      'Sport, Flora, Fauna & Nature Explorer'
    ],
    bio: 'Siswa kelas XII RPL 1 di SMK Assalaam Bandung dengan minat menjadi atlet di bidang olahraga, serta ketertarikan pada pengembangan aplikasi, game, dan alam.',
    bioEn:
      'Grade XII Software Engineering student at SMK Assalaam Bandung with an interest in becoming an athlete, a goal to build his own company, and a passion for app development, games, and nature.',
    education: 'SMP Bina Negara 2 Baleendah — SMK Assalaam Bandung (XII RPL 1)',
    educationEn: 'SMP Bina Negara 2 Baleendah — SMK Assalaam Bandung (Grade XII RPL)',
    focusSummary: 'Rekayasa Perangkat Lunak',
    focusSummaryEn: 'Software Engineering',
    interests: 'Berolahraga, minat menjadi atlet, eksplorasi game, serta alam',
    interestsEn: 'Sports, athletic ambition, game exploration, and nature',
    futureGoal: 'Berkarya sebagai atlet di bidang olahraga dan membangun perusahaan sendiri',
    futureGoalEn: 'Compete as an athlete in sports and build my own company',
    avatarUrl: '/images/dikri.jpg',
    heroAvatarUrl: '/images/dikri-cutout.png',
    cvUrl: ''
  },
  contact: {
    email: '',
    instagram: 'https://www.instagram.com/__rhm4txml/',
    instagramHandle: '__rhm4txml',
    github: 'https://github.com/rhmtxml',
    whatsapp: 'https://wa.me/6282295374903',
    whatsappNumber: '082295374903'
  },
  experiences: [
    {
      id: 'pkl-cyberlabs',
      role: 'Full-Stack Developer (PKL)',
      roleEn: 'Full-Stack Developer (Internship)',
      organization: 'CyberLabs',
      period: '3 Bulan',
      periodEn: '3 Months',
      type: 'PKL',
      description: 'Menjalani Praktik Kerja Lapangan (PKL) selama 3 bulan di CyberLabs dengan peran sebagai full-stack.',
      descriptionEn: 'Completed a 3-month internship (PKL) at CyberLabs working as a full-stack developer.'
    },
    {
      id: 'osis-smp',
      role: 'Ketua OSIS',
      roleEn: 'Student Council President (OSIS)',
      organization: 'SMP Bina Negara 2 Baleendah',
      period: 'Masa Jabatan SMP',
      periodEn: 'Junior High School Term',
      type: 'Organisasi',
      description: 'Mengemban tanggung jawab sebagai Ketua OSIS di SMP Bina Negara 2 Baleendah.',
      descriptionEn: 'Served as Student Council President (Ketua OSIS) at SMP Bina Negara 2 Baleendah.'
    }
  ] as ExperienceEntry[],
  certificates: [
    {
      id: 'cert-cyberlabs-pkl-2026',
      title: 'Sertifikat Penyelesaian PKL — CyberLabs',
      titleEn: 'Certificate of Completion — CyberLabs',
      issuer: 'PT. Laskar Teknologi Mulia (CyberLabs)',
      issuerEn: 'PT. Laskar Teknologi Mulia (CyberLabs)',
      year: '30th June 2026',
      credentialId: '1101/S-CYBERLABS/VI/2026',
      image: '/images/sertifikat-cyberlabs.jpg',
      statusNote: 'Diberikan kepada Dikri Nur Rohmat • Periode PKL: 02 April 2026 – 30 Juni 2026',
      statusNoteEn: 'Presented to Dikri Nur Rohmat • Internship Period: 02nd April 2026 until 30th June 2026',
      description:
        'Penghargaan atas keberhasilan menjalankan praktik kerja lapangan (PKL) di PT. Laskar Teknologi Mulia (CyberLabs) antara 02 April 2026 hingga 30 Juni 2026.',
      descriptionEn:
        'In appreciation for successful work as an intern at PT. Laskar Teknologi Mulia (CyberLabs), conducted between 02nd April 2026 until 30th June 2026.'
    }
  ] as CertificateEntry[],
  skills: [
    // Frontend Development (3)
    {
      name: 'Vue.js',
      nameEn: 'Vue.js',
      category: 'Frontend Development',
      note: 'Membangun antarmuka komponen reaktif, state, dan alur halaman web.',
      noteEn: 'Building reactive UI components, state logic, and interactive web views.'
    },
    {
      name: 'Nuxt.js',
      nameEn: 'Nuxt.js',
      category: 'Frontend Development',
      note: 'Pengembangan aplikasi web modern berbasis Vue dengan routing & struktur terorganisir.',
      noteEn: 'Developing modern Vue-based web apps with clean routing and structure.'
    },
    {
      name: 'Tailwind CSS',
      nameEn: 'Tailwind CSS',
      category: 'Frontend Development',
      note: 'Styling responsif, layout grid, dan konsistensi komponen antarmuka.',
      noteEn: 'Responsive styling, grid layouts, and consistent UI components.'
    },

    // Backend Development (2)
    {
      name: 'PHP',
      nameEn: 'PHP',
      category: 'Backend Development',
      note: 'Pengembangan logika server, pengolahan data, dan integrasi sistem backend.',
      noteEn: 'Server-side logic, data processing, and backend system integration.'
    },
    {
      name: 'Laravel',
      nameEn: 'Laravel',
      category: 'Backend Development',
      note: 'Membangun REST API, autentikasi, routing, dan aplikasi web full-stack terstruktur.',
      noteEn: 'Building structured full-stack web apps, REST APIs, routing, and authentication.'
    },

    // Database (1)
    {
      name: 'MySQL',
      nameEn: 'MySQL',
      category: 'Database',
      note: 'Perancangan relasi tabel, query data, dan pengelolaan basis data aplikasi.',
      noteEn: 'Relational schema design, querying, and application database management.'
    },

    // Tools & Technologies (3)
    {
      name: 'Git',
      nameEn: 'Git',
      category: 'Tools & Technologies',
      note: 'Version control, manajemen commit, dan pelacakan perubahan kode.',
      noteEn: 'Version control, commit management, and code change tracking.'
    },
    {
      name: 'GitHub',
      nameEn: 'GitHub',
      category: 'Tools & Technologies',
      note: 'Penyimpanan repositori, riwayat proyek, dan kolaborasi kode.',
      noteEn: 'Repository hosting, project history, and code collaboration.'
    },
    {
      name: 'VS Code',
      nameEn: 'VS Code',
      category: 'Tools & Technologies',
      note: 'Editor utama untuk menulis, men-debug, dan merapikan kode proyek.',
      noteEn: 'Primary code editor for writing, debugging, and organizing projects.'
    }
  ] as SkillEntry[],
  projects: [
    {
      id: 'tasty-food',
      title: 'Tasty Food — Healthy Food Web App',
      titleEn: 'Tasty Food — Healthy Food Web App',
      category: 'Web App',
      description:
        'Aplikasi web bertema makanan sehat (Healthy Tasty Food) yang dilengkapi halaman Home, Tentang, Berita, Galeri, Kontak, serta autentikasi Login dan navigasi responsif.',
      descriptionEn:
        'Healthy food web application featuring Home, About, News, Gallery, Contact pages, login authentication, and responsive navigation.',
      stack: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
      stackEn: ['Laravel', 'PHP', 'MySQL', 'Tailwind CSS'],
      image: '/images/tasty-food.jpg',
      liveUrl: '',
      repoUrl: 'https://github.com/rhmtxml/tasty_food',
      highlights: [
        'Halaman landing sehat dengan navigasi Home, Tentang, Berita, Galeri, dan Kontak',
        'Fitur autentikasi Login serta tata letak responsif untuk desktop dan mobile',
        'Repositori kode lengkap di GitHub (rhmtxml/tasty_food)'
      ],
      highlightsEn: [
        'Healthy landing page with Home, About, News, Gallery, and Contact sections',
        'Login authentication flow and responsive layout across desktop and mobile',
        'Full source code available on GitHub (rhmtxml/tasty_food)'
      ]
    }
  ] as ProjectEntry[],
}
