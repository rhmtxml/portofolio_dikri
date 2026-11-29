import { gsap } from 'gsap'
import { animate, inView } from 'motion'

export default defineNuxtPlugin(() => ({
  provide: {
    gsap,
    motion: { animate, inView }
  }
}))
