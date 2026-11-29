<template>
  <section id="contact" class="wm-reveal border-t border-[#2c3b3e]/50 py-16">
    <div class="mx-auto max-w-6xl px-5">
      <div class="mb-10">
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#45d6c6]">
          {{ t.contactEyebrow }}
        </span>
        <h2 class="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
          {{ t.contactTitle }}
        </h2>
        <p class="mt-3 max-w-2xl text-sm leading-relaxed text-[#a2aaa8]">
          {{ t.contactSubtitle }}
        </p>
      </div>

      <div class="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <!-- Kolom Kiri: Daftar Kanal Kontak -->
        <div class="space-y-4 lg:col-span-7">
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              v-for="item in contactItems"
              :key="item.key"
              class="group wm-motion-card wm-glow-hover flex flex-col justify-between rounded-2xl border border-[#2c3b3e]/70 bg-[#111517] p-5 transition duration-300 hover:border-[#45d6c6]/50"
              :class="item.key === 'whatsapp' ? 'sm:col-span-2 border-[#19b9ac]/50' : ''"
            >
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3.5 min-w-0">
                  <div
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition duration-300 group-hover:scale-105"
                    :class="
                      item.key === 'whatsapp'
                        ? 'bg-[#19b9ac] text-[#050708]'
                        : 'bg-[#1b2224] text-[#45d6c6] group-hover:bg-[#19b9ac] group-hover:text-[#050708]'
                    "
                  >
                    <component :is="item.icon" class="h-5 w-5" />
                  </div>

                  <div class="min-w-0">
                    <h3 class="text-base font-bold text-[#f4f4f4] transition group-hover:text-[#45d6c6]">
                      {{ item.label }}
                    </h3>
                    <p class="mt-0.5 text-xs leading-relaxed text-[#a2aaa8]">
                      {{ item.description }}
                    </p>
                    <p class="mt-2 truncate font-mono text-xs text-[#45d6c6]">
                      {{ item.href }}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  @click="copyLink(item.key, item.href)"
                  :aria-label="`Copy ${item.label} link`"
                  class="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#2c3b3e]/80 bg-[#1b2224]/50 px-2.5 py-1.5 text-[11px] font-semibold text-[#f4f4f4] transition hover:border-[#45d6c6] hover:text-[#45d6c6] active:scale-95"
                >
                  <Check v-if="copiedKey === item.key" class="h-3.5 w-3.5 text-[#45d6c6]" />
                  <Copy v-else class="h-3.5 w-3.5" />
                  <span>
                    {{
                      copiedKey === item.key
                        ? (lang === 'en' ? 'Copied' : 'Tersalin')
                        : (lang === 'en' ? 'Copy' : 'Salin')
                    }}
                  </span>
                </button>
              </div>

              <div class="mt-4 pt-3 border-t border-[#2c3b3e]/40 flex items-center justify-between">
                <span class="text-[11px] text-[#a2aaa8]">
                  {{ item.badge }}
                </span>

                <a
                  :href="item.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  :aria-label="item.label"
                  class="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition active:scale-95"
                  :class="
                    item.key === 'whatsapp'
                      ? 'bg-[#19b9ac] text-[#050708] hover:bg-[#45d6c6]'
                      : 'bg-[#1b2224] text-[#f4f4f4] hover:bg-[#19b9ac] hover:text-[#050708]'
                  "
                >
                  <span>{{ lang === 'en' ? 'Open' : 'Buka' }}</span>
                  <ExternalLink class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Kolom Kanan: Kartu Info & Ketersediaan (Dengan Animasi) -->
        <div class="group wm-motion-card wm-glass relative overflow-hidden rounded-3xl border border-[#2c3b3e]/60 p-5 sm:p-6 lg:col-span-5 space-y-5 transition duration-300 hover:border-[#45d6c6]/50">
          <!-- Efek Cahaya Latar Halus Saat Hover -->
          <div
            class="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-[#19b9ac]/15 blur-2xl transition duration-500 group-hover:scale-125 group-hover:bg-[#45d6c6]/20"
          />

          <div class="relative flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-2 rounded-full bg-[#1b2224] px-3 py-1 text-xs font-bold text-[#45d6c6]">
              <span class="relative flex h-2 w-2">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#45d6c6] opacity-75" />
                <span class="relative inline-flex h-2 w-2 rounded-full bg-[#45d6c6]" />
              </span>
              {{ lang === 'en' ? 'Open for Collaboration' : 'Terbuka untuk Kolaborasi' }}
            </span>

            <span class="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1b2224]/70 text-[#45d6c6] transition duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:bg-[#19b9ac] group-hover:text-[#050708]">
              <Sparkles class="h-4 w-4" />
            </span>
          </div>

          <div class="relative">
            <h3 class="text-lg font-extrabold text-[#f4f4f4] transition duration-300 group-hover:text-[#45d6c6]">
              {{ lang === 'en' ? 'Let’s Build Something Useful' : 'Mari Bangun Sesuatu yang Bermanfaat' }}
            </h3>
            <p class="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#a2aaa8]">
              {{
                lang === 'en'
                  ? 'Feel free to reach out for web development, mobile apps, school or freelance projects, or technical discussions.'
                  : 'Silakan hubungi untuk diskusi proyek web, aplikasi mobile, kolaborasi tugas/freelance, atau berbagi insight seputar pengembangan aplikasi.'
              }}
            </p>
          </div>

          <div class="relative space-y-3 rounded-2xl border border-[#2c3b3e]/60 bg-[#111517]/90 p-4 transition duration-300 group-hover:border-[#2c3b3e]">
            <div class="flex items-center gap-3 rounded-xl p-1 transition duration-200 hover:bg-[#1b2224]/35">
              <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1b2224] text-[#45d6c6] transition duration-300 hover:scale-105">
                <Clock class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#45d6c6]">
                  {{ lang === 'en' ? 'Response Time' : 'Waktu Respons' }}
                </p>
                <p class="text-xs text-[#f4f4f4]">
                  {{ lang === 'en' ? 'Usually within a few hours (WIB)' : 'Umumnya dalam beberapa jam (WIB)' }}
                </p>
              </div>
            </div>

            <div class="flex items-center gap-3 rounded-xl p-1 transition duration-200 hover:bg-[#1b2224]/35">
              <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1b2224] text-[#45d6c6] transition duration-300 hover:scale-105">
                <MapPin class="h-4 w-4" />
              </div>
              <div class="min-w-0">
                <p class="text-[11px] font-bold uppercase tracking-wider text-[#45d6c6]">
                  {{ lang === 'en' ? 'Location' : 'Lokasi' }}
                </p>
                <p class="text-xs text-[#f4f4f4]">
                  Bandung, West Java · Indonesia
                </p>
              </div>
            </div>
          </div>

          <!-- Bar Animasi Indikator Aktif di Bawah Kartu -->
          <div class="relative flex items-center justify-between pt-1 text-[11px] text-[#a2aaa8]">
            <span>{{ lang === 'en' ? 'Ready for new ideas' : 'Siap diskusi ide baru' }}</span>
            <div class="flex items-end gap-1 h-4" aria-hidden="true">
              <span class="w-1 h-2 rounded-full bg-[#45d6c6]/60 transition-all duration-300 group-hover:h-4 group-hover:bg-[#45d6c6]" />
              <span class="w-1 h-3.5 rounded-full bg-[#45d6c6]/80 transition-all duration-300 delay-75 group-hover:h-2.5 group-hover:bg-[#45d6c6]" />
              <span class="w-1 h-2.5 rounded-full bg-[#45d6c6] transition-all duration-300 delay-150 group-hover:h-4" />
              <span class="w-1 h-1.5 rounded-full bg-[#45d6c6]/70 transition-all duration-300 delay-200 group-hover:h-3 group-hover:bg-[#45d6c6]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Github,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles
} from 'lucide-vue-next'

const props = defineProps<{
  contact: {
    instagram?: string
    github?: string
    whatsapp?: string
  }
}>()

const { lang, t } = useSitePreferences()

const copiedKey = ref<string | null>(null)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const contactItems = computed(() => {
  const items = []

  if (props.contact.whatsapp) {
    items.push({
      key: 'whatsapp',
      label: 'WhatsApp',
      href: props.contact.whatsapp,
      icon: MessageCircle,
      description:
        lang.value === 'en'
          ? 'Fastest channel for direct chat and project inquiries.'
          : 'Jalur tercepat untuk ngobrol langsung dan diskusi proyek.',
      badge: lang.value === 'en' ? 'Direct Chat' : 'Pesan Langsung'
    })
  }

  if (props.contact.github) {
    items.push({
      key: 'github',
      label: 'GitHub',
      href: props.contact.github,
      icon: Github,
      description:
        lang.value === 'en'
          ? 'Explore source code, repositories, and experiments.'
          : 'Lihat kode sumber, repositori proyek, dan eksperimen.',
      badge: lang.value === 'en' ? 'Repositories' : 'Repositori Kode'
    })
  }

  if (props.contact.instagram) {
    items.push({
      key: 'instagram',
      label: 'Instagram',
      href: props.contact.instagram,
      icon: Instagram,
      description:
        lang.value === 'en'
          ? 'Daily updates, behind the scenes, and visual posts.'
          : 'Update aktivitas harian, cuplikan proses, dan postingan.',
      badge: lang.value === 'en' ? 'Social Feed' : 'Media Sosial'
    })
  }

  return items
})

const copyLink = async (key: string, url: string) => {
  if (!import.meta.client) return
  try {
    await navigator.clipboard.writeText(url)
    copiedKey.value = key
    if (copyTimer) clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedKey.value = null
    }, 1800)
  } catch {
    copiedKey.value = null
  }
}

onBeforeUnmount(() => {
  if (copyTimer) clearTimeout(copyTimer)
})
</script>