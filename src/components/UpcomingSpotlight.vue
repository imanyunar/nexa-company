<template>
  <section class="max-w-7xl mx-auto px-6 py-16 md:py-24" id="spotlight-asngo">
    <div
      class="p-6 sm:p-10 lg:p-12 rounded-2xl border relative overflow-hidden transition-all"
      :class="isDark
        ? 'bg-[#191c1f]/95 border-emerald-500/40 shadow-[0_0_50px_rgba(16,185,129,0.12)]'
        : 'bg-gradient-to-br from-white via-[#f8f9ff] to-[#ecfdf5]/70 border-emerald-300/80 shadow-[0_14px_45px_rgba(16,185,129,0.08)]'"
    >
      <!-- Top Chromatic Accent Line -->
      <div
        class="absolute top-0 left-0 right-0 h-[2px]"
        style="background: linear-gradient(90deg, #10b981, #C239D8, #99D4FF);"
      ></div>

      <!-- Header & Primary Actions -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant">
        <div class="space-y-3 max-w-3xl">
          <div class="flex flex-wrap items-center gap-2.5">
            <div
              class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-mono uppercase tracking-widest font-semibold"
              :class="isDark
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : 'bg-emerald-50 border-emerald-300 text-emerald-800'"
            >
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>00 // RILIS TERBARU · RESMI DILUNCURKAN</span>
            </div>
            <span class="text-xs font-mono text-on-surface-variant">Desember 2026</span>
          </div>

          <h2 class="font-headline text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.14]">
            <span class="text-gradient-stitch">ASNGo</span>: Platform Tryout SKD CPNS Simulasi CAT Resmi Dirilis.
          </h2>

          <p class="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            Proyek terbaru dari studio kami telah meluncur ke publik. ASNGo menghadirkan simulasi ujian CPNS dengan standar CAT BKN, penguncian waktu di sisi server, analitik kelemahan per kategori, serta peringkat real-time.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="https://asngo.my.id/"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-stitch-primary px-6 py-3.5 text-xs uppercase tracking-wider font-bold group"
          >
            <span>Buka ASNGo Live</span>
            <span class="material-symbols-outlined text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">arrow_outward</span>
          </a>

          <router-link
            to="/portofolio#asngo"
            class="btn-stitch-secondary px-5 py-3.5 text-xs uppercase tracking-wider font-semibold"
          >
            <span>Detail Karya</span>
          </router-link>
        </div>
      </div>

      <!-- Main Spotlight Grid: Promo Video + Product Highlights -->
      <div class="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

        <!-- Left: Video Frame -->
        <div class="lg:col-span-7">
          <div
            class="rounded-xl overflow-hidden border relative group"
            :class="isDark ? 'bg-[#0b0e11] border-[#2a2d31] shadow-2xl' : 'bg-slate-900 border-slate-300 shadow-lg'"
          >
            <!-- Browser / Studio Bar -->
            <div
              class="px-4 py-2.5 border-b flex items-center justify-between text-xs font-mono"
              :class="isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant' : 'bg-slate-100 border-slate-200 text-slate-700'"
            >
              <a
                href="https://asngo.my.id/"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center gap-2 hover:underline truncate"
              >
                <span class="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                <span class="truncate">https://asngo.my.id/</span>
              </a>
              <span
                class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border shrink-0"
                :class="isDark
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                  : 'bg-emerald-50 border-emerald-200 text-emerald-700'"
              >
                Live Production
              </span>
            </div>

            <!-- 16:9 Promo Video -->
            <div class="relative aspect-video w-full bg-black">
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
        </div>

        <!-- Right: Product Specs & Key Pillars -->
        <div class="lg:col-span-5 space-y-4">
          <div
            class="p-5 rounded-xl border space-y-2 transition-all"
            :class="isDark ? 'bg-[#111417] border-[#2a2d31]' : 'bg-white border-slate-200/90 shadow-sm'"
          >
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-lg text-emerald-400">fact_check</span>
              <h3 class="font-headline font-semibold text-base">Standar Simulasi CAT BKN</h3>
            </div>
            <p class="text-xs text-on-surface-variant leading-relaxed">
              110 soal dalam 100 menit (30 TWK, 35 TIU, 45 TKP) lengkap dengan penilaian akurat, ambang batas kelulusan per subtes, serta tie-breaker resmi.
            </p>
          </div>

          <div
            class="p-5 rounded-xl border space-y-2 transition-all"
            :class="isDark ? 'bg-[#111417] border-[#2a2d31]' : 'bg-white border-slate-200/90 shadow-sm'"
          >
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-lg text-stitch-magenta">timer</span>
              <h3 class="font-headline font-semibold text-base">Timer Terkunci Server &amp; Anti-Leak</h3>
            </div>
            <p class="text-xs text-on-surface-variant leading-relaxed">
              Waktu ujian disinkronkan di sisi server dengan pemulihan otomatis saat koneksi terputus dan isolasi penuh kunci jawaban hingga ujian disubmit.
            </p>
          </div>

          <div
            class="p-5 rounded-xl border space-y-2 transition-all"
            :class="isDark ? 'bg-[#111417] border-[#2a2d31]' : 'bg-white border-slate-200/90 shadow-sm'"
          >
            <div class="flex items-center gap-2.5">
              <span class="material-symbols-outlined text-lg text-stitch-cyan">monitoring</span>
              <h3 class="font-headline font-semibold text-base">Diagnostik Kelemahan &amp; Leaderboard</h3>
            </div>
            <p class="text-xs text-on-surface-variant leading-relaxed">
              Evaluasi skor per subtes, pembahasan soal interaktif, statistik kelemahan per kategori, serta Top 50 peringkat paket secara real-time.
            </p>
          </div>

          <!-- Stack & Status Strip -->
          <div class="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-wrap gap-1.5 text-[11px] font-mono">
              <span class="px-2.5 py-1 rounded border" :class="isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant' : 'bg-slate-50 border-slate-200 text-slate-700'">Vue 3 + TS</span>
              <span class="px-2.5 py-1 rounded border" :class="isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant' : 'bg-slate-50 border-slate-200 text-slate-700'">Laravel 13</span>
              <span class="px-2.5 py-1 rounded border" :class="isDark ? 'bg-[#111417] border-[#2a2d31] text-on-surface-variant' : 'bg-slate-50 border-slate-200 text-slate-700'">PostgreSQL 16</span>
            </div>

            <router-link
              to="/rilis"
              class="text-xs font-mono font-semibold hover:underline inline-flex items-center gap-1"
              :class="isDark ? 'text-stitch-cyan' : 'text-violet-700'"
            >
              <span>Log Rilis</span>
              <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
            </router-link>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { isDark } from '../utils/theme'
</script>
