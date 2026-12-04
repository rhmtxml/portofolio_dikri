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
  anchors: {
    duration: 1.35,
    easing: (progress: number) => 1 - Math.pow(1 - progress, 3)
  },
  lerp: 0.075,
  smoothWheel: true,
  wheelMultiplier: 0.85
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
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 78%',
            once: true
          }
        }
      )
    })
  }, main)

  main.querySelectorAll<HTMLElement>('.wm-motion-card:not([data-wm-motion-managed])').forEach((card, index) => {
    let entranceAnimation: ReturnType<typeof animate> | undefined
    let hoverAnimation: ReturnType<typeof animate> | undefined
    const stopObserving = inView(
      card,
      (element) => {
        entranceAnimation = animate(
          element,
          { opacity: [0, 1] },
          { duration: 1.1, delay: Math.min(index % 4, 3) * 0.1, ease: [0.4, 0, 0.2, 1] }
        )
      },
      { amount: 0.2, margin: '0px 0px -48px 0px' }
    )
    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      hoverAnimation?.stop()
      hoverAnimation = animate(
        card,
        { boxShadow: '0 20px 42px -14px rgba(25, 185, 172, 0.42)', filter: 'saturate(1.08)' },
        { duration: 0.34, ease: 'easeOut' }
      )
    }
    const onPointerLeave = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      hoverAnimation?.stop()
      hoverAnimation = animate(
        card,
        { boxShadow: '0 0px 0px rgba(25, 185, 172, 0)', filter: 'saturate(1)' },
        { duration: 0.34, ease: 'easeOut' }
      )
    }

    card.addEventListener('pointerenter', onPointerEnter)
    card.addEventListener('pointerleave', onPointerLeave)
    motionCleanup.push(() => {
      stopObserving()
      entranceAnimation?.stop()
      hoverAnimation?.stop()
      card.style.removeProperty('opacity')
      card.removeEventListener('pointerenter', onPointerEnter)
      card.removeEventListener('pointerleave', onPointerLeave)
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
