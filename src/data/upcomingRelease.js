export const releaseOverview = {
  codename: 'PROJECT CHRONOS',
  label: 'In Development · Studio Lab',
  targetRelease: 'Desember 2026 (Target: Akhir Desember)',
  overallProgress: 45,
  tagline: 'Ketika ketepatan waktu, integritas penilaian, dan analitik performa bertemu dalam satu ruang uji.',
  summary:
    'Kami sedang merakit sebuah platform evaluasi & simulasi seleksi bertekanan tinggi dari nol. Tanpa bocoran nama maupun bentuk akhirnya dulu, fokus kami sederhana: memastikan setiap detik yang berjalan, setiap keputusan yang dipilih, dan setiap angka yang muncul dapat dipertanggungjawabkan secara teknis.'
}

export const trailerScenes = [
  {
    id: 'scene-1',
    index: '01',
    cue: '00:00 - 00:06',
    telemetry: 'CLOCK_AUTHORITY :: SERVER_LOCKED',
    accent: 'magenta',
    kicker: 'TRANSMISI 01 // WAKTU',
    headline: 'Waktu tidak pernah berbohong. Kecuali jika dibiarkan berjalan di perangkatmu.',
    subtext:
      'Setiap sesi dikunci langsung oleh jam server dengan toleransi nol terhadap manipulasi sisi klien. Saat waktu habis, sistem menutup ruang secara otomatis dan presisi.'
  },
  {
    id: 'scene-2',
    index: '02',
    cue: '00:07 - 00:13',
    telemetry: 'SCORING_ENGINE :: DUAL_SPECTRUM',
    accent: 'purple',
    kicker: 'TRANSMISI 02 // PENILAIAN',
    headline: 'Ada pilihan yang mutlak benar. Ada pula keputusan yang diukur dari seberapa matang nalarmu.',
    subtext:
      'Dibangun di atas mesin kalkulasi ganda yang menggabungkan ketegasan nilai absolut dan pembobotan bertingkat pada skenario pengambilan keputusan.'
  },
  {
    id: 'scene-3',
    index: '03',
    cue: '00:14 - 00:20',
    telemetry: 'PAYLOAD_SHIELD :: ZERO_LEAK_ACTIVE',
    accent: 'cyan',
    kicker: 'TRANSMISI 03 // INTEGRITAS',
    headline: 'Selama sesi berlangsung, tidak ada satu pun kunci yang menyentuh layar.',
    subtext:
      'Seluruh bobot penilaian dan pembahasan terisolasi rapat di server hingga detik terakhir. Begitu selesai, semuanya terbuka menjadi peta evaluasi menyeluruh.'
  },
  {
    id: 'scene-4',
    index: '04',
    cue: '00:21 - 00:27',
    telemetry: 'LIVE_TELEMETRY :: STREAM_READY',
    accent: 'amber',
    kicker: 'TRANSMISI 04 // TELEMETRI',
    headline: 'Bukan sekadar skor akhir. Tapi radar yang menunjuk tepat ke titik terlemahmu.',
    subtext:
      'Pemetaan performa per kategori, histori progres lintas sesi, peringkat dengan aturan pemecah seri presisi, hingga pemantauan aliran sistem secara langsung.'
  },
  {
    id: 'scene-5',
    index: '05',
    cue: '00:28 - 00:34',
    telemetry: 'RELEASE_WINDOW :: DESEMBER_2026',
    accent: 'emerald',
    kicker: 'TRANSMISI FINAL // SEGERA HADIR',
    headline: 'Jangan datang hanya untuk mencoba. Datanglah untuk mengukur sejauh apa kesiapanmu.',
    subtext:
      'Sedang memasuki sprint penyempurnaan mesin penilaian dan uji ketahanan beban. Uji coba tertutup dibuka sebelum peluncuran publik akhir Desember ini.'
  }
]

export const releaseTimeline = [
  {
    phase: 'FASE 01',
    period: '1 - 3 Desember 2026',
    status: 'done',
    statusLabel: 'Selesai',
    progress: 100,
    accent: 'emerald',
    title: 'Fondasi Arsitektur & Kunci Waktu Terpusat',
    summary:
      'Pemisahan penuh antara antarmuka klien berkecepatan tinggi dan mesin API terstruktur. Seluruh fondasi keamanan sesi dan otoritas waktu server telah berdiri.',
    milestones: [
      'Arsitektur terpisah dengan pemrosesan database transaksi terkunci (row-level lock)',
      'Autentikasi berlapis: verifikasi OTP berbatas waktu, reset sandi aman, & integrasi OAuth',
      'Mekanisme sinkronisasi waktu server & pencegahan sesi ganda aktif bersamaan',
      'Sistem pemulihan otomatis apabila koneksi peserta terputus di tengah sesi'
    ]
  },
  {
    phase: 'FASE 02',
    period: '4 - 10 Desember 2026',
    status: 'active',
    statusLabel: 'Sedang Berjalan',
    progress: 65,
    accent: 'magenta',
    title: 'Mesin Penilaian Multi-Spektrum & Perakitan Paket',
    summary:
      'Membangun inti simulasi yang membedakan tantangan bernilai mutlak dengan tantangan berskala gradasi, sekaligus menyiapkan studio penyusun paket.',
    milestones: [
      'Kalkulasi penilaian ganda (akurasi mutlak & spektrum bobot pilihan) secara atomik',
      'Isolasi ketat payload sesi aktif agar kunci & pembahasan tetap steril sebelum tuntas',
      'Perakit paket manual & generator acak otomatis berbasis komposisi standar',
      'Pipeline impor bank materi massal (.xlsx/.csv) dengan validasi per baris'
    ]
  },
  {
    phase: 'FASE 03',
    period: '11 - 17 Desember 2026',
    status: 'upcoming',
    statusLabel: 'Terjadwal',
    progress: 0,
    accent: 'purple',
    title: 'Diagnostik Kelemahan, Peringkat & Telemetri Live',
    summary:
      'Mengubah angka mentah menjadi wawasan yang dapat ditindaklanjuti peserta, disertai panel pemantauan arus langsung untuk menjaga keandalan sistem.',
    milestones: [
      'Dashboard analitik: grafik progres lintas percobaan & radar kelemahan per kategori',
      'Mode ulasan pasca-sesi dengan filter hasil (benar, salah, kosong, & per domain)',
      'Papan peringkat terkurasi lengkap dengan logika pemecah seri (tie-breaker) deterministik',
      'Aliran pemantauan live (SSE) untuk mendeteksi anomali & metrik lalu lintas secara instan'
    ]
  },
  {
    phase: 'FASE 04',
    period: '18 - 24 Desember 2026',
    status: 'upcoming',
    statusLabel: 'Terjadwal',
    progress: 0,
    accent: 'cyan',
    title: 'Uji Beban Ekstrem & Closed Beta Tertutup',
    summary:
      'Menguji seluruh sistem di bawah skenario lonjakan peserta bersamaan, sekaligus membuka pintu akses perdana untuk kelompok penguji terpilih.',
    milestones: [
      'Stress test konkurensi tinggi pada endpoint penyimpanan jawaban & submit serentak',
      'Audit keamanan endpoint, rate limiting, serta verifikasi batas waktu otomatis',
      'Pembukaan gelombang Closed Beta untuk mengumpulkan umpan balik UX & kestabilan',
      'Kalibrasi ambang batas kelulusan dan penyempurnaan pengalaman ruang ujian'
    ]
  },
  {
    phase: 'FASE 05',
    period: '28 - 31 Desember 2026',
    status: 'upcoming',
    statusLabel: 'Peluncuran Publik',
    progress: 0,
    accent: 'amber',
    title: 'Peluncuran Resmi Versi 1.0',
    summary:
      'Identitas asli produk dibuka ke publik bersama seluruh paket perdana, papan peringkat terbuka, dan infrastruktur produksi penuh.',
    milestones: [
      'Pengungkapan nama resmi & identitas produk kepada publik',
      'Pembukaan pendaftaran umum & akses simulasi paket perdana',
      'Aktivasi pemantauan produksi 24/7 dan dukungan penuh peserta'
    ]
  }
]

export const teaserPosts = [
  {
    id: 'post-01',
    code: 'TEASER #01',
    type: 'TRAILER',
    date: '1 - 3 Desember 2026',
    phaseRef: 'Fase 01 → 02',
    accent: 'magenta',
    title: 'Saat Detik Terakhir Tidak Bisa Ditawar',
    hook: 'Banyak simulasi gagal bukan karena materinya kurang sulit, tapi karena ruang ujinya tidak pernah terasa nyata.',
    body: 'Di proyek yang sedang kami bangun saat ini, jam tidak berjalan di browser Anda, melainkan dikunci langsung di server. Reload halaman? Waktu tetap akurat. Koneksi terputus di tengah jalan? Progres jawaban Anda aman dan sesi berlanjut tepat dari titik terakhir. Tidak ada celah membuka dua jendela sekaligus, dan tidak ada waktu tambahan yang bisa dimanipulasi.',
    tags: ['Server-Synced Clock', 'Anti-Double Session', 'Auto-Resume'],
    socialCaption:
      'Banyak platform latihan terasa terlalu santai karena waktunya mudah diakali. Di proyek terbaru yang sedang kami rakit, setiap detik dikunci langsung oleh server. Terputus? Lanjut aman. Habis waktu? Tutup presisi. Sesuatu yang serius sedang menuju akhir Desember ini. #NexaLab #ComingSoon'
  },
  {
    id: 'post-02',
    code: 'TEASER #02',
    type: 'TEASER',
    date: '5 - 8 Desember 2026',
    phaseRef: 'Fase 02',
    accent: 'purple',
    title: 'Bukan Sekadar Benar atau Salah',
    hook: 'Di dunia nyata maupun seleksi ketat, sebagian jawaban memang mutlak, tetapi sebagian lainnya menguji seberapa matang cara Anda mengambil sikap.',
    body: 'Kami merancang mesin penilaian dua lapis dalam satu alur ujian. Satu sisi menuntut ketepatan eksak tanpa kompromi. Sisi lain membaca gradasi keputusan Anda pada rentang bobot yang berbeda-beda. Lulus di satu aspek saja belum cukup, karena semua ambang batas harus terlampaui bersamaan.',
    tags: ['Dual Scoring Logic', 'Multi-Threshold', 'Deterministic Engine'],
    socialCaption:
      'Kadang satu skor tinggi saja tidak cukup untuk meloloskanmu, karena semua lini harus melewati garis aman secara bersamaan. Kami sedang menyempurnakan mesin evaluasi multi-spektrum yang menilai logika sekaligus ketepatan sikap. Tebak ini untuk arena apa? #SneakPeek #ProjectChronos'
  },
  {
    id: 'post-03',
    code: 'TEASER #03',
    type: 'DEVLOG',
    date: '10 - 13 Desember 2026',
    phaseRef: 'Fase 02',
    accent: 'cyan',
    title: 'Kunci yang Terisolasi Hingga Peluit Akhir',
    hook: 'Mengintip network tab selama ujian? Anda hanya akan menemukan soal dan status ragu-ragu, dengan nol bocoran skor.',
    body: 'Integritas sebuah ruang uji dimulai dari apa yang dikirimkan ke perangkat peserta. Selama status sesi masih aktif, seluruh kunci jawaban, bobot opsi, dan pembahasan dikunci rapat di lapisan backend. Begitu tombol selesai ditekan atau waktu server menyentuh nol, sistem langsung mengunci snapshot hasil dan membuka seluruh bedah analisisnya.',
    tags: ['Zero-Leak API', 'Atomic Snapshot', 'Flag Ragu-Ragu'],
    socialCaption:
      'Catatan dari dapur rekayasa: selama sesi berlangsung, tidak ada satu byte pun kunci jawaban yang dikirim ke browser. Semuanya baru terbuka detik itu juga setelah sesi resmi berakhir, lengkap dengan bedah analisisnya. #BuildInPublic #ZeroSlop'
  },
  {
    id: 'post-04',
    code: 'TEASER #04',
    type: 'TEASER',
    date: '15 - 19 Desember 2026',
    phaseRef: 'Fase 03',
    accent: 'amber',
    title: 'Berhenti Mengira-ngira di Mana Letak Kelemahanmu',
    hook: 'Skor total hanya memberi tahu apakah Anda lolos atau tidak. Tapi peta kategorilah yang memberi tahu apa yang harus diperbaiki besok pagi.',
    body: 'Setelah setiap sesi berakhir, sistem langsung memetakan performa Anda berdasarkan domain dan kategori materi, merekam tren perkembangan antar percobaan, serta menempatkan posisi Anda di papan peringkat dengan aturan pemecah seri yang adil dan konsisten.',
    tags: ['Weakness Radar', 'Score Progression', 'Precision Ranking'],
    socialCaption:
      'Tahu skor saja tidak cukup kalau tidak tahu bagian mana yang menjatuhkanmu. Fase berikutnya: dashboard diagnostik yang memetakan titik lemah per kategori secara otomatis setelah tiap sesi selesai. #DataDriven #UpcomingRelease'
  },
  {
    id: 'post-05',
    code: 'TRAILER #05',
    type: 'TRAILER',
    date: '22 - 31 Desember 2026 · Menuju Rilis',
    phaseRef: 'Fase 04 → 05',
    accent: 'emerald',
    title: 'Final Transmission: Pintu Uji Terbatas Segera Dibuka',
    hook: 'Arsitektur sudah mengeras. Telemetri sudah aktif. Kini giliran para penguji pertama merasakan tekanannya.',
    body: 'Menjelang peluncuran resmi di akhir Desember 2026, kami membuka kuota terbatas untuk sesi Closed Beta. Anda akan mencoba simulasi penuh dengan tekanan waktu nyata, sistem monitoring live, dan laporan diagnostik mendalam sebelum nama dan platform resminya diperkenalkan ke publik.',
    tags: ['Closed Beta', 'Stress Tested', 'Desember 2026 Launch'],
    socialCaption:
      'Hitung mundur dimulai. Sebelum pintu publik dibuka akhir Desember ini, kami mencari gelombang penguji pertama untuk menguji ketahanan sistem evaluasi bertekanan tinggi ini. Siap masuk ruang uji lebih awal? Hubungi tim Nexa. #ClosedBeta #LaunchingSoon'
  }
]
