<template>
  <section class="max-w-7xl mx-auto px-6 py-16 md:py-24" id="proyek-mendatang">
    <div
      class="p-8 sm:p-12 rounded-2xl border relative overflow-hidden transition-all"
      :class="isDark
        ? 'bg-[#191c1f]/90 border-stitch-magenta/35 shadow-[0_0_40px_rgba(194,57,216,0.1)]'
        : 'bg-gradient-to-br from-white via-[#f8f9ff] to-[#fdf4ff] border-fuchsia-200/80 shadow-[0_12px_40px_rgba(192,38,211,0.06)]'"
    >
      <!-- Top Chromatic Accent Line -->
      <div
        class="absolute top-0 left-0 right-0 h-[2px]"
        style="background: linear-gradient(90deg, #C239D8, #7B68EE, #99D4FF);"
      ></div>

      <!-- Header & CTA -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant">
        <div class="space-y-3 max-w-2xl">
          <div class="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest font-semibold"
            :class="isDark ? 'text-stitch-magenta-light' : 'text-fuchsia-700'"
          >
            <span class="w-2 h-2 rounded-full bg-stitch-magenta animate-ping"></span>
            <span>00 // Sedang Dirakit · {{ releaseOverview.codename }}</span>
          </div>

          <h2 class="font-headline text-2xl sm:text-4xl font-semibold tracking-tight leading-tight">
            {{ releaseOverview.tagline }}
          </h2>

          <p class="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Sebuah platform simulasi &amp; evaluasi bertekanan tinggi sedang disiapkan menuju peluncuran <strong :class="isDark ? 'text-white' : 'text-slate-900'">{{ releaseOverview.targetRelease }}</strong>. Ikuti cuplikan trailer dan peta jalan rilisnya.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <router-link
            to="/rilis"
            class="btn-stitch-primary px-6 py-3 text-xs uppercase tracking-wider font-bold group"
          >
            <span class="material-symbols-outlined text-[17px]">play_circle</span>
            <span>Putar Trailer &amp; Timeline</span>
            <span class="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </router-link>
        </div>
      </div>

      <!-- Mini Timeline Progress Strip -->
      <div class="py-8 border-b border-outline-variant space-y-4">
        <div class="flex items-center justify-between text-xs font-mono">
          <span class="text-on-surface-variant uppercase tracking-wider">Peta Jalan Menuju Rilis</span>
          <span class="font-bold" :class="isDark ? 'text-stitch-cyan' : 'text-violet-700'">
            Progres: {{ releaseOverview.overallProgress }}%
          </span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-5 gap-3">
          <div
            v-for="phase in releaseTimeline"
            :key="phase.phase"
            class="p-3.5 rounded-xl border transition-all space-y-1.5"
            :class="phase.status === 'active'
              ? (isDark ? 'bg-[#111417] border-stitch-magenta/60' : 'bg-fuchsia-50/70 border-fuchsia-300')
              : phase.status === 'done'
                ? (isDark ? 'bg-[#111417] border-emerald-500/40' : 'bg-emerald-50/60 border-emerald-200')
                : (isDark ? 'bg-[#111417]/60 border-[#2a2d31]' : 'bg-white/80 border-slate-200')"
          >
            <div class="flex items-center justify-between text-[11px] font-mono">
              <span class="font-bold">{{ phase.phase }}</span>
              <span
                class="material-symbols-outlined text-[15px]"
                :class="phase.status === 'done' ? 'text-emerald-400' : (phase.status === 'active' ? 'text-stitch-magenta' : 'text-on-surface-variant')"
              >
                {{ phase.status === 'done' ? 'check_circle' : (phase.status === 'active' ? 'bolt' : 'schedule') }}
              </span>
            </div>
            <div class="text-xs font-semibold line-clamp-1">{{ phase.title }}</div>
            <div class="text-[11px] font-mono text-on-surface-variant">{{ phase.period }}</div>
          </div>
        </div>
      </div>

      <!-- 3 Featured Teaser Posts -->
      <div class="pt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        <router-link
          v-for="post in featuredPosts"
          :key="post.id"
          to="/rilis#teaser-posts"
          class="p-5 rounded-xl border transition-all flex flex-col justify-between gap-4 group"
          :class="isDark
            ? 'bg-[#111417] border-[#2a2d31] hover:border-stitch-purple/60'
            : 'bg-white border-slate-200/90 hover:border-violet-300 shadow-sm'"
        >
          <div class="space-y-2.5">
            <div class="flex items-center justify-between text-[11px] font-mono text-on-surface-variant">
              <span class="font-semibold text-stitch-magenta">{{ post.code }} · {{ post.type }}</span>
              <span>{{ post.phaseRef }}</span>
            </div>
            <h3 class="font-headline text-base font-semibold leading-snug group-hover:text-stitch-magenta-light transition-colors">
              {{ post.title }}
            </h3>
            <p class="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
              &ldquo;{{ post.hook }}&rdquo;
            </p>
          </div>

          <div class="flex items-center gap-1.5 text-xs font-mono font-semibold pt-2 border-t border-outline-variant/50"
            :class="isDark ? 'text-stitch-cyan' : 'text-violet-700'"
          >
            <span>Baca Teaser</span>
            <span class="material-symbols-outlined text-[15px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </div>
        </router-link>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { isDark } from '../utils/theme'
import { releaseOverview, releaseTimeline, teaserPosts } from '../data/upcomingRelease'

const featuredPosts = computed(() => teaserPosts.slice(0, 3))
</script>
