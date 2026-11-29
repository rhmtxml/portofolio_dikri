<template>
  <footer class="group relative border-t border-[#2c3b3e]/70 bg-[#111517]/90 mt-20 overflow-hidden">
    <!-- Garis Gradien & Glow Halus di Bagian Atas -->
    <div
      class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#45d6c6]/60 to-transparent"
    />
    <div
      class="pointer-events-none absolute -bottom-24 left-1/2 h-44 w-96 -translate-x-1/2 rounded-full bg-[#19b9ac]/10 blur-3xl transition duration-700 group-hover:bg-[#45d6c6]/15"
    />

    <div class="relative max-w-6xl mx-auto px-5 py-12">
      <!-- Baris Utama: Brand, Navigasi, dan Sosial -->
      <div class="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
        <!-- Brand & Ringkasan -->
        <div class="md:col-span-5 space-y-2.5">
          <div class="flex items-center gap-2.5 text-base font-extrabold tracking-wide text-[#f4f4f4]">
            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1b2224] text-[#45d6c6] transition duration-300 group-hover:rotate-12 group-hover:scale-105">
              <BotanicalLeaf class="w-4 h-4 animate-pulse" />
            </span>
            <span class="transition duration-300 group-hover:text-[#45d6c6]">{{ ownerName }}</span>
          </div>
          <p class="text-xs leading-relaxed text-[#a2aaa8] max-w-sm">
            {{ t.footerBuilt }}
          </p>
        </div>

        <!-- Navigasi Section -->
        <div class="md:col-span-4 space-y-2.5">
          <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#45d6c6]">
            {{ lang === 'en' ? 'Navigation' : 'Navigasi' }}
          </p>
          <div class="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-medium text-[#a2aaa8]">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              class="inline-flex items-center gap-1.5 transition duration-200 hover:translate-x-1 hover:text-[#45d6c6]"
            >
              <span class="h-1 w-1 rounded-full bg-[#45d6c6]/50" />
              <span>{{ link.label }}</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Tautan Sosial & Tombol Kembali ke Atas -->
        <div class="md:col-span-3 flex flex-col justify-between gap-4 md:items-end">
          <div class="space-y-2.5 md:text-right">
            <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#45d6c6]">
              {{ lang === 'en' ? 'Connect' : 'Terhubung' }}
            </p>
            <div class="flex flex-wrap items-center gap-2 md:justify-end">
              <a
                v-if="github"
                :href="github"
                target="_blank"
                rel="noopener noreferrer"
                class="wm-motion-card inline-flex items-center gap-1.5 rounded-xl border border-[#2c3b3e]/70 bg-[#1b2224]/45 px-3 py-2 text-xs font-semibold text-[#f4f4f4] transition hover:border-[#45d6c6]/60 hover:bg-[#1b2224] hover:text-[#45d6c6]"
              >
                <Github class="h-3.5 w-3.5 text-[#45d6c6]" />
                <span>GitHub</span>
              </a>

              <a
                v-if="instagram"
                :href="instagram"
                target="_blank"
                rel="noopener noreferrer"
                class="wm-motion-card inline-flex items-center gap-1.5 rounded-xl border border-[#2c3b3e]/70 bg-[#1b2224]/45 px-3 py-2 text-xs font-semibold text-[#f4f4f4] transition hover:border-[#45d6c6]/60 hover:bg-[#1b2224] hover:text-[#45d6c6]"
              >
                <Instagram class="h-3.5 w-3.5 text-[#45d6c6]" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      <!-- Baris Bawah: Copyright & Status -->
      <div class="mt-8 pt-6 border-t border-[#2c3b3e]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a2aaa8]">
        <span>© {{ year }} {{ ownerName }}. {{ lang === 'en' ? 'All rights reserved.' : 'Hak cipta dilindungi.' }}</span>
        <span class="inline-flex items-center gap-1.5 text-[11px] text-[#45d6c6]/90">
          <span class="h-1.5 w-1.5 rounded-full bg-[#45d6c6] animate-ping" />
          <span>{{ lang === 'en' ? 'Crafted with care' : 'Dibuat dengan penuh semangat' }}</span>
        </span>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { ArrowUp, Github, Instagram } from 'lucide-vue-next'
import BotanicalLeaf from '~/components/ui/BotanicalLeaf.vue'

defineProps<{
  ownerName: string
  github?: string
  instagram?: string
}>()

const year = new Date().getFullYear()
const { lang, t } = useSitePreferences()

const navLinks = computed(() => [
  { to: '/#home', label: t.value.navHome },
  { to: '/#about', label: t.value.navAbout },
  { to: '/#skills', label: t.value.navSkills },
  { to: '/#projects', label: t.value.navProjects },
  { to: '/#experience', label: t.value.navExperience },
  { to: '/#contact', label: t.value.navContact }
])

const scrollToTop = () => {
  if (!import.meta.client) return
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>