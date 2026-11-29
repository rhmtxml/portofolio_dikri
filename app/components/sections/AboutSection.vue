<template>
  <section id="about" class="wm-reveal py-16 border-t border-[#2c3b3e]/50">
    <div class="max-w-6xl mx-auto px-5">
      <div class="mb-10">
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#45d6c6]">{{ t.aboutEyebrow }}</span>
        <h2 class="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">
          {{ t.aboutTitle }}
        </h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Kartu Profil Kiri -->
        <div class="group wm-motion-card lg:col-span-4 wm-glass relative overflow-hidden rounded-3xl border border-[#2c3b3e]/60 p-5 text-center transition duration-300 hover:border-[#45d6c6]/50">
          <div
            class="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#19b9ac]/15 blur-2xl transition duration-500 group-hover:scale-125 group-hover:bg-[#45d6c6]/20"
          />

          <div class="relative mx-auto mb-4 w-36 h-36 sm:w-40 sm:h-40 rounded-full p-1 bg-gradient-to-tr from-[#19b9ac]/60 via-[#45d6c6]/40 to-[#1b2224] transition duration-300 group-hover:scale-105">
            <img
              :src="owner.avatarUrl"
              :alt="owner.fullName"
              loading="lazy"
              class="w-full h-full aspect-square object-cover rounded-full bg-[#111517]"
            />
          </div>

          <h3 class="relative text-lg font-bold text-[#f4f4f4] transition duration-300 group-hover:text-[#45d6c6]">
            {{ owner.fullName }}
          </h3>
          <p v-if="owner.classAndMajor" class="relative text-xs font-semibold text-[#45d6c6] mt-0.5">
            {{ lang === 'en' && owner.classAndMajorEn ? owner.classAndMajorEn : owner.classAndMajor }}
          </p>
          <p class="relative mt-2.5 text-sm text-[#a2aaa8] leading-relaxed text-left">
            {{ lang === 'en' && owner.bioEn ? owner.bioEn : owner.bio }}
          </p>

          <div class="relative mt-4 pt-3.5 border-t border-[#2c3b3e]/50 flex items-center justify-between text-[11px] text-[#a2aaa8]">
            <span class="inline-flex items-center gap-1.5 text-[#45d6c6] font-medium">
              <span class="h-1.5 w-1.5 rounded-full bg-[#45d6c6] animate-ping" />
              <span>{{ lang === 'en' ? 'Profile Active' : 'Profil Aktif' }}</span>
            </span>
            <span class="font-mono text-[#a2aaa8]">ID / EN</span>
          </div>
        </div>

        <!-- Grid Kartu Informasi + Strip Ringkasan -->
        <div class="lg:col-span-8 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              v-for="card in infoCards"
              :key="card.title"
              class="group wm-motion-card wm-glow-hover relative overflow-hidden rounded-2xl bg-[#111517] border border-[#2c3b3e]/70 p-5 transition duration-300 hover:border-[#45d6c6]/50"
            >
              <div
                class="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#19b9ac]/10 blur-xl transition duration-500 group-hover:scale-125 group-hover:bg-[#45d6c6]/15"
              />

              <div class="relative flex items-center justify-between mb-3">
                <div class="w-9 h-9 rounded-xl bg-[#1b2224] text-[#45d6c6] flex items-center justify-center transition duration-300 group-hover:scale-110 group-hover:bg-[#19b9ac] group-hover:text-[#050708]">
                  <component :is="card.icon" class="w-4 h-4" />
                </div>
                <span class="h-1.5 w-6 rounded-full bg-[#2c3b3e] transition-all duration-300 group-hover:w-10 group-hover:bg-[#45d6c6]" />
              </div>

              <p class="relative text-xs font-bold uppercase tracking-wider text-[#45d6c6]">{{ card.title }}</p>
              <p class="relative mt-1.5 text-sm text-[#f4f4f4] leading-relaxed">{{ card.value }}</p>
            </div>
          </div>

          <!-- Strip Penutup Beranimasi Agar Bagian Bawah Lebih Padat -->
          <div class="group wm-motion-card relative overflow-hidden rounded-2xl border border-[#2c3b3e]/60 bg-[#111517]/85 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition duration-300 hover:border-[#45d6c6]/40">
            <div class="flex items-center gap-2.5 text-xs text-[#a2aaa8]">
              <Sparkles class="w-4 h-4 text-[#45d6c6] shrink-0 transition duration-300 group-hover:rotate-12 group-hover:scale-110" />
              <span>
                {{
                  lang === 'en'
                    ? 'Continuously learning, building clean interfaces, and shipping practical projects.'
                    : 'Terus belajar, membangun antarmuka yang rapi, dan mengerjakan proyek yang bermanfaat.'
                }}
              </span>
            </div>

            <div class="flex items-end gap-1 h-3.5 shrink-0 self-end sm:self-center" aria-hidden="true">
              <span class="w-1 h-1.5 rounded-full bg-[#45d6c6]/60 transition-all duration-300 group-hover:h-3.5 group-hover:bg-[#45d6c6]" />
              <span class="w-1 h-3 rounded-full bg-[#45d6c6]/80 transition-all duration-300 delay-75 group-hover:h-2 group-hover:bg-[#45d6c6]" />
              <span class="w-1 h-2 rounded-full bg-[#45d6c6] transition-all duration-300 delay-150 group-hover:h-3.5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Award, Compass, GraduationCap, Sparkles, Target } from 'lucide-vue-next'

const props = defineProps<{
  owner: {
    fullName: string
    classAndMajor?: string
    classAndMajorEn?: string
    bio: string
    bioEn?: string
    education: string
    educationEn?: string
    focusSummary: string
    focusSummaryEn?: string
    interests: string
    interestsEn?: string
    futureGoal: string
    futureGoalEn?: string
    avatarUrl: string
  }
}>()

const { lang, t } = useSitePreferences()

const infoCards = computed(() => [
  {
    title: t.value.educationLabel,
    value: lang.value === 'en' && props.owner.educationEn ? props.owner.educationEn : props.owner.education,
    icon: GraduationCap
  },
  {
    title: t.value.focusLabel,
    value: lang.value === 'en' && props.owner.focusSummaryEn ? props.owner.focusSummaryEn : props.owner.focusSummary,
    icon: Award
  },
  {
    title: t.value.interestsLabel,
    value: lang.value === 'en' && props.owner.interestsEn ? props.owner.interestsEn : props.owner.interests,
    icon: Compass
  },
  {
    title: t.value.goalLabel,
    value: lang.value === 'en' && props.owner.futureGoalEn ? props.owner.futureGoalEn : props.owner.futureGoal,
    icon: Target
  }
])
</script>