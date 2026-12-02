<template>
  <section id="home" class="wm-hero relative pt-8 pb-14 sm:pt-12 md:pt-16 md:pb-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <!-- BAGIAN KIRI: Teks Intro & CTA -->
        <div class="wm-hero__intro lg:col-span-7 space-y-4 sm:space-y-5 text-left">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full wm-surface text-[11px] font-bold tracking-[0.14em] wm-accent-text uppercase max-w-full">
            <Sparkles class="wm-hero__sparkle w-3.5 h-3.5 shrink-0" />
            <span class="truncate">{{ lang === 'en' && taglineEn ? taglineEn : tagline }}</span>
          </div>

          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] wm-text-main break-words">
            {{ owner.name }}
          </h1>

          <p v-if="owner.classAndMajor" class="text-xs sm:text-sm font-semibold wm-accent-text">
            {{ lang === 'en' && owner.classAndMajorEn ? owner.classAndMajorEn : owner.classAndMajor }}
          </p>

          <div class="wm-hero__role min-h-[2rem] flex items-center gap-2 text-base sm:text-2xl font-semibold wm-accent-text">
            <span>{{ typedRole }}</span>
            <span class="wm-hero__caret inline-block w-0.5 h-5 sm:h-6 bg-[var(--wm-accent)] shrink-0" />
          </div>

          <p class="text-sm sm:text-base wm-text-muted max-w-2xl leading-relaxed">
            {{ lang === 'en' && owner.bioEn ? owner.bioEn : owner.bio }}
          </p>

          <p class="text-xs font-semibold tracking-[0.18em] wm-accent-text uppercase">
            {{ heroPill }}
          </p>

          <div class="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              class="wm-motion-card wm-glow-hover inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#19b9ac] hover:bg-[#0f9f92] text-[#050708] font-bold text-sm transition w-full sm:w-auto"
            >
              <FolderKanban class="w-4 h-4" />
              <span>{{ t.exploreProjects }}</span>
            </a>

            <a
              v-if="owner.cvUrl"
              :href="owner.cvUrl"
              download
              class="wm-motion-card wm-glow-hover inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl wm-surface wm-text-main font-semibold text-sm transition w-full sm:w-auto"
            >
              <Download class="w-4 h-4 wm-accent-text" />
              <span>{{ t.downloadCv }}</span>
            </a>

            <a
              href="#contact"
              class="wm-motion-card wm-glow-hover inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl wm-glass wm-text-main font-semibold text-sm transition w-full sm:w-auto"
            >
              <Send class="w-4 h-4 wm-accent-text" />
              <span>{{ t.contactMe }}</span>
            </a>
          </div>
        </div>

        <!-- BAGIAN KANAN: Card Foto & Mini Player 1 Lagu di Bagian Bawah -->
        <div class="lg:col-span-5 w-full">
          <div class="wm-hero__portrait wm-glow-hover relative w-full aspect-[4/5] rounded-[32px] overflow-hidden border border-[#2c3b3e]/60 shadow-2xl group bg-[#111517]">
            <!-- Foto Utama -->
            <img
              :src="owner.avatarUrl || '/images/hero-photo.jpg'"
              :alt="owner.fullName || owner.name"
              loading="eager"
              class="wm-hero__image w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <!-- Gradasi overlay agar teks & kontrol tetap jelas terbaca -->
            <div class="absolute inset-0 bg-gradient-to-t from-[#090d0e]/95 via-[#090d0e]/20 to-[#090d0e]/65" />

            <!-- Nama & Role di Bagian Tengah Atas Foto -->
            <div class="absolute top-6 inset-x-6 text-center space-y-1 pointer-events-none">
              <h2 class="text-xl sm:text-2xl font-extrabold text-[#f4f4f4] tracking-tight drop-shadow-md">
                {{ owner.fullName || owner.name }}
              </h2>
              <p class="text-xs sm:text-sm font-semibold text-[#45d6c6] drop-shadow-md">
                {{
                  lang === 'en'
                    ? (owner.classAndMajorEn || 'Software Engineer')
                    : (owner.classAndMajor || 'Rekayasa Perangkat Lunak')
                }}
              </p>
            </div>

            <!-- Mini Player 1 Lagu di Bagian Bawah Foto -->
            <div class="absolute bottom-4 inset-x-4 bg-[#111517]/90 backdrop-blur-md border border-[#2c3b3e]/70 rounded-2xl p-3 shadow-lg space-y-2">
              <div class="flex items-center gap-3">
                <div class="w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-[#2c3b3e]/60 bg-[#1b2224]">
                  <img
                    :src="chillTrack.cover"
                    :alt="chillTrack.title"
                    class="w-full h-full object-cover"
                  />
                </div>

                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] uppercase tracking-wider text-[#45d6c6] font-bold truncate">
                      {{ lang === 'en' ? 'favorite song' : 'Lagu favorit' }}
                    </span>
                    <div class="flex items-center gap-2 shrink-0">
                      <span
                        class="wm-hero__equalizer"
                        :class="{ 'is-playing': isPlaying }"
                        aria-hidden="true"
                      >
                        <span v-for="bar in 3" :key="bar" />
                      </span>
                      <span class="text-[10px] font-mono text-[#a2aaa8]">
                        {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
                      </span>
                    </div>
                  </div>

                  <p class="text-xs font-bold text-[#f4f4f4] truncate">
                    {{ chillTrack.title }}
                  </p>
                  <p class="text-[11px] text-[#a2aaa8] truncate">
                    {{ chillTrack.artist }}
                  </p>
                </div>

                <button
                  type="button"
                  @click="togglePlay"
                  :aria-label="isPlaying ? 'Pause chill track' : 'Play chill track'"
                  class="w-9 h-9 rounded-full bg-[#19b9ac] hover:bg-[#0f9f92] text-[#050708] flex items-center justify-center transition shrink-0 shadow-md"
                >
                  <Pause v-if="isPlaying" class="w-4 h-4" />
                  <Play v-else class="w-4 h-4 ml-0.5" />
                </button>
              </div>

              <!-- Progress Bar Interaktif -->
              <input
                type="range"
                min="0"
                :max="duration || 0"
                step="0.1"
                :value="currentTime"
                @input="seekTrack"
                aria-label="Seek chill track position"
                class="w-full accent-[#19b9ac] cursor-pointer h-1 bg-[#2c3b3e]/60 rounded-lg block"
              />

              <p v-if="playbackError" role="alert" class="text-[10px] text-red-400">
                {{ playbackError }}
              </p>
            </div>

            <audio
              ref="audioRef"
              :src="chillTrack.src"
              preload="metadata"
              @loadedmetadata="onLoadedMetadata"
              @timeupdate="onTimeUpdate"
              @ended="onTrackEnded"
              @error="onAudioError"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import {
  Download,
  FolderKanban,
  Pause,
  Play,
  Send,
  Sparkles
} from 'lucide-vue-next'

const props = defineProps<{
  owner: {
    name: string
    fullName: string
    classAndMajor?: string
    classAndMajorEn?: string
    roles: string[]
    rolesEn?: string[]
    bio: string
    bioEn?: string
    avatarUrl: string
    cvUrl?: string
  }
  tagline: string
  taglineEn?: string
  heroPill: string
}>()

const { lang, t } = useSitePreferences()

// Satu lagu santai pilihan
const chillTrack = {
  title: 'Mencintaimu',
  artist: 'Sal Priadi',
  src: '/audio/lagu5.mp3',
  cover: '/images/cover5.jpg'
}

const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const playbackError = ref('')
const audioRef = ref<HTMLAudioElement | null>(null)

const togglePlay = async () => {
  const el = audioRef.value
  if (!el) return
  playbackError.value = ''

  try {
    if (isPlaying.value) {
      el.pause()
      isPlaying.value = false
    } else {
      await el.play()
      isPlaying.value = true
    }
  } catch (error) {
    isPlaying.value = false
    playbackError.value = lang.value === 'en'
      ? 'Unable to play track. Check /audio/lagu5.mp3.'
      : 'Lagu tidak bisa diputar. Cek file /audio/lagu5.mp3.'
    console.error('Audio playback error:', error)
  }
}

const onLoadedMetadata = () => {
  if (audioRef.value && Number.isFinite(audioRef.value.duration)) {
    duration.value = audioRef.value.duration
  }
}

const onTimeUpdate = () => {
  if (audioRef.value) {
    currentTime.value = audioRef.value.currentTime || 0
  }
}

const seekTrack = (event: Event) => {
  const target = event.target as HTMLInputElement
  const nextTime = Number(target.value)
  if (audioRef.value && Number.isFinite(nextTime)) {
    audioRef.value.currentTime = nextTime
    currentTime.value = nextTime
  }
}

const onTrackEnded = () => {
  isPlaying.value = false
  currentTime.value = 0
}

const onAudioError = () => {
  isPlaying.value = false
  playbackError.value = lang.value === 'en'
    ? 'Audio file could not be loaded.'
    : 'File audio tidak dapat dimuat.'
}

const formatTime = (sec: number) => {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00'
  const minutes = Math.floor(sec / 60)
  const seconds = Math.floor(sec % 60)
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
}

// Efek ketik peran
const activeRoles = computed(() =>
  lang.value === 'en' && props.owner.rolesEn?.length ? props.owner.rolesEn : props.owner.roles
)

const typedRole = ref('')
let motionPreference: MediaQueryList | undefined
let roleIndex = 0
let charIndex = 0
let deleting = false
let typingTimer: ReturnType<typeof setTimeout> | undefined

const tickTyping = () => {
  const list = activeRoles.value
  if (!list.length) return
  const current = list[roleIndex % list.length] ?? ''

  if (!deleting) {
    charIndex++
    typedRole.value = current.slice(0, charIndex)
    if (charIndex >= current.length) {
      deleting = true
      typingTimer = setTimeout(tickTyping, 1700)
      return
    }
  } else {
    charIndex--
    typedRole.value = current.slice(0, charIndex)
    if (charIndex <= 0) {
      deleting = false
      roleIndex++
    }
  }
  typingTimer = setTimeout(tickTyping, deleting ? 45 : 85)
}

const restartTyping = () => {
  if (typingTimer) clearTimeout(typingTimer)
  roleIndex = 0
  charIndex = 0
  deleting = false
  const firstRole = activeRoles.value[0] ?? ''
  if (motionPreference?.matches) {
    typedRole.value = firstRole
    return
  }
  typedRole.value = ''
  tickTyping()
}

onMounted(() => {
  motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionPreference.addEventListener('change', restartTyping)
  restartTyping()
})

watch([lang, activeRoles], restartTyping)

onBeforeUnmount(() => {
  if (typingTimer) clearTimeout(typingTimer)
  motionPreference?.removeEventListener('change', restartTyping)
  audioRef.value?.pause()
})
</script>