<template>
  <section id="projects" class="wm-reveal py-16 border-t border-[#2c3b3e]/50">
    <div class="max-w-6xl mx-auto px-5">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div>
          <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#45d6c6]">{{ t.projectsEyebrow }}</span>
          <h2 class="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">
            {{ t.projectsTitle }}
          </h2>
        </div>

        <div class="flex flex-col sm:flex-row gap-3">
          <div class="relative">
            <Search class="w-4 h-4 text-[#a2aaa8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              v-model="query"
              type="search"
              :placeholder="t.projectSearch"
              class="w-full sm:w-56 pl-9 pr-3 py-2 rounded-xl bg-[#111517] border border-[#2c3b3e] text-xs text-[#f4f4f4] placeholder-[#a2aaa8] focus:outline-none focus:border-[#45d6c6]"
            />
          </div>

          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="cat in projectCategories"
              :key="cat"
              type="button"
              @click="selectedCategory = cat; playSoftChime(560)"
              class="px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer"
              :class="
                selectedCategory === cat
                  ? 'bg-[#19b9ac] text-[#050708]'
                  : 'bg-[#111517] border border-[#2c3b3e] text-[#a2aaa8] hover:text-[#f4f4f4]'
              "
            >
              {{ cat === 'all' ? t.allFilter : cat }}
            </button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <article
          v-for="project in filteredProjects"
          :key="project.id"
          @click="openProjectDetail(project)"
          role="button"
          tabindex="0"
          @keydown.enter.prevent="openProjectDetail(project)"
          @keydown.space.prevent="openProjectDetail(project)"
          class="group wm-motion-card wm-project-card wm-glow-hover cursor-pointer rounded-2xl bg-[#111517] border border-[#2c3b3e]/70 hover:border-[#45d6c6]/60 overflow-hidden flex flex-col justify-between transition focus:outline-none focus:ring-2 focus:ring-[#45d6c6]/60"
        >
          <div>
            <div class="relative aspect-video overflow-hidden bg-[#1b2224]/40">
              <img
                :src="getProjectImage(project)"
                :alt="localizedTitle(project)"
                loading="lazy"
                class="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050708]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end justify-end p-3">
                <span class="inline-flex items-center gap-1 rounded-lg bg-[#19b9ac] px-2.5 py-1 text-[11px] font-bold text-[#050708]">
                  <Eye class="w-3.5 h-3.5" />
                  <span>{{ t.projectDetails }}</span>
                </span>
              </div>
            </div>

            <div class="p-5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#45d6c6]">{{ project.category }}</span>
              <h3 class="mt-1 text-lg font-bold text-[#f4f4f4] group-hover:text-[#45d6c6] transition">
                {{ localizedTitle(project) }}
              </h3>
              <p class="mt-2 text-sm text-[#a2aaa8] line-clamp-3">{{ localizedDescription(project) }}</p>

              <div class="mt-4 flex flex-wrap gap-1.5">
                <span
                  v-for="tech in localizedStack(project)"
                  :key="tech"
                  class="text-[11px] px-2.5 py-0.5 rounded-md bg-[#050708] border border-[#2c3b3e] text-[#f4f4f4]"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>

          <div class="px-5 pb-5 pt-3 border-t border-[#2c3b3e]/40 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <button
              type="button"
              @click.stop="openProjectDetail(project)"
              class="inline-flex items-center gap-1.5 text-[#45d6c6] hover:underline cursor-pointer"
            >
              <Eye class="w-3.5 h-3.5" />
              <span>{{ t.projectDetails }}</span>
            </button>

            <div class="flex items-center gap-3" @click.stop>
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-[#f4f4f4] hover:text-[#45d6c6]"
              >
                <span>{{ t.liveDemo }}</span>
                <ExternalLink class="w-3.5 h-3.5" />
              </a>
              <a
                v-if="project.repoUrl"
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-[#a2aaa8] hover:text-[#45d6c6]"
              >
                <GitBranch class="w-3.5 h-3.5" />
                <span>{{ t.sourceCode }}</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>

    <!-- Modal Detail Proyek -->
    <Teleport to="body">
      <div
        v-if="activeProject"
        data-lenis-prevent
        @wheel.stop
        @touchmove.stop
        class="fixed inset-0 z-50 bg-[#050708]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto overscroll-contain"
        @click.self="closeProjectDetail"
      >
        <div
          data-lenis-prevent
          class="w-full max-w-2xl rounded-3xl bg-[#111517] border border-[#45d6c6]/40 shadow-2xl overflow-hidden my-auto"
        >
          <!-- Header Modal -->
          <div class="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#2c3b3e]/70">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#45d6c6]">
                {{ activeProject.category }}
              </span>
              <h3 class="mt-0.5 text-xl sm:text-2xl font-extrabold text-[#f4f4f4]">
                {{ localizedTitle(activeProject) }}
              </h3>
            </div>
            <button
              type="button"
              @click="closeProjectDetail"
              class="p-2 rounded-xl bg-[#1b2224] text-[#f4f4f4] hover:bg-[#19b9ac] hover:text-[#050708] transition cursor-pointer shrink-0"
              :aria-label="t.closeProjectDetails"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- Isi Detail Proyek -->
          <div
            data-lenis-prevent
            class="p-6 space-y-5 max-h-[75vh] overflow-y-auto overscroll-contain"
          >
            <div class="overflow-hidden rounded-2xl border border-[#2c3b3e]/70 bg-[#050708]">
              <img
                :src="getProjectImage(activeProject)"
                :alt="localizedTitle(activeProject)"
                class="w-full max-h-72 object-cover"
              />
            </div>

            <!-- Deskripsi Lengkap -->
            <div class="space-y-1.5">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[#45d6c6]">
                {{ lang === 'en' ? 'Overview' : 'Deskripsi Proyek' }}
              </h4>
              <p class="text-sm text-[#f4f4f4]/95 leading-relaxed">
                {{ localizedDescription(activeProject) }}
              </p>
            </div>

            <!-- Fitur Utama / Highlights -->
            <div v-if="localizedHighlights(activeProject).length" class="space-y-2">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[#45d6c6]">
                {{ lang === 'en' ? 'Key Features & Highlights' : 'Fitur Utama' }}
              </h4>
              <ul class="space-y-2 text-xs sm:text-sm text-[#a2aaa8]">
                <li
                  v-for="(hl, idx) in localizedHighlights(activeProject)"
                  :key="idx"
                  class="flex items-start gap-2"
                >
                  <CheckCircle2 class="w-4 h-4 text-[#45d6c6] shrink-0 mt-0.5" />
                  <span>{{ hl }}</span>
                </li>
              </ul>
            </div>

            <!-- Tech Stack -->
            <div v-if="localizedStack(activeProject).length" class="space-y-2">
              <h4 class="text-xs font-bold uppercase tracking-wider text-[#45d6c6]">
                {{ lang === 'en' ? 'Technologies Used' : 'Teknologi yang Digunakan' }}
              </h4>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in localizedStack(activeProject)"
                  :key="tech"
                  class="text-xs font-medium px-3 py-1 rounded-lg bg-[#050708] border border-[#2c3b3e] text-[#f4f4f4]"
                >
                  {{ tech }}
                </span>
              </div>
            </div>

            <!-- Tombol Aksi di Bawah Modal -->
            <div class="pt-4 border-t border-[#2c3b3e]/60 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap items-center gap-3 text-xs font-semibold">
                <a
                  v-if="activeProject.liveUrl"
                  :href="activeProject.liveUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#19b9ac] text-[#050708] font-bold hover:bg-[#45d6c6] transition"
                >
                  <span>{{ t.liveDemo }}</span>
                  <ExternalLink class="w-3.5 h-3.5" />
                </a>
                <a
                  v-if="activeProject.repoUrl"
                  :href="activeProject.repoUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1b2224] border border-[#2c3b3e] text-[#f4f4f4] hover:border-[#45d6c6] hover:text-[#45d6c6] transition"
                >
                  <GitBranch class="w-3.5 h-3.5" />
                  <span>{{ t.sourceCode }}</span>
                </a>
              </div>

              <button
                type="button"
                @click="closeProjectDetail"
                class="px-4 py-2.5 rounded-xl bg-[#1b2224] text-xs font-bold text-[#a2aaa8] hover:text-[#f4f4f4] transition cursor-pointer ml-auto"
              >
                {{ lang === 'en' ? 'Close' : 'Tutup' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { animate } from 'motion'
import { CheckCircle2, ExternalLink, Eye, GitBranch, Search, X } from 'lucide-vue-next'
import type { ProjectEntry } from '~/data/portfolioData'

const props = defineProps<{
  projects: ProjectEntry[]
}>()

const { playSoftChime } = useWildMotion()
const { lang, t } = useSitePreferences()
const query = ref('')
const selectedCategory = ref('all')
const activeProject = ref<ProjectEntry | null>(null)
const initializedProjectCards = new WeakSet<HTMLElement>()
const projectMotionCleanup = new Map<HTMLElement, () => void>()

const setPageScrollLocked = (locked: boolean) => {
  if (typeof document === 'undefined') return
  const overflowValue = locked ? 'hidden' : ''
  document.body.style.overflow = overflowValue
  document.documentElement.style.overflow = overflowValue
  document.body.style.touchAction = locked ? 'none' : ''
}

watch(activeProject, (current) => {
  setPageScrollLocked(Boolean(current))
})

const openProjectDetail = (project: ProjectEntry) => {
  activeProject.value = project
  playSoftChime(640)
}

const closeProjectDetail = () => {
  activeProject.value = null
}

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && activeProject.value) {
    closeProjectDetail()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  document.querySelectorAll<HTMLElement>('#projects .wm-project-card').forEach((card) => {
    initializedProjectCards.add(card)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  projectMotionCleanup.forEach((cleanup) => cleanup())
  projectMotionCleanup.clear()
  setPageScrollLocked(false)
})

const projectCategories = computed(() => {
  const unique = Array.from(new Set(props.projects.map((p) => p.category)))
  return ['all', ...unique]
})

const getProjectImage = (project: ProjectEntry) => {
  if (project.image) return project.image
  if (project.id === 'tasty-food') return '/images/tasty-food.jpg'
  return '/images/project-placeholder.svg'
}

const localizedDescription = (project: ProjectEntry) =>
  lang.value === 'en' && project.descriptionEn ? project.descriptionEn : project.description

const localizedTitle = (project: ProjectEntry) =>
  lang.value === 'en' && project.titleEn ? project.titleEn : project.title

const localizedStack = (project: ProjectEntry) =>
  lang.value === 'en' && project.stackEn ? project.stackEn : project.stack

const localizedHighlights = (project: ProjectEntry) =>
  lang.value === 'en' && project.highlightsEn ? project.highlightsEn : project.highlights

const filteredProjects = computed(() => {
  const q = query.value.trim().toLowerCase()
  return props.projects.filter((p) => {
    const matchCat = selectedCategory.value === 'all' || p.category === selectedCategory.value
    const matchQuery =
      !q ||
      [
        p.title,
        p.titleEn ?? '',
        p.category,
        p.description,
        p.descriptionEn ?? '',
        ...p.stack,
        ...(p.stackEn ?? [])
      ].some((value) => value.toLowerCase().includes(q))
    return matchCat && matchQuery
  })
})

watch(
  filteredProjects,
  () => {
    if (typeof window === 'undefined') return

    projectMotionCleanup.forEach((cleanup, card) => {
      if (!card.isConnected) {
        cleanup()
        projectMotionCleanup.delete(card)
      }
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    document.querySelectorAll<HTMLElement>('#projects .wm-project-card').forEach((card, index) => {
      if (initializedProjectCards.has(card)) return
      initializedProjectCards.add(card)
      card.dataset.wmMotionManaged = 'true'

      let entranceAnimation: ReturnType<typeof animate> | undefined
      let hoverAnimation: ReturnType<typeof animate> | undefined
      entranceAnimation = animate(
        card,
        { opacity: [0, 1], filter: ['blur(6px)', 'blur(0px)'] },
        { duration: 0.58, delay: Math.min(index % 4, 3) * 0.06, ease: [0.22, 1, 0.36, 1] }
      )

      const onPointerEnter = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return
        hoverAnimation?.stop()
        hoverAnimation = animate(
          card,
          { boxShadow: '0 20px 42px -14px rgba(25, 185, 172, 0.42)', filter: 'saturate(1.08)' },
          { duration: 0.22, ease: 'easeOut' }
        )
      }
      const onPointerLeave = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return
        hoverAnimation?.stop()
        hoverAnimation = animate(
          card,
          { boxShadow: '0 0px 0px rgba(25, 185, 172, 0)', filter: 'saturate(1)' },
          { duration: 0.22, ease: 'easeOut' }
        )
      }

      card.addEventListener('pointerenter', onPointerEnter)
      card.addEventListener('pointerleave', onPointerLeave)
      projectMotionCleanup.set(card, () => {
        entranceAnimation?.stop()
        hoverAnimation?.stop()
        card.removeEventListener('pointerenter', onPointerEnter)
        card.removeEventListener('pointerleave', onPointerLeave)
      })
    })
  },
  { flush: 'post' }
)
</script>