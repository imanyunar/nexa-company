<template>
  <div 
    class="rounded-2xl border overflow-hidden relative transition-all"
    :class="isDark 
      ? 'bg-[#0b0e11] border-[#2a2d31] shadow-[0_0_45px_rgba(194,57,216,0.12)]' 
      : 'bg-[#111417] border-slate-800 shadow-[0_20px_50px_rgba(17,20,23,0.22)]'"
  >
    <!-- Top Studio Monitor Bar -->
    <div class="px-5 py-3.5 border-b border-[#2a2d31] bg-[#111417]/95 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
      <div class="flex items-center gap-3">
        <span class="flex items-center gap-1.5 text-stitch-magenta-light font-semibold">
          <span class="w-2 h-2 rounded-full bg-stitch-magenta" :class="isPlaying ? 'animate-ping' : ''"></span>
          <span>TRAILER // {{ releaseOverview.codename }}</span>
        </span>
        <span class="text-[#646a74] hidden sm:inline">|</span>
        <span class="text-[#9d9fa6] hidden sm:inline">{{ currentScene.cue }}</span>
      </div>

      <div class="flex items-center gap-2 text-[11px]">
        <span class="px-2.5 py-0.5 rounded bg-[#1d2023] border border-[#2a2d31] text-[#9d9fa6]">
          {{ currentScene.telemetry }}
        </span>
      </div>
    </div>

    <!-- Main Widescreen Trailer Viewport -->
    <div class="relative min-h-[340px] sm:min-h-[400px] p-6 sm:p-12 flex flex-col justify-between overflow-hidden bg-[#0b0e11] text-[#f4f0ea]">
      <!-- Subtle Tactical Grid & Chromatic Glow -->
      <div 
        class="absolute inset-0 pointer-events-none opacity-[0.07]"
        style="background-image: linear-gradient(to right, #9d9fa6 1px, transparent 1px), linear-gradient(to bottom, #9d9fa6 1px, transparent 1px); background-size: 36px 36px;"
      ></div>
      <div 
        class="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none transition-colors duration-700"
        :class="accentGlowClass"
      ></div>
      <div 
        class="absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl pointer-events-none opacity-30 bg-stitch-purple/20"
      ></div>

      <!-- Scene Header -->
      <div class="relative z-10 flex items-center justify-between gap-4">
        <span 
          class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold uppercase tracking-widest border"
          :class="accentBadgeClass"
        >
          <span>{{ currentScene.kicker }}</span>
        </span>

        <span class="font-mono text-xs text-[#646a74]">
          SCENE {{ currentScene.index }} / 0{{ scenes.length }}
        </span>
      </div>

      <!-- Animated Scene Copy -->
      <transition name="scene-fade" mode="out-in">
        <div :key="currentScene.id" class="relative z-10 my-8 sm:my-10 max-w-3xl space-y-5">
          <h2 class="font-headline text-2xl sm:text-4xl lg:text-[40px] font-semibold tracking-tight leading-[1.18] text-white">
            {{ currentScene.headline }}
          </h2>
          <p class="text-sm sm:text-base text-[#9d9fa6] leading-relaxed max-w-2xl">
            {{ currentScene.subtext }}
          </p>
        </div>
      </transition>

      <!-- Bottom Playback Controls & Scene Selector -->
      <div class="relative z-10 space-y-4">
        <!-- Scene Progress Bars -->
        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="(scene, idx) in scenes"
            :key="scene.id"
            @click="goToScene(idx)"
            class="group text-left space-y-1.5 focus:outline-none"
            :aria-label="`Putar Scene ${scene.index}`"
          >
            <div class="h-1.5 w-full rounded-full bg-[#272a2d] overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-150"
                :class="idx < activeIndex ? 'bg-white' : (idx === activeIndex ? accentBarClass : 'bg-transparent')"
                :style="{ width: idx < activeIndex ? '100%' : (idx === activeIndex ? `${sceneProgress}%` : '0%') }"
              ></div>
            </div>
            <div class="flex items-center justify-between text-[10px] font-mono text-[#646a74] group-hover:text-[#f4f0ea] transition-colors">
              <span>{{ scene.index }}</span>
              <span class="hidden md:inline truncate max-w-[90px]">{{ scene.kicker.split('//')[1]?.trim() }}</span>
            </div>
          </button>
        </div>

        <!-- Transport Controls -->
        <div class="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#2a2d31]/80">
          <div class="flex items-center gap-2">
            <button
              @click="togglePlay"
              class="px-4 py-2 rounded-full bg-white text-[#111417] hover:bg-[#e6e2dc] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-all"
            >
              <span class="material-symbols-outlined text-[16px]">
                {{ isPlaying ? 'pause' : 'play_arrow' }}
              </span>
              <span>{{ isPlaying ? 'Jeda Trailer' : 'Putar Trailer' }}</span>
            </button>

            <button
              @click="prevScene"
              class="w-9 h-9 rounded-full bg-[#191c1f] border border-[#2a2d31] text-[#f4f0ea] hover:bg-[#272a2d] flex items-center justify-center transition-colors"
              aria-label="Scene Sebelumnya"
            >
              <span class="material-symbols-outlined text-[18px]">skip_previous</span>
            </button>

            <button
              @click="nextScene"
              class="w-9 h-9 rounded-full bg-[#191c1f] border border-[#2a2d31] text-[#f4f0ea] hover:bg-[#272a2d] flex items-center justify-center transition-colors"
              aria-label="Scene Berikutnya"
            >
              <span class="material-symbols-outlined text-[18px]">skip_next</span>
            </button>
          </div>

          <a
            href="https://asngo.my.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[11px] font-mono text-emerald-300 hover:underline flex items-center gap-2"
          >
            <span class="material-symbols-outlined text-[15px] text-emerald-400">rocket_launch</span>
            <span>Resmi diluncurkan di asngo.my.id</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { isDark } from '../utils/theme'
import { releaseOverview, trailerScenes } from '../data/upcomingRelease'

const scenes = trailerScenes
const activeIndex = ref(0)
const isPlaying = ref(true)
const sceneProgress = ref(0)

const SCENE_DURATION_MS = 6500
const TICK_MS = 100
let timerId = null

const currentScene = computed(() => scenes[activeIndex.value])

const accentBadgeClass = computed(() => {
  switch (currentScene.value.accent) {
    case 'magenta':
      return 'bg-stitch-magenta/15 border-stitch-magenta/40 text-stitch-magenta-light'
    case 'purple':
      return 'bg-stitch-purple/15 border-stitch-purple/40 text-stitch-purple-light'
    case 'cyan':
      return 'bg-stitch-cyan/15 border-stitch-cyan/40 text-stitch-cyan'
    case 'amber':
      return 'bg-stitch-amber/15 border-stitch-amber/40 text-stitch-amber'
    default:
      return 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
  }
})

const accentBarClass = computed(() => {
  switch (currentScene.value.accent) {
    case 'magenta':
      return 'bg-stitch-magenta'
    case 'purple':
      return 'bg-stitch-purple'
    case 'cyan':
      return 'bg-stitch-cyan'
    case 'amber':
      return 'bg-stitch-amber'
    default:
      return 'bg-emerald-400'
  }
})

const accentGlowClass = computed(() => {
  switch (currentScene.value.accent) {
    case 'magenta':
      return 'bg-stitch-magenta/25'
    case 'purple':
      return 'bg-stitch-purple/25'
    case 'cyan':
      return 'bg-stitch-cyan/20'
    case 'amber':
      return 'bg-stitch-amber/20'
    default:
      return 'bg-emerald-500/20'
  }
})

function startTicker() {
  stopTicker()
  timerId = setInterval(() => {
    if (!isPlaying.value) return
    sceneProgress.value += (TICK_MS / SCENE_DURATION_MS) * 100
    if (sceneProgress.value >= 100) {
      sceneProgress.value = 0
      activeIndex.value = (activeIndex.value + 1) % scenes.length
    }
  }, TICK_MS)
}

function stopTicker() {
  if (timerId) {
    clearInterval(timerId)
    timerId = null
  }
}

function togglePlay() {
  isPlaying.value = !isPlaying.value
}

function goToScene(idx) {
  activeIndex.value = idx
  sceneProgress.value = 0
}

function nextScene() {
  activeIndex.value = (activeIndex.value + 1) % scenes.length
  sceneProgress.value = 0
}

function prevScene() {
  activeIndex.value = (activeIndex.value - 1 + scenes.length) % scenes.length
  sceneProgress.value = 0
}

onMounted(() => {
  startTicker()
})

onUnmounted(() => {
  stopTicker()
})
</script>

<style scoped>
.scene-fade-enter-active,
.scene-fade-leave-active {
  transition: opacity 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.scene-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.scene-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
