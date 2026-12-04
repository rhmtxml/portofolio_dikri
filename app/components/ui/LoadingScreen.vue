<template>
  <Transition name="wm-loader">
    <div
      v-if="visible"
      class="wm-loader fixed inset-0 z-[9999] flex items-center justify-center px-5"
      role="status"
      aria-live="polite"
      :aria-label="copy.loadingLabel"
    >
      <div class="wm-loader__content">
        <div class="wm-loader__scene" aria-hidden="true">
          <div class="wm-loader__track">
            <div class="wm-loader__bar">
              <div class="wm-loader__fill" :style="{ width: `${progress}%` }" />
            </div>

            <div class="wm-crocodile" :style="{ left: `${progress}%` }">
              <svg viewBox="0 0 144 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path class="wm-crocodile__tail" d="M43 35C29 32 19 25 7 19C13 34 13 43 4 51C22 49 35 46 48 42L43 35Z" />
                <path class="wm-crocodile__leg wm-crocodile__leg--back" d="M51 43L46 57L39 61C37 63 39 66 42 65L53 64L61 48M83 45L86 58L80 63C78 65 80 67 83 66L94 63L95 47" />
                <path class="wm-crocodile__body" d="M35 35C40 24 55 18 73 20C88 20 101 26 107 34C104 44 95 51 79 53C59 55 43 48 35 40V35Z" />
                <path class="wm-crocodile__belly" d="M43 41C57 47 81 49 99 39C95 48 86 52 76 53C61 54 49 49 43 41Z" />
                <path class="wm-crocodile__head" d="M88 29C97 22 109 21 117 26L139 29C143 30 144 35 141 38L119 42C114 49 105 51 96 47L88 40V29Z" />
                <path class="wm-crocodile__jaw" d="M119 39L141 37C140 42 136 45 130 45L116 43L119 39Z" />
                <path class="wm-crocodile__leg wm-crocodile__leg--front" d="M64 46L61 59L55 63C53 65 55 67 58 66L68 64L74 49M96 44L101 56L97 61C95 64 97 66 100 65L110 61L108 42" />
                <path class="wm-crocodile__ridge" d="M49 24L54 16L60 23L66 14L72 22L79 15L84 25" />
                <circle class="wm-crocodile__eye" cx="110" cy="27" r="4.5" />
                <circle class="wm-crocodile__pupil" cx="112" cy="27" r="1.8" />
                <path class="wm-crocodile__nostril" d="M132 31L132 33" />
                <path class="wm-crocodile__smile" d="M120 41C126 43 134 42 139 39" />
              </svg>
            </div>
          </div>
        </div>

        <div class="wm-loader__progress">
          <span class="wm-loader__label">{{ copy.progressLabel }}</span>
          <strong class="wm-loader__value">{{ progress }}%</strong>
        </div>
        <p class="wm-loader__hint">{{ copy.hint }}</p>

        <div
          class="sr-only"
          role="progressbar"
          :aria-label="copy.progressLabel"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-valuenow="progress"
        >
          {{ progress }}%
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { Sparkles } from 'lucide-vue-next'
import { useLenis } from 'lenis/vue'

const emit = defineEmits<{
  complete: []
}>()

const { lang } = useSitePreferences()
const lenis = useLenis()
const visible = ref(true)
const progress = ref(0)
const copy = computed(() =>
  lang.value === 'en'
    ? {
        loadingLabel: 'Loading Wild Motion',
        subtitle: 'Where nature meets performance',
        progressLabel: 'Loading experience',
        hint: 'Getting ready to explore...'
      }
    : {
        loadingLabel: 'Memuat Wild Motion',
        subtitle: 'Alam bertemu semangat berkarya',
        progressLabel: 'Memuat pengalaman',
        hint: 'Bersiap untuk menjelajah...'
      }
)

const duration = 2500
let startedAt: number | undefined
let animationFrame: number | undefined
let hideTimer: ReturnType<typeof setTimeout> | undefined

const scrollToTop = () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (lenis.value) {
    lenis.value.scrollTo(0, {
      duration: reduceMotion ? 0 : 1,
      easing: (value) => 1 - Math.pow(1 - value, 3),
      immediate: reduceMotion
    })
    return
  }

  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

const updateProgress = (timestamp: number) => {
  if (startedAt === undefined) startedAt = timestamp
  const ratio = Math.min((timestamp - startedAt) / duration, 1)
  progress.value = Math.round((1 - Math.pow(1 - ratio, 2.2)) * 100)

  if (ratio < 1) {
    animationFrame = requestAnimationFrame(updateProgress)
    return
  }

  progress.value = 100
  scrollToTop()
  emit('complete')
  hideTimer = setTimeout(() => {
    visible.value = false
  }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 1000)
}

onMounted(() => {
  animationFrame = requestAnimationFrame(updateProgress)
})

onBeforeUnmount(() => {
  if (animationFrame) cancelAnimationFrame(animationFrame)
  if (hideTimer) clearTimeout(hideTimer)
})
</script>

<style scoped>
.wm-loader {
  color: var(--wm-text);
  background-color: var(--wm-bg);
  background-image:
    radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--wm-accent-strong) 17%, transparent), transparent 27rem);
}

.wm-loader__content {
  width: min(560px, 100%);
  text-align: center;
}

.wm-loader__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 0.5rem;
}

.wm-loader__mark {
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border-radius: 0.9rem;
  color: #050708;
  background: linear-gradient(135deg, var(--wm-accent-strong), var(--wm-accent), var(--wm-accent-lime));
  box-shadow: 0 0 28px color-mix(in srgb, var(--wm-accent-strong) 38%, transparent);
}

.wm-loader__title {
  color: var(--wm-text);
  font-size: 0.82rem;
  font-weight: 900;
  letter-spacing: 0.18em;
}

.wm-loader__subtitle,
.wm-loader__hint {
  color: var(--wm-muted);
  font-size: 0.75rem;
}

.wm-loader__value {
  color: var(--wm-accent);
  font-size: 1.35rem;
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.wm-loader__progress {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 0 3.5rem;
}

.wm-loader__label {
  color: var(--wm-muted);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.wm-loader__hint {
  margin-top: 0.85rem;
  font-size: 0.72rem;
}

.wm-loader__scene {
  height: 104px;
  margin-top: 1.75rem;
}

.wm-loader__track {
  position: relative;
  height: 100%;
  margin: 0 3.5rem;
}

.wm-loader__bar {
  position: absolute;
  right: 0;
  bottom: 1.1rem;
  left: 0;
  height: 0.55rem;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--wm-accent) 30%, var(--wm-border));
  border-radius: 999px;
  background: color-mix(in srgb, var(--wm-surface) 85%, transparent);
}

.wm-loader__fill {
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--wm-accent-strong), var(--wm-accent), var(--wm-accent-lime));
  box-shadow: 0 0 18px color-mix(in srgb, var(--wm-accent) 55%, transparent);
  transition: width 0.08s linear;
}

.wm-crocodile {
  position: absolute;
  bottom: 1.2rem;
  width: 7rem;
  transform: translateX(-50%);
  filter: drop-shadow(0 8px 10px color-mix(in srgb, var(--wm-accent-strong) 25%, transparent));
  animation: wm-crocodile-bob 0.32s ease-in-out infinite alternate;
}

.wm-crocodile svg {
  display: block;
  width: 100%;
  overflow: visible;
}

.wm-crocodile__tail,
.wm-crocodile__body,
.wm-crocodile__head {
  fill: var(--wm-accent-strong);
}

.wm-crocodile__belly {
  fill: var(--wm-accent-lime);
}

.wm-crocodile__jaw {
  fill: color-mix(in srgb, var(--wm-accent-lime) 80%, white);
}

.wm-crocodile__ridge {
  fill: none;
  stroke: var(--wm-accent-lime);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 4;
}

.wm-crocodile__leg {
  fill: none;
  stroke: var(--wm-accent-strong);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 6;
  transform-box: fill-box;
  transform-origin: top center;
}

.wm-crocodile__leg--front {
  animation: wm-crocodile-step 0.24s ease-in-out infinite alternate;
}

.wm-crocodile__leg--back {
  animation: wm-crocodile-step 0.24s ease-in-out infinite alternate-reverse;
}

.wm-crocodile__eye {
  fill: #f4f4f4;
}

.wm-crocodile__pupil {
  fill: #08090a;
}

.wm-crocodile__nostril,
.wm-crocodile__smile {
  fill: none;
  stroke: #08090a;
  stroke-linecap: round;
  stroke-width: 1.8;
}

.wm-loader-leave-active {
  pointer-events: none;
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.wm-loader-leave-to {
  opacity: 0;
  transform: scale(1.02);
}

@keyframes wm-crocodile-bob {
  to {
    transform: translate(-50%, -4px) rotate(-1deg);
  }
}

@keyframes wm-crocodile-step {
  to {
    transform: rotate(14deg);
  }
}

@media (max-width: 480px) {
  .wm-loader__track,
  .wm-loader__progress {
    margin-right: 2.75rem;
    margin-left: 2.75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wm-loader__fill,
  .wm-crocodile,
  .wm-crocodile__leg--front,
  .wm-crocodile__leg--back,
  .wm-loader-leave-active {
    animation: none;
    transition: none;
  }
}
</style>
