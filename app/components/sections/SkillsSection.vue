<template>
  <section id="skills" class="wm-reveal py-16 border-t border-[#2c3b3e]/50">
    <div class="max-w-6xl mx-auto px-5">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#45d6c6]">{{ t.skillsEyebrow }}</span>
          <h2 class="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">
            {{ t.skillsTitle }}
          </h2>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="selectedCat = cat; playSoftChime(550)"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer active:scale-95"
            :class="
              selectedCat === cat
                ? 'bg-[#19b9ac] text-[#050708]'
                : 'bg-[#111517] border border-[#2c3b3e] text-[#a2aaa8] hover:border-[#45d6c6]/50 hover:text-[#f4f4f4]'
            "
          >
            {{ categoryLabel(cat) }}
          </button>
        </div>
      </div>

      <!-- Bar Ringkasan Stack & Jumlah Skill -->
      <div class="mb-8 rounded-2xl bg-[#111517]/90 border border-[#2c3b3e]/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#a2aaa8]">
        <div class="flex items-center gap-2">
          <span class="h-2 w-2 rounded-full bg-[#45d6c6] animate-ping" />
          <span>
            {{
              lang === 'en'
                ? `Showing ${filteredSkills.length} of ${skills.length} core skills`
                : `Menampilkan ${filteredSkills.length} dari ${skills.length} keahlian utama`
            }}
          </span>
        </div>

        <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#45d6c6]">
          <span>Frontend: 3</span>
          <span class="text-[#2c3b3e]">•</span>
          <span>Backend: 2</span>
          <span class="text-[#2c3b3e]">•</span>
          <span>Database: 1</span>
          <span class="text-[#2c3b3e]">•</span>
          <span>Tools: 3</span>
        </div>
      </div>

      <!-- Grid Skill -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="skill in filteredSkills"
          :key="`${skill.category}-${skill.name}`"
          class="group wm-motion-card wm-glow-hover relative overflow-hidden rounded-2xl bg-[#111517] border border-[#2c3b3e]/70 p-5 transition duration-300 hover:border-[#45d6c6]/50"
        >
          <div
            class="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#19b9ac]/10 blur-2xl transition duration-500 group-hover:scale-125 group-hover:bg-[#45d6c6]/20"
          />

          <div class="relative flex items-center justify-between gap-2">
            <h3 class="text-base font-bold text-[#f4f4f4] transition duration-300 group-hover:text-[#45d6c6]">
              {{ lang === 'en' && skill.nameEn ? skill.nameEn : skill.name }}
            </h3>
            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#1b2224] text-[#45d6c6] shrink-0">
              {{ categoryLabel(skill.category) }}
            </span>
          </div>

          <p v-if="skill.note || skill.noteEn" class="relative mt-2.5 text-xs leading-relaxed text-[#a2aaa8]">
            {{ lang === 'en' && skill.noteEn ? skill.noteEn : skill.note }}
          </p>

          <div class="relative mt-4 pt-2.5 border-t border-[#2c3b3e]/40 flex items-center justify-between text-[11px] text-[#a2aaa8]">
            <span>{{ lang === 'en' ? 'Active Stack' : 'Stack Aktif' }}</span>
            <span class="h-1.5 w-6 rounded-full bg-[#2c3b3e] transition-all duration-300 group-hover:w-10 group-hover:bg-[#45d6c6]" />
          </div>
        </div>
      </div>

      <!-- Strip Penutup Agar Bagian Bawah Lebih Padat -->
      <div class="group wm-motion-card mt-6 rounded-2xl bg-[#111517]/80 border border-[#2c3b3e]/60 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition duration-300 hover:border-[#45d6c6]/40">
        <p class="text-xs text-[#a2aaa8]">
          {{
            lang === 'en'
              ? 'Focused on clean UI with Vue/Nuxt/Tailwind and reliable PHP backend & Git workflow.'
              : 'Fokus pada antarmuka bersih dengan Vue/Nuxt/Tailwind serta alur backend PHP dan Git yang rapi.'
          }}
        </p>
        <div class="flex items-end gap-1 h-3.5 shrink-0 self-end sm:self-center" aria-hidden="true">
          <span class="w-1 h-1.5 rounded-full bg-[#45d6c6]/60 transition-all duration-300 group-hover:h-3.5 group-hover:bg-[#45d6c6]" />
          <span class="w-1 h-3 rounded-full bg-[#45d6c6]/80 transition-all duration-300 delay-75 group-hover:h-2 group-hover:bg-[#45d6c6]" />
          <span class="w-1 h-2 rounded-full bg-[#45d6c6] transition-all duration-300 delay-150 group-hover:h-3.5" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { SkillEntry } from '~/data/portfolioData'

const props = defineProps<{
  skills: SkillEntry[]
}>()

const { playSoftChime } = useWildMotion()
const { lang, t } = useSitePreferences()
const categories = computed(() => ['all', ...new Set(props.skills.map((skill) => skill.category))])
const selectedCat = ref('all')

const filteredSkills = computed(() => {
  if (selectedCat.value === 'all') return props.skills
  return props.skills.filter((s) => s.category === selectedCat.value)
})

const categoryLabel = (category: string) => {
  const labels: Record<string, string> = {
    all: t.value.allFilter,
    'Frontend Development': t.value.skillFrontend,
    'Backend Development': t.value.skillBackend,
    Programming: t.value.skillProgramming,
    Database: t.value.skillDatabase,
    'UI/UX Design': t.value.skillUiUx,
    'Tools & Technologies': t.value.skillTools
  }
  return labels[category] ?? category
}
</script>