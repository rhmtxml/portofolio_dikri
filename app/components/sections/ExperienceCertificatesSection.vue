<template>
  <section id="experience" class="wm-reveal py-16 border-t border-[#2c3b3e]/50">
    <div class="max-w-6xl mx-auto px-5 space-y-14">
      <!-- Bagian Pengalaman -->
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#45d6c6]">{{ t.experienceEyebrow }}</span>
        <h2 class="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight">
          {{ t.experienceTitle }}
        </h2>

        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div
            v-for="exp in experiences"
            :key="exp.id"
            class="group wm-motion-card wm-glow-hover rounded-2xl bg-[#111517] border border-[#2c3b3e]/70 p-6 transition duration-300 hover:border-[#45d6c6]/50"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#1b2224] text-[#45d6c6]">
                {{ experienceType(exp.type) }} • {{ lang === 'en' && exp.periodEn ? exp.periodEn : exp.period }}
              </span>
            </div>
            <h3 class="mt-3 text-lg font-bold text-[#f4f4f4] transition duration-300 group-hover:text-[#45d6c6]">
              {{ lang === 'en' && exp.roleEn ? exp.roleEn : exp.role }}
            </h3>
            <p class="text-xs font-semibold text-[#45d6c6] mt-0.5">{{ exp.organization }}</p>
            <p class="mt-2.5 text-sm text-[#a2aaa8] leading-relaxed">
              {{ lang === 'en' && exp.descriptionEn ? exp.descriptionEn : exp.description }}
            </p>
          </div>
        </div>
      </div>

      <!-- Bagian Sertifikat ala Referensi + Fitur Detail -->
      <div id="certificates">
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#45d6c6]">{{ t.certificatesEyebrow }}</span>
        <h2 class="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">
          {{ t.certificatesTitle }}
        </h2>

        <!-- Grid 2 Kolom Sertifikat -->
        <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <article
            v-for="(cert, idx) in certificates"
            :key="cert.id"
            @click="openDetail(cert, idx)"
            role="button"
            tabindex="0"
            @keydown.enter.prevent="openDetail(cert, idx)"
            @keydown.space.prevent="openDetail(cert, idx)"
            class="group wm-motion-card wm-glow-hover cursor-pointer overflow-hidden rounded-2xl border border-[#2c3b3e]/80 bg-[#111517] p-3.5 transition duration-300 hover:border-[#45d6c6]/60 focus:outline-none focus:ring-2 focus:ring-[#45d6c6]/60"
          >
            <!-- Bingkai Pratinjau Sertifikat -->
            <div class="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#2c3b3e]/70 bg-[#0b0e10]">
              <img
                v-if="getCertImage(cert, idx)"
                :src="getCertImage(cert, idx)"
                :alt="lang === 'en' && cert.titleEn ? cert.titleEn : cert.title"
                loading="lazy"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />

              <!-- Fallback Tampilan Sertifikat Jika Belum Ada Gambar -->
              <div
                v-else
                class="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#151c20] via-[#101417] to-[#0b0e10] p-4 sm:p-5"
              >
                <div class="flex items-center justify-between gap-2 border-b border-[#2c3b3e]/60 pb-2.5">
                  <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#45d6c6]">
                    {{ lang === 'en' ? 'Certificate Preview' : 'Pratinjau Sertifikat' }}
                  </span>
                  <span class="rounded-md bg-[#1b2224] px-2 py-0.5 font-mono text-[10px] text-[#a2aaa8]">
                    {{ cert.year }}
                  </span>
                </div>

                <div class="my-auto py-2">
                  <p class="text-[11px] font-semibold text-[#45d6c6]">
                    {{ lang === 'en' && cert.issuerEn ? cert.issuerEn : cert.issuer }}
                  </p>
                  <h3 class="mt-1 line-clamp-2 text-sm sm:text-base font-extrabold text-[#f4f4f4]">
                    {{ lang === 'en' && cert.titleEn ? cert.titleEn : cert.title }}
                  </h3>
                  <p class="mt-1 line-clamp-2 text-xs text-[#a2aaa8]">
                    {{ lang === 'en' && cert.statusNoteEn ? cert.statusNoteEn : cert.statusNote }}
                  </p>
                </div>

                <div class="flex items-center justify-between border-t border-[#2c3b3e]/50 pt-2 text-[10px] text-[#a2aaa8]">
                  <span class="font-mono">{{ cert.credentialId || `CERT-0${idx + 1}` }}</span>
                  <span class="inline-flex items-center gap-1 font-semibold text-[#45d6c6]">
                    <Eye class="h-3 w-3" />
                    <span>{{ lang === 'en' ? 'View Detail' : 'Lihat Detail' }}</span>
                  </span>
                </div>
              </div>

              <!-- Overlay Tombol Detail Saat Hover -->
              <div class="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#050708]/85 via-transparent to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100">
                <span class="rounded-lg bg-[#111517]/90 border border-[#2c3b3e] px-2.5 py-1 text-[11px] font-semibold text-[#f4f4f4]">
                  {{ lang === 'en' && cert.issuerEn ? cert.issuerEn : cert.issuer }}
                </span>
                <span class="inline-flex items-center gap-1 rounded-lg bg-[#19b9ac] px-2.5 py-1 text-[11px] font-bold text-[#050708]">
                  <Maximize2 class="h-3 w-3" />
                  <span>{{ lang === 'en' ? 'Detail' : 'Detail' }}</span>
                </span>
              </div>
            </div>

            <!-- Label Bawah Kartu (Mirip SERTIFIKAT / SERTIFIKAT 2) -->
            <div class="mt-3 flex items-center justify-between gap-2 px-1">
              <span class="text-xs font-extrabold uppercase tracking-[0.18em] text-[#45d6c6]">
                {{ lang === 'en' ? `CERTIFICATE ${idx + 1}` : `SERTIFIKAT ${idx + 1}` }}
              </span>

              <button
                type="button"
                @click.stop="openDetail(cert, idx)"
                class="inline-flex items-center gap-1 rounded-lg bg-[#1b2224] px-2.5 py-1 text-[11px] font-semibold text-[#f4f4f4] transition hover:bg-[#19b9ac] hover:text-[#050708]"
              >
                <Eye class="h-3 w-3" />
                <span>{{ lang === 'en' ? 'Detail' : 'Detail' }}</span>
              </button>
            </div>
          </article>
        </div>

        <!-- Banner "More Achievements Coming Soon" Full Width -->
        <div class="group wm-motion-card mt-5 rounded-2xl border border-[#2c3b3e]/70 bg-[#111517]/90 px-5 py-7 text-center transition duration-300 hover:border-[#45d6c6]/40">
          <div class="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1b2224] text-[#45d6c6] transition duration-300 group-hover:scale-110 group-hover:bg-[#19b9ac] group-hover:text-[#050708]">
            <Award class="h-5 w-5" />
          </div>
          <h3 class="text-sm sm:text-base font-extrabold uppercase tracking-[0.14em] text-[#f4f4f4]">
            {{ lang === 'en' ? 'MORE ACHIEVEMENTS COMING SOON.' : 'LEBIH BANYAK PENCAPAIAN SEGERA HADIR.' }}
          </h3>
          <p class="mt-1 text-xs text-[#a2aaa8]">
            {{
              lang === 'en'
                ? 'Certificates and achievements will be updated here.'
                : 'Sertifikat dan pencapaian akan terus ditambahkan di sini.'
            }}
          </p>
        </div>
      </div>
    </div>

    <!-- Modal Detail Sertifikat -->
    <Teleport to="body">
      <div
        v-if="activeCert"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[#050708]/80 p-4 backdrop-blur-sm"
        @click.self="closeDetail"
      >
        <div class="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#2c3b3e] bg-[#111517] shadow-2xl">
          <div class="flex items-center justify-between gap-3 border-b border-[#2c3b3e]/70 px-5 py-4">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-[0.18em] text-[#45d6c6]">
                {{ lang === 'en' ? `CERTIFICATE ${activeIndex + 1} DETAIL` : `DETAIL SERTIFIKAT ${activeIndex + 1}` }}
              </span>
              <h3 class="mt-0.5 text-base sm:text-lg font-extrabold text-[#f4f4f4]">
                {{ lang === 'en' && activeCert.titleEn ? activeCert.titleEn : activeCert.title }}
              </h3>
            </div>

            <button
              type="button"
              @click="closeDetail"
              aria-label="Close certificate detail"
              class="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1b2224] text-[#a2aaa8] transition hover:bg-[#19b9ac] hover:text-[#050708]"
            >
              <X class="h-4 w-4" />
            </button>
          </div>

          <div class="space-y-4 p-5">
            <div v-if="getCertImage(activeCert, activeIndex)" class="overflow-hidden rounded-2xl border border-[#2c3b3e]/70 bg-[#0b0e10]">
              <img
                :src="getCertImage(activeCert, activeIndex)"
                :alt="lang === 'en' && activeCert.titleEn ? activeCert.titleEn : activeCert.title"
                class="max-h-[340px] w-full object-contain mx-auto"
              />
            </div>

            <div class="grid grid-cols-1 gap-3 rounded-2xl border border-[#2c3b3e]/60 bg-[#0b0e10]/80 p-4 sm:grid-cols-3 text-xs">
              <div>
                <p class="font-bold uppercase tracking-wider text-[#45d6c6]">
                  {{ lang === 'en' ? 'Issuer' : 'Penerbit' }}
                </p>
                <p class="mt-1 font-semibold text-[#f4f4f4]">
                  {{ lang === 'en' && activeCert.issuerEn ? activeCert.issuerEn : activeCert.issuer }}
                </p>
              </div>

              <div>
                <p class="font-bold uppercase tracking-wider text-[#45d6c6]">
                  {{ lang === 'en' ? 'Year' : 'Tahun' }}
                </p>
                <p class="mt-1 font-mono font-semibold text-[#f4f4f4]">
                  {{ activeCert.year }}
                </p>
              </div>

              <div>
                <p class="font-bold uppercase tracking-wider text-[#45d6c6]">
                  {{ lang === 'en' ? 'Credential ID' : 'ID / Kode' }}
                </p>
                <p class="mt-1 font-mono font-semibold text-[#f4f4f4]">
                  {{ activeCert.credentialId || `CERT-0${activeIndex + 1}` }}
                </p>
              </div>
            </div>

            <div class="space-y-1.5 text-sm text-[#a2aaa8] leading-relaxed">
              <p class="text-[#f4f4f4]">
                {{ lang === 'en' && activeCert.statusNoteEn ? activeCert.statusNoteEn : activeCert.statusNote }}
              </p>
              <p v-if="activeCert.description || activeCert.descriptionEn">
                {{ lang === 'en' && activeCert.descriptionEn ? activeCert.descriptionEn : activeCert.description }}
              </p>
            </div>

            <div class="flex justify-end pt-2">
              <button
                type="button"
                @click="closeDetail"
                class="rounded-xl bg-[#19b9ac] px-4 py-2 text-xs font-bold text-[#050708] transition hover:bg-[#45d6c6]"
              >
                {{ lang === 'en' ? 'Close' : 'Tutup' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { Award, Eye, Maximize2, X } from 'lucide-vue-next'
import type { CertificateEntry, ExperienceEntry } from '~/data/portfolioData'

defineProps<{
  experiences: ExperienceEntry[]
  certificates: CertificateEntry[]
}>()

const { lang, t } = useSitePreferences()

const activeCert = ref<CertificateEntry | null>(null)
const activeIndex = ref(0)

// Gambar sertifikat pertama diarahkan ke CyberLabs secara default jika belum diisi di data
const getCertImage = (cert: CertificateEntry, index: number) => {
  if (cert.image) return cert.image
  if (index === 0) return '/images/sertifikat-cyberlabs.jpg'
  return ''
}

const openDetail = (cert: CertificateEntry, index: number) => {
  activeCert.value = cert
  activeIndex.value = index
}

const closeDetail = () => {
  activeCert.value = null
}

const experienceType = (type: ExperienceEntry['type']) => {
  if (type === 'PKL') return lang.value === 'en' ? t.value.internshipType : type
  return lang.value === 'en' ? t.value.organizationType : type
}
</script>