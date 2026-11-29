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
      id: 'cert-placeholder-1',
      title: 'Placeholder Sertifikat / Prestasi (Siap Diisi)',
      titleEn: 'Certificate / Achievement Placeholder (Ready to Fill)',
      issuer: 'Penyelenggara / Sekolah / Lembaga',
      issuerEn: 'Organizer / School / Institution',
      year: '2026',
      statusNote: 'Bagian ini siap diisi dengan sertifikat atau prestasi asli kamu.',
      statusNoteEn: 'This section is ready to be filled with your actual certificates or achievements.'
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
      id: 'project-placeholder-1',
      title: 'Placeholder Proyek (Siap Dikirim)',
      titleEn: 'Project Placeholder (Ready to Fill)',
      category: 'Web / App',
      description: 'Siap diisi dengan proyek praktik, sekolah, atau karya yang akan kamu kirimkan.',
      descriptionEn: 'Ready to be filled with school projects, practice apps, or personal works.',
      stack: ['Akan diisi'],
      stackEn: ['To be added'],
      image: '/images/project-placeholder.svg',
      liveUrl: '',
      repoUrl: 'https://github.com/rhmtxml',
      highlights: ['Menunggu data proyek dari kamu'],
      highlightsEn: ['Awaiting project details']
    }
  ] as ProjectEntry[]
}
