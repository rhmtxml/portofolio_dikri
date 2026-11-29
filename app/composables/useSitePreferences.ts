export type SiteTheme = 'dark' | 'light'
export type SiteLang = 'id' | 'en'

const dictionary = {
  id: {
    navHome: 'Beranda',
    navAbout: 'Tentang',
    navSkills: 'Keahlian',
    navProjects: 'Proyek',
    navExperience: 'Pengalaman',
    navContact: 'Kontak',
    downloadCv: 'Unduh CV',
    contactMe: 'Hubungi Saya',
    exploreProjects: 'Lihat Proyek',
    aboutEyebrow: 'Tentang Saya',
    aboutTitle: 'Profil, Minat & Arah Tujuan',
    educationLabel: 'Pendidikan',
    focusLabel: 'Fokus Utama',
    interestsLabel: 'Minat',
    goalLabel: 'Cita-Cita',
    skillsEyebrow: 'Keahlian',
    skillsTitle: 'Keahlian Teknis & Pengembangan',
    allFilter: 'Semua',
    skillFrontend: 'Frontend',
    skillBackend: 'Backend',
    skillProgramming: 'Pemrograman',
    skillDatabase: 'Database',
    skillUiUx: 'Desain UI/UX',
    skillTools: 'Tools & Teknologi',
    skillLevel: 'Kemampuan',
    projectsEyebrow: 'Karya & Proyek',
    projectsTitle: 'Proyek Pilihan',
    projectSearch: 'Cari proyek atau teknologi...',
    projectDetails: 'Detail Proyek',
    closeProjectDetails: 'Tutup detail proyek',
    liveDemo: 'Demo Langsung',
    sourceCode: 'Kode Sumber',
    experienceEyebrow: 'Perjalanan',
    experienceTitle: 'Pengalaman & Sertifikat',
    experienceTab: 'Pengalaman',
    certificatesTab: 'Sertifikat & Prestasi',
    certificatesEyebrow: 'Pencapaian',
    certificatesTitle: 'Sertifikat & Prestasi',
    organizationType: 'Organisasi',
    internshipType: 'PKL',
    contactEyebrow: 'Kontak',
    contactTitle: 'Mari Terhubung',
    contactSubtitle: 'Pilih kanal sosial untuk menghubungi dan terhubung denganku.',
    nameLabel: 'Nama Lengkap',
    namePlaceholder: 'Masukkan nama kamu',
    emailLabel: 'Email',
    emailPlaceholder: 'nama@email.com',
    copyEmail: 'Salin alamat email',
    emailCopied: 'Email tersalin',
    copy: 'Salin',
    copied: 'Tersalin',
    messageLabel: 'Pesan',
    messagePlaceholder: 'Tulis pesan atau diskusi yang ingin disampaikan...',
    messageFrom: 'Pesan dari',
    fromLabel: 'Dari',
    sendMessage: 'Kirim Pesan',
    sentNotice: 'Pesan sudah disiapkan. Kamu juga bisa langsung menghubungi lewat WhatsApp atau Instagram.',
    invalidForm: 'Lengkapi nama, alamat email yang valid, dan pesan minimal 6 karakter.',
    missingContactEmail: 'Alamat email tujuan belum diatur. Silakan hubungi melalui kanal sosial.',
    draftReady: 'Draft pesan dibuka di aplikasi email. Pesan belum terkirim sampai kamu mengirimkannya.',
    clipboardFailed: 'Email tidak dapat disalin. Silakan salin alamatnya secara manual.',
    footerBuilt: 'Dibuat dengan Semangat & Dedikasi',
    switchToLight: 'Mode Terang',
    switchToDark: 'Mode Gelap',
    switchToEnglish: 'Ganti bahasa ke Inggris',
    switchToIndonesian: 'Ganti bahasa ke Indonesia',
    toggleNavigation: 'Buka atau tutup menu navigasi'
  },
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navContact: 'Contact',
    downloadCv: 'Download CV',
    contactMe: 'Contact Me',
    exploreProjects: 'View Projects',
    aboutEyebrow: 'About Me',
    aboutTitle: 'Profile, Interests & Vision',
    educationLabel: 'Education',
    focusLabel: 'Main Focus',
    interestsLabel: 'Interests',
    goalLabel: 'Goals',
    skillsEyebrow: 'Skills',
    skillsTitle: 'Technical & Development Skills',
    allFilter: 'All',
    skillFrontend: 'Frontend',
    skillBackend: 'Backend',
    skillProgramming: 'Programming',
    skillDatabase: 'Database',
    skillUiUx: 'UI/UX Design',
    skillTools: 'Tools & Technologies',
    skillLevel: 'Skill Level',
    projectsEyebrow: 'Work & Projects',
    projectsTitle: 'Featured Projects',
    projectSearch: 'Search projects or technologies...',
    projectDetails: 'Project Details',
    closeProjectDetails: 'Close project details',
    liveDemo: 'Live Demo',
    sourceCode: 'Source Code',
    experienceEyebrow: 'Journey',
    experienceTitle: 'Experience & Certificates',
    experienceTab: 'Experience',
    certificatesTab: 'Certificates & Achievements',
    certificatesEyebrow: 'Achievements',
    certificatesTitle: 'Certificates & Achievements',
    organizationType: 'Organization',
    internshipType: 'Internship',
    contactEyebrow: 'Contact',
    contactTitle: 'Get In Touch',
    contactSubtitle: 'Choose a social channel to get in touch and connect with me.',
    nameLabel: 'Full Name',
    namePlaceholder: 'Enter your name',
    emailLabel: 'Email',
    emailPlaceholder: 'name@email.com',
    copyEmail: 'Copy email address',
    emailCopied: 'Email copied',
    copy: 'Copy',
    copied: 'Copied',
    messageLabel: 'Message',
    messagePlaceholder: 'Write your message or inquiry...',
    messageFrom: 'Message from',
    fromLabel: 'From',
    sendMessage: 'Send Message',
    sentNotice: 'Message ready. You can also reach out directly via WhatsApp or Instagram.',
    invalidForm: 'Enter your name, a valid email address, and a message of at least 6 characters.',
    missingContactEmail: 'The recipient email has not been configured. Please use a social contact link.',
    draftReady: 'A draft was opened in your email app. It has not been sent until you send it there.',
    clipboardFailed: 'Could not copy the email. Please copy the address manually.',
    footerBuilt: 'Built with Passion & Dedication',
    switchToLight: 'Light Mode',
    switchToDark: 'Dark Mode',
    switchToEnglish: 'Switch language to English',
    switchToIndonesian: 'Switch language to Indonesian',
    toggleNavigation: 'Toggle navigation menu'
  }
} as const

export function useSitePreferences() {
  const theme = useState<SiteTheme>('wm-site-theme', () => 'dark')
  const lang = useState<SiteLang>('wm-site-lang', () => 'id')

  const applyThemeClass = (value: SiteTheme) => {
    if (!import.meta.client) return
    const root = document.documentElement
    root.classList.toggle('theme-light', value === 'light')
    root.classList.toggle('theme-dark', value === 'dark')
  }

  const initPreferences = () => {
    if (!import.meta.client) return
    try {
      const savedTheme = localStorage.getItem('wm_theme') as SiteTheme | null
      const savedLang = localStorage.getItem('wm_lang') as SiteLang | null
      if (savedTheme === 'dark' || savedTheme === 'light') {
        theme.value = savedTheme
      }
      if (savedLang === 'id' || savedLang === 'en') {
        lang.value = savedLang
      }
    } catch (error) {
      console.warn('Unable to load saved site preferences.', error)
    }
    applyThemeClass(theme.value)
    document.documentElement.lang = lang.value
  }

  const setTheme = (value: SiteTheme) => {
    theme.value = value
    applyThemeClass(value)
    if (import.meta.client) {
      try {
        localStorage.setItem('wm_theme', value)
      } catch (error) {
        console.warn('Unable to save the selected theme.', error)
      }
    }
  }

  const toggleTheme = () => {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  const setLang = (value: SiteLang) => {
    lang.value = value
    if (import.meta.client) {
      document.documentElement.lang = value
      try {
        localStorage.setItem('wm_lang', value)
      } catch (error) {
        console.warn('Unable to save the selected language.', error)
      }
    }
  }

  const toggleLang = () => {
    setLang(lang.value === 'id' ? 'en' : 'id')
  }

  const t = computed(() => dictionary[lang.value])

  return {
    theme,
    lang,
    t,
    initPreferences,
    setTheme,
    toggleTheme,
    setLang,
    toggleLang
  }
}
