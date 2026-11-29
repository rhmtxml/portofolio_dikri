<template>
  <header
    class="sticky top-0 z-40 wm-navbar transition-all duration-300"
    :class="{ 'wm-navbar--scrolled': scrolled }"
  >
    <div
      class="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300"
      :class="scrolled ? 'h-14' : 'h-16'"
    >
      <!-- Navigasi Desktop -->
      <nav class="hidden lg:flex items-center gap-1 text-sm font-medium">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="wm-nav-link relative rounded-full px-3 py-2 whitespace-nowrap"
          :class="{ 'is-active': activeSection === item.id }"
          :aria-current="activeSection === item.id ? 'location' : undefined"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- Kontrol tema dan bahasa -->
      <div class="ml-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          @click="changeLanguage"
          :aria-label="lang === 'id' ? t.switchToEnglish : t.switchToIndonesian"
          class="wm-navbar-control px-2.5 py-1.5 rounded-xl wm-surface text-xs font-bold wm-text-main"
        >
          {{ lang === 'id' ? 'EN' : 'ID' }}
        </button>

        <div
          class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl wm-surface wm-text-main text-[11px] font-mono font-semibold tabular-nums"
          :aria-label="lang === 'id' ? 'Waktu Bandung, WIB' : 'Bandung local time, WIB'"
        >
          <Clock class="w-3.5 h-3.5 wm-accent-text" aria-hidden="true" />
          <time :datetime="clockDateTime || undefined">{{ localTime || '--:--:--' }}</time>
          <span class="text-[9px] text-[#a2aaa8]">WIB</span>
        </div>

        <button
          type="button"
          @click="changeTheme"
          :aria-label="theme === 'dark' ? t.switchToLight : t.switchToDark"
          class="wm-navbar-control p-2 rounded-xl wm-surface wm-text-main"
        >
          <Transition name="wm-theme-icon" mode="out-in">
            <Sun v-if="theme === 'dark'" key="sun" class="w-4 h-4 wm-accent-text" />
            <Moon v-else key="moon" class="w-4 h-4 wm-accent-text" />
          </Transition>
        </button>
      </div>
    </div>

  </header>

  <nav
    class="wm-mobile-tabs lg:hidden"
    :aria-label="lang === 'id' ? 'Navigasi utama' : 'Main navigation'"
  >
    <a
      v-for="item in navItems"
      :key="item.id"
      :href="`#${item.id}`"
      class="wm-mobile-tab"
      :class="{ 'is-active': activeSection === item.id }"
      :aria-current="activeSection === item.id ? 'location' : undefined"
    >
      <component :is="item.icon" class="h-5 w-5 shrink-0" aria-hidden="true" />
      <span class="wm-mobile-tab__label">
        {{ item.mobileLabel }}
      </span>
    </a>
  </nav>
</template>

<script setup lang="ts">
import {
  BriefcaseBusiness,
  Clock,
  FolderKanban,
  House,
  Mail,
  Moon,
  Sun,
  UserRound,
  Wrench
} from 'lucide-vue-next'

const { theme, lang, t, toggleTheme, toggleLang } = useSitePreferences()
const localTime = ref('')
const clockDateTime = ref('')
const clockFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23'
})

const navItems = computed(() => [
  { id: 'home', label: t.value.navHome, mobileLabel: t.value.navHome, icon: House },
  { id: 'about', label: t.value.navAbout, mobileLabel: t.value.navAbout, icon: UserRound },
  { id: 'skills', label: t.value.navSkills, mobileLabel: lang.value === 'id' ? 'Skill' : 'Skills', icon: Wrench },
  { id: 'projects', label: t.value.navProjects, mobileLabel: t.value.navProjects, icon: FolderKanban },
  { id: 'experience', label: t.value.navExperience, mobileLabel: lang.value === 'id' ? 'Riwayat' : 'Career', icon: BriefcaseBusiness },
  { id: 'contact', label: t.value.navContact, mobileLabel: t.value.navContact, icon: Mail }
])

const scrolled = ref(false)
const activeSection = ref('home')
let scrollFrame = 0
let clockInterval: ReturnType<typeof setInterval> | undefined
let languageAnimationTimeout: ReturnType<typeof setTimeout> | undefined
let themeAnimationTimeout: ReturnType<typeof setTimeout> | undefined

const updateLocalTime = () => {
  const now = new Date()
  localTime.value = clockFormatter.format(now)
  clockDateTime.value = now.toISOString()
}

const changeLanguage = () => {
  toggleLang()
  if (!import.meta.client) return

  const root = document.documentElement
  root.classList.remove('wm-language-changing')
  if (languageAnimationTimeout) clearTimeout(languageAnimationTimeout)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  window.requestAnimationFrame(() => {
    root.classList.add('wm-language-changing')
  })
  languageAnimationTimeout = setTimeout(() => {
    root.classList.remove('wm-language-changing')
    languageAnimationTimeout = undefined
  }, 520)
}

const changeTheme = (event: MouseEvent) => {
  if (!import.meta.client) {
    toggleTheme()
    return
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    toggleTheme()
    return
  }

  const root = document.documentElement
  const target = event.currentTarget
  const bounds = target instanceof HTMLElement ? target.getBoundingClientRect() : undefined
  const hasPointerPosition = event.clientX !== 0 || event.clientY !== 0
  const originX = hasPointerPosition ? event.clientX : (bounds?.left ?? 0) + (bounds?.width ?? 0) / 2
  const originY = hasPointerPosition ? event.clientY : (bounds?.top ?? 0) + (bounds?.height ?? 0) / 2

  if (themeAnimationTimeout) clearTimeout(themeAnimationTimeout)
  root.classList.remove('wm-theme-changing')
  root.style.setProperty('--wm-theme-x', `${originX}px`)
  root.style.setProperty('--wm-theme-y', `${originY}px`)
  void root.offsetWidth
  root.classList.add('wm-theme-changing')
  toggleTheme()

  themeAnimationTimeout = setTimeout(() => {
    root.classList.remove('wm-theme-changing')
    root.style.removeProperty('--wm-theme-x')
    root.style.removeProperty('--wm-theme-y')
    themeAnimationTimeout = undefined
  }, 720)
}

const updateScrollState = () => {
  scrolled.value = window.scrollY > 16
  const activationLine = window.innerHeight * 0.36
  let currentSection = 'home'

  for (const item of navItems.value) {
    const section = document.getElementById(item.id)
    if (section && section.getBoundingClientRect().top <= activationLine) {
      currentSection = item.id
    }
  }

  activeSection.value = currentSection
}

const scheduleScrollUpdate = () => {
  if (scrollFrame) return
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0
    updateScrollState()
  })
}

onMounted(() => {
  updateLocalTime()
  clockInterval = setInterval(updateLocalTime, 1000)
  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true })
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true })
  updateScrollState()
})

onBeforeUnmount(() => {
  if (clockInterval) clearInterval(clockInterval)
  window.removeEventListener('scroll', scheduleScrollUpdate)
  window.removeEventListener('resize', scheduleScrollUpdate)
  if (scrollFrame) window.cancelAnimationFrame(scrollFrame)
  if (languageAnimationTimeout) clearTimeout(languageAnimationTimeout)
  if (themeAnimationTimeout) clearTimeout(themeAnimationTimeout)
  if (import.meta.client) {
    document.documentElement.classList.remove('wm-language-changing')
    document.documentElement.classList.remove('wm-theme-changing')
    document.documentElement.style.removeProperty('--wm-theme-x')
    document.documentElement.style.removeProperty('--wm-theme-y')
  }
})
</script>
