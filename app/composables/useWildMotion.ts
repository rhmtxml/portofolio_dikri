export const useWildMotion = () => {
  const showNatureEffects = useState<boolean>('wm-effects', () => true)
  const soundEnabled = useState<boolean>('wm-sound', () => false)

  const getTimeGreeting = () => {
    const hour = new Date().getHours()
    if (hour >= 4 && hour < 11) return 'Selamat pagi — siap mulai hari dengan energi segar'
    if (hour >= 11 && hour < 15) return 'Selamat siang — tetap fokus & terukur'
    if (hour >= 15 && hour < 18) return 'Selamat sore — waktu ideal untuk gerak & eksplorasi'
    return 'Selamat malam — tenang di alam, tajam berkarya'
  }

  const playSoftChime = (freq = 528) => {
    if (!soundEnabled.value || typeof window === 'undefined') return

    const AudioContextConstructor =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

    if (!AudioContextConstructor) {
      console.warn('Web Audio API is not supported in this browser.')
      return
    }

    let context: AudioContext | undefined

    try {
      context = new AudioContextConstructor()
      const osc = context.createOscillator()
      const gain = context.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, context.currentTime)
      gain.gain.setValueAtTime(0.001, context.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.03, context.currentTime + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.22)
      osc.connect(gain)
      gain.connect(context.destination)
      osc.onended = () => {
        void context?.close().catch((error: unknown) => {
          console.warn('Unable to close the optional audio context.', error)
        })
      }
      osc.start()
      osc.stop(context.currentTime + 0.24)
    } catch (error) {
      if (context && context.state !== 'closed') {
        void context.close().catch((closeError: unknown) => {
          console.warn('Unable to close the optional audio context.', closeError)
        })
      }
      console.warn('Unable to play the optional sound effect.', error)
    }
  }

  const observeReveals = () => {
    if (typeof window === 'undefined') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = Array.from(document.querySelectorAll<HTMLElement>('.wm-reveal'))

    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    )

    els.forEach((el) => observer.observe(el))
  }

  const attachPointerMotion = (container: HTMLElement) => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return () => {}
    }

    const hero = container.querySelector<HTMLElement>('.wm-hero')
    let activeCard: HTMLElement | null = null

    const resetCard = () => {
      if (!activeCard) return
      activeCard.style.removeProperty('--wm-tilt-x')
      activeCard.style.removeProperty('--wm-tilt-y')
      activeCard.style.removeProperty('--wm-pointer-x')
      activeCard.style.removeProperty('--wm-pointer-y')
      activeCard = null
    }

    const resetHero = () => {
      hero?.style.removeProperty('--wm-hero-x')
      hero?.style.removeProperty('--wm-hero-y')
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return

      const target = event.target
      const card = target instanceof Element
        ? target.closest<HTMLElement>('.wm-glow-hover')
        : null

      if (!card || !container.contains(card)) {
        resetCard()
        return
      }

      if (activeCard !== card) {
        resetCard()
        activeCard = card
      }

      const bounds = card.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return

      const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width))
      const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height))
      card.style.setProperty('--wm-tilt-x', `${(0.5 - y) * 7}deg`)
      card.style.setProperty('--wm-tilt-y', `${(x - 0.5) * 8}deg`)
      card.style.setProperty('--wm-pointer-x', `${x * 100}%`)
      card.style.setProperty('--wm-pointer-y', `${y * 100}%`)
    }

    const handleHeroMove = (event: PointerEvent) => {
      if (!hero || event.pointerType === 'touch') return
      const bounds = hero.getBoundingClientRect()
      if (!bounds.width || !bounds.height) return

      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      hero.style.setProperty('--wm-hero-x', `${-x * 12}px`)
      hero.style.setProperty('--wm-hero-y', `${-y * 9}px`)
    }

    container.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerleave', resetCard)
    hero?.addEventListener('pointermove', handleHeroMove, { passive: true })
    hero?.addEventListener('pointerleave', resetHero)

    return () => {
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', resetCard)
      hero?.removeEventListener('pointermove', handleHeroMove)
      hero?.removeEventListener('pointerleave', resetHero)
      resetCard()
      resetHero()
    }
  }

  return {
    showNatureEffects,
    soundEnabled,
    getTimeGreeting,
    playSoftChime,
    observeReveals,
    attachPointerMotion
  }
}
