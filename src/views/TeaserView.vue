<template>
  <div class="py-16 sm:py-24 transition-colors duration-300">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 space-y-20">

      <!-- 1. CLASSIFIED HEADER -->
      <section class="space-y-8">
        <div class="text-center max-w-3xl mx-auto space-y-5">
          <div
            class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider font-mono shadow-sm"
            :class="isDark
              ? 'border-emerald-500/40 bg-[#191c1f] text-emerald-300'
              : 'border-emerald-200/90 bg-white/95 text-emerald-800 shadow-[0_2px_12px_rgba(16,185,129,0.08)]'"
          >
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>{{ releaseOverview.label }} · {{ releaseOverview.codename }}</span>
          </div>

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-headline font-semibold tracking-tight leading-[1.12]">
            <span class="text-gradient-stitch">ASNGo</span> resmi diluncurkan ke publik.
          </h1>

          <p class="text-on-surface-variant text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            {{ releaseOverview.summary }}
          </p>

          <div class="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="https://asngo.my.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-stitch-primary px-6 py-3 text-xs uppercase tracking-wider font-bold group"
            >
              <span>Kunjungi ASNGo Live</span>
              <span class="material-symbols-outlined text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">arrow_outward</span>
            </a>
            <router-link
              to="/portofolio#asngo"
              class="btn-stitch-secondary px-5 py-3 text-xs uppercase tracking-wider font-semibold"
            >
              <span>Lihat Detail Karya</span>
            </router-link>
          </div>
        </div>

        <!-- Overall Release Progress Strip -->
        <div
          class="p-6 sm:p-8 rounded-2xl border grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          :class="isDark ? 'bg-[#191c1f] border-[#2a2d31]' : 'bg-white/95 border-slate-200/90 shadow-sm'"
        >
          <div class="md:col-span-5 space-y-1">
            <div class="text-xs font-mono uppercase tracking-wider text-on-surface-variant">
              Status Rilis Saat Ini
            </div>
            <div class="text-xl font-headline font-semibold">
              Fase 05: Resmi Rilis Versi 1.0
            </div>
            <a
              href="https://asngo.my.id/"
              target="_blank"
              rel="noopener noreferrer"
              class="text-xs font-mono text-emerald-400 font-semibold hover:underline inline-block"
            >
              {{ releaseOverview.targetRelease }}
            </a>
          </div>

          <div class="md:col-span-7 space-y-2.5">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="text-on-surface-variant">Progres Keseluruhan Menuju Rilis</span>
              <span class="font-bold text-emerald-400">{{ releaseOverview.overallProgress }}%</span>
            </div>
            <div
              class="h-2.5 w-full rounded-full overflow-hidden"
              :class="isDark ? 'bg-[#111417]' : 'bg-slate-100'"
            >
              <div
                class="h-full rounded-full transition-all duration-700"
                style="background: linear-gradient(90deg, #10b981 0%, #C239D8 55%, #99D4FF 100%);"
                :style="{ width: `${releaseOverview.overallProgress}%` }"
              ></div>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-on-surface-variant pt-1">
              <span>Fondasi Server</span>
              <span>Mesin CAT</span>
              <span>Telemetri</span>
              <span class="text-emerald-400 font-semibold">Live Production (asngo.my.id)</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. PROMO VIDEO & INTERACTIVE TRAILER PLAYER -->
      <section class="space-y-6" id="trailer">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs uppercase tracking-widest text-on-surface-variant font-mono font-semibold">
              01 // Video Promosi &amp; Trailer Rilis
            </span>
            <h2 class="mt-2 font-headline text-2xl sm:text-3xl font-semibold tracking-tight">
              Video Peluncuran Resmi ASNGo
            </h2>
          </div>
          <p class="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Cuplikan resmi platform tryout SKD CPNS ASNGo beserta arsip transmisi pra-rilis dari dapur studio.
          </p>
        </div>

        <div
          class="rounded-2xl overflow-hidden border"
          :class="isDark ? 'bg-[#0b0e11] border-emerald-500/35 shadow-2xl' : 'bg-slate-900 border-slate-300 shadow-lg'"
        >
          <div
            class="px-4 py-2.5 border-b flex items-center justify-between text-xs font-mono"
            :class="isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant' : 'bg-slate-100 border-slate-200 text-slate-700'"
          >
            <span>https://asngo.my.id/</span>
            <span class="text-emerald-400 font-semibold">Official Launch Video</span>
          </div>
          <div class="aspect-video w-full bg-black">
            <video
              src="/assets/projects/asngo-promo.mp4"
              class="w-full h-full object-contain bg-black"
              controls
              autoplay
              muted
              loop
              playsinline
              preload="metadata"
            >
              Browser Anda tidak mendukung pemutar video HTML5.
            </video>
          </div>
        </div>

        <TeaserTrailerPlayer />
      </section>

      <!-- 3. TEASER & TRAILER POSTS -->
      <section class="space-y-8" id="teaser-posts">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-6">
          <div>
            <span class="text-xs uppercase tracking-widest text-on-surface-variant font-mono font-semibold">
              02 // Arsip Post Teaser &amp; Devlog
            </span>
            <h2 class="mt-2 font-headline text-2xl sm:text-3xl font-semibold tracking-tight">
              Seri Post Pra-Rilis
            </h2>
          </div>

          <!-- Type Filter -->
          <div
            class="inline-flex items-center gap-1.5 p-1 rounded-xl border text-xs self-start md:self-auto"
            :class="isDark ? 'bg-[#191c1f] border-[#2a2d31]' : 'bg-slate-100 border-slate-200'"
          >
            <button
              v-for="filter in postFilters"
              :key="filter.id"
              @click="selectedType = filter.id"
              class="px-3 py-1.5 rounded-lg font-mono font-medium transition-all"
              :class="selectedType === filter.id
                ? (isDark ? 'bg-white text-[#111417] font-bold' : 'bg-[#161c24] text-white font-bold')
                : (isDark ? 'text-on-surface-variant hover:text-white' : 'text-slate-600 hover:text-slate-900')"
            >
              {{ filter.label }}
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article
            v-for="post in filteredPosts"
            :key="post.id"
            class="p-6 sm:p-8 rounded-2xl border flex flex-col justify-between gap-6 transition-all group relative overflow-hidden"
            :class="isDark
              ? 'bg-[#191c1f] border-[#2a2d31] hover:border-stitch-magenta/50'
              : 'bg-white/95 border-slate-200/90 hover:border-violet-300 shadow-[0_4px_20px_rgba(15,23,42,0.03)] hover:shadow-[0_14px_32px_rgba(124,58,237,0.08)]'"
          >
            <div class="space-y-4">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-2">
                  <span
                    class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold uppercase tracking-wider border"
                    :class="getAccentClasses(post.accent).badge"
                  >
                    {{ post.type }}
                  </span>
                  <span class="text-xs font-mono text-on-surface-variant">{{ post.code }}</span>
                </div>
                <span class="text-[11px] font-mono text-on-surface-variant">{{ post.date }}</span>
              </div>

              <h3 class="font-headline text-xl sm:text-2xl font-semibold tracking-tight leading-snug">
                {{ post.title }}
              </h3>

              <p
                class="text-sm font-medium italic border-l-2 pl-3.5 py-0.5"
                :class="[getAccentClasses(post.accent).border, isDark ? 'text-[#f4f0ea]' : 'text-slate-800']"
              >
                &ldquo;{{ post.hook }}&rdquo;
              </p>

              <p class="text-sm text-on-surface-variant leading-relaxed">
                {{ post.body }}
              </p>
            </div>

            <div class="space-y-4 pt-4 border-t border-outline-variant/60">
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in post.tags"
                  :key="tag"
                  class="px-2.5 py-1 rounded text-[11px] font-mono border"
                  :class="isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant' : 'bg-slate-50 border-slate-200 text-slate-700'"
                >
                  {{ tag }}
                </span>
              </div>

              <div class="flex items-center justify-between gap-3 pt-1">
                <span class="text-[11px] font-mono text-on-surface-variant">
                  Terkait: {{ post.phaseRef }}
                </span>

                <div class="flex items-center gap-2">
                  <button
                    @click="copyCaption(post)"
                    class="px-3 py-1.5 rounded-lg border text-[11px] font-mono font-semibold inline-flex items-center gap-1.5 transition-all"
                    :class="copiedPostId === post.id
                      ? (isDark ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' : 'bg-emerald-50 border-emerald-300 text-emerald-700')
                      : (isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant hover:text-white' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100')"
                  >
                    <span class="material-symbols-outlined text-[14px]">
                      {{ copiedPostId === post.id ? 'check' : 'content_copy' }}
                    </span>
                    <span>{{ copiedPostId === post.id ? 'Tersalin' : 'Salin Caption' }}</span>
                  </button>

                  <button
                    @click="activePost = post"
                    class="px-3 py-1.5 rounded-lg border text-[11px] font-mono font-semibold inline-flex items-center gap-1 transition-all"
                    :class="isDark ? 'bg-[#272a2d] border-[#484740] text-white hover:bg-[#323538]' : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'"
                  >
                    <span>Detail</span>
                    <span class="material-symbols-outlined text-[14px]">arrow_outward</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <!-- 4. TIMELINE MENUJU PERILISAN -->
      <section class="space-y-10" id="timeline">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-6">
          <div>
            <span class="text-xs uppercase tracking-widest text-on-surface-variant font-mono font-semibold">
              03 // Peta Jalan Rilis
            </span>
            <h2 class="mt-2 font-headline text-2xl sm:text-3xl font-semibold tracking-tight">
              Timeline Pengembangan Hingga Peluncuran
            </h2>
          </div>
          <p class="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Sprint pengembangan padat dari penguncian fondasi server hingga pembukaan akses publik pada akhir Desember 2026.
          </p>
        </div>

        <div class="relative space-y-6">
          <!-- Vertical Line -->
          <div
            class="hidden sm:block absolute left-6 top-6 bottom-6 w-px"
            :class="isDark ? 'bg-[#2a2d31]' : 'bg-slate-200'"
          ></div>

          <div
            v-for="item in releaseTimeline"
            :key="item.phase"
            class="relative sm:pl-16"
          >
            <!-- Timeline Node -->
            <div
              class="hidden sm:flex absolute left-2.5 top-7 w-7 h-7 rounded-full border items-center justify-center z-10"
              :class="item.status === 'done'
                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                : item.status === 'active'
                  ? 'bg-stitch-magenta/20 border-stitch-magenta text-stitch-magenta-light shadow-[0_0_15px_rgba(194,57,216,0.4)]'
                  : (isDark ? 'bg-[#191c1f] border-[#2a2d31] text-[#646a74]' : 'bg-white border-slate-300 text-slate-400')"
            >
              <span class="material-symbols-outlined text-[15px]">
                {{ item.status === 'done' ? 'check' : (item.status === 'active' ? 'bolt' : 'schedule') }}
              </span>
            </div>

            <!-- Phase Card -->
            <div
              class="p-6 sm:p-8 rounded-2xl border transition-all space-y-5"
              :class="[
                item.status === 'active'
                  ? (isDark ? 'bg-[#191c1f] border-stitch-magenta/50 shadow-[0_0_30px_rgba(194,57,216,0.12)]' : 'bg-white border-fuchsia-300 shadow-[0_8px_30px_rgba(192,38,211,0.08)]')
                  : (isDark ? 'bg-[#191c1f] border-[#2a2d31]' : 'bg-white/95 border-slate-200/90 shadow-sm')
              ]"
            >
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 flex-wrap">
                  <span class="font-mono text-xs font-bold uppercase tracking-wider" :class="getAccentClasses(item.accent).text">
                    {{ item.phase }}
                  </span>
                  <span class="text-on-surface-variant">·</span>
                  <span class="font-mono text-xs text-on-surface-variant">{{ item.period }}</span>
                </div>

                <span
                  class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-semibold border self-start sm:self-auto"
                  :class="item.status === 'done'
                    ? (isDark ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-700')
                    : item.status === 'active'
                      ? (isDark ? 'bg-stitch-magenta/15 border-stitch-magenta/40 text-stitch-magenta-light' : 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-700')
                      : (isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant' : 'bg-slate-100 border-slate-200 text-slate-600')"
                >
                  <span
                    v-if="item.status === 'active'"
                    class="w-1.5 h-1.5 rounded-full bg-stitch-magenta animate-ping"
                  ></span>
                  <span>{{ item.statusLabel }}</span>
                </span>
              </div>

              <div class="space-y-2">
                <h3 class="font-headline text-xl sm:text-2xl font-semibold">
                  {{ item.title }}
                </h3>
                <p class="text-sm text-on-surface-variant leading-relaxed">
                  {{ item.summary }}
                </p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div
                  v-for="(milestone, mIdx) in item.milestones"
                  :key="mIdx"
                  class="p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5"
                  :class="isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant' : 'bg-slate-50/90 border-slate-200/80 text-slate-700'"
                >
                  <span
                    class="material-symbols-outlined text-[16px] shrink-0 mt-0.5"
                    :class="item.status === 'done' ? 'text-emerald-400' : getAccentClasses(item.accent).text"
                  >
                    {{ item.status === 'done' ? 'check_circle' : 'radio_button_checked' }}
                  </span>
                  <span>{{ milestone }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. OFFICIAL LAUNCH CTA -->
      <section>
        <div
          class="p-8 sm:p-12 rounded-2xl border relative overflow-hidden transition-all"
          :class="isDark
            ? 'bg-[#191c1f] border-emerald-500/35'
            : 'bg-gradient-to-br from-white via-[#f8f9ff] to-[#ecfdf5] border-emerald-200/80 shadow-[0_12px_40px_rgba(16,185,129,0.06)]'"
        >
          <div class="max-w-2xl space-y-5 relative z-10">
            <div class="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
              <span class="material-symbols-outlined text-base">rocket_launch</span>
              <span>Resmi Diluncurkan · Desember 2026</span>
            </div>

            <h2 class="font-headline text-2xl sm:text-4xl font-semibold tracking-tight">
              Siap mencoba simulasi CAT CPNS di ASNGo sekarang?
            </h2>

            <p class="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              Platform tryout SKD CPNS ASNGo telah terbuka untuk umum. Mulai simulasi 110 soal berstandar CAT BKN dengan timer server, pembahasan lengkap, dan analitik performa Anda hari ini.
            </p>

            <div class="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="https://asngo.my.id/"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-stitch-primary px-6 py-3.5 text-xs uppercase tracking-wider font-bold"
              >
                <span>Mulai Tryout di ASNGo</span>
                <span class="material-symbols-outlined text-base">arrow_outward</span>
              </a>

              <router-link
                to="/kontak"
                class="btn-stitch-secondary px-6 py-3.5 text-xs uppercase tracking-wider font-medium"
              >
                <span>Konsultasi Proyek Serupa</span>
              </router-link>
            </div>
          </div>
        </div>
      </section>

      <!-- DETAIL MODAL FOR TEASER POST -->
      <div
        v-if="activePost"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
        @click.self="activePost = null"
      >
        <div
          class="max-w-xl w-full rounded-2xl border p-6 sm:p-8 space-y-6 shadow-2xl relative"
          :class="isDark ? 'bg-[#191c1f] border-[#2a2d31] text-white' : 'bg-white border-slate-200 text-slate-900'"
        >
          <button
            @click="activePost = null"
            class="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
            :class="isDark ? 'text-on-surface-variant hover:text-white' : 'text-slate-400 hover:text-slate-900'"
            aria-label="Tutup Detail Teaser"
          >
            <span class="material-symbols-outlined text-xl">close</span>
          </button>

          <div class="space-y-2 pr-8">
            <div class="flex items-center gap-2 text-xs font-mono">
              <span
                class="px-2.5 py-0.5 rounded-full font-semibold border"
                :class="getAccentClasses(activePost.accent).badge"
              >
                {{ activePost.type }}
              </span>
              <span class="text-on-surface-variant">{{ activePost.code }} · {{ activePost.date }}</span>
            </div>
            <h3 class="text-2xl font-headline font-semibold">{{ activePost.title }}</h3>
          </div>

          <p
            class="text-sm font-medium italic border-l-2 pl-3.5"
            :class="[getAccentClasses(activePost.accent).border, isDark ? 'text-[#f4f0ea]' : 'text-slate-800']"
          >
            &ldquo;{{ activePost.hook }}&rdquo;
          </p>

          <p class="text-sm text-on-surface-variant leading-relaxed">
            {{ activePost.body }}
          </p>

          <!-- Ready-to-post Social Caption Box -->
          <div
            class="p-4 rounded-xl border space-y-2"
            :class="isDark ? 'bg-[#111417] border-[#2a2d31]' : 'bg-slate-50 border-slate-200'"
          >
            <div class="flex items-center justify-between text-[11px] font-mono text-on-surface-variant">
              <span class="uppercase font-semibold">Caption Siap Publikasi (IG / TikTok / X)</span>
              <button
                @click="copyCaption(activePost)"
                class="text-stitch-magenta hover:underline font-semibold"
              >
                {{ copiedPostId === activePost.id ? 'Tersalin!' : 'Salin Teks' }}
              </button>
            </div>
            <p class="text-xs leading-relaxed text-on-surface-variant">
              {{ activePost.socialCaption }}
            </p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { isDark } from '../utils/theme'
import TeaserTrailerPlayer from '../components/TeaserTrailerPlayer.vue'
import { releaseOverview, releaseTimeline, teaserPosts } from '../data/upcomingRelease'

const selectedType = ref('ALL')
const activePost = ref(null)
const copiedPostId = ref(null)

const postFilters = [
  { id: 'ALL', label: 'Semua' },
  { id: 'TRAILER', label: 'Trailer' },
  { id: 'TEASER', label: 'Teaser' },
  { id: 'DEVLOG', label: 'Devlog' }
]

const filteredPosts = computed(() => {
  if (selectedType.value === 'ALL') return teaserPosts
  return teaserPosts.filter((p) => p.type === selectedType.value)
})

function getAccentClasses(accent) {
  switch (accent) {
    case 'magenta':
      return {
        text: isDark.value ? 'text-stitch-magenta-light' : 'text-fuchsia-700',
        badge: isDark.value
          ? 'bg-stitch-magenta/15 border-stitch-magenta/35 text-stitch-magenta-light'
          : 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-700',
        border: 'border-stitch-magenta'
      }
    case 'purple':
      return {
        text: isDark.value ? 'text-stitch-purple-light' : 'text-violet-700',
        badge: isDark.value
          ? 'bg-stitch-purple/15 border-stitch-purple/35 text-stitch-purple-light'
          : 'bg-violet-50 border-violet-200 text-violet-700',
        border: 'border-stitch-purple'
      }
    case 'cyan':
      return {
        text: isDark.value ? 'text-stitch-cyan' : 'text-sky-700',
        badge: isDark.value
          ? 'bg-stitch-cyan/15 border-stitch-cyan/35 text-stitch-cyan'
          : 'bg-sky-50 border-sky-200 text-sky-700',
        border: 'border-stitch-cyan'
      }
    case 'amber':
      return {
        text: isDark.value ? 'text-stitch-amber' : 'text-amber-700',
        badge: isDark.value
          ? 'bg-stitch-amber/15 border-stitch-amber/35 text-stitch-amber'
          : 'bg-amber-50 border-amber-200 text-amber-800',
        border: 'border-stitch-amber'
      }
    default:
      return {
        text: isDark.value ? 'text-emerald-400' : 'text-emerald-700',
        badge: isDark.value
          ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
          : 'bg-emerald-50 border-emerald-200 text-emerald-700',
        border: 'border-emerald-400'
      }
  }
}

async function copyCaption(post) {
  try {
    await navigator.clipboard.writeText(post.socialCaption)
    copiedPostId.value = post.id
    setTimeout(() => {
      if (copiedPostId.value === post.id) {
        copiedPostId.value = null
      }
    }, 2000)
  } catch (err) {
    console.error('Gagal menyalin caption:', err)
  }
}
</script>
