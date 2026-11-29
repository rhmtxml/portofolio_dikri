<template>
  <div class="wm-glass rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
    <div class="flex items-center gap-2 text-[#a2aaa8]">
      <Sparkles class="w-3.5 h-3.5 text-[#45d6c6] shrink-0" />
      <span>{{ greeting }}</span>
    </div>

    <div class="flex flex-wrap items-center gap-2">
      <button
        type="button"
        @click="toggleEffects"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition cursor-pointer"
        :class="
          showNatureEffects
            ? 'bg-[#1b2224] border-[#45d6c6]/40 text-[#45d6c6]'
            : 'bg-[#111517] border-white/10 text-[#a2aaa8] hover:text-[#f4f4f4]'
        "
      >
        <Trees class="w-3.5 h-3.5" />
        <span>Efek Alam: {{ showNatureEffects ? 'Aktif' : 'Matikan' }}</span>
      </button>

      <button
        type="button"
        @click="toggleSound"
        class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition cursor-pointer"
        :class="
          soundEnabled
            ? 'bg-[#1b2224] border-[#45d6c6]/40 text-[#45d6c6]'
            : 'bg-[#111517] border-white/10 text-[#a2aaa8] hover:text-[#f4f4f4]'
        "
      >
        <Volume2 v-if="soundEnabled" class="w-3.5 h-3.5" />
        <VolumeX v-else class="w-3.5 h-3.5" />
        <span>Suara: {{ soundEnabled ? 'Aktif' : 'Mati' }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Sparkles, Trees, Volume2, VolumeX } from 'lucide-vue-next'

const { showNatureEffects, soundEnabled, getTimeGreeting, playSoftChime } = useWildMotion()
const greeting = ref('Selamat datang di WILD MOTION')

const toggleEffects = () => {
  showNatureEffects.value = !showNatureEffects.value
  playSoftChime(587)
}

const toggleSound = () => {
  const next = !soundEnabled.value
  soundEnabled.value = next
  if (next) {
    soundEnabled.value = true
    playSoftChime(659)
  }
}

onMounted(() => {
  greeting.value = getTimeGreeting()
})
</script>
