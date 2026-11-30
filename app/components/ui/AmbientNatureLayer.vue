<template>
  <div
    v-if="showNatureEffects"
    class="wm-ambient-layer pointer-events-none fixed inset-0 z-0 overflow-hidden"
    aria-hidden="true"
  >
    <div
      class="wm-orb-glow absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl"
      style="background: radial-gradient(circle, rgba(25, 185, 172, 0.22), transparent 70%);"
    />
    <div
      class="wm-orb-glow absolute top-1/3 right-0 w-80 h-80 rounded-full blur-3xl"
      style="background: radial-gradient(circle, rgba(44, 59, 62, 0.28), transparent 70%); animation-delay: 3s;"
    />

    <span
      v-for="(dot, idx) in particles"
      :key="`p-${idx}`"
      class="wm-ambient-particle absolute rounded-full bg-[#45d6c6]/35"
      :style="{
        width: `${dot.size}px`,
        height: `${dot.size}px`,
        top: `${dot.top}%`,
        left: `${dot.left}%`
      }"
    />

    <div
      v-for="(leaf, idx) in leaves"
      :key="`l-${idx}`"
      class="wm-leaf-drift absolute top-0 text-[#45d6c6]/30"
      :style="{
        left: `${leaf.left}%`,
        animationDuration: `${leaf.duration}s`,
        animationDelay: `${leaf.delay}s`
      }"
    >
      <BotanicalLeaf :class="leaf.sizeClass" />
    </div>
  </div>
</template>

<script setup lang="ts">
import BotanicalLeaf from '~/components/ui/BotanicalLeaf.vue'

const { showNatureEffects } = useWildMotion()

const particles = [
  { size: 4, top: 14, left: 18 },
  { size: 3, top: 28, left: 76 },
  { size: 5, top: 52, left: 12 },
  { size: 3, top: 68, left: 84 },
  { size: 4, top: 82, left: 42 }
]

const leaves = [
  { left: 10, duration: 18, delay: 0, sizeClass: 'w-4 h-4' },
  { left: 36, duration: 22, delay: -6, sizeClass: 'w-5 h-5' },
  { left: 64, duration: 20, delay: -11, sizeClass: 'w-4 h-4' },
  { left: 86, duration: 24, delay: -4, sizeClass: 'w-5 h-5' }
]
</script>
