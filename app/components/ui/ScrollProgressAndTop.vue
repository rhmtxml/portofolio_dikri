<template>
  <div>
    <div class="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none">
      <div
        class="h-full w-full origin-left will-change-transform bg-gradient-to-r from-[#19b9ac] to-[#45d6c6]"
        :style="{ transform: `scaleX(${progress / 100})` }"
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

const updateScrollState = (scrollY: number) => {
  const doc = document.documentElement
  const total = doc.scrollHeight - doc.clientHeight
  progress.value = total > 0 ? Math.min(100, Math.max(0, (scrollY / total) * 100)) : 0
  showTop.value = scrollY > 420
}

const onNativeScroll = () => {
  // Jika instance Lenis aktif, biarkan event 'scroll' dari Lenis yang memperbarui state
  if (lenis.value) return
  updateScrollState(document.documentElement.scrollTop)
}

const scrollTop = () => {
  if (lenis.value) {
    lenis.value.scrollTo(0, {
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 3),
    })
    return
  }
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

let stopLenisListener: (() => void) | undefined

watch(
  lenis,
  (instance) => {
    stopLenisListener?.()
    stopLenisListener = undefined

    if (!instance) return

    const handleLenisScroll = ({ scroll }: { scroll: number }) => {
      updateScrollState(scroll)
    }

    instance.on('scroll', handleLenisScroll)
    updateScrollState(instance.scroll ?? document.documentElement.scrollTop)

    stopLenisListener = () => {
      instance.off('scroll', handleLenisScroll)
    }
  },
  { immediate: true }
)

onMounted(() => {
  window.addEventListener('scroll', onNativeScroll, { passive: true })
  updateScrollState(lenis.value?.scroll ?? document.documentElement.scrollTop)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onNativeScroll)
  stopLenisListener?.()
})
</script>