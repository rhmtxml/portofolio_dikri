<template>
  <div>
    <div class="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none">
      <div
        class="h-full bg-gradient-to-r from-[#19b9ac] to-[#45d6c6] transition-[width] duration-75"
        :style="{ width: `${progress}%` }"
      />
    </div>

    <Transition name="wm-fade-scale">
      <button
        v-if="showTop"
        type="button"
        aria-label="Kembali ke atas"
        @click="scrollTop"
        class="wm-scroll-top fixed bottom-5 right-5 z-40 p-3 rounded-xl bg-[#1b2224] border border-[#45d6c6]/35 text-[#45d6c6] hover:bg-[#2c3b3e] transition shadow-lg cursor-pointer"
      >
        <ArrowUp class="w-4 h-4" />
      </button>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next'
import { useLenis } from 'lenis/vue'

const progress = ref(0)
const showTop = ref(false)
const lenis = useLenis()

const onScroll = () => {
  const doc = document.documentElement
  const total = doc.scrollHeight - doc.clientHeight
  progress.value = total > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / total) * 100)) : 0
  showTop.value = doc.scrollTop > 420
}

const scrollTop = () => {
  if (lenis.value) {
    lenis.value.scrollTo(0)
    return
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>
