<template>
  <section id="home" class="wm-hero relative pt-8 pb-14 sm:pt-12 md:pt-16 md:pb-24">
    <div class="max-w-6xl mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div class="wm-hero__intro lg:col-span-7 space-y-4 sm:space-y-5 text-left">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full wm-surface text-[11px] font-bold tracking-[0.14em] wm-accent-text uppercase max-w-full">
            <Sparkles class="w-3.5 h-3.5 shrink-0" />
            <span class="truncate">{{ lang === 'en' && taglineEn ? taglineEn : tagline }}</span>
          </div>

          <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] wm-text-main break-words">
            {{ owner.name }}
          </h1>

          <p v-if="owner.classAndMajor" class="text-xs sm:text-sm font-semibold wm-accent-text">
            {{ lang === 'en' && owner.classAndMajorEn ? owner.classAndMajorEn : owner.classAndMajor }}
          </p>

          <div class="min-h-[2rem] flex items-center gap-2 text-base sm:text-2xl font-semibold wm-accent-text">
            <span>{{ typedRole }}</span>
            <span class="inline-block w-0.5 h-5 sm:h-6 bg-[var(--wm-accent)] animate-pulse shrink-0" />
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

        <!-- 4 Lagu Favorit Player -->
        <div class="lg:col-span-5 w-full">
          <div class="wm-motion-card wm-glass rounded-3xl p-5 sm:p-6 border border-[#2c3b3e]/60 shadow-xl space-y-4">
            <!-- Header Judul & Deskripsi -->
            <div class="space-y-1">
              <div class="flex items-center justify-between gap-2">
                <h2 class="text-lg sm:text-xl font-extrabold tracking-tight text-[#f4f4f4]">
                  {{ lang === 'en' ? 'Daily Rotation' : 'Playlist Favorit' }}
                </h2>
                <span class="text-[11px] font-mono text-[#45d6c6] bg-[#111517] px-2 py-0.5 rounded-md border border-[#2c3b3e]/60">
                  {{ currentIndex + 1 }}/{{ playlist.length }}
                </span>
              </div>
              <p class="text-xs text-[#a2aaa8] leading-relaxed">
                {{
                  lang === 'en'
                    ? 'A curated collection of 4 favorite tracks that keep me focused and inspired.'
                    : '4 lagu favorit pilihan yang menemani fokus dan semangat saat ngoding.'
                }}
              </p>
            </div>

            <!-- Kartu Lagu Aktif -->
            <div class="rounded-2xl bg-[#111517] border border-[#2c3b3e]/70 p-3.5 sm:p-4 space-y-3">
              <div class="flex items-start gap-3.5">
                <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden shrink-0 border border-[#2c3b3e]/70 bg-[#1b2224]/40">
                  <img
                    :src="currentTrack.cover"
                    :alt="`${currentTrack.title} cover`"
                    loading="eager"
                    class="w-full h-full object-cover"
                  />
                </div>

                <!-- Info Lagu Aktif + Kontrol -->
                <div class="flex-1 min-w-0 flex flex-col justify-between min-h-[5rem] sm:min-h-[6rem]">
                  <div class="flex items-start justify-between gap-2">
                    <div class="min-w-0">
                      <h3 class="text-sm sm:text-base font-bold text-[#f4f4f4] truncate leading-snug">
                        {{ currentTrack.title }}
                      </h3>
                      <p class="text-xs text-[#a2aaa8] truncate">
                        {{ currentTrack.artist }}
                      </p>
                    </div>
                    <span class="w-5 h-5 rounded-full bg-[#1b2224] text-[#45d6c6] flex items-center justify-center shrink-0">
                      <Volume2 v-if="isPlaying" class="w-3 h-3" />
                      <Music2 v-else class="w-3 h-3" />
                    </span>
                  </div>

                  <div class="flex items-center justify-between gap-2 pt-2">
                    <span class="text-[11px] font-mono text-[#a2aaa8]">
                      {{ formatTime(currentTime) }} / {{ formatTime(currentTrackDuration) }}
                    </span>

                    <div class="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        @click="prevTrack"
                        aria-label="Previous track"
                        class="w-7 h-7 rounded-lg bg-[#1b2224]/60 hover:bg-[#1b2224] text-[#f4f4f4] flex items-center justify-center transition"
                      >
                        <SkipBack class="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        @click="nextTrack"
                        aria-label="Next track"
                        class="w-7 h-7 rounded-lg bg-[#1b2224]/60 hover:bg-[#1b2224] text-[#f4f4f4] flex items-center justify-center transition"
                      >
                        <SkipForward class="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        @click="togglePlay"
                        aria-label="Play or pause track"
                        class="w-8 h-8 rounded-full bg-[#19b9ac] hover:bg-[#0f9f92] text-[#050708] flex items-center justify-center transition shadow-md"
                      >
                        <Pause v-if="isPlaying" class="w-3.5 h-3.5" />
                        <Play v-else class="w-3.5 h-3.5 ml-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <p v-if="playbackError" role="alert" class="text-[11px] text-red-400">
                {{ playbackError }}
              </p>

              <!-- Progress Bar Tipis -->
              <input
                type="range"
                min="0"
                :max="currentTrackDuration || 0"
                step="0.1"
                :value="currentTime"
                @input="seekTrack"
                aria-label="Seek audio position"
                class="w-full accent-[#19b9ac] cursor-pointer h-1 bg-[#2c3b3e]/50 rounded-lg block"
              />
            </div>

            <!-- Daftar 4 Lagu -->
            <div class="divide-y divide-[#2c3b3e]/30 rounded-2xl bg-[#111517]/75 border border-[#2c3b3e]/50 overflow-hidden">
              <button
                v-for="(track, index) in playlist"
                :key="track.id"
                type="button"
                @click="selectTrack(index)"
                class="wm-motion-card wm-glow-hover relative w-full flex items-center justify-between gap-3 px-3.5 py-2 text-left transition"
                :class="
                  index === currentIndex
                    ? 'bg-[#1b2224]/75 text-[#f4f4f4]'
                    : 'text-[#a2aaa8] hover:bg-[#1b2224]/35 hover:text-[#f4f4f4]'
                "
              >
                <div class="flex items-center gap-3 min-w-0">
                  <span
                    class="w-4 text-right text-xs font-mono shrink-0"
                    :class="index === currentIndex ? 'text-[#45d6c6] font-bold' : 'text-[#a2aaa8]'"
                  >
                    <Volume2 v-if="index === currentIndex && isPlaying" class="w-3.5 h-3.5 inline text-[#45d6c6]" />
                    <span v-else>{{ index + 1 }}</span>
                  </span>

                  <img
                    :src="track.cover"
                    alt=""
                    loading="lazy"
                    class="w-9 h-9 rounded-lg object-cover shrink-0 border border-[#2c3b3e]/50"
                  />

                  <div class="min-w-0">
                    <p
                      class="text-xs sm:text-[13px] font-semibold truncate leading-tight"
                      :class="index === currentIndex ? 'text-[#f4f4f4]' : 'text-[#f4f4f4]/90'"
                    >
                      {{ track.title }}
                    </p>
                    <p class="text-[11px] text-[#a2aaa8] truncate leading-tight mt-0.5">
                      {{ track.artist }}
                    </p>
                  </div>
                </div>

                <span
                  class="text-[11px] font-mono shrink-0"
                  :class="index === currentIndex ? 'text-[#45d6c6]' : 'text-[#a2aaa8]'"
                >
                  {{ formatTrackDuration(index) }}
                </span>
              </button>
            </div>

            <audio
              ref="audioRef"
              :src="currentTrack.src"
              preload="metadata"
              @timeupdate="onTimeUpdate"
              @loadedmetadata="onLoadedMetadata"
              @ended="nextTrack"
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
  Music2,
  Pause,
  Play,
  Send,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2
} from 'lucide-vue-next'

interface SongItem {
  id: number
  title: string
  artist: string
  src: string
  duration?: string
  cover?: string
}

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
const playlist = ref<SongItem[]>([
  {
    id: 1,
    title: 'Pergi Tak Meninggalkan',
    artist: 'Ekhsan',
    src: '/audio/lagu1.mp3',
    cover: '/images/cover1.jpg'
  },
  {
    id: 2,
    title: 'Jikalau Kau Cinta',
    artist: 'Judika',
    src: '/audio/lagu2.mp3',
    cover: '/images/cover2.jpg'
  },
  {
    id: 4,
    title: 'The Cure',
    artist: 'Olivia Rodrigo',
    src: '/audio/lagu4.mp3',
    cover: '/images/cover4.jpg'
  },
  {
    id: 5,
    title: 'Mencintaimu',
    artist: 'Sal Priadi',
    src: '/audio/lagu5.mp3',
    cover: '/images/cover5.jpg'
  }
])

const currentIndex = ref(0)
const isPlaying = ref(false)
const currentTime = ref(0)
const duration = ref(0)
const trackDurations = ref<Record<number, number>>({})
const playbackError = ref('')
const audioRef = ref<HTMLAudioElement | null>(null)

const currentTrack = computed<SongItem>(() => {
  return playlist.value[currentIndex.value] ?? playlist.value[0]!
})

const currentTrackDuration = computed(() => {
  return duration.value || trackDurations.value[currentIndex.value] || 0
})

const playCurrent = async () => {
  await nextTick()
  const el = audioRef.value
  if (!el) return
  playbackError.value = ''
  try {
    await el.play()
    isPlaying.value = true
  } catch (error) {
    isPlaying.value = false
    playbackError.value = lang.value === 'en'
      ? 'Unable to play this track. Check the audio file and try again.'
      : 'Lagu tidak dapat diputar. Periksa file audio lalu coba lagi.'
    console.error('Unable to play the selected audio track.', error)
  }
}

const pauseCurrent = () => {
  const el = audioRef.value
  if (!el) return
  el.pause()
  isPlaying.value = false
}

const togglePlay = async () => {
  if (isPlaying.value) {
    pauseCurrent()
  } else {
    await playCurrent()
  }
}

const selectTrack = async (index: number) => {
  if (index === currentIndex.value) {
    await togglePlay()
    return
  }
  currentIndex.value = index
  currentTime.value = 0
  await playCurrent()
}

const nextTrack = async () => {
  currentIndex.value = (currentIndex.value + 1) % playlist.value.length
  currentTime.value = 0
  await playCurrent()
}

const prevTrack = async () => {
  currentIndex.value = (currentIndex.value - 1 + playlist.value.length) % playlist.value.length
  currentTime.value = 0
  await playCurrent()
}

const onTimeUpdate = () => {
  if (audioRef.value) {
    currentTime.value = audioRef.value.currentTime || 0
  }
}

const onLoadedMetadata = () => {
  if (audioRef.value) {
    const loadedDur = audioRef.value.duration || 0
    duration.value = loadedDur
    if (loadedDur > 0) {
      trackDurations.value = {
        ...trackDurations.value,
        [currentIndex.value]: loadedDur
      }
    }
  }
}

const onAudioError = () => {
  isPlaying.value = false
  playbackError.value = lang.value === 'en'
    ? 'Audio file could not be loaded.'
    : 'File audio tidak dapat dimuat.'
  console.error('Unable to load the selected audio file.', audioRef.value?.error)
}

const seekTrack = (event: Event) => {
  const target = event.target as HTMLInputElement
  const newTime = Number(target.value)
  if (audioRef.value) {
    audioRef.value.currentTime = newTime
    currentTime.value = newTime
  }
}

const formatTime = (sec: number) => {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00'
  const minutes = Math.floor(sec / 60)
  const seconds = Math.floor(sec % 60)
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
}

const formatTrackDuration = (index: number) => {
  const manual = playlist.value[index]?.duration
  if (manual) return manual
  const sec = index === currentIndex.value ? duration.value : trackDurations.value[index]
  if (sec && Number.isFinite(sec) && sec > 0) {
    return formatTime(sec)
  }
  return '--:--'
}

const activeRoles = computed(() =>
  lang.value === 'en' && props.owner.rolesEn?.length ? props.owner.rolesEn : props.owner.roles
)

const typedRole = ref('')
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

watch(lang, () => {
  if (typingTimer) clearTimeout(typingTimer)
  charIndex = 0
  deleting = false
  typedRole.value = ''
  tickTyping()
})

onMounted(() => {
  tickTyping()
})

onBeforeUnmount(() => {
  if (typingTimer) clearTimeout(typingTimer)
  audioRef.value?.pause()
})
</script>