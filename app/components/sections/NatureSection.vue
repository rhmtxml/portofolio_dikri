<template>
  <section id="gallery" class="wm-reveal py-16 border-t border-[#2c3b3e]/50">
    <div class="max-w-6xl mx-auto px-5">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#45d6c6]">Nature Zone — Flora &amp; Fauna</span>
          <h2 class="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ekosistem Hutan, Flora &amp; Satwa Liar
          </h2>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in tabs"
            :key="tab"
            type="button"
            @click="activeGroup = tab; playSoftChime(620)"
            class="px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer"
            :class="
              activeGroup === tab
                ? 'bg-[#19b9ac] text-[#050708]'
                : 'bg-[#111517] border border-[#2c3b3e] text-[#a2aaa8] hover:text-[#f4f4f4]'
            "
          >
            {{ tab }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-300">
        <button
          v-for="item in filteredSpecimens"
          :key="item.id"
          type="button"
          @click="lightboxItem = item; playSoftChime(680)"
          class="wm-motion-card wm-glow-hover relative w-full text-left rounded-2xl bg-[#111517] border border-[#2c3b3e]/70 overflow-hidden group cursor-pointer"
        >
          <BotanicalLeaf class="w-5 h-5 text-[#45d6c6]/35 absolute top-3 right-3 z-10 pointer-events-none" />
          <div class="aspect-[4/3] overflow-hidden bg-[#1b2224]/40">
            <img
              :src="item.image"
              :alt="item.name"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          <div class="p-4">
            <span class="text-[11px] font-bold uppercase tracking-wider text-[#45d6c6]">
              {{ item.group }} • {{ item.subCategory }}
            </span>
            <h3 class="mt-1 text-base font-bold text-[#f4f4f4]">{{ item.name }}</h3>
            <p class="mt-1 text-xs text-[#a2aaa8] line-clamp-2">{{ item.caption }}</p>
          </div>
        </button>
      </div>

      <div
        v-if="lightboxItem"
        class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        @click.self="lightboxItem = null"
      >
        <div class="w-full max-w-2xl rounded-3xl bg-[#111517] border border-[#45d6c6]/30 overflow-hidden">
          <img
            :src="lightboxItem.image"
            :alt="lightboxItem.name"
            class="w-full max-h-[60vh] object-cover bg-[#050708]"
          />
          <div class="p-6 flex items-start justify-between gap-4">
            <div>
              <span class="text-xs font-bold text-[#45d6c6]">{{ lightboxItem.group }} — {{ lightboxItem.subCategory }}</span>
              <h3 class="text-xl font-extrabold text-[#f4f4f4]">{{ lightboxItem.name }}</h3>
              <p class="mt-1.5 text-sm text-[#a2aaa8]">{{ lightboxItem.caption }}</p>
              <p class="mt-2 text-xs text-[#45d6c6]/90">{{ lightboxItem.notes }}</p>
            </div>
            <button
              type="button"
              @click="lightboxItem = null"
              class="p-2 rounded-xl bg-[#1b2224] text-[#f4f4f4] hover:text-[#45d6c6] cursor-pointer shrink-0"
              aria-label="Tutup lightbox"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'
import BotanicalLeaf from '~/components/ui/BotanicalLeaf.vue'
import type { NatureSpecimen } from '~/data/portfolioData'

const props = defineProps<{
  specimens: NatureSpecimen[]
}>()

const { playSoftChime } = useWildMotion()
const tabs = ['Semua', 'Flora', 'Fauna'] as const
const activeGroup = ref<(typeof tabs)[number]>('Semua')
const lightboxItem = ref<NatureSpecimen | null>(null)

const filteredSpecimens = computed(() => {
  if (activeGroup.value === 'Semua') return props.specimens
  return props.specimens.filter((s) => s.group === activeGroup.value)
})
</script>
