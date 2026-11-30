<template>
  <VueLenis root :options="lenisOptions">
    <div class="wm-page-shell relative min-h-screen flex flex-col bg-[var(--wm-bg)] text-[var(--wm-text)]">
      <UiLoadingScreen @complete="pageReady = true" />
      <UiCustomCursor />
      <UiAmbientNatureLayer />

      <div
        class="relative z-10 flex flex-1 flex-col"
        :class="{ 'wm-page-pending': !pageReady, 'wm-page-ready': pageReady }"
        :aria-hidden="!pageReady"
      >
        <UiScrollProgressAndTop />

        <LayoutNavbar />

        <main class="relative z-10 flex-1">
          <slot />
        </main>

        <LayoutFooter
          :owner-name="portfolioData.owner.fullName"
          :github="portfolioData.contact.github"
          :instagram="portfolioData.contact.instagram"
        />
      </div>
    </div>
  </VueLenis>
</template>

<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { animate, inView } from 'motion'
import { useLenis } from 'lenis/vue'
import { portfolioData } from '~/data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

const pageReady = ref(false)
const lenisOptions = {
  anchors: true,
  lerp: 0.16,
  smoothWheel: true
}
const { lang } = useSitePreferences()
const { observeReveals, attachPointerMotion } = useWildMotion()
let detachPointerMotion: (() => void) | undefined
let animationContext: gsap.Context | undefined
const motionCleanup: Array<() => void> = []
const splitHeadings = new Map<HTMLElement, string>()

useLenis(() => ScrollTrigger.update())

const clearScrollAnimations = () => {
  motionCleanup.splice(0).forEach((cleanup) => cleanup())
  splitHeadings.forEach((text, heading) => {
    heading.textContent = text
    heading.removeAttribute('aria-label')
  })
  splitHeadings.clear()
  animationContext?.revert()
  animationContext = undefined
}

const setupScrollAnimations = () => {
  const main = document.querySelector('main')
  if (!main) return

  const isCoarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    main.querySelectorAll<HTMLElement>('.wm-motion-card').forEach((card) => {
      card.style.opacity = '1'
    })
    return
  }

  const headings = Array.from(main.querySelectorAll<HTMLElement>('h2'))
  animationContext = gsap.context(() => {
    headings.forEach((heading) => {
      const text = heading.textContent?.trim() ?? ''
      if (!text) return

      splitHeadings.set(heading, text)
      heading.setAttribute('aria-label', text)
      const wordNodes: Node[] = []
      text.split(/\s+/).forEach((word, index) => {
        if (index > 0) wordNodes.push(document.createTextNode(' '))
        const span = document.createElement('span')
        span.className = 'wm-title-word'
        span.setAttribute('aria-hidden', 'true')
        span.textContent = word
        wordNodes.push(span)
      })
      heading.replaceChildren(...wordNodes)

      gsap.fromTo(
        heading.querySelectorAll('.wm-title-word'),
        { y: isCoarsePointer ? 6 : 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: isCoarsePointer ? 0.28 : 0.42,
          stagger: isCoarsePointer ? 0.025 : 0.045,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 86%',
            once: true
          }
        }
      )
    })
  }, main)

  if (isCoarsePointer) {
    ScrollTrigger.refresh()
    return
  }

  main.querySelectorAll<HTMLElement>('.wm-motion-card:not([data-wm-motion-managed])').forEach((card, index) => {
    let entranceAnimation: ReturnType<typeof animate> | undefined
    const stopObserving = inView(
      card,
      (element) => {
        entranceAnimation = animate(
          element,
          { opacity: [0, 1], y: [8, 0] },
          { duration: 0.36, delay: Math.min(index % 3, 2) * 0.035, ease: [0.22, 1, 0.36, 1] }
        )
      },
      { amount: 0.12, margin: '0px 0px -24px 0px' }
    )
    motionCleanup.push(() => {
      stopObserving()
      entranceAnimation?.stop()
    })
  })

  ScrollTrigger.refresh()
}

watch(pageReady, (ready) => {
  if (!ready) return
  observeReveals()
  const main = document.querySelector('main')
  if (main) detachPointerMotion = attachPointerMotion(main)
  nextTick(setupScrollAnimations)
})

watch(lang, () => {
  if (!pageReady.value) return
  clearScrollAnimations()
  nextTick(setupScrollAnimations)
})

onBeforeUnmount(() => {
  clearScrollAnimations()
  detachPointerMotion?.()
})
</script>
