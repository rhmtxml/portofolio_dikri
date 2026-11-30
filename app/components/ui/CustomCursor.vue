<template>
  <div
    v-if="enabled"
    class="pointer-events-none fixed top-0 left-0 z-40 hidden lg:block transition-transform duration-75 ease-out"
    :style="{
      transform: `translate3d(${x - 10}px, ${y - 10}px, 0) scale(${active ? 1.35 : 1})`
    }"
    aria-hidden="true"
  >
    <div class="w-5 h-5 rounded-full border border-[#45d6c6]/80 bg-[#19b9ac]/20 shadow-[0_0_16px_rgba(69,214,198,0.55),0_0_34px_rgba(25,185,172,0.22)]" />
  </div>
</template>

<script setup lang="ts">
const enabled = ref(false)
const x = ref(-100)
const y = ref(-100)
const active = ref(false)

const onMove = (e: MouseEvent) => {
  x.value = e.clientX
  y.value = e.clientY
}

const onDown = () => {
  active.value = true
}

const onUp = () => {
  active.value = false
}

onMounted(() => {
  const finePointer = window.matchMedia('(pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!finePointer || reduced) return
  enabled.value = true
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('mousedown', onDown)
  window.addEventListener('mouseup', onUp)
})

onBeforeUnmount(() => {
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('mousedown', onDown)
  window.removeEventListener('mouseup', onUp)
})
</script>
