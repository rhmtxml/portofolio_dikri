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
          class="wm-motion-card wm-glow-hover rounded-2xl bg-[#111517] border border-[#2c3b3e]/70 overflow-hidden flex flex-col justify-between"
        >
          <div>
            <div class="aspect-video overflow-hidden bg-[#1b2224]/40">
              <img
                :src="project.image"
                :alt="localizedTitle(project)"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>
            <div class="p-5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#45d6c6]">{{ project.category }}</span>
              <h3 class="mt-1 text-lg font-bold text-[#f4f4f4]">{{ localizedTitle(project) }}</h3>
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
              @click="activeProject = project; playSoftChime(640)"
              class="text-[#45d6c6] hover:underline cursor-pointer"
            >
              {{ t.projectDetails }}
            </button>

            <div class="flex items-center gap-3">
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

      <div
        v-if="activeProject"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="activeProject = null"
      >
        <div class="w-full max-w-xl rounded-3xl bg-[#111517] border border-[#45d6c6]/35 p-6 space-y-4">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="text-xs font-bold text-[#45d6c6]">{{ activeProject.category }}</span>
              <h3 class="text-2xl font-extrabold text-[#f4f4f4]">{{ localizedTitle(activeProject) }}</h3>
            </div>
            <button
              type="button"
              @click="activeProject = null"
              class="p-2 rounded-xl bg-[#1b2224] text-[#f4f4f4] hover:text-[#45d6c6] cursor-pointer"
              :aria-label="t.closeProjectDetails"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <img
            :src="activeProject.image"
            :alt="localizedTitle(activeProject)"
            class="w-full h-48 object-cover rounded-2xl bg-[#050708]"
          />
          <p class="text-sm text-[#f4f4f4] leading-relaxed">{{ localizedDescription(activeProject) }}</p>

          <ul v-if="localizedHighlights(activeProject).length" class="space-y-1.5 text-xs text-[#a2aaa8] list-disc list-inside">
            <li v-for="(hl, idx) in localizedHighlights(activeProject)" :key="idx">{{ hl }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ExternalLink, GitBranch, Search, X } from 'lucide-vue-next'
import type { ProjectEntry } from '~/data/portfolioData'

const props = defineProps<{
  projects: ProjectEntry[]
}>()

const { playSoftChime } = useWildMotion()
const { lang, t } = useSitePreferences()
const query = ref('')
const selectedCategory = ref('all')
const activeProject = ref<ProjectEntry | null>(null)

const projectCategories = computed(() => {
  const unique = Array.from(new Set(props.projects.map((p) => p.category)))
  return ['all', ...unique]
})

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
</script>
