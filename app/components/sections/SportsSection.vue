<template>
  <section id="hobbies" class="wm-reveal py-16 border-t border-[#2c3b3e]/50">
    <div class="max-w-6xl mx-auto px-5">
      <div class="mb-10">
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#45d6c6]">Sports Zone — My Passion</span>
        <h2 class="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">
          Disiplin Gerak &amp; Performa Fisik
        </h2>
        <p class="mt-2 text-sm text-[#a2aaa8] max-w-2xl">
          Klik kartu olahraga untuk melihat detail latihan, galeri aktivitas, dan catatan pengalaman.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <button
          v-for="sport in sports"
          :key="sport.id"
          type="button"
          @click="selectedSport = sport; playSoftChime(587)"
          class="wm-glow-hover text-left rounded-2xl bg-[#111517] border border-[#2c3b3e]/70 overflow-hidden group cursor-pointer"
        >
          <div class="aspect-video overflow-hidden bg-[#1b2224]/40">
            <img
              :src="sport.image"
              :alt="sport.name"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div class="p-5">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-lg font-bold text-[#f4f4f4] group-hover:text-[#45d6c6] transition">{{ sport.name }}</h3>
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#1b2224] text-[#45d6c6]">
                {{ sport.category }}
              </span>
            </div>
            <p class="mt-2 text-sm text-[#a2aaa8] line-clamp-2">{{ sport.summary }}</p>
          </div>
        </button>
      </div>

      <div class="mt-12 rounded-3xl bg-[#111517] border border-[#2c3b3e]/70 p-6 sm:p-8">
        <h3 class="text-lg font-bold text-[#f4f4f4] mb-6">Timeline Perjalanan Olahraga</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div
            v-for="step in timeline"
            :key="step.title"
            class="rounded-2xl bg-[#050708]/70 border border-[#2c3b3e]/50 p-4"
          >
            <span class="text-xs font-bold text-[#45d6c6]">{{ step.period }}</span>
            <h4 class="mt-1 text-base font-bold text-[#f4f4f4]">{{ step.title }}</h4>
            <p class="mt-1.5 text-xs text-[#a2aaa8] leading-relaxed">{{ step.detail }}</p>
          </div>
        </div>
      </div>

      <div
        v-if="selectedSport"
        class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="selectedSport = null"
      >
        <div class="w-full max-w-xl rounded-3xl bg-[#111517] border border-[#45d6c6]/30 p-6 space-y-4">
          <div class="flex items-start justify-between gap-4">
            <div>
              <span class="text-xs font-bold text-[#45d6c6]">{{ selectedSport.category }}</span>
              <h3 class="text-2xl font-extrabold text-[#f4f4f4]">{{ selectedSport.name }}</h3>
            </div>
            <button
              type="button"
              @click="selectedSport = null"
              class="p-2 rounded-xl bg-[#1b2224] text-[#f4f4f4] hover:text-[#45d6c6] cursor-pointer"
              aria-label="Tutup modal"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <img
              v-for="(img, idx) in selectedSport.gallery"
              :key="idx"
              :src="img"
              :alt="`${selectedSport.name} ${idx + 1}`"
              loading="lazy"
              class="w-full h-40 object-cover rounded-2xl bg-[#050708]"
            />
          </div>

          <p class="text-sm text-[#f4f4f4] leading-relaxed">{{ selectedSport.summary }}</p>
          <p class="text-xs text-[#a2aaa8] leading-relaxed">{{ selectedSport.experienceNote }}</p>
          <p v-if="selectedSport.achievementNote" class="text-xs text-[#45d6c6]">
            Catatan: {{ selectedSport.achievementNote }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'
import type { SportActivity, SportMilestone } from '~/data/portfolioData'

defineProps<{
  sports: SportActivity[]
  timeline: SportMilestone[]
}>()

const { playSoftChime } = useWildMotion()
const selectedSport = ref<SportActivity | null>(null)
</script>
