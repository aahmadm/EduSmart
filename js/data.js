// Data dummy dan state awal untuk Aplikasi Belajar - Jenjang SMP (Sekolah Menengah Pertama)
const initialData = {
  user: {
    nama: "Ahmad Mubarak",
    role: "student",
    kelas: "9B",
    detailLain: "Semester Ganjil 2024/2025",
    nisn: "0098943211",
    sekolah: "SMPIT Al-Irsyad Al-Islamiyyah Bandung",
    email: "rayhan.ahmad@smp.belajar.sch.id",
    noHp: "0812-3456-7890",
    avatar: "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22150%22%20height%3D%22150%22%20viewBox%3D%220%200%20150%20150%22%3E%3Crect%20width%3D%22150%22%20height%3D%22150%22%20rx%3D%2275%22%20fill%3D%22%2316A34A%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2254%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20fill%3D%22%23FFFFFF%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2256%22%20font-weight%3D%22700%22%3EAM%3C%2Ftext%3E%3C%2Fsvg%3E",
    streakHari: 5,
    targetHarianPersen: 75,
    targetHarianTeks: "3 dari 4 materi selesai",
    waktuBelajarHariIni: "1j 45m",
    poin: 1240,
    peringkatKelas: 3
  },

  quotes: [
    {
      text: "A person who never made a mistake never tried anything new.",
      author: "Albert Einstein"
    },
    {
      text: "Pendidikan adalah senjata paling ampuh untuk mengubah masa depanmu.",
      author: "Nelson Mandela"
    },
    {
      text: "Hiduplah seolah-olah kamu akan mati besok. Belajarlah seolah-olah kamu akan hidup selamanya.",
      author: "Mahatma Gandhi"
    },
    {
      text: "Kegagalan hanya terjadi bila kita menyerah. Teruslah mencoba dan belajar!",
      author: "B.J. Habibie"
    },
    {
      text: "Investasi terbaik untuk masa depan adalah ilmu pengetahuan.",
      author: "Benjamin Franklin"
    }
  ],

  lanjutkanBelajar: {
    mapel: "Matematika",
    bab: "Bab 2: Persamaan & Fungsi Kuadrat",
    topik: "Sumbu Simetri, Diskriminan, & Nilai Optimum Parabola",
    progress: 68,
    totalModul: 6,
    modulSelesai: 3,
    durasiSisa: "18 Menit Baca",
    warna: "#4F46E5",
    icon: "📐",
    modulId: "mat-bab-2"
  },

  tugasMendatang: {
    id: "tugas-ipa-9b",
    judul: "Praktikum: Uji Makanan & Sistem Peredaran Darah",
    mapel: "IPA",
    tenggat: "Senin Depan, 23:59",
    sisaWaktu: "Jadwal Kelas 9B",
    urgensi: "urgent"
  },

  // 9 Mapel Utama Jenjang SMP Sesuai Kurikulum:
  // Matematika, IPA, IPS, PAI, Seni Budaya, Bahasa Arab, Bahasa Inggris, Bahasa Indonesia, Bahasa Sunda
  mapelUtama: [
    {
      id: "matematika",
      nama: "Matematika",
      subnama: "Aljabar, Geometri, & Statistika",
      icon: "📐",
      warna: "#4F46E5",
      warnaBg: "#EEF2FF",
      totalBab: 6,
      progress: 68,
      soalKey: "kuisMatematikaKelas9",
      babList: [
        { no: 1, judul: "Perpangkatan dan Bentuk Akar", durasi: "15 Menit Baca", selesai: true, modulId: "mat-bab-1" },
        { no: 2, judul: "Persamaan dan Fungsi Kuadrat", durasi: "18 Menit Baca", selesai: true, aktif: true, modulId: "mat-bab-2" },
        { no: 3, judul: "Transformasi Geometri (Translasi & Refleksi)", durasi: "15 Menit Baca", selesai: true, modulId: "mat-bab-3" },
        { no: 4, judul: "Kekongruenan dan Kesebangunan", durasi: "16 Menit Baca", selesai: false, aktif: true, modulId: "mat-bab-4" },
        { no: 5, judul: "Bangun Ruang Sisi Lengkung (Tabung, Kerucut, Bola)", durasi: "20 Menit Baca", selesai: false, modulId: "mat-bab-5" },
        { no: 6, judul: "Statistika dan Peluang Terapan", durasi: "15 Menit Baca", selesai: false, modulId: "mat-bab-6" }
      ]
    },
    {
      id: "ipa",
      nama: "IPA",
      subnama: "Biologi, Fisika, & Kimia Terpadu",
      icon: "🔬",
      warna: "#0284C7",
      warnaBg: "#F0F9FF",
      totalBab: 6,
      progress: 68,
      soalKey: "kuisIpaKelas9",
      babList: [
        { no: 1, judul: "Sistem Reproduksi & Pewarisan Sifat", durasi: "16 Menit Baca", selesai: true, modulId: "ipa-bab-1" },
        { no: 2, judul: "Sistem Peredaran Darah & Ekskresi", durasi: "18 Menit Baca", selesai: false, aktif: true, modulId: "ipa-bab-2" },
        { no: 3, judul: "Listrik Dinamis dalam Kehidupan Sehari-hari", durasi: "20 Menit Baca", selesai: false, modulId: "ipa-bab-3" },
        { no: 4, judul: "Kemagnetan & Pemanfaatannya dalam Teknologi", durasi: "16 Menit Baca", selesai: false, modulId: "ipa-bab-4" },
        { no: 5, judul: "Partikel Materi: Atom, Ion, & Molekul", durasi: "15 Menit Baca", selesai: false, modulId: "ipa-bab-5" },
        { no: 6, judul: "Bioteknologi Pangan Ramah Lingkungan", durasi: "15 Menit Baca", selesai: false, modulId: "ipa-bab-6" }
      ]
    },
    {
      id: "ips",
      nama: "IPS",
      subnama: "Geografi, Sejarah, & Ekonomi Terpadu",
      icon: "🌍",
      warna: "#059669",
      warnaBg: "#ECFDF5",
      totalBab: 5,
      progress: 60,
      soalKey: "kuisIpsKelas9",
      babList: [
        { no: 1, judul: "Interaksi Antarruang Benua Asia & Benua Lain", durasi: "16 Menit Baca", selesai: true, modulId: "ips-bab-1" },
        { no: 2, judul: "Perubahan Sosial Budaya & Globalisasi", durasi: "16 Menit Baca", selesai: true, modulId: "ips-bab-2" },
        { no: 3, judul: "Ketergantungan Antarruang & Pengaruhnya pada Ekonomi", durasi: "18 Menit Baca", selesai: false, aktif: true, modulId: "ips-bab-3" },
        { no: 4, judul: "Masa Kemerdekaan hingga Masa Reformasi", durasi: "20 Menit Baca", selesai: false, modulId: "ips-bab-4" },
        { no: 5, judul: "Lembaga Sosial & Pelestarian Sumber Daya Alam", durasi: "15 Menit Baca", selesai: false, modulId: "ips-bab-5" }
      ]
    },
    {
      id: "pai",
      nama: "PAI",
      subnama: "Pendidikan Agama Islam & Budi Pekerti",
      icon: "🕌",
      warna: "#0D9488",
      warnaBg: "#F0FDFA",
      totalBab: 5,
      progress: 85,
      soalKey: "kuisPaiKelas9",
      babList: [
        { no: 1, judul: "Meyakini Hari Akhir & Mengakhiri Kebiasaan Buruk", durasi: "40m", selesai: true },
        { no: 2, judul: "Menatap Masa Depan dengan Optimis, Ikhtiar, & Tawakal", durasi: "45m", selesai: true },
        { no: 3, judul: "Meneladani Tata Krama, Sopan Santun, & Rasa Malu", durasi: "40m", selesai: false, aktif: true },
        { no: 4, judul: "Mengasah Pribadi Berbagi Melalui Zakat & Wakaf", durasi: "45m", selesai: false },
        { no: 5, judul: "Sejarah Perkembangan Peradaban Islam di Nusantara", durasi: "50m", selesai: false }
      ]
    },
    {
      id: "seni_budaya",
      nama: "Seni Budaya",
      subnama: "Seni Rupa, Musik, Tari, & Teater",
      icon: "🎨",
      warna: "#EA580C",
      warnaBg: "#FFF7ED",
      totalBab: 5,
      progress: 75,
      soalKey: "kuisSeniBudayaKelas9",
      babList: [
        { no: 1, judul: "Seni Lukis: Aliran, Gaya, & Teknik Melukis", durasi: "35m", selesai: true },
        { no: 2, judul: "Seni Patung: Ragam Bentuk & Media Pembentuk", durasi: "40m", selesai: true },
        { no: 3, judul: "Bernyanyi Lagu Populer & Teknik Vokal Solo/Grup", durasi: "45m", selesai: false, aktif: true },
        { no: 4, judul: "Gerak Tari Kreasi Pola Lantai Tradisional", durasi: "40m", selesai: false },
        { no: 5, judul: "Perancangan Naskah & Pementasan Teater Modern", durasi: "50m", selesai: false }
      ]
    },
    {
      id: "bahasa_arab",
      nama: "Bahasa Arab",
      subnama: "Mufradat, Tarkib, & Hiwar",
      icon: "📜",
      warna: "#16A34A",
      warnaBg: "#F0FDF4",
      totalBab: 5,
      progress: 65,
      soalKey: "kuisArabKelas9",
      babList: [
        { no: 1, judul: "Ra'sul Sanah Al-Hijriyah (Tahun Baru Hijriah)", durasi: "40m", selesai: true },
        { no: 2, judul: "Haflah Maulidir Rasul (Maulid Nabi)", durasi: "45m", selesai: true },
        { no: 3, judul: "Nuzulul Qur'an wa 'Idul Fitri", durasi: "45m", selesai: false, aktif: true },
        { no: 4, judul: "Jamaluth Thabi'ah (Keindahan Alam Semesta)", durasi: "40m", selesai: false },
        { no: 5, judul: "Al-Hiwar fil Madrosah (Percakapan di Madrasah/Sekolah)", durasi: "40m", selesai: false }
      ]
    },
    {
      id: "bahasa_inggris",
      nama: "Bahasa Inggris",
      subnama: "Grammar, Reading, & Vocabulary",
      icon: "🌏",
      warna: "#9333EA",
      warnaBg: "#FAF5FF",
      totalBab: 5,
      progress: 78,
      soalKey: "kuisBingKelas9",
      babList: [
        { no: 1, judul: "Congratulation, Hope, and Wishes", durasi: "30m", selesai: true },
        { no: 2, judul: "Agreement, Disagreement, and Purpose", durasi: "40m", selesai: true },
        { no: 3, judul: "Procedure Text: Recipes & Manuals", durasi: "45m", selesai: true },
        { no: 4, judul: "Narrative Text: Fairytales & Legends", durasi: "40m", selesai: false, aktif: true },
        { no: 5, judul: "Passive Voice in Information Reports", durasi: "50m", selesai: false }
      ]
    },
    {
      id: "bahasa_indonesia",
      nama: "Bahasa Indonesia",
      subnama: "Teks Laporan, Pidato, & Cerpen",
      icon: "📚",
      warna: "#E11D48",
      warnaBg: "#FFF1F2",
      totalBab: 5,
      progress: 70,
      soalKey: "kuisBindoKelas9",
      babList: [
        { no: 1, judul: "Menyusun Teks Laporan Percobaan", durasi: "35m", selesai: true },
        { no: 2, judul: "Menyampaikan Pidato Persuasif", durasi: "40m", selesai: true },
        { no: 3, judul: "Menyusun Cerita Pendek (Cerpen)", durasi: "45m", selesai: false, aktif: true },
        { no: 4, judul: "Menelaah Teks Tanggapan Kritis", durasi: "40m", selesai: false },
        { no: 5, judul: "Teks Diskusi & Literasi Buku Fiksi", durasi: "40m", selesai: false }
      ]
    },
    {
      id: "bahasa_sunda",
      nama: "Bahasa Sunda",
      subnama: "Basa & Sastra Sunda (Muatan Lokal)",
      icon: "🎋",
      warna: "#D97706",
      warnaBg: "#FFFBEB",
      totalBab: 5,
      progress: 80,
      soalKey: "kuisSundaKelas9",
      babList: [
        { no: 1, judul: "Biantara (Pidato Basa Sunda)", durasi: "35m", selesai: true },
        { no: 2, judul: "Kampung Adat Sunda & Struktur Wangunan", durasi: "40m", selesai: true },
        { no: 3, judul: "Carita Pondok (Carpon) Pangalaman", durasi: "45m", selesai: false, aktif: true },
        { no: 4, judul: "Pakeman Basa: Babasan & Paribasa", durasi: "40m", selesai: false },
        { no: 5, judul: "Paguneman & Naskah Drama Basa Sunda", durasi: "45m", selesai: false }
      ]
    },
    {
      id: "ppkn",
      nama: "P. Pancasila",
      subnama: "Pendidikan Pancasila & Kewarganegaraan",
      icon: "🇮🇩",
      warna: "#DC2626",
      warnaBg: "#FEF2F2",
      totalBab: 4,
      progress: 75,
      soalKey: "kuisIpsKelas9",
      babList: [
        { no: 1, judul: "Dinamika Perwujudan Pancasila sebagai Dasar Negara", durasi: "15 Menit Baca", selesai: true },
        { no: 2, judul: "Pembukaan UUD Negara Republik Indonesia Tahun 1945", durasi: "15 Menit Baca", selesai: true },
        { no: 3, judul: "Kedaulatan Negara Kesatuan Republik Indonesia", durasi: "16 Menit Baca", selesai: true },
        { no: 4, judul: "Keberagaman Masyarakat Indonesia dalam Bingkai Bhinneka", durasi: "15 Menit Baca", selesai: false, aktif: true }
      ]
    },
    {
      id: "pjok",
      nama: "PJOK",
      subnama: "Pendidikan Jasmani, Olahraga, & Kesehatan",
      icon: "🏃",
      warna: "#EA580C",
      warnaBg: "#FFF7ED",
      totalBab: 4,
      progress: 75,
      soalKey: "kuisIpaKelas9",
      babList: [
        { no: 1, judul: "Permainan Bola Besar & Bola Kecil", durasi: "15 Menit Baca", selesai: true },
        { no: 2, judul: "Atletik: Lari Jarak Pendek & Lompat Jauh", durasi: "15 Menit Baca", selesai: true },
        { no: 3, judul: "Kebugaran Jasmani & Latihan Daya Tahan", durasi: "15 Menit Baca", selesai: true },
        { no: 4, judul: "Pencegahan Pergaulan Bebas & P3K", durasi: "15 Menit Baca", selesai: false, aktif: true }
      ]
    },
    {
      id: "informatika",
      nama: "Informatika",
      subnama: "Berpikir Komputasional & Algoritma",
      icon: "💻",
      warna: "#0284C7",
      warnaBg: "#F0F9FF",
      totalBab: 4,
      progress: 75,
      soalKey: "kuisMatematikaKelas9",
      babList: [
        { no: 1, judul: "Berpikir Komputasional & Struktur Data", durasi: "15 Menit Baca", selesai: true },
        { no: 2, judul: "Teknologi Informasi & Integrasi Aplikasi Perkantoran", durasi: "15 Menit Baca", selesai: true },
        { no: 3, judul: "Algoritma & Pemrograman Blok Sederhana", durasi: "18 Menit Baca", selesai: true },
        { no: 4, judul: "Dampak Sosial Informatika & Keamanan Digital", durasi: "15 Menit Baca", selesai: false, aktif: true }
      ]
    },
    {
      id: "alquran",
      nama: "Al-Qur'an",
      subnama: "Tahsin, Tahfidz, & Ilmu Tajwid",
      icon: "📖",
      warna: "#15803D",
      warnaBg: "#F0FDF4",
      totalBab: 4,
      progress: 75,
      soalKey: "kuisPaiKelas9",
      babList: [
        { no: 1, judul: "Hukum Bacaan Mad & Waqaf", durasi: "15 Menit Baca", selesai: true },
        { no: 2, judul: "Tahfidz Juz 30 & Surat Pilihan", durasi: "20 Menit Baca", selesai: true },
        { no: 3, judul: "Makharijul Huruf & Sifatul Huruf", durasi: "15 Menit Baca", selesai: true },
        { no: 4, judul: "Tadabbur Ayat-Ayat Pilihan Kelas IX", durasi: "15 Menit Baca", selesai: false, aktif: true }
      ]
    }
  ],

  // Mapel Tambahan Jenjang SMP (untuk filter pencarian modal)
  mapelLain: [],

  // Data Tugas Jenjang SMP Kelas 9B (Diselaraskan dengan Jadwal Pelajaran Kelas 9B)
  tugasList: [
    {
      id: "tugas-ipa-9b",
      judul: "Laporan Praktikum: Uji Makanan & Sistem Peredaran Darah",
      mapel: "IPA",
      guru: "Dra. Siti Rahmah, M.Pd",
      deadline: "2026-11-16T23:59:00",
      tenggatTeks: "Senin (12.30 - 13.50)",
      status: "belum",
      poin: 100,
      icon: "🔬",
      warna: "#0284C7",
      deskripsi: "Tugas praktikum uji golongan darah dan analisis fungsi bilik serta serambi jantung siswa Kelas 9B.",
      soalKey: "kuisIpaKelas9"
    },
    {
      id: "tugas-sunda-9b",
      judul: "Tatakrama Basa Lemes & Analisis Carpon",
      mapel: "Bahasa Sunda",
      guru: "Dra. Yuyun Rohanah",
      deadline: "2026-11-16T15:10:00",
      tenggatTeks: "Senin (14.30 - 15.10)",
      status: "belum",
      poin: 90,
      icon: "🎭",
      warna: "#4338CA",
      deskripsi: "Tugas analisis carpon dan ragam basa hormat ka kolot jeung ka babaturan pikeun murid Kelas 9B.",
      soalKey: "kuisSundaKelas9"
    },
    {
      id: "tugas-paibp-9b",
      judul: "Hukum Tajwid & Perilaku Terpuji (Akidah Akhlak)",
      mapel: "PAI",
      guru: "H. Abdul Somad, M.Pd.I",
      deadline: "2026-11-17T13:50:00",
      tenggatTeks: "Selasa (12.30 - 13.50)",
      status: "belum",
      poin: 95,
      icon: "🕌",
      warna: "#0D9488",
      deskripsi: "Menganalisis hukum bacaan nun sukun/tanwin serta evaluasi hikmah zakat dan haji Kelas 9B.",
      soalKey: "kuisPaiKelas9"
    },
    {
      id: "tugas-bing-9b",
      judul: "Procedure Text: Cooking Recipe & Manual Guide",
      mapel: "Bahasa Inggris",
      guru: "Sarah Wijaya, M.Hum",
      deadline: "2026-11-18T13:50:00",
      tenggatTeks: "Rabu (12.30 - 13.50)",
      status: "belum",
      poin: 90,
      icon: "🌏",
      warna: "#9333EA",
      deskripsi: "Menganalisis generic structure of procedure text dan kata kerja aksi/imperatif pada resep Kelas 9B.",
      soalKey: "kuisBingKelas9"
    },
    {
      id: "tugas-ips-9b",
      judul: "Karakteristik Benua Asia & Dampak Globalisasi",
      mapel: "IPS",
      guru: "Drs. M. Ridwan",
      deadline: "2026-11-18T15:10:00",
      tenggatTeks: "Rabu (13.50 - 15.10)",
      status: "belum",
      poin: 90,
      icon: "🌍",
      warna: "#059669",
      deskripsi: "Kajian letak astronomis dan geografis benua Asia serta dinamika penduduk negara berkembang Kelas 9B.",
      soalKey: "kuisIpsKelas9"
    },
    {
      id: "tugas-mtk-9b",
      judul: "Latihan Soal: Persamaan & Fungsi Kuadrat",
      mapel: "Matematika",
      guru: "Budi Santoso, S.Pd",
      deadline: "2026-11-19T13:50:00",
      tenggatTeks: "Kamis (12.30 - 13.50)",
      status: "belum",
      poin: 100,
      icon: "📐",
      warna: "#4F46E5",
      deskripsi: "Menyelesaikan 10 soal akar persamaan kuadrat, rumus diskriminan, dan titik puncak kurva parabola Kelas 9B.",
      soalKey: "kuisMatematikaKelas9"
    },
    {
      id: "tugas-bindo-9b",
      judul: "Teks Laporan Percobaan & Pidato Persuasif",
      mapel: "Bahasa Indonesia",
      guru: "Ratna Sari, M.Pd",
      deadline: "2026-11-19T15:10:00",
      tenggatTeks: "Kamis (13.50 - 15.10)",
      status: "belum",
      poin: 90,
      icon: "📚",
      warna: "#EA580C",
      deskripsi: "Menelaah struktur teks laporan hasil observasi dan kaidah bahasa persuasif Kelas 9B.",
      soalKey: "kuisBindoKelas9"
    },
    {
      id: "tugas-arab-9b",
      judul: "Mufrodat As-Sa'ah (Jam & Waktu) & Tarjamah Kalimat",
      mapel: "Bahasa Arab",
      guru: "Ustadz Faisal, Lc, M.Ag",
      deadline: "2026-11-20T15:10:00",
      tenggatTeks: "Jumat (13.50 - 15.10)",
      status: "dinilai",
      nilai: 96,
      feedback: "Mumtaz! Pelafalan mufrodat jam dan kaidah 'adad ma'dud sangat tepat.",
      poin: 95,
      icon: "📜",
      warna: "#16A34A",
      deskripsi: "Penilaian harian mufrodat jam dalam bahasa Arab dan pola kalimat sehari-hari Kelas 9B.",
      soalKey: "kuisArabKelas9"
    },
    {
      id: "tugas-info-9b",
      judul: "Logika Algoritma & Pemrograman Blok Sederhana",
      mapel: "Informatika",
      guru: "Fajar Nugraha, S.Kom",
      deadline: "2026-11-20T11:35:00",
      tenggatTeks: "Jumat (10.15 - 11.35)",
      status: "selesai",
      nilai: 98,
      poin: 100,
      icon: "💻",
      warna: "#0284C7",
      deskripsi: "Praktik logika pemrograman algoritma percabangan dan perulangan di Lab Komputer Kelas 9B."
    }
  ],

  // Jadwal Mapel Mingguan Kelas 9B (Triwulan I - TP 2026-2027)
  jadwal: {
    Senin: [
      { id: "j-sen-1", jam: "07.00 - 07.20", mapel: "Fresh Morning & Shalat Duha", ruang: "Masjid / Kelas 9B", guru: "Pembiasaan Pagi", icon: "🌅" },
      { id: "j-sen-2", jam: "07.20 - 08.00", mapel: "Upacara", ruang: "Lapangan Upacara", guru: "Pembina Upacara", icon: "🇮🇩" },
      { id: "j-sen-3", jam: "08.00 - 08.40", mapel: "MM / Wali Kelas", ruang: "Ruang Kelas 9B", guru: "Wali Kelas 9B", icon: "📋" },
      { id: "j-sen-4", jam: "08.40 - 10.00", mapel: "Al-Qur'an", ruang: "Ruang Kelas 9B", guru: "Ustadz H. Ahmad, Lc", icon: "📖" },
      { id: "j-sen-5", jam: "10.00 - 10.15", mapel: "Istirahat", ruang: "Area Sekolah", guru: "Istirahat Pagi", icon: "🥪" },
      { id: "j-sen-6", jam: "10.15 - 11.35", mapel: "Matematika", ruang: "Ruang Kelas 9B", guru: "Budi Santoso, S.Pd", icon: "📐" },
      { id: "j-sen-7", jam: "11.35 - 12.30", mapel: "Istirahat / Shalat Dzuhur", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" },
      { id: "j-sen-8", jam: "12.30 - 13.50", mapel: "IPA", ruang: "Laboratorium IPA / Kelas 9B", guru: "Dra. Siti Rahmah, M.Pd", icon: "🔬" },
      { id: "j-sen-9", jam: "13.50 - 15.10", mapel: "Al-Qur'an", ruang: "Ruang Kelas 9B", guru: "Ustadz H. Ahmad, Lc", icon: "📖" },
      { id: "j-sen-10", jam: "15.10 - 15.30", mapel: "Shalat Ashar", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" }
    ],
    Selasa: [
      { id: "j-sel-1", jam: "07.00 - 07.20", mapel: "Fresh Morning & Shalat Duha", ruang: "Masjid / Kelas 9B", guru: "Pembiasaan Pagi", icon: "🌅" },
      { id: "j-sel-2", jam: "07.20 - 08.40", mapel: "PAIBP", ruang: "Ruang Kelas 9B", guru: "H. Abdul Somad, M.Pd.I", icon: "🕌" },
      { id: "j-sel-3", jam: "08.40 - 10.00", mapel: "Al-Qur'an", ruang: "Ruang Kelas 9B", guru: "Ustadz H. Ahmad, Lc", icon: "📖" },
      { id: "j-sel-4", jam: "10.00 - 10.15", mapel: "Istirahat", ruang: "Area Sekolah", guru: "Istirahat Pagi", icon: "🥪" },
      { id: "j-sel-5", jam: "10.15 - 11.35", mapel: "B Inggris", ruang: "Ruang Kelas 9B", guru: "Sarah Wijaya, M.Hum", icon: "🌏" },
      { id: "j-sel-6", jam: "11.35 - 12.30", mapel: "Istirahat / Shalat Dzuhur", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" },
      { id: "j-sel-7", jam: "12.30 - 13.10", mapel: "BK", ruang: "Ruang BK / Kelas 9B", guru: "Rina Kusuma, S.Psi", icon: "🤝" },
      { id: "j-sel-8", jam: "13.10 - 13.50", mapel: "CIB", ruang: "Ruang Kelas 9B", guru: "Tim Pembina Karakter 9B", icon: "🌱" },
      { id: "j-sel-9", jam: "13.50 - 15.10", mapel: "PANAHAN", ruang: "Lapangan Panahan", guru: "Pelatih Panahan", icon: "🏹" },
      { id: "j-sel-10", jam: "15.10 - 15.30", mapel: "Shalat Ashar", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" }
    ],
    Rabu: [
      { id: "j-rab-1", jam: "07.00 - 07.20", mapel: "Fresh Morning & Shalat Duha", ruang: "Masjid / Kelas 9B", guru: "Pembiasaan Pagi", icon: "🌅" },
      { id: "j-rab-2", jam: "07.20 - 08.40", mapel: "B. Indonesia", ruang: "Ruang Kelas 9B", guru: "Ratna Sari, M.Pd", icon: "📚" },
      { id: "j-rab-3", jam: "08.40 - 10.00", mapel: "Al-Qur'an", ruang: "Ruang Kelas 9B", guru: "Ustadz H. Ahmad, Lc", icon: "📖" },
      { id: "j-rab-4", jam: "10.00 - 10.15", mapel: "Istirahat", ruang: "Area Sekolah", guru: "Istirahat Pagi", icon: "🥪" },
      { id: "j-rab-5", jam: "10.15 - 11.35", mapel: "B Inggris", ruang: "Ruang Kelas 9B", guru: "Sarah Wijaya, M.Hum", icon: "🌏" },
      { id: "j-rab-6", jam: "11.35 - 12.30", mapel: "Istirahat / Shalat Dzuhur", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" },
      { id: "j-rab-7", jam: "12.30 - 13.50", mapel: "IPA", ruang: "Laboratorium IPA / Kelas 9B", guru: "Dra. Siti Rahmah, M.Pd", icon: "🔬" },
      { id: "j-rab-8", jam: "13.50 - 15.10", mapel: "Al-Qur'an", ruang: "Ruang Kelas 9B", guru: "Ustadz H. Ahmad, Lc", icon: "📖" },
      { id: "j-rab-9", jam: "15.10 - 15.30", mapel: "Shalat Ashar", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" }
    ],
    Kamis: [
      { id: "j-kam-1", jam: "07.00 - 07.20", mapel: "Fresh Morning & Shalat Duha", ruang: "Masjid / Kelas 9B", guru: "Pembiasaan Pagi", icon: "🌅" },
      { id: "j-kam-2", jam: "07.20 - 08.40", mapel: "B. Arab", ruang: "Ruang Kelas 9B", guru: "Ustadz Faisal, Lc, M.Ag", icon: "📜" },
      { id: "j-kam-3", jam: "08.40 - 10.00", mapel: "Al-Qur'an", ruang: "Ruang Kelas 9B", guru: "Ustadz H. Ahmad, Lc", icon: "📖" },
      { id: "j-kam-4", jam: "10.00 - 10.15", mapel: "Istirahat", ruang: "Area Sekolah", guru: "Istirahat Pagi", icon: "🥪" },
      { id: "j-kam-5", jam: "10.15 - 11.35", mapel: "B. Indonesia", ruang: "Ruang Kelas 9B", guru: "Ratna Sari, M.Pd", icon: "📚" },
      { id: "j-kam-6", jam: "11.35 - 12.30", mapel: "Istirahat / Shalat Dzuhur", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" },
      { id: "j-kam-7", jam: "12.30 - 13.50", mapel: "Matematika", ruang: "Ruang Kelas 9B", guru: "Budi Santoso, S.Pd", icon: "📐" },
      { id: "j-kam-8", jam: "13.50 - 14.30", mapel: "PAIBP", ruang: "Ruang Kelas 9B", guru: "H. Abdul Somad, M.Pd.I", icon: "🕌" },
      { id: "j-kam-9", jam: "14.30 - 15.10", mapel: "Pramuka", ruang: "Lapangan Sekolah", guru: "Pembina Pramuka", icon: "⚜️" },
      { id: "j-kam-10", jam: "15.10 - 15.30", mapel: "Shalat Ashar", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" },
      { id: "j-kam-11", jam: "15.30 - 16.10", mapel: "Pramuka", ruang: "Lapangan Sekolah", guru: "Pembina Pramuka", icon: "⚜️" }
    ],
    Jumat: [
      { id: "j-jum-1", jam: "07.00 - 07.20", mapel: "Fresh Morning & Shalat Duha", ruang: "Masjid / Kelas 9B", guru: "Pembiasaan Pagi", icon: "🌅" },
      { id: "j-jum-2", jam: "07.20 - 08.40", mapel: "PJOK", ruang: "Lapangan Olahraga", guru: "Bambang Pamungkas, S.Pd", icon: "🏃" },
      { id: "j-jum-3", jam: "08.40 - 10.00", mapel: "Al-Qur'an", ruang: "Ruang Kelas 9B", guru: "Ustadz H. Ahmad, Lc", icon: "📖" },
      { id: "j-jum-4", jam: "10.00 - 10.15", mapel: "Istirahat", ruang: "Area Sekolah", guru: "Istirahat Pagi", icon: "🥪" },
      { id: "j-jum-5", jam: "10.15 - 11.35", mapel: "Informatika", ruang: "Laboratorium Komputer", guru: "Fajar Nugraha, S.Kom", icon: "💻" },
      { id: "j-jum-6", jam: "11.35 - 12.30", mapel: "Istirahat / Shalat Jumat", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" },
      { id: "j-jum-7", jam: "12.30 - 13.10", mapel: "Keputraan", ruang: "Masjid / Kelas 9B", guru: "Pembina Keputraan", icon: "🌙" },
      { id: "j-jum-8", jam: "13.10 - 13.50", mapel: "MM / Wali Kelas", ruang: "Ruang Kelas 9B", guru: "Wali Kelas 9B", icon: "📋" },
      { id: "j-jum-9", jam: "13.50 - 15.10", mapel: "Al-Qur'an", ruang: "Ruang Kelas 9B", guru: "Ustadz H. Ahmad, Lc", icon: "📖" },
      { id: "j-jum-10", jam: "15.10 - 15.30", mapel: "Shalat Ashar", ruang: "Masjid Sekolah", guru: "Pembiasaan Ibadah", icon: "🕌" }
    ]
  },

  // Notifikasi
  notifikasiList: [
    {
      id: "n0",
      tipe: "info",
      judul: "Lencana Prestasi Dibersihkan",
      pesan: "Daftar dan riwayat lencana prestasi telah berhasil dibersihkan (clear) sesuai instruksi.",
      waktu: "Baru saja",
      belumDibaca: true
    },
    {
      id: "n1",
      tipe: "info",
      judul: "Tugas & Jadwal Pelajaran Dikosongkan",
      pesan: "Daftar tugas dan jadwal pelajaran telah berhasil dibersihkan (clear) sesuai instruksi.",
      waktu: "Hari ini",
      belumDibaca: false
    },
    {
      id: "n2",
      tipe: "info",
      judul: "Selamat Datang di EduSmart SMP",
      pesan: "Siap memulai kegiatan belajar jenjang SMP dengan semangat baru!",
      waktu: "Hari ini",
      belumDibaca: false
    }
  ],

  // Lencana / Prestasi Siswa SMP (Dibersihkan sesuai permintaan pengguna)
  lencanaList: [],

  // 10 Soal Interaktif Matematika Kelas 9 SMP
  kuisMatematikaKelas9: [
    {
      no: 1,
      topik: "Perpangkatan & Eksponen",
      pertanyaan: "Hasil dari operasi hitung pemangkatan 2³ × 2⁴ ÷ 2² adalah ...",
      opsi: [
        { label: "A", teks: "16 (2⁴)" },
        { label: "B", teks: "32 (2⁵)" },
        { label: "C", teks: "64 (2⁶)" },
        { label: "D", teks: "128 (2⁷)" }
      ],
      kunci: "B",
      pembahasan: "Berdasarkan sifat perkalian dan pembagian eksponen bilangan berpangkat dengan basis yang sama: 2^(3 + 4 - 2) = 2⁵ = 32."
    },
    {
      no: 2,
      topik: "Bentuk Akar",
      pertanyaan: "Bentuk paling sederhana dari √72 + √50 - √18 adalah ...",
      opsi: [
        { label: "A", teks: "8√2" },
        { label: "B", teks: "6√2" },
        { label: "C", teks: "10√2" },
        { label: "D", teks: "4√2" }
      ],
      kunci: "A",
      pembahasan: "Sederhanakan masing-masing bentuk akar:\n• √72 = √(36 × 2) = 6√2\n• √50 = √(25 × 2) = 5√2\n• √18 = √(9 × 2) = 3√2\nMaka: 6√2 + 5√2 - 3√2 = (6 + 5 - 3)√2 = 8√2."
    },
    {
      no: 3,
      topik: "Persamaan Kuadrat",
      pertanyaan: "Akar-akar penyelesaian dari persamaan kuadrat x² - 5x + 6 = 0 adalah ...",
      opsi: [
        { label: "A", teks: "x = -2 atau x = -3" },
        { label: "B", teks: "x = 1 atau x = 6" },
        { label: "C", teks: "x = 2 atau x = 3" },
        { label: "D", teks: "x = -1 atau x = 6" }
      ],
      kunci: "C",
      pembahasan: "Faktorkan persamaan kuadrat x² - 5x + 6 = 0:\nCari dua bilangan yang jika dikalikan menghasilkan 6 dan jika dijumlahkan menghasilkan -5, yaitu -2 dan -3.\n(x - 2)(x - 3) = 0, sehingga x = 2 atau x = 3."
    },
    {
      no: 4,
      topik: "Diskriminan Persamaan Kuadrat",
      pertanyaan: "Nilai diskriminan (D = b² - 4ac) dari persamaan kuadrat 2x² - 4x + 1 = 0 adalah ...",
      opsi: [
        { label: "A", teks: "-8" },
        { label: "B", teks: "8" },
        { label: "C", teks: "16" },
        { label: "D", teks: "24" }
      ],
      kunci: "B",
      pembahasan: "Dari persamaan 2x² - 4x + 1 = 0, diketahui:\na = 2, b = -4, c = 1\nRumus diskriminan D = b² - 4ac\nD = (-4)² - 4(2)(1) = 16 - 8 = 8."
    },
    {
      no: 5,
      topik: "Fungsi Kuadrat",
      pertanyaan: "Persamaan sumbu simetri dari grafik fungsi kuadrat f(x) = x² - 6x + 8 adalah ...",
      opsi: [
        { label: "A", teks: "x = -3" },
        { label: "B", teks: "x = 6" },
        { label: "C", teks: "x = 4" },
        { label: "D", teks: "x = 3" }
      ],
      kunci: "D",
      pembahasan: "Diketahui fungsi kuadrat f(x) = x² - 6x + 8, dengan a = 1 dan b = -6.\nRumus persamaan sumbu simetri:\nx = -b / (2a) = -(-6) / (2 × 1) = 6 / 2 = 3."
    },
    {
      no: 6,
      topik: "Transformasi Geometri: Refleksi",
      pertanyaan: "Bayangan titik koordinat P(3, -5) jika dicerminkan terhadap sumbu-X adalah ...",
      opsi: [
        { label: "A", teks: "P'(3, 5)" },
        { label: "B", teks: "P'(-3, -5)" },
        { label: "C", teks: "P'(-3, 5)" },
        { label: "D", teks: "P'(5, -3)" }
      ],
      kunci: "A",
      pembahasan: "Pencerminan suatu titik (x, y) terhadap sumbu-X menghasilkan bayangan (x, -y).\nSehingga titik P(3, -5) menjadi P'(3, -(-5)) = P'(3, 5)."
    },
    {
      no: 7,
      topik: "Transformasi Geometri: Translasi",
      pertanyaan: "Titik A(-2, 4) ditranslasikan oleh komponen vektor T = (3, -2). Koordinat bayangan titik A adalah ...",
      opsi: [
        { label: "A", teks: "A'(-5, 6)" },
        { label: "B", teks: "A'(1, 2)" },
        { label: "C", teks: "A'(1, 6)" },
        { label: "D", teks: "A'(5, 2)" }
      ],
      kunci: "B",
      pembahasan: "Translasi titik (x, y) oleh T = (a, b) menghasilkan bayangan (x + a, y + b).\nA' = (-2 + 3, 4 + (-2)) = (1, 2)."
    },
    {
      no: 8,
      topik: "Kesebangunan Dua Segitiga",
      pertanyaan: "Sebuah pohon setinggi 6 meter memiliki panjang bayangan 4 meter di tanah. Pada waktu yang sama, sebuah tiang bendera menghasilkan bayangan sepanjang 10 meter. Berapakah tinggi tiang bendera tersebut?",
      opsi: [
        { label: "A", teks: "12 meter" },
        { label: "B", teks: "14 meter" },
        { label: "C", teks: "15 meter" },
        { label: "D", teks: "18 meter" }
      ],
      kunci: "C",
      pembahasan: "Gunakan konsep perbandingan sisi-sisi yang bersesuaian pada bangun yang sebangun:\n(Tinggi Tiang) / (Tinggi Pohon) = (Bayangan Tiang) / (Bayangan Pohon)\nt / 6 = 10 / 4\nt = (6 × 10) / 4 = 60 / 4 = 15 meter."
    },
    {
      no: 9,
      topik: "Bangun Ruang: Tabung",
      pertanyaan: "Sebuah tabung memiliki jari-jari alas r = 7 cm dan tinggi t = 10 cm. Volume tabung tersebut adalah ... (π = 22/7)",
      opsi: [
        { label: "A", teks: "1.540 cm³" },
        { label: "B", teks: "1.450 cm³" },
        { label: "C", teks: "440 cm³" },
        { label: "D", teks: "3.080 cm³" }
      ],
      kunci: "A",
      pembahasan: "Rumus volume tabung:\nV = π × r² × t\nV = (22/7) × 7² × 10\nV = (22/7) × 49 × 10 = 22 × 7 × 10 = 1.540 cm³."
    },
    {
      no: 10,
      topik: "Bangun Ruang: Kerucut",
      pertanyaan: "Sebuah kerucut memiliki panjang jari-jari alas r = 6 cm dan garis pelukis s = 10 cm. Luas selimut kerucut tersebut adalah ... (π = 3,14)",
      opsi: [
        { label: "A", teks: "120 cm²" },
        { label: "B", teks: "188,4 cm²" },
        { label: "C", teks: "314 cm²" },
        { label: "D", teks: "376,8 cm²" }
      ],
      kunci: "B",
      pembahasan: "Rumus luas selimut kerucut:\nL = π × r × s\nL = 3,14 × 6 × 10 = 3,14 × 60 = 188,4 cm²."
    }
  ],

  // 5 Soal Interaktif IPA Kelas 9 SMP (Sistem Peredaran Darah & Uji Zat Makanan)
  kuisIpaKelas9: [
    {
      no: 1,
      topik: "Sistem Peredaran Darah",
      pertanyaan: "Organ tubuh manusia yang berfungsi sebagai pemompa darah utama ke seluruh tubuh pada sistem sirkulasi adalah ...",
      opsi: [
        { label: "A", teks: "Paru-paru" },
        { label: "B", teks: "Jantung" },
        { label: "C", teks: "Hati" },
        { label: "D", teks: "Ginjal" }
      ],
      kunci: "B",
      pembahasan: "Jantung merupakan organ berotot tebal (miokardium) yang berfungsi memompa darah secara terus-menerus melalui kontraksi dan relaksasi ke seluruh bagian tubuh."
    },
    {
      no: 2,
      topik: "Komponen Darah",
      pertanyaan: "Sel darah yang mengandung hemoglobin dan memiliki peran utama mengikat serta mengedarkan gas oksigen (O₂) adalah ...",
      opsi: [
        { label: "A", teks: "Eritrosit (Sel darah merah)" },
        { label: "B", teks: "Leukosit (Sel darah putih)" },
        { label: "C", teks: "Trombosit (Keping darah)" },
        { label: "D", teks: "Plasma darah" }
      ],
      kunci: "A",
      pembahasan: "Eritrosit (sel darah merah) mengandung protein hemoglobin yang berfungsi mengikat oksigen dari paru-paru untuk diedarkan ke seluruh sel-sel tubuh."
    },
    {
      no: 3,
      topik: "Uji Bahan Makanan",
      pertanyaan: "Pada kegiatan praktikum uji zat makanan, larutan reagen yang digunakan untuk menguji keberadaan amilum (karbohidrat) adalah ...",
      opsi: [
        { label: "A", teks: "Biuret" },
        { label: "B", teks: "Benedict" },
        { label: "C", teks: "Lugol / Iodin" },
        { label: "D", teks: "Kertas buram" }
      ],
      kunci: "C",
      pembahasan: "Reagen Lugol (iodin) digunakan untuk menguji amilum; warna bahan makanan akan berubah menjadi biru kehitaman jika positif mengandung amilum."
    },
    {
      no: 4,
      topik: "Pembuluh Darah",
      pertanyaan: "Pembuluh darah utama berotot tebal dan elastis yang membawa darah kaya oksigen keluar dari bilik kiri jantung adalah ...",
      opsi: [
        { label: "A", teks: "Vena kava" },
        { label: "B", teks: "Aorta (Arteri besar)" },
        { label: "C", teks: "Vena pulmonalis" },
        { label: "D", teks: "Kapiler darah" }
      ],
      kunci: "B",
      pembahasan: "Aorta adalah pembuluh arteri terbesar yang mengalirkan darah bertekanan tinggi kaya oksigen dari bilik kiri (ventrikel kiri) jantung menuju ke seluruh sistem organ tubuh."
    },
    {
      no: 5,
      topik: "Pembekuan Darah",
      pertanyaan: "Komponen seluler darah yang berperan aktif melepaskan enzim trombokinase saat terjadi luka untuk pembekuan darah adalah ...",
      opsi: [
        { label: "A", teks: "Trombosit (Keping darah)" },
        { label: "B", teks: "Eritrosit" },
        { label: "C", teks: "Neutrofil" },
        { label: "D", teks: "Limfosit" }
      ],
      kunci: "A",
      pembahasan: "Ketika terjadi luka, trombosit (keping darah) akan pecah dan mengeluarkan enzim trombokinase yang bersama ion kalsium dan vitamin K mengubah protrombin menjadi trombin."
    }
  ],

  // 5 Soal Interaktif Bahasa Inggris Kelas 9 SMP (Procedure Text & Imperatives)
  kuisBingKelas9: [
    {
      no: 1,
      topik: "Procedure Text: Social Function",
      pertanyaan: "What is the primary social purpose / function of a procedure text?",
      opsi: [
        { label: "A", teks: "To entertain readers with funny imaginary stories" },
        { label: "B", teks: "To describe how something is made or done through steps" },
        { label: "C", teks: "To persuade readers to buy a commercial product" },
        { label: "D", teks: "To retell a series of past biographical events" }
      ],
      kunci: "B",
      pembahasan: "The communicative purpose of a procedure text (like recipes and user manuals) is to describe how something is made, operated, or done through a sequence of steps or actions."
    },
    {
      no: 2,
      topik: "Language Features: Imperative Sentences",
      pertanyaan: "Which of the following sentences is an example of an imperative sentence (command) commonly found in a recipe?",
      opsi: [
        { label: "A", teks: "She is stirring the soup slowly in the kitchen." },
        { label: "B", teks: "Stir the mixture gently over medium heat." },
        { label: "C", teks: "The cake will taste delicious tomorrow." },
        { label: "D", teks: "I love baking chocolate cookies on Sundays." }
      ],
      kunci: "B",
      pembahasan: "Imperative sentences begin with a base action verb (infinitive without 'to') like 'Stir', 'Cut', 'Pour', or 'Heat' to give instructions to the reader."
    },
    {
      no: 3,
      topik: "Connectives: Sequence Markers",
      pertanyaan: "'First, boil the water. Next, add the tea bag. Finally, pour in the honey.' The words 'First', 'Next', and 'Finally' are called ...",
      opsi: [
        { label: "A", teks: "Temporal conjunctions (sequence connectors)" },
        { label: "B", teks: "Descriptive adjectives" },
        { label: "C", teks: "Proper nouns" },
        { label: "D", teks: "Passive helping verbs" }
      ],
      kunci: "A",
      pembahasan: "Words such as 'First', 'Then', 'Next', 'After that', and 'Finally' are temporal conjunctions used to show the chronological order of steps in a procedure text."
    },
    {
      no: 4,
      topik: "Generic Structure",
      pertanyaan: "What are the three essential generic structures of a recipe procedure text?",
      opsi: [
        { label: "A", teks: "Goal (Aim), Materials (Ingredients), and Steps (Methods)" },
        { label: "B", teks: "Orientation, Complication, and Resolution" },
        { label: "C", teks: "Thesis, Arguments, and Reiteration" },
        { label: "D", teks: "Identification and Description" }
      ],
      kunci: "A",
      pembahasan: "A standard recipe procedure text consists of 3 main parts: (1) Goal/Title (what will be made), (2) Materials/Ingredients (tools and items needed), and (3) Steps/Methods (directions to follow)."
    },
    {
      no: 5,
      topik: "Adverbs of Manner",
      pertanyaan: "In the instruction 'Whisk the egg yolks vigorously until fluffy', which word functions as an adverb of manner?",
      opsi: [
        { label: "A", teks: "Whisk" },
        { label: "B", teks: "Yolks" },
        { label: "C", teks: "Vigorously" },
        { label: "D", teks: "Fluffy" }
      ],
      kunci: "C",
      pembahasan: "'Vigorously' is an adverb of manner (ending in -ly) that describes how the action of whisking should be performed (with energy and force)."
    }
  ],

  // 5 Soal Interaktif IPS Kelas 9 SMP
  kuisIpsKelas9: [
    {
      no: 1,
      topik: "Letak & Karakteristik Benua Asia",
      pertanyaan: "Benua terluas di permukaan bumi yang berbatasan langsung dengan Samudra Arktik di sebelah utara dan Samudra Hindia di sebelah selatan adalah ...",
      opsi: [
        { label: "A", teks: "Benua Afrika" },
        { label: "B", teks: "Benua Asia" },
        { label: "C", teks: "Benua Amerika" },
        { label: "D", teks: "Benua Eropa" }
      ],
      kunci: "B",
      pembahasan: "Benua Asia merupakan benua terbesar di dunia dengan luas sekitar 44 juta km², dihuni lebih dari 60% populasi dunia, dan memiliki bentang alam terlengkap."
    },
    {
      no: 2,
      topik: "Globalisasi & Perubahan Sosial Budaya",
      pertanyaan: "Salah satu dampak positif globalisasi dalam bidang ekonomi bagi pelaku usaha mikro dan kecil di Indonesia adalah ...",
      opsi: [
        { label: "A", teks: "Munculnya sikap konsumerisme berlebihan" },
        { label: "B", teks: "Peluang memperluas jangkauan pasar hingga ke mancanegara melalui e-commerce" },
        { label: "C", teks: "Tergusurnya produk lokal oleh merek luar negeri" },
        { label: "D", teks: "Ketergantungan terhadap barang impor" }
      ],
      kunci: "B",
      pembahasan: "Kemudahan teknologi dan transaksi digital dalam era globalisasi membuka akses pasar ekspor global bagi produk UMKM lokal secara langsung."
    },
    {
      no: 3,
      topik: "Perdagangan Internasional",
      pertanyaan: "Kegiatan menjual barang atau komoditas hasil produksi dalam negeri ke luar negeri disebut kegiatan ...",
      opsi: [
        { label: "A", teks: "Impor" },
        { label: "B", teks: "Ekspor" },
        { label: "C", teks: "Barter" },
        { label: "D", teks: "Transit" }
      ],
      kunci: "B",
      pembahasan: "Ekspor adalah kegiatan memperdagangkan barang/jasa dari dalam negeri ke luar negeri, mendatangkan devisa bagi negara."
    },
    {
      no: 4,
      topik: "Sejarah Menjelang Proklamasi",
      pertanyaan: "Peristiwa penculikan Ir. Soekarno dan Drs. Moh. Hatta oleh para pemuda pejuang ke sebuah wilayah di Karawang untuk mendesak percepatan proklamasi dikenal dengan peristiwa ...",
      opsi: [
        { label: "A", teks: "Bandung Lautan Api" },
        { label: "B", teks: "Peristiwa Rengasdengklok" },
        { label: "C", teks: "Pertempuran Ambarawa" },
        { label: "D", teks: "Serangan Umum 1 Maret" }
      ],
      kunci: "B",
      pembahasan: "Peristiwa Rengasdengklok terjadi pada 16 Agustus 1945, di mana pemuda mendesak Soekarno-Hatta agar memproklamasikan kemerdekaan lepas dari pengaruh Jepang."
    },
    {
      no: 5,
      topik: "Kerja Sama Ekonomi Kawasan",
      pertanyaan: "Integrasi ekonomi antarnegara di Asia Tenggara dalam menciptakan sistem perdagangan bebas dan arus barang tanpa hambatan tarif disebut ...",
      opsi: [
        { label: "A", teks: "MEA (Masyarakat Ekonomi ASEAN)" },
        { label: "B", teks: "APEC" },
        { label: "C", teks: "OPEC" },
        { label: "D", teks: "NAFTA" }
      ],
      kunci: "A",
      pembahasan: "MEA (Masyarakat Ekonomi ASEAN) dibentuk untuk memperkuat integrasi ekonomi regional antarnegara anggota ASEAN."
    }
  ],

  // 5 Soal Interaktif PAI Kelas 9 SMP
  kuisPaiKelas9: [
    {
      no: 1,
      topik: "Akidah: Iman Kepada Hari Akhir",
      pertanyaan: "Meyakini dengan sepenuh hati bahwa seluruh alam semesta beserta isinya akan hancur dan manusia akan dibangkitkan untuk mempertanggungjawabkan perbuatannya merupakan rukun iman ke-...",
      opsi: [
        { label: "A", teks: "Tiga" },
        { label: "B", teks: "Empat" },
        { label: "C", teks: "Lima" },
        { label: "D", teks: "Enam" }
      ],
      kunci: "C",
      pembahasan: "Iman kepada Hari Akhir (Kiamat) adalah rukun iman yang ke-5 dari 6 rukun iman dalam ajaran Islam."
    },
    {
      no: 2,
      topik: "Akhlak: Tawakal & Ikhtiar",
      pertanyaan: "Sikap berserah diri sepenuhnya kepada ketetapan Allah SWT setelah berusaha secara sungguh-sungguh dan maksimal disebut ...",
      opsi: [
        { label: "A", teks: "Tawakal" },
        { label: "B", teks: "Qana'ah" },
        { label: "C", teks: "Riya'" },
        { label: "D", teks: "Takabur" }
      ],
      kunci: "A",
      pembahasan: "Tawakal bermakna menyandarkan hasil ikhtiar (usaha maksimal) kepada kekuasaan dan takdir terbaik dari Allah SWT."
    },
    {
      no: 3,
      topik: "Fikih: Zakat Mal & Zakat Fitrah",
      pertanyaan: "Zakat yang wajib dikeluarkan oleh setiap jiwa muslim menjelang hari raya Idulfitri berupa makanan pokok (beras) disebut zakat ...",
      opsi: [
        { label: "A", teks: "Zakat Mal" },
        { label: "B", teks: "Zakat Fitrah" },
        { label: "C", teks: "Zakat Perniagaan" },
        { label: "D", teks: "Zakat Pertanian" }
      ],
      kunci: "B",
      pembahasan: "Zakat fitrah wajib dibayarkan berupa bahan pangan pokok seberat 2,5 kg atau 3,5 liter beras per jiwa sebelum salat Idulfitri."
    },
    {
      no: 4,
      topik: "Sejarah Kebudayaan Islam (SKI)",
      pertanyaan: "Penyebaran agama Islam di Pulau Jawa berlangsung damai melalui pendekatan akulturasi budaya, kesenian wayang, dan tembang oleh tokoh-tokoh yang dikenal sebagai ...",
      opsi: [
        { label: "A", teks: "Kaum Paderi" },
        { label: "B", teks: "Walisongo" },
        { label: "C", teks: "Bani Umayyah" },
        { label: "D", teks: "Bani Abbasiyah" }
      ],
      kunci: "B",
      pembahasan: "Walisongo (Wali Sembilan) menyebarkan agama Islam di Nusantara dengan hikmah, kebijaksanaan, dan akulturasi nilai budaya lokal yang luhur."
    },
    {
      no: 5,
      topik: "Akhlak Terpuji: Amanah",
      pertanyaan: "Menjalankan tugas piket kelas, menjaga rahasia teman, dan mengembalikan barang titipan tepat waktu merupakan contoh cerminan sikap ...",
      opsi: [
        { label: "A", teks: "Amanah" },
        { label: "B", teks: "Hasad" },
        { label: "C", teks: "Su'udzon" },
        { label: "D", teks: "Ghibah" }
      ],
      kunci: "A",
      pembahasan: "Amanah berarti dapat dipercaya dalam mengemban tanggung jawab dan menunaikan kewajiban dengan penuh dedikasi."
    }
  ],

  // 5 Soal Interaktif Seni Budaya Kelas 9 SMP
  kuisSeniBudayaKelas9: [
    {
      no: 1,
      topik: "Seni Rupa: Aliran Seni Lukis",
      pertanyaan: "Aliran seni lukis yang memandang dunia apa adanya tanpa menambah atau mengurangi kenyataan visual secara objektif disebut ...",
      opsi: [
        { label: "A", teks: "Surealisme" },
        { label: "B", teks: "Realisme" },
        { label: "C", teks: "Kubisme" },
        { label: "D", teks: "Abstrak" }
      ],
      kunci: "B",
      pembahasan: "Realisme adalah gaya seni rupa yang menampilkan objek sesuai dengan kenyataan hidup sehari-hari tanpa dramatisasi."
    },
    {
      no: 2,
      topik: "Seni Patung",
      pertanyaan: "Berdasarkan fungsinya, patung yang dibangun untuk mengenang jasa pahlawan atau peristiwa bersejarah perjuangan bangsa disebut ...",
      opsi: [
        { label: "A", teks: "Patung Religi" },
        { label: "B", teks: "Patung Monumen" },
        { label: "C", teks: "Patung Dekorasi" },
        { label: "D", teks: "Patung Kerajinan" }
      ],
      kunci: "B",
      pembahasan: "Patung monumen difungsikan sebagai tanda peringatan untuk mengenang peristiwa bersejarah atau jasa tokoh bangsa."
    },
    {
      no: 3,
      topik: "Seni Musik: Teori Nada",
      pertanyaan: "Susunan interval jarak nada pada tangga nada diatonis mayor yang baku adalah ...",
      opsi: [
        { label: "A", teks: "1 - 1 - 1/2 - 1 - 1 - 1 - 1/2" },
        { label: "B", teks: "1 - 1/2 - 1 - 1 - 1/2 - 1 - 1" },
        { label: "C", teks: "1 - 1 - 1 - 1/2 - 1 - 1 - 1/2" },
        { label: "D", teks: "1/2 - 1 - 1 - 1/2 - 1 - 1 - 1" }
      ],
      kunci: "A",
      pembahasan: "Tangga nada diatonis mayor berjarak nada: 1 - 1 - 1/2 - 1 - 1 - 1 - 1/2 (contoh: C - D - E - F - G - A - B - C')."
    },
    {
      no: 4,
      topik: "Seni Tari: Pola Lantai",
      pertanyaan: "Formasi penari yang berbaris menyudut ke arah kanan atau kiri panggung membentuk sudut miring disebut pola lantai ...",
      opsi: [
        { label: "A", teks: "Horizontal" },
        { label: "B", teks: "Vertikal" },
        { label: "C", teks: "Diagonal" },
        { label: "D", teks: "Melingkar" }
      ],
      kunci: "C",
      pembahasan: "Pola lantai diagonal membentuk garis miring melintang di atas pentas tari untuk memberikan kesan dinamis dan kokoh."
    },
    {
      no: 5,
      topik: "Seni Teater",
      pertanyaan: "Orang yang bertanggung jawab memimpin seluruh proses penggarapan pementasan teater, mengarahkan pemeran, dan menyatukan visi artistik adalah ...",
      opsi: [
        { label: "A", teks: "Sutradara" },
        { label: "B", teks: "Produser" },
        { label: "C", teks: "Promotor" },
        { label: "D", teks: "Dramaturg" }
      ],
      kunci: "A",
      pembahasan: "Sutradara merupakan pimpinan artistik utama yang mengatur akting pemeran, tata panggung, dan jalan cerita dalam pementasan drama/teater."
    }
  ],

  // 5 Soal Interaktif Bahasa Arab Kelas 9 SMP
  kuisArabKelas9: [
    {
      no: 1,
      topik: "At-Tahiyyat (Ungkapan Sapaan)",
      pertanyaan: "Jawaban yang tepat untuk kalimat sapaan 'صَبَاحَ الخَيْرِ' (Shabaahal khoir) adalah ...",
      opsi: [
        { label: "A", teks: "مَسَاءَ الخَيْرِ (Masaa-al khoir)" },
        { label: "B", teks: "صَبَاحَ النُّوْرِ (Shabaahan nuur)" },
        { label: "C", teks: "أَهْلًا وَسَهْلًا (Ahlan wa sahlan)" },
        { label: "D", teks: "مَعَ السَّلَامَةِ (Ma'as salaamah)" }
      ],
      kunci: "B",
      pembahasan: "Ungkapan 'Shabaahal khoir' (Selamat pagi) secara sopan dibalas dengan 'Shabaahan nuur' (Selamat pagi juga / pagi yang penuh cahaya)."
    },
    {
      no: 2,
      topik: "Mufradat fil Madrosah",
      pertanyaan: "Arti dari kosakata bahasa Arab 'مَدْرَسَةٌ' (Madrasatun) dan 'فَصْلٌ' (Fashlun) berturut-turut adalah ...",
      opsi: [
        { label: "A", teks: "Rumah dan Kamar" },
        { label: "B", teks: "Sekolah dan Ruang Kelas" },
        { label: "C", teks: "Masjid dan Perpustakaan" },
        { label: "D", teks: "Kantor dan Lapangan" }
      ],
      kunci: "B",
      pembahasan: "Dalam mufradat sekolah: 'Madrasatun' artinya sekolah, sedangkan 'Fashlun' artinya ruang kelas."
    },
    {
      no: 3,
      topik: "Qawa'id: Fi'il Madhi",
      pertanyaan: "Fi'il Madhi yang bermakna 'Dia (seorang laki-laki) telah menulis' adalah ...",
      opsi: [
        { label: "A", teks: "قَرَأَ (Qara-a)" },
        { label: "B", teks: "كَتَبَ (Kataba)" },
        { label: "C", teks: "جَلَسَ (Jalasa)" },
        { label: "D", teks: "ذَهَبَ (Dzahaba)" }
      ],
      kunci: "B",
      pembahasan: "Kata kerja 'كَتَبَ' (Kataba) merupakan bentuk Fi'il Madhi lampau untuk dhomir Huwa yang artinya 'telah menulis'."
    },
    {
      no: 4,
      topik: "Al-A'dad (Bilangan Angka)",
      pertanyaan: "Bilangan angka Arab untuk menyebut angka 'Sembilan' adalah ...",
      opsi: [
        { label: "A", teks: "خَمْسَةٌ (Khamsah)" },
        { label: "B", teks: "سَبْعَةٌ (Sab'ah)" },
        { label: "C", teks: "تِسْعَةٌ (Tis'ah)" },
        { label: "D", teks: "عَشَرَةٌ ('Asyarah)" }
      ],
      kunci: "C",
      pembahasan: "Angka dalam bahasa Arab: 5 (khamsah), 7 (sab'ah), 9 (tis'ah), dan 10 ('asyarah)."
    },
    {
      no: 5,
      topik: "Tarjamah Kalimat Sederhana",
      pertanyaan: "Terjemahan bahasa Indonesia dari kalimat 'أَنَا أَتَعَلَّمُ فِي الفَصْلِ' (Ana ata'allamu fil fashli) adalah ...",
      opsi: [
        { label: "A", teks: "Saya sedang membaca buku" },
        { label: "B", teks: "Saya belajar di dalam ruang kelas" },
        { label: "C", teks: "Kami bermain di lapangan sekolah" },
        { label: "D", teks: "Guru menerangkan materi di depan" }
      ],
      kunci: "B",
      pembahasan: "'Ana' (Saya), 'ata'allamu' (sedang belajar), 'fii' (di dalam), 'al-fashli' (ruang kelas)."
    }
  ],

  // 5 Soal Interaktif Bahasa Indonesia Kelas 9 SMP
  kuisBindoKelas9: [
    {
      no: 1,
      topik: "Teks Laporan Percobaan",
      pertanyaan: "Urutan struktur teks laporan percobaan yang sistematis dan benar adalah ...",
      opsi: [
        { label: "A", teks: "Tujuan, Alat & Bahan, Langkah Kerja, Hasil Percobaan, Kesimpulan" },
        { label: "B", teks: "Langkah Kerja, Tujuan, Alat & Bahan, Kesimpulan, Hasil" },
        { label: "C", teks: "Orientasi, Komplikasi, Resolusi, Koda" },
        { label: "D", teks: "Tesis, Rangkaian Argumen, Penegasan Ulang" }
      ],
      kunci: "A",
      pembahasan: "Teks laporan percobaan disusun secara ilmiah mulai dari Tujuan, Alat & Bahan, Prosedur Kerja, Hasil Pengamatan, hingga Kesimpulan akhir."
    },
    {
      no: 2,
      topik: "Pidato Persuasif",
      pertanyaan: "'Marilah kita bersama-sama menjaga kebersihan lingkungan sekolah demi terciptanya suasana belajar yang sehat dan nyaman.' Kalimat tersebut termasuk contoh kalimat ...",
      opsi: [
        { label: "A", teks: "Kalimat deskriptif" },
        { label: "B", teks: "Kalimat persuasif (ajakan)" },
        { label: "C", teks: "Kalimat interogatif" },
        { label: "D", teks: "Kalimat naratif" }
      ],
      kunci: "B",
      pembahasan: "Kalimat persuasif ditandai dengan kata ajakan seperti 'marilah', 'ayo', atau 'hendaknya' untuk membujuk pendengar berbuat kebaikan."
    },
    {
      no: 3,
      topik: "Unsur Intrinsik Cerpen",
      pertanyaan: "Bagian alur cerpen tempat bertemunya berbagai masalah menuju puncak ketegangan cerita disebut ...",
      opsi: [
        { label: "A", teks: "Orientasi" },
        { label: "B", teks: "Klimaks" },
        { label: "C", teks: "Antiklimaks" },
        { label: "D", teks: "Resolusi" }
      ],
      kunci: "B",
      pembahasan: "Klimaks merupakan puncak konflik dalam alur cerita fiksi di mana emosi dan ketegangan cerita mencapai titik tertinggi."
    },
    {
      no: 4,
      topik: "Teks Tanggapan Kritis",
      pertanyaan: "Kalimat tanggapan yang santun dan objektif untuk mengkritik sebuah karya tulis adalah ...",
      opsi: [
        { label: "A", teks: "Buku ini sangat jelek dan sama sekali tidak layak dibaca oleh siapapun." },
        { label: "B", teks: "Buku ini memiliki ide yang menarik, namun alur di bagian tengah perlu diperjelas agar pembaca lebih mudah memahaminya." },
        { label: "C", teks: "Penulis buku ini sepertinya tidak mengerti tata bahasa Indonesia yang benar." },
        { label: "D", teks: "Saya tidak suka dengan pilihan tema buku ini karena membosankan." }
      ],
      kunci: "B",
      pembahasan: "Kritik yang santun dan objektif mengapresiasi kelebihan karya sekaligus memberikan masukan perbaikan yang konstruktif dengan bahasa sopan."
    },
    {
      no: 5,
      topik: "Gaya Bahasa / Majas",
      pertanyaan: "'Angin malam berbisik lembut menyapa lamunanku di balik jendela kamar.' Kutipan cerpen tersebut menggunakan majas ...",
      opsi: [
        { label: "A", teks: "Personifikasi" },
        { label: "B", teks: "Metafora" },
        { label: "C", teks: "Hiperbola" },
        { label: "D", teks: "Litotes" }
      ],
      kunci: "A",
      pembahasan: "Majas personifikasi melekatkan sifat atau perilaku insani (manusia), seperti 'berbisik' dan 'menyapa', kepada benda mati/alam (angin)."
    }
  ],

  // 5 Soal Interaktif Bahasa Sunda Kelas 9 SMP
  kuisSundaKelas9: [
    {
      no: 1,
      topik: "Biantara (Pidato Basa Sunda)",
      pertanyaan: "Dina struktur naskah biantara, ungkapan 'Langkung ti payun, hayu urang sanggakeun puji sinareng sukur ka hadirat Gusti Nu Maha Suci...' perenahna aya dina bagian ...",
      opsi: [
        { label: "A", teks: "Panutup biantara" },
        { label: "B", teks: "Bubuka biantara (mukadimah)" },
        { label: "C", teks: "Eusi biantara" },
        { label: "D", teks: "Du'a panutup" }
      ],
      kunci: "B",
      pembahasan: "Bagian bubuka biantara ngawengku salam bubuka, mukadimah muji sukur ka Gusti Allah, solawat ka Kangjeng Nabi, sarta ngahaturkeun nuhun ka para hadirin."
    },
    {
      no: 2,
      topik: "Budaya Sunda: Kampung Adat",
      pertanyaan: "Salah sahiji kampung adat di Tatar Sunda anu perenahna di wewengkon Tasikmalaya anu kukuh kana tali paranti karuhun nyaéta ...",
      opsi: [
        { label: "A", teks: "Kampung Baduy" },
        { label: "B", teks: "Kampung Naga" },
        { label: "C", teks: "Kampung Kuta" },
        { label: "D", teks: "Kampung Ciptagelar" }
      ],
      kunci: "B",
      pembahasan: "Kampung Naga mangrupa kampung adat Sunda di Kacamatan Salawu, Kabupatén Tasikmalaya anu pangeusina pengkuh ngajaga tradisi karuhun."
    },
    {
      no: 3,
      topik: "Pakeman Basa: Paribasa Sunda",
      pertanyaan: "Paribasa Sunda 'Cikaracak ninggang batu, laun-laun jadi legok' ngandung harti ...",
      opsi: [
        { label: "A", teks: "Nu bodo lamun terus diatik diajar kalawan getol lila-lila bakal bisa" },
        { label: "B", teks: "Kahayang loba tapi teu boga daya upaya" },
        { label: "C", teks: "Ngalakonan pagawéan anu taya mangpaatna" },
        { label: "D", teks: "Kacilakaan anu datangna teu disangka-sangka" }
      ],
      kunci: "A",
      pembahasan: "Paribasa ieu ngagambarkeun pentingna kasabaran jeung kateguhan dina diajar atawa ikhtiar; najan hésé, lamun tuluy diajar tangtu baris kahontal."
    },
    {
      no: 4,
      topik: "Tatakrama Basa Sunda (Lemes)",
      pertanyaan: "Kecap lemes pikeun kecap 'dahar' anu merenah dilarapkeun keur diri sorangan nyaéta ..., sedengkeun keur batur nyaéta ...",
      opsi: [
        { label: "A", teks: "Tuang / Neda" },
        { label: "B", teks: "Neda / Tuang" },
        { label: "C", teks: "Lolodok / Nyatu" },
        { label: "D", teks: "Emam / Dahar" }
      ],
      kunci: "B",
      pembahasan: "Dina tatakrama basa Sunda, 'neda' dipaké lemes keur diri sorangan, sedengkeun 'tuang' dipaké lemes keur ngahormat batur."
    },
    {
      no: 5,
      topik: "Karya Sastra: Carita Pondok (Carpon)",
      pertanyaan: "Karya fiksi dina wangun prosa basa Sunda anu caritana rélatif pondok sarta museur kana hiji kajadian utama disebut ...",
      opsi: [
        { label: "A", teks: "Novél" },
        { label: "B", teks: "Carita Pondok (Carpon)" },
        { label: "C", teks: "Wawacan" },
        { label: "D", teks: "Sajak" }
      ],
      kunci: "B",
      pembahasan: "Carpon (carita pondok) nyaéta karangan prosa fiksi anu rélatif singget, biasana réngsé dibaca sakali diuk, kalawan palaku jeung konflik anu padet."
    }
  ],

  // ==========================================================================
  // MODUL PEMBELAJARAN MATEMATIKA KELAS 9 SMP (KURIKULUM MERDEKA)
  // Berisi 6 Bab Lengkap: Konsep Inti, Rumus Kunci, Contoh Soal Kontekstual,
  // dan Cek Pemahaman Interaktif.
  // ==========================================================================
  modulMatematikaKelas9: [
    {
      id: "mat-bab-1",
      no: 1,
      judul: "Perpangkatan & Bentuk Akar",
      mapel: "Matematika",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "15 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Memahami sifat-sifat perkalian, pembagian, dan pemangkatan pada bilangan berpangkat bulat positif, nol, dan negatif.",
        "Menyederhanakan dan mengoperasikan aljabar bentuk akar serta merasionalkan penyebut pecahan berakar.",
        "Menuliskan bilangan yang sangat besar atau sangat kecil ke dalam format Notasi Ilmiah (Bentuk Baku)."
      ],
      petaKonsep: "Bilangan Berpangkat ➔ Sifat Eksponen ➔ Bentuk Akar & Merasionalkan ➔ Notasi Ilmiah / Bentuk Baku",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Bilangan Berpangkat (Eksponen)</div>
          <p class="module-lead-text">
            Bilangan berpangkat adalah perkalian berulang dari suatu bilangan pokok (basis) yang sama sebanyak <em>n</em> faktor:
          </p>
          <div class="formula-box">
            <div class="formula-title">Definisi Eksponen:</div>
            <div class="formula-item">aⁿ = a × a × a × ... × a  (sebanyak n faktor)</div>
          </div>

          <div class="formula-box">
            <div class="formula-title">Sifat-Sifat Operasi Hitung Eksponen:</div>
            <div class="formula-item">• Perkalian Basis Sama: aᵐ × aⁿ = aᵐ⁺ⁿ</div>
            <div class="formula-item">• Pembagian Basis Sama: aᵐ ÷ aⁿ = aᵐ⁻ⁿ</div>
            <div class="formula-item">• Pemangkatan Pangkat: (aᵐ)ⁿ = aᵐˣⁿ</div>
            <div class="formula-item">• Pangkat dari Perkalian: (a × b)ⁿ = aⁿ × bⁿ</div>
            <div class="formula-item">• Pangkat Nol: a⁰ = 1  (untuk a ≠ 0)</div>
            <div class="formula-item">• Pangkat Negatif: a⁻ⁿ = 1 / aⁿ</div>
            <div class="formula-item">• Pangkat Pecahan: a^(m/n) = ⁿ√(aᵐ)</div>
          </div>

          <div class="tips-box">
            <strong>💡 Jembatan Keledai Eksponen:</strong><br>
            • Jika basisnya <strong>DIKALI</strong>, maka pangkatnya <strong>DITAMBAH</strong>.<br>
            • Jika basisnya <strong>DIBAGI</strong>, maka pangkatnya <strong>DIKURANG</strong>.<br>
            • Jika bilangan berpangkat <strong>DIPANGKATKAN</strong> lagi, maka pangkatnya <strong>DIKALI</strong>.
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Operasi Bentuk Akar</div>
          <p class="module-lead-text">
            Bentuk akar adalah akar dari bilangan rasional yang hasilnya merupakan bilangan irasional (misalnya √2, √3, √5).
          </p>

          <div class="formula-box">
            <div class="formula-title">Sifat-Sifat Aljabar Bentuk Akar:</div>
            <div class="formula-item">• Perkalian Akar: √(a × b) = √a × √b  (a, b ≥ 0)</div>
            <div class="formula-item">• Pembagian Akar: √(a / b) = √a / √b  (b > 0)</div>
            <div class="formula-item">• Penjumlahan Sejenis: p√a + q√a = (p + q)√a</div>
            <div class="formula-item">• Pengurangan Sejenis: p√a - q√a = (p - q)√a</div>
          </div>

          <div class="formula-box">
            <div class="formula-title">Merasionalkan Penyebut Pecahan:</div>
            <div class="formula-item">• Bentuk Tunggal: c / √a = (c × √a) / a</div>
            <div class="formula-item">• Bentuk Sekawan (+): c / (√a + √b) = c(√a - √b) / (a - b)</div>
            <div class="formula-item">• Bentuk Sekawan (-): c / (√a - √b) = c(√a + √b) / (a - b)</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 3: Notasi Ilmiah (Bentuk Baku)</div>
          <p class="module-lead-text">
            Notasi ilmiah digunakan untuk mempermudah penulisan bilangan yang bernilai sangat besar (seperti massa planet) atau sangat kecil (seperti ukuran virus/bakteri).
          </p>
          <div class="formula-box">
            <div class="formula-title">Format Notasi Ilmiah:</div>
            <div class="formula-item">a × 10ⁿ   dengan syarat: 1 ≤ a &lt; 10 dan n ∈ bilangan bulat</div>
          </div>
          <div style="font-size: 12.5px; line-height: 1.6; color: var(--text-secondary); margin-top: 6px;">
            Contoh:<br>
            • Kecepatan cahaya: 300.000.000 m/s = <strong>3,0 × 10⁸ m/s</strong>.<br>
            • Ukuran virus influenza: 0,00000012 m = <strong>1,2 × 10⁻⁷ m</strong>.
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Menyederhanakan Operasi Pangkat",
          soal: "Hitunglah hasil dari operasi perpangkatan: (2³ × 2⁴) ÷ 2².",
          diketahui: "Operasi pangkat dengan basis sama yaitu 2: 2³ × 2⁴ ÷ 2²",
          ditanya: "Nilai hasil perhitungan paling sederhana",
          pembahasan: `
            Gunakan sifat eksponen basis sama:<br>
            Langkah 1: 2³ × 2⁴ = 2^(3 + 4) = 2⁷<br>
            Langkah 2: 2⁷ ÷ 2² = 2^(7 - 2) = 2⁵<br>
            Langkah 3: Hitung 2⁵ = 2 × 2 × 2 × 2 × 2 = <strong>32</strong>.
          `,
          hasil: "32 (atau 2⁵)"
        },
        {
          no: 2,
          judul: "Menyederhanakan Bentuk Akar Campuran",
          soal: "Sederhanakan bentuk akar berikut: √72 + √50 - √18.",
          diketahui: "Ekspresi akar √72, √50, dan √18",
          ditanya: "Bentuk sederhana paling ringkas",
          pembahasan: `
            Pecah bilangan di dalam akar menjadi faktor kuadrat sempurna (36, 25, 9):<br>
            • √72 = √(36 × 2) = 6√2<br>
            • √50 = √(25 × 2) = 5√2<br>
            • √18 = √(9 × 2) = 3√2<br>
            Gabungkan suku-suku akar sejenis:<br>
            = 6√2 + 5√2 - 3√2 = (6 + 5 - 3)√2 = <strong>8√2</strong>.
          `,
          hasil: "8√2"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-1-1",
          pertanyaan: "Berapakah hasil dari pemangkatan (3²)³ ÷ 3⁴ ?",
          opsi: [
            { label: "A", teks: "3 (3¹)" },
            { label: "B", teks: "9 (3²)" },
            { label: "C", teks: "27 (3³)" },
            { label: "D", teks: "81 (3⁴)" }
          ],
          kunci: "B",
          penjelasan: "Pangkat dipangkatkan: (3²)³ = 3^(2×3) = 3⁶. Kemudian lakukan pembagian: 3⁶ ÷ 3⁴ = 3^(6-4) = 3² = 9."
        }
      ]
    },
    {
      id: "mat-bab-2",
      no: 2,
      judul: "Persamaan & Fungsi Kuadrat",
      mapel: "Matematika",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "18 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Menyelesaikan persamaan kuadrat ax² + bx + c = 0 dengan metode pemfaktoran, melengkapkan kuadrat, dan rumus kuadratik (ABC).",
        "Menganalisis diskriminan (D = b² - 4ac) untuk menentukan sifat dan banyak akar riil persamaan kuadrat.",
        "Menggambar dan menginterpretasi grafik fungsi kuadrat f(x) = ax² + bx + c: sumbu simetri, nilai optimum, dan koordinat titik puncak."
      ],
      petaKonsep: "Persamaan Kuadrat ➔ Akar & Rumus ABC ➔ Diskriminan ➔ Fungsi Kuadrat & Kurva Parabola ➔ Aplikasi Lintasan Maksimum",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Persamaan Kuadrat</div>
          <p class="module-lead-text">
            Persamaan kuadrat adalah persamaan satu variabel yang memiliki pangkat tertinggi bernilai 2. Bentuk umumnya:
          </p>
          <div class="formula-box">
            <div class="formula-title">Bentuk Umum Persamaan Kuadrat:</div>
            <div class="formula-item">ax² + bx + c = 0   (dengan syarat a ≠ 0 dan a, b, c ∈ bilangan riil)</div>
          </div>

          <div class="formula-box">
            <div class="formula-title">Tiga Metode Mencari Akar-Akar (x₁ dan x₂):</div>
            <div class="formula-item">1. Pemfaktoran: Cari p dan q sehingga p + q = b dan p × q = a × c</div>
            <div class="formula-item">2. Melengkapkan Kuadrat Sempurna: Ubah ke bentuk (x + p)² = q</div>
            <div class="formula-item">3. Rumus Kuadratik (Rumus ABC): x₁,₂ = (-b ± √(b² - 4ac)) / (2a)</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Nilai Diskriminan (D)</div>
          <p class="module-lead-text">
            Diskriminan digunakan untuk mengetahui karakteristik dan banyaknya akar riil tanpa perlu menyelesaikan persamaannya.
          </p>
          <div class="formula-box">
            <div class="formula-title">Rumus Diskriminan:</div>
            <div class="formula-item">D = b² - 4ac</div>
          </div>
          <div style="font-size: 12.5px; line-height: 1.6; color: var(--text-secondary); margin-top: 6px;">
            • Jika <strong>D > 0</strong> : Memiliki 2 akar riil yang berbeda (grafik memotong sumbu-X di dua titik).<br>
            • Jika <strong>D = 0</strong> : Memiliki 1 akar kembar riil (grafik menyinggung sumbu-X).<br>
            • Jika <strong>D &lt; 0</strong> : Tidak memiliki akar riil (grafik tidak memotong sumbu-X).
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 3: Fungsi Kuadrat & Grafik Parabola</div>
          <p class="module-lead-text">
            Fungsi kuadrat memiliki bentuk f(x) = ax² + bx + c. Grafiknya berbentuk kurva lengkung mulus yang disebut <strong>parabola</strong>.
          </p>
          <div class="formula-box">
            <div class="formula-title">Unsur-Unsur Penting Grafik Fungsi Kuadrat:</div>
            <div class="formula-item">• Arah Terbuka: a > 0 terbuka ke atas (senyum), a &lt; 0 terbuka ke bawah (cemberut)</div>
            <div class="formula-item">• Persamaan Sumbu Simetri: x_p = -b / (2a)</div>
            <div class="formula-item">• Nilai Optimum (Maks/Min): y_p = -D / (4a) = -(b² - 4ac) / (4a)</div>
            <div class="formula-item">• Titik Puncak / Titik Balik: (x_p, y_p) = (-b / (2a), -D / (4a))</div>
          </div>
          <div class="tips-box">
            <strong>💡 Tips Masalah Kontekstual (Tinggi Maksimum):</strong><br>
            Jika sebuah peluru atau bola dilempar ke atas dengan fungsi h(t) = -at² + bt, tinggi maksimum selalu dicapai pada sumbu simetri t = -b / (2a).
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Mencari Akar dengan Pemfaktoran",
          soal: "Tentukan akar-akar penyelesaian dari persamaan kuadrat x² - 5x + 6 = 0.",
          diketahui: "a = 1, b = -5, c = 6",
          ditanya: "Nilai x₁ dan x₂",
          pembahasan: `
            Cari dua angka p dan q yang jika dikalikan menghasilkan 6 dan dijumlahkan menghasilkan -5.<br>
            Angka tersebut adalah -2 dan -3 (karena -2 × -3 = 6 dan -2 + -3 = -5).<br>
            (x - 2)(x - 3) = 0<br>
            Maka: x - 2 = 0 ➔ <strong>x₁ = 2</strong>, atau x - 3 = 0 ➔ <strong>x₂ = 3</strong>.
          `,
          hasil: "x = 2 atau x = 3"
        },
        {
          no: 2,
          judul: "Aplikasi Nyata: Ketinggian Roket Air",
          soal: "Sebuah roket air diluncurkan ke atas. Tinggi roket h (dalam meter) setelah t detik dirumuskan dengan h(t) = 40t - 5t². Tentukan waktu saat roket mencapai ketinggian maksimum dan berapa tinggi maksimumnya.",
          diketahui: "h(t) = -5t² + 40t (dengan a = -5, b = 40, c = 0)",
          ditanya: "(a) Waktu puncak t, (b) Tinggi maksimum h(t)",
          pembahasan: `
            (a) Waktu mencapai tinggi puncak = sumbu simetri:<br>
            t_p = -b / (2a) = -40 / (2 × -5) = -40 / -10 = <strong>4 detik</strong>.<br><br>
            (b) Substitusikan t = 4 detik ke rumus h(t):<br>
            h(4) = 40(4) - 5(4)² = 160 - 5(16) = 160 - 80 = <strong>80 meter</strong>.
          `,
          hasil: "Waktu: 4 detik, Tinggi Maksimum: 80 meter"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-2-1",
          pertanyaan: "Persamaan sumbu simetri dari grafik fungsi kuadrat f(x) = x² - 6x + 8 adalah ...",
          opsi: [
            { label: "A", teks: "x = 2" },
            { label: "B", teks: "x = 3" },
            { label: "C", teks: "x = 4" },
            { label: "D", teks: "x = 6" }
          ],
          kunci: "B",
          penjelasan: "Sumbu simetri: x = -b / (2a) = -(-6) / (2 × 1) = 6 / 2 = 3."
        }
      ]
    },
    {
      id: "mat-bab-3",
      no: 3,
      judul: "Transformasi Geometri",
      mapel: "Matematika",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "15 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Memahami prinsip perubahan posisi objek geometri melalui Translasi (pergeseran).",
        "Menentukan koordinat bayangan objek hasil Refleksi (pencerminan) terhadap berbagai garis cermin.",
        "Menganalisis hasil Rotasi (perputaran sudut) dan Dilatasi (perbesaran/pengecilan faktor skala k)."
      ],
      petaKonsep: "Transformasi Geometri ➔ Translasi (Geser) ➔ Refleksi (Cermin) ➔ Rotasi (Putar) ➔ Dilatasi (Skala)",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Translasi (Pergeseran)</div>
          <p class="module-lead-text">
            Translasi memindahkan setiap titik pada bidang datar sejauh jarak dan arah tertentu yang dinyatakan dalam komponen vektor T(a, b).
          </p>
          <div class="formula-box">
            <div class="formula-title">Rumus Koordinat Translasi:</div>
            <div class="formula-item">P(x, y) ──[ T(a, b) ]──> P'(x + a, y + b)</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Refleksi (Pencerminan)</div>
          <p class="module-lead-text">
            Refleksi memindahkan titik dengan menggunakan sifat bayangan pada cermin datar: jarak titik ke cermin sama dengan jarak cermin ke bayangan.
          </p>
          <div class="formula-box">
            <div class="formula-title">Tabel Rumus Refleksi Titik P(x, y):</div>
            <div class="formula-item">• Terhadap Sumbu-X: P(x, y) ➔ P'(x, -y)</div>
            <div class="formula-item">• Terhadap Sumbu-Y: P(x, y) ➔ P'(-x, y)</div>
            <div class="formula-item">• Terhadap Titik Asal O(0,0): P(x, y) ➔ P'(-x, -y)</div>
            <div class="formula-item">• Terhadap Garis y = x: P(x, y) ➔ P'(y, x)</div>
            <div class="formula-item">• Terhadap Garis y = -x: P(x, y) ➔ P'(-y, -x)</div>
            <div class="formula-item">• Terhadap Garis x = h: P(x, y) ➔ P'(2h - x, y)</div>
            <div class="formula-item">• Terhadap Garis y = k: P(x, y) ➔ P'(x, 2k - y)</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 3: Rotasi & Dilatasi</div>
          <div class="formula-box">
            <div class="formula-title">Rotasi dengan Pusat O(0,0):</div>
            <div class="formula-item">• Rotasi +90° (Berlawanan arah jarum jam): P(x, y) ➔ P'(-y, x)</div>
            <div class="formula-item">• Rotasi 180°: P(x, y) ➔ P'(-x, -y)</div>
            <div class="formula-item">• Rotasi -90° atau +270°: P(x, y) ➔ P'(y, -x)</div>
          </div>
          <div class="formula-box">
            <div class="formula-title">Dilatasi dengan Pusat O(0,0) Faktor Skala k:</div>
            <div class="formula-item">P(x, y) ──[ O, k ]──> P'(k × x, k × y)</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Menentukan Bayangan Hasil Refleksi",
          soal: "Tentukan koordinat bayangan titik P(3, -5) jika dicerminkan terhadap sumbu-X.",
          diketahui: "Titik asal P(x = 3, y = -5), cermin: sumbu-X",
          ditanya: "Koordinat titik bayangan P'",
          pembahasan: `
            Pencerminan terhadap sumbu-X mempertahankan koordinat x dan mengubah tanda koordinat y:<br>
            P(x, y) ➔ P'(x, -y)<br>
            P(3, -5) ➔ P'(3, -(-5)) = <strong>P'(3, 5)</strong>.
          `,
          hasil: "P'(3, 5)"
        },
        {
          no: 2,
          judul: "Translasi Titik Dua Dimensi",
          soal: "Titik A(-2, 4) ditranslasikan oleh vektor pergeseran T(3, -2). Tentukan koordinat titik A'.",
          diketahui: "Titik A(-2, 4), vektor T(a = 3, b = -2)",
          ditanya: "Koordinat bayangan A'",
          pembahasan: `
            Tambahkan setiap komponen koordinat:<br>
            x' = x + a = -2 + 3 = 1<br>
            y' = y + b = 4 + (-2) = 2<br>
            Maka diperoleh <strong>A'(1, 2)</strong>.
          `,
          hasil: "A'(1, 2)"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-3-1",
          pertanyaan: "Titik B(4, -3) jika dicerminkan terhadap garis y = x menghasilkan bayangan ...",
          opsi: [
            { label: "A", teks: "B'(-3, 4)" },
            { label: "B", teks: "B'(-4, 3)" },
            { label: "C", teks: "B'(3, -4)" },
            { label: "D", teks: "B'(4, 3)" }
          ],
          kunci: "A",
          penjelasan: "Pencerminan terhadap garis y = x cukup menukar posisi x dan y: (x, y) ➔ (y, x), sehingga B(4, -3) ➔ B'(-3, 4)."
        }
      ]
    },
    {
      id: "mat-bab-4",
      no: 4,
      judul: "Kekongruenan dan Kesebangunan",
      mapel: "Matematika",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "16 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Membedakan konsep kekongruenan (bentuk dan ukuran sama) dengan kesebangunan (bentuk sama, ukuran sebanding).",
        "Menggunakan syarat kekongruenan dan kesebangunan segitiga untuk membuktikan kesamaan bentuk.",
        "Menyelesaikan masalah kontekstual pengukuran tidak langsung (mengukur tinggi tiang bendera/pohon menggunakan bayangan sinar matahari)."
      ],
      petaKonsep: "Kekongruenan Bangun Datar ➔ Syarat Kongruen Segitiga ➔ Kesebangunan Bangun Datar ➔ Pengukuran Tinggi Nyata dengan Bayangan",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Kekongruenan (≅)</div>
          <p class="module-lead-text">
            Dua bangun datar dikatakan <strong>kongruen</strong> jika memiliki bentuk dan ukuran yang persis sama. Jika ditumpuk, keduanya akan saling menutupi secara sempurna.
          </p>
          <div class="formula-box">
            <div class="formula-title">Syarat Kekongruenan Dua Segitiga:</div>
            <div class="formula-item">1. Sisi - Sisi - Sisi (s - s - s): Ketiga pasang sisi yang bersesuaian sama panjang.</div>
            <div class="formula-item">2. Sisi - Sudut - Sisi (s - sd - s): Dua sisi dan satu sudut yang diapit sama besar.</div>
            <div class="formula-item">3. Sudut - Sisi - Sudut (sd - s - sd): Dua sudut dan satu sisi yang berada di antaranya sama.</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Kesebangunan (~)</div>
          <p class="module-lead-text">
            Dua bangun datar dikatakan <strong>sebangun</strong> jika bentuknya sama tetapi ukurannya dapat berbeda (seperti foto dengan ukuran diperbesar/diperkecil).
          </p>
          <div class="formula-box">
            <div class="formula-title">Syarat Dua Bangun Datar Sebangun:</div>
            <div class="formula-item">1. Sudut-sudut yang bersesuaian sama besar.</div>
            <div class="formula-item">2. Perbandingan panjang sisi-sisi yang bersesuaian adalah sebanding: a₁/a₂ = b₁/b₂ = c₁/c₂ = k</div>
          </div>

          <div class="tips-box">
            <strong>💡 Perbedaan Utama:</strong><br>
            • Dua bangun yang <strong>kongruen sudah pasti sebangun</strong> (skala k = 1).<br>
            • Dua bangun yang <strong>sebangun belum tentu kongruen</strong>.
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 3: Pengukuran Tinggi Nyata dengan Bayangan</div>
          <p class="module-lead-text">
            Karena sinar matahari datang sejajar pada saat yang bersamaan, sudut elevasi sinar matahari sama, sehingga objek dan bayangannya membentuk segitiga siku-siku yang sebangun.
          </p>
          <div class="formula-box">
            <div class="formula-title">Rumus Kesebangunan Bayangan:</div>
            <div class="formula-item">Tinggi Objek / Tinggi Pembanding = Panjang Bayangan Objek / Panjang Bayangan Pembanding</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Mengukur Tinggi Tiang Bendera dari Bayangan",
          soal: "Sebuah pohon setinggi 6 meter memiliki panjang bayangan 4 meter di tanah. Pada waktu yang sama, sebuah tiang bendera menghasilkan bayangan sepanjang 10 meter. Berapakah tinggi tiang bendera tersebut?",
          diketahui: "Tinggi pohon = 6 m, bayangan pohon = 4 m, bayangan tiang = 10 m",
          ditanya: "Tinggi tiang bendera (t)",
          pembahasan: `
            Gunakan perbandingan kesebangunan:<br>
            (Tinggi Tiang) / (Tinggi Pohon) = (Bayangan Tiang) / (Bayangan Pohon)<br>
            t / 6 = 10 / 4<br>
            t = (6 × 10) / 4 = 60 / 4 = <strong>15 meter</strong>.
          `,
          hasil: "15 meter"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-4-1",
          pertanyaan: "Sebuah gedung memiliki bayangan sepanjang 20 m saat sebuah tongkat setinggi 2 m menghasilkan bayangan sepanjang 5 m. Berapakah tinggi gedung tersebut?",
          opsi: [
            { label: "A", teks: "6 meter" },
            { label: "B", teks: "8 meter" },
            { label: "C", teks: "10 meter" },
            { label: "D", teks: "12 meter" }
          ],
          kunci: "B",
          penjelasan: "Tinggi Gedung / 2 = 20 / 5 ➔ Tinggi Gedung / 2 = 4 ➔ Tinggi Gedung = 2 × 4 = 8 meter."
        }
      ]
    },
    {
      id: "mat-bab-5",
      no: 5,
      judul: "Bangun Ruang Sisi Lengkung (BRSL)",
      mapel: "Matematika",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "20 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Menghitung luas selimut, luas permukaan total, dan volume tabung (silinder).",
        "Menghitung garis pelukis, luas selimut, luas permukaan, dan volume kerucut.",
        "Menghitung luas permukaan dan volume bola serta belahan bola padat."
      ],
      petaKonsep: "Bangun Ruang Sisi Lengkung ➔ Tabung (Silinder) ➔ Kerucut ➔ Bola ➔ Aplikasi Volume dan Bahan Pembuatan",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Tabung (Silinder)</div>
          <p class="module-lead-text">
            Tabung memiliki 3 sisi: 2 sisi lingkaran identik (alas dan tutup) serta 1 sisi lengkung (selimut tabung yang jika dibentangkan berbentuk persegi panjang).
          </p>
          <div class="formula-box">
            <div class="formula-title">Rumus Tabung:</div>
            <div class="formula-item">• Luas Selimut: L_s = 2 × π × r × t</div>
            <div class="formula-item">• Luas Permukaan Total: L_p = 2 × π × r × (r + t)</div>
            <div class="formula-item">• Luas Tabung Tanpa Tutup: L = π × r × (r + 2t)</div>
            <div class="formula-item">• Volume Tabung: V = π × r² × t</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Kerucut</div>
          <p class="module-lead-text">
            Kerucut memiliki alas berbentuk lingkaran dan selimut kerucut yang mengerucut ke sebuah titik puncak. Hubungan jari-jari (r), tinggi (t), dan garis pelukis (s) memenuhi teorema Pythagoras: s² = r² + t².
          </p>
          <div class="formula-box">
            <div class="formula-title">Rumus Kerucut:</div>
            <div class="formula-item">• Garis Pelukis: s = √(r² + t²)</div>
            <div class="formula-item">• Luas Selimut: L_s = π × r × s</div>
            <div class="formula-item">• Luas Permukaan Total: L_p = π × r × (r + s)</div>
            <div class="formula-item">• Volume Kerucut: V = (1/3) × π × r² × t</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 3: Bola</div>
          <div class="formula-box">
            <div class="formula-title">Rumus Bola:</div>
            <div class="formula-item">• Luas Permukaan Bola: L = 4 × π × r²</div>
            <div class="formula-item">• Volume Bola: V = (4/3) × π × r³</div>
            <div class="formula-item">• Luas Setengah Bola Padat (Pejal): L = 3 × π × r²</div>
          </div>
          <div class="tips-box">
            <strong>💡 Penggunaan Nilai π:</strong><br>
            • Gunakan <strong>π = 22/7</strong> jika panjang jari-jari (r) merupakan kelipatan 7.<br>
            • Gunakan <strong>π = 3,14</strong> jika jari-jari bukan kelipatan 7.
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Menghitung Volume Tabung",
          soal: "Sebuah tabung memiliki jari-jari alas r = 7 cm dan tinggi t = 10 cm. Hitunglah volume tabung tersebut (π = 22/7).",
          diketahui: "r = 7 cm, t = 10 cm, π = 22/7",
          ditanya: "Volume tabung (V)",
          pembahasan: `
            V = π × r² × t<br>
            V = (22/7) × (7)² × 10<br>
            V = (22/7) × 49 × 10 = 22 × 7 × 10 = <strong>1.540 cm³</strong>.
          `,
          hasil: "1.540 cm³"
        },
        {
          no: 2,
          judul: "Luas Selimut Kerucut",
          soal: "Sebuah kerucut memiliki jari-jari r = 6 cm dan garis pelukis s = 10 cm. Hitunglah luas selimut kerucut tersebut (π = 3,14).",
          diketahui: "r = 6 cm, s = 10 cm, π = 3,14",
          ditanya: "Luas selimut (L_s)",
          pembahasan: `
            L_s = π × r × s<br>
            L_s = 3,14 × 6 × 10 = 3,14 × 60 = <strong>188,4 cm²</strong>.
          `,
          hasil: "188,4 cm²"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-5-1",
          pertanyaan: "Berapakah volume bola yang memiliki jari-jari r = 3 cm? (gunakan π = 3,14)",
          opsi: [
            { label: "A", teks: "37,68 cm³" },
            { label: "B", teks: "113,04 cm³" },
            { label: "C", teks: "150,72 cm³" },
            { label: "D", teks: "226,08 cm³" }
          ],
          kunci: "B",
          penjelasan: "V = (4/3) × π × r³ = (4/3) × 3,14 × 27 = 4 × 3,14 × 9 = 113,04 cm³."
        }
      ]
    },
    {
      id: "mat-bab-6",
      no: 6,
      judul: "Statistika & Peluang Terapan",
      mapel: "Matematika",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "15 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Menghitung ukuran pemusatan data: Mean (rata-rata), Median (nilai tengah), dan Modus.",
        "Menganalisis ukuran penyebaran data: Jangkauan (Range) dan Kuartil.",
        "Menentukan peluang teoritik dan peluang empirik suatu kejadian serta menghitung frekuensi harapan."
      ],
      petaKonsep: "Statistika Deskriptif ➔ Ukuran Pemusatan (Mean, Median, Modus) ➔ Kuartil ➔ Peluang Teoritik ➔ Frekuensi Harapan",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Ukuran Pemusatan Data</div>
          <div class="formula-box">
            <div class="formula-title">Mean, Median, & Modus:</div>
            <div class="formula-item">• Mean (Rata-rata): x̄ = (Jumlah seluruh data) / (Banyak data) = (Σ x) / n</div>
            <div class="formula-item">• Median (Me): Nilai tengah dari data yang telah diurutkan dari terkecil ke terbesar.</div>
            <div class="formula-item">• Modus (Mo): Nilai data yang memiliki frekuensi kemunculan terbanyak.</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Ukuran Penyebaran Data</div>
          <div class="formula-box">
            <div class="formula-title">Jangkauan & Kuartil:</div>
            <div class="formula-item">• Jangkauan (Range): J = Nilai Maksimum - Nilai Minimum</div>
            <div class="formula-item">• Kuartil: Membagi data terurut menjadi 4 bagian sama besar (Q₁ = Kuartil Bawah, Q₂ = Median, Q₃ = Kuartil Atas)</div>
            <div class="formula-item">• Jangkauan Interkuartil: QR = Q₃ - Q₁</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 3: Peluang Teoritik & Frekuensi Harapan</div>
          <p class="module-lead-text">
            Peluang menunjukkan kemungkinan terjadinya suatu peristiwa A dari keseluruhan ruang sampel S.
          </p>
          <div class="formula-box">
            <div class="formula-title">Rumus Peluang:</div>
            <div class="formula-item">• Peluang Kejadian A: P(A) = n(A) / n(S)   (dengan 0 ≤ P(A) ≤ 1)</div>
            <div class="formula-item">• Peluang Komplemen: P(A') = 1 - P(A)</div>
            <div class="formula-item">• Frekuensi Harapan: F_h(A) = N × P(A)  (N = jumlah percobaan)</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Menghitung Mean, Median, dan Modus",
          soal: "Diberikan data nilai ulangan matematika 8 orang siswa: 7, 8, 6, 8, 9, 7, 8, 10. Tentukan Mean, Median, dan Modus data tersebut.",
          diketahui: "Data: 7, 8, 6, 8, 9, 7, 8, 10 (n = 8)",
          ditanya: "Mean, Median, Modus",
          pembahasan: `
            Langkah 1: Urutkan data: 6, 7, 7, 8, 8, 8, 9, 10.<br>
            • Mean = (6 + 7 + 7 + 8 + 8 + 8 + 9 + 10) / 8 = 63 / 8 = <strong>7,875</strong>.<br>
            • Median (data ke-4 dan ke-5): (8 + 8) / 2 = <strong>8</strong>.<br>
            • Modus: Nilai yang paling sering muncul adalah <strong>8</strong> (muncul 3 kali).
          `,
          hasil: "Mean = 7,875; Median = 8; Modus = 8"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-6-1",
          pertanyaan: "Dalam sebuah kantong terdapat 5 kelereng merah, 3 kelereng biru, dan 2 kelereng kuning. Jika satu kelereng diambil secara acak, peluang terambil kelereng biru adalah ...",
          opsi: [
            { label: "A", teks: "1/10" },
            { label: "B", teks: "3/10" },
            { label: "C", teks: "1/2" },
            { label: "D", teks: "3/5" }
          ],
          kunci: "B",
          penjelasan: "Total kelereng n(S) = 5 + 3 + 2 = 10. Kelereng biru n(B) = 3. Peluang P(B) = n(B) / n(S) = 3/10."
        }
      ]
    }
  ],

  // ==========================================================================
  // MODUL PEMBELAJARAN IPA KELAS 9 SMP (KURIKULUM MERDEKA / FASE D)
  // Berisi 6 Bab Lengkap: Biologi, Fisika, & Kimia Terpadu
  // ==========================================================================
  modulIpaKelas9: [
    {
      id: "ipa-bab-1",
      no: 1,
      judul: "Sistem Reproduksi & Pewarisan Sifat",
      mapel: "IPA",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "16 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Membedakan pembelahan sel secara Mitosis dan Meiosis beserta fungsi biologisnya.",
        "Memahami struktur organ reproduksi manusia serta proses fertilisasi.",
        "Menganalisis Hukum Mendel I dan II dalam persilangan monohibrid dan dihibrid."
      ],
      petaKonsep: "Pembelahan Sel (Mitosis & Meiosis) ➔ Sistem Reproduksi Manusia ➔ DNA & Kromosom ➔ Hukum Mendel",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Pembelahan Sel</div>
          <p class="module-lead-text">
            Sel tubuh dan sel kelamin memperbanyak diri melalui dua jenis pembelahan utama:
          </p>
          <div class="formula-box">
            <div class="formula-title">Perbandingan Mitosis vs Meiosis:</div>
            <div class="formula-item">• Mitosis: Terjadi pada sel tubuh (somatis), menghasilkan 2 sel anakan identik (diploid / 2n), berfungsi untuk pertumbuhan dan perbaikan jaringan.</div>
            <div class="formula-item">• Meiosis: Terjadi pada sel kelamin (gamet), menghasilkan 4 sel anakan berbeda (haploid / n), berfungsi menjaga jumlah kromosom keturunan tetap konstan.</div>
          </div>
          <div class="tips-box">
            <strong>💡 Urutan Fase Pembelahan (PMAT):</strong><br>
            <strong>P</strong>rofase ➔ <strong>M</strong>etafase (kromosom di bidang ekuator/tengah) ➔ <strong>A</strong>nafase (ditarik ke kutub) ➔ <strong>T</strong>elofase (terbentuk 2 inti sel baru).
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Pewarisan Sifat (Hukum Mendel)</div>
          <p class="module-lead-text">
            Sifat makhluk hidup dikendalikan oleh gen di dalam DNA/kromosom. Gen dominan ditulis huruf kapital (misal <strong>M</strong> = merah), sedangkan gen resesif huruf kecil (<strong>m</strong> = putih).
          </p>
          <div class="formula-box">
            <div class="formula-title">Rasio Fenotipe Persilangan F₂ (Sesama Heterozigot):</div>
            <div class="formula-item">• Monohibrid Dominan Penuh (Mm × Mm): 3 : 1 (3 Dominan : 1 Resesif)</div>
            <div class="formula-item">• Monohibrid Intermediet (Mm × Mm): 1 : 2 : 1 (Merah : Merah Muda : Putih)</div>
            <div class="formula-item">• Dihibrid 2 Sifat Beda (BbKk × BbKk): 9 : 3 : 3 : 1</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Persilangan Monohibrid Dominan Penuh",
          soal: "Tanaman berbunga merah homozigot (MM) disilangkan dengan tanaman berbunga putih (mm). Jika F₁ disilangkan sesamanya dan menghasilkan 120 tanaman F₂, berapakah perkiraan jumlah tanaman berbunga merah?",
          diketahui: "P₁: MM (merah) × mm (putih). Total keturunan F₂ = 120 tanaman.",
          ditanya: "Jumlah tanaman F₂ berbunga merah",
          pembahasan: `
            1. P₁: MM × mm ➔ F₁ = 100% Mm (Merah, karena M dominan).<br>
            2. P₂: Mm × Mm ➔ F₂ menghasilkan genotipe: MM, Mm, Mm, mm.<br>
            3. Rasio fenotipe F₂ = 3 Merah (MM, 2Mm) : 1 Putih (mm).<br>
            4. Jumlah bunga merah = (3 / 4) × 120 = <strong>90 tanaman</strong>.
          `,
          hasil: "90 tanaman berbunga merah"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ipa-1",
          pertanyaan: "Pembelahan sel yang menghasilkan 4 sel anakan dengan jumlah kromosom setengah dari sel induk (haploid/n) adalah ...",
          opsi: [
            { label: "A", teks: "Mitosis pada sel kulit" },
            { label: "B", teks: "Meiosis pada pembentukan sel gamet" },
            { label: "C", teks: "Amitosis pada bakteri" },
            { label: "D", teks: "Regenerasi sel otot" }
          ],
          kunci: "B",
          penjelasan: "Meiosis terjadi pada organ reproduksi untuk membentuk sel gamet (sperma/ovum) dengan jumlah kromosom haploid (n) dan menghasilkan 4 sel anakan."
        }
      ]
    },
    {
      id: "ipa-bab-2",
      no: 2,
      judul: "Sistem Peredaran Darah & Ekskresi",
      mapel: "IPA",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "18 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Mengidentifikasi komponen darah (plasma, eritrosit, leukosit, trombosit) dan mekanisme transfusi golongan darah ABO.",
        "Membedakan jalur peredaran darah kecil (pulmonalis) dan peredaran darah besar (sistemik).",
        "Memahami fungsi 4 organ ekskresi manusia: Ginjal, Kulit, Paru-paru, dan Hati."
      ],
      petaKonsep: "Komponen & Golongan Darah ➔ Ruang Jantung & Pembuluh Darah ➔ Mekanisme Ekskresi (Ginjal/Nefron)",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Komponen & Golongan Darah</div>
          <div class="formula-box">
            <div class="formula-title">4 Komponen Utama Darah:</div>
            <div class="formula-item">• Eritrosit (Sel Darah Merah): Mengikat O₂ menggunakan Hemoglobin (Hb).</div>
            <div class="formula-item">• Leukosit (Sel Darah Putih): Melawan kuman/bakteri penyakit.</div>
            <div class="formula-item">• Trombosit (Keping Darah): Membantu pembekuan darah saat luka.</div>
            <div class="formula-item">• Plasma Darah: Cairan pengangkut sari makanan, hormon, dan sisa metabolisme.</div>
          </div>
          <div class="tips-box">
            <strong>💡 Transfusi Darah ABO:</strong><br>
            • Golongan <strong>O</strong> = <em>Donor Universal</em> (tidak punya aglutinogen A/B).<br>
            • Golongan <strong>AB</strong> = <em>Resipien Universal</em> (tidak punya antibodi anti-A/anti-B).
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Jantung & Pembuluh Darah</div>
          <div class="formula-box">
            <div class="formula-title">Aliran Peredaran Darah Ganda:</div>
            <div class="formula-item">• Peredaran Darah Kecil: Bilik Kanan ➔ Paru-paru ➔ Serambi Kiri (tukar CO₂ menjadi O₂).</div>
            <div class="formula-item">• Peredaran Darah Besar: Bilik Kiri ➔ Seluruh Tubuh ➔ Serambi Kanan (edarkan O₂).</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 3: Sistem Ekskresi (Ginjal)</div>
          <p class="module-lead-text">
            Ginjal menyaring darah melalui jutaan unit fungsional bernama <strong>nefron</strong> dalam 3 tahap berurutan:
          </p>
          <div class="formula-box">
            <div class="formula-title">3 Tahap Pembentukan Urine:</div>
            <div class="formula-item">1. Filtrasi (Glomerulus): Menyaring darah ➔ menghasilkan Urine Primer.</div>
            <div class="formula-item">2. Reabsorpsi (Tubulus Kontortus Proksimal): Menyerap kembali zat berguna (glukosa, asam amino) ➔ Urine Sekunder.</div>
            <div class="formula-item">3. Augmentasi (Tubulus Kontortus Distal): Menambah zat sisa (urea, ion) ➔ Urine Sesungguhnya.</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Analisis Gangguan pada Nefron Ginjal",
          soal: "Hasil uji laboratorium urine seorang pasien menunjukkan adanya kandungan glukosa (uji Benedict berwarna merah bata). Bagian nefron manakah yang mengalami gangguan?",
          diketahui: "Urine mengandung glukosa (positif uji Benedict).",
          ditanya: "Bagian nefron yang terganggu",
          pembahasan: `
            Pada kondisi normal, glukosa masih lolos pada tahap Filtrasi di glomerulus, lalu harus <strong>diserap kembali 100%</strong> pada tahap <strong>Reabsorpsi</strong> di Tubulus Kontortus Proksimal (TKP).<br>
            Jika masih ada glukosa di urine akhir, berarti terjadi gangguan reabsorpsi di <strong>Tubulus Kontortus Proksimal</strong>.
          `,
          hasil: "Tubulus Kontortus Proksimal (tahap Reabsorpsi)"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ipa-2",
          pertanyaan: "Ruang jantung manusia yang bertugas memompa darah kaya oksigen (O₂) ke seluruh tubuh adalah ...",
          opsi: [
            { label: "A", teks: "Serambi Kanan" },
            { label: "B", teks: "Bilik Kanan" },
            { label: "C", teks: "Serambi Kiri" },
            { label: "D", teks: "Bilik Kiri" }
          ],
          kunci: "D",
          penjelasan: "Bilik Kiri memiliki dinding otot paling tebal karena harus memompa darah beroksigen ke seluruh tubuh melalui aorta."
        }
      ]
    },
    {
      id: "ipa-bab-3",
      no: 3,
      judul: "Listrik Dinamis dalam Kehidupan Sehari-hari",
      mapel: "IPA",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "20 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Menghitung kuat arus listrik, beda potensial, dan hambatan menggunakan Hukum Ohm.",
        "Menghitung hambatan pengganti pada rangkaian seri dan paralel.",
        "Menghitung besar energi listrik, daya listrik, serta perkiraan biaya rekening listrik bulanan."
      ],
      petaKonsep: "Arus & Hukum Ohm (V = I·R) ➔ Rangkaian Seri & Paralel ➔ Daya & Energi Listrik (kWh)",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Kuat Arus & Hukum Ohm</div>
          <div class="formula-box">
            <div class="formula-title">Rumus Dasar Listrik Dinamis:</div>
            <div class="formula-item">• Kuat Arus: I = Q / t  (Ampere)</div>
            <div class="formula-item">• Hukum Ohm: V = I × R  (V = Volt, I = Ampere, R = Ohm/Ω)</div>
            <div class="formula-item">• Hambatan Kawat: R = ρ × (L / A)</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Rangkaian Seri & Paralel</div>
          <div class="formula-box">
            <div class="formula-title">Hambatan Pengganti:</div>
            <div class="formula-item">• Rangkaian Seri (arus sama): R_total = R₁ + R₂ + R₃</div>
            <div class="formula-item">• Rangkaian Paralel (tegangan sama): 1 / R_total = (1 / R₁) + (1 / R₂) + (1 / R₃)</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 3: Daya & Biaya Energi Listrik</div>
          <div class="formula-box">
            <div class="formula-title">Energi & Daya Listrik:</div>
            <div class="formula-item">• Daya Listrik: P = V × I = I² × R = V² / R  (Watt)</div>
            <div class="formula-item">• Energi Listrik: W = P × t  (Joule atau kWh)</div>
            <div class="formula-item">• Konversi kWh: 1 kWh = 1.000 Watt × 1 jam</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Menghitung Biaya Rekening Listrik Rumah",
          soal: "Sebuah rumah menggunakan 4 lampu masing-masing 25 Watt yang menyala selama 10 jam setiap hari. Jika tarif listrik Rp 1.500 per kWh, berapa biaya pemakaian lampu tersebut selama 30 hari?",
          diketahui: "4 lampu × 25 W = 100 W; t = 10 jam/hari; waktu = 30 hari; tarif = Rp 1.500/kWh",
          ditanya: "Total biaya listrik selama 30 hari",
          pembahasan: `
            1. Daya total: P = 4 × 25 W = 100 Watt.<br>
            2. Energi harian: W_hari = 100 W × 10 jam = 1.000 Wh = 1 kWh.<br>
            3. Energi 30 hari: W_bulan = 1 kWh × 30 = 30 kWh.<br>
            4. Biaya total: 30 kWh × Rp 1.500 = <strong>Rp 45.000</strong>.
          `,
          hasil: "Rp 45.000"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ipa-3",
          pertanyaan: "Dua buah resistor masing-masing bernilai 6 Ω dan 3 Ω dirangkai secara paralel. Hambatan penggantinya adalah ...",
          opsi: [
            { label: "A", teks: "9 Ω" },
            { label: "B", teks: "4,5 Ω" },
            { label: "C", teks: "2 Ω" },
            { label: "D", teks: "1,5 Ω" }
          ],
          kunci: "C",
          penjelasan: "1/R_p = 1/6 + 1/3 = 1/6 + 2/6 = 3/6. Maka R_p = 6 / 3 = 2 Ω."
        }
      ]
    },
    {
      id: "ipa-bab-4",
      no: 4,
      judul: "Kemagnetan & Pemanfaatannya dalam Teknologi",
      mapel: "IPA",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "16 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Mengklasifikasikan bahan feromagnetik, paramagnetik, dan diamagnetik serta 3 cara membuat magnet.",
        "Menghitung besar Gaya Lorentz (F = B · I · L) dan menentukan arahnya.",
        "Menghitung tegangan, arus, dan jumlah lilitan pada transformator (trafo step-up & step-down)."
      ],
      petaKonsep: "Sifat Magnet ➔ Gaya Lorentz ➔ Induksi Elektromagnetik ➔ Transformator (Trafo)",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Sifat Bahan & Gaya Lorentz</div>
          <div class="formula-box">
            <div class="formula-title">Klasifikasi Bahan Magnetik:</div>
            <div class="formula-item">• Feromagnetik (ditarik kuat): Besi, Baja, Nikel, Kobalt.</div>
            <div class="formula-item">• Paramagnetik (ditarik lemah): Aluminium, Platina.</div>
            <div class="formula-item">• Diamagnetik (ditolak lemah): Emas, Bismut, Seng.</div>
          </div>
          <div class="formula-box">
            <div class="formula-title">Rumus Gaya Lorentz:</div>
            <div class="formula-item">F = B × I × L  (F = Newton, B = Tesla, I = Ampere, L = meter)</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Transformator (Trafo)</div>
          <p class="module-lead-text">
            Trafo berfungsi menaikkan (<em>Step-Up</em>: V_s &gt; V_p, N_s &gt; N_p) atau menurunkan (<em>Step-Down</em>: V_s &lt; V_p, N_s &lt; N_p) tegangan listrik AC.
          </p>
          <div class="formula-box">
            <div class="formula-title">Persamaan Trafo Ideal:</div>
            <div class="formula-item">V_p / V_s = N_p / N_s = I_s / I_p</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Menghitung Tegangan Sekunder Transformator",
          soal: "Sebuah trafo ideal memiliki jumlah lilitan primer 500 lilitan dan lilitan sekunder 100 lilitan. Jika tegangan primer sebesar 220 Volt, berapakah tegangan keluarannya (sekunder)?",
          diketahui: "N_p = 500, N_s = 100, V_p = 220 V",
          ditanya: "Tegangan sekunder (V_s)",
          pembahasan: `
            V_p / V_s = N_p / N_s<br>
            220 / V_s = 500 / 100<br>
            220 / V_s = 5<br>
            V_s = 220 / 5 = <strong>44 Volt</strong> (Trafo Step-Down).
          `,
          hasil: "44 Volt"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ipa-4",
          pertanyaan: "Kawat berarus listrik 2 A sepanjang 50 cm berada tegak lurus dalam medan magnet 4 Tesla. Besar Gaya Lorentz yang dialami kawat adalah ...",
          opsi: [
            { label: "A", teks: "4 Newton" },
            { label: "B", teks: "8 Newton" },
            { label: "C", teks: "40 Newton" },
            { label: "D", teks: "400 Newton" }
          ],
          kunci: "A",
          penjelasan: "Ubah panjang L = 50 cm = 0,5 m. Gaya Lorentz F = B × I × L = 4 × 2 × 0,5 = 4 Newton."
        }
      ]
    },
    {
      id: "ipa-bab-5",
      no: 5,
      judul: "Partikel Materi: Atom, Ion, & Molekul",
      mapel: "IPA",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "15 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Mengidentifikasi partikel subatomik: Proton (+), Neutron (netral), dan Elektron (-).",
        "Menghitung jumlah proton, elektron, dan neutron dari notasi atom (Nomor Atom Z dan Nomor Massa A).",
        "Membedakan molekul unsur, molekul senyawa, kation (+), dan anion (-)."
      ],
      petaKonsep: "Subatomik (p, n, e) ➔ Notasi Atom ➔ Pembentukan Ion ➔ Molekul Unsur & Senyawa",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Partikel Penyusun Atom</div>
          <div class="formula-box">
            <div class="formula-title">Notasi Atom (ᴬ_Z X):</div>
            <div class="formula-item">• Nomor Atom (Z) = Jumlah Proton = Jumlah Elektron (pada atom netral)</div>
            <div class="formula-item">• Nomor Massa (A) = Jumlah Proton + Jumlah Neutron</div>
            <div class="formula-item">• Jumlah Neutron = A - Z</div>
          </div>
          <div class="tips-box">
            <strong>💡 Pembentukan Ion:</strong><br>
            • <strong>Kation (Ion Positif)</strong>: Atom melepas elektron (contoh: Na⁺).<br>
            • <strong>Anion (Ion Negatif)</strong>: Atom menangkap elektron (contoh: Cl⁻).
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Molekul Unsur vs Senyawa</div>
          <div class="formula-box">
            <div class="formula-title">Perbedaan Jenis Molekul:</div>
            <div class="formula-item">• Molekul Unsur: Gabungan atom-atom sejenis (contoh: O₂, H₂, N₂, O₃).</div>
            <div class="formula-item">• Molekul Senyawa: Gabungan atom-atom berbeda jenis (contoh: H₂O, CO₂, NaCl).</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Menghitung Partikel Subatomik",
          soal: "Atom Natrium memiliki lambang ²³₁₁Na. Tentukan jumlah proton, elektron, dan neutron pada atom netral tersebut.",
          diketahui: "Nomor Massa A = 23, Nomor Atom Z = 11",
          ditanya: "Jumlah proton, elektron, neutron",
          pembahasan: `
            • Proton = Z = <strong>11</strong><br>
            • Elektron (atom netral) = Z = <strong>11</strong><br>
            • Neutron = A - Z = 23 - 11 = <strong>12</strong>.
          `,
          hasil: "Proton = 11, Elektron = 11, Neutron = 12"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ipa-5",
          pertanyaan: "Manakah di bawah ini yang termasuk contoh Molekul Unsur?",
          opsi: [
            { label: "A", teks: "H₂O (Air)" },
            { label: "B", teks: "CO₂ (Karbon dioksida)" },
            { label: "C", teks: "O₂ (Gas Oksigen)" },
            { label: "D", teks: "NaCl (Garam Dapur)" }
          ],
          kunci: "C",
          penjelasan: "O₂ tersusun dari dua atom sejenis (sama-sama atom Oksigen), sehingga disebut molekul unsur."
        }
      ]
    },
    {
      id: "ipa-bab-6",
      no: 6,
      judul: "Bioteknologi Pangan Ramah Lingkungan",
      mapel: "IPA",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "15 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Membedakan bioteknologi konvensional (fermentasi mikroorganisme) dan bioteknologi modern (rekayasa genetika).",
        "Mengidentifikasi mikroorganisme yang berperan dalam pembuatan tempe, tape, roti, yoghurt, dan kecap.",
        "Menganalisis dampak positif serta risiko produk bioteknologi bagi kesehatan dan lingkungan."
      ],
      petaKonsep: "Bioteknologi Konvensional ➔ Mikroorganisme Pangan ➔ Bioteknologi Modern (GMO/Kultur Jaringan)",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Bioteknologi Konvensional</div>
          <p class="module-lead-text">
            Bioteknologi konvensional memanfaatkan mikroorganisme secara langsung melalui proses <strong>fermentasi</strong> tanpa rekayasa DNA.
          </p>
          <div class="formula-box">
            <div class="formula-title">Mikroorganisme & Produk Pangan:</div>
            <div class="formula-item">• Tempe: Jamur <em>Rhizopus oryzae</em> (bahan: kedelai)</div>
            <div class="formula-item">• Tape & Roti: Jamur/Ragi <em>Saccharomyces cerevisiae</em> (fermentasi alkohol & CO₂)</div>
            <div class="formula-item">• Yoghurt: Bakteri <em>Lactobacillus bulgaricus</em> (bahan: susu)</div>
            <div class="formula-item">• Kecap: Jamur <em>Aspergillus wentii</em> (bahan: kedelai hitam)</div>
            <div class="formula-item">• Nata de Coco: Bakteri <em>Acetobacter xylinum</em> (bahan: air kelapa)</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Bioteknologi Modern</div>
          <div class="formula-box">
            <div class="formula-title">Teknik Bioteknologi Modern:</div>
            <div class="formula-item">• Rekayasa Genetika (DNA Rekombinan): Produksi insulin manusia oleh bakteri <em>E. coli</em> & tanaman transgenik tahan hama.</div>
            <div class="formula-item">• Kultur Jaringan: Perbanyakan tanaman unggul secara cepat dalam media steril dari potongan sel (eksplan).</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Peran Ragi dalam Pembuatan Roti",
          soal: "Mengapa adonan roti yang diberi ragi (Saccharomyces cerevisiae) dan didiamkan dapat mengembang sebelum dipanggang?",
          diketahui: "Adonan tepung + ragi Saccharomyces cerevisiae",
          ditanya: "Penyebab adonan mengembang",
          pembahasan: `
            Ragi melakukan fermentasi glukosa secara anaerob dan menghasilkan gas <strong>karbon dioksida (CO₂)</strong> serta sedikit alkohol.<br>
            Gas CO₂ yang terperangkap di dalam jaringan gluten adonan membuat adonan <strong>mengembang dan berpori</strong>.
          `,
          hasil: "Terbentuknya gas CO₂ hasil fermentasi ragi"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ipa-6",
          pertanyaan: "Mikroorganisme yang berperan dalam proses fermentasi kedelai menjadi tempe adalah ...",
          opsi: [
            { label: "A", teks: "Lactobacillus bulgaricus" },
            { label: "B", teks: "Rhizopus oryzae" },
            { label: "C", teks: "Aspergillus wentii" },
            { label: "D", teks: "Acetobacter xylinum" }
          ],
          kunci: "B",
          penjelasan: "Jamur Rhizopus oryzae membentuk benang hifa putih yang mengikat biji-biji kedelai menjadi tempe."
        }
      ]
    }
  ],

  // ==========================================================================
  // MODUL PEMBELAJARAN IPS KELAS 9 SMP (KURIKULUM MERDEKA / FASE D)
  // Berisi 5 Bab Lengkap: Geografi, Sosiologi, Ekonomi, & Sejarah Terpadu
  // ==========================================================================
  modulIpsKelas9: [
    {
      id: "ips-bab-1",
      no: 1,
      judul: "Interaksi Antarruang Benua Asia & Benua Lain",
      mapel: "IPS",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "16 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Mengidentifikasi letak astronomis, geografis, serta luas benua-benua di dunia (Asia, Amerika, Eropa, Afrika, Australia).",
        "Menganalisis kondisi alam dan dinamika penduduk di masing-masing benua.",
        "Menjelaskan pengaruh perubahan dan interaksi ruang antarnegara terhadap kehidupan ekonomi, sosial, dan pendidikan."
      ],
      petaKonsep: "Letak & Luas 5 Benua ➔ Kondisi Alam & Iklim ➔ Dinamika Penduduk (HDI) ➔ Dampak Interaksi Antarruang",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Urutan Luas & Karakteristik Benua</div>
          <p class="module-lead-text">
            Permukaan bumi terdiri atas daratan luas yang disebut benua. Berikut urutan 5 benua berpenghuni dari yang terluas hingga terkecil:
          </p>
          <div class="formula-box">
            <div class="formula-title">5 Benua Utama Dunia:</div>
            <div class="formula-item">1. Asia (±44 juta km²): Benua terluas dan berpenduduk terbanyak di dunia (Cina, India, Indonesia).</div>
            <div class="formula-item">2. Amerika (±42 juta km²): Membentang dari Kutub Utara hingga Selatan, dijuluki Benua Merah.</div>
            <div class="formula-item">3. Afrika (±30 juta km²): Memiliki gurun terluas (Sahara) dan sungai terpanjang (Nil), dijuluki Benua Hitam.</div>
            <div class="formula-item">4. Eropa (±10,3 juta km²): Menyatu secara daratan dengan Asia (Eurasia), dijuluki Benua Biru.</div>
            <div class="formula-item">5. Australia (±8,9 juta km²): Benua terkecil sekaligus negara benua dengan fauna khas berkantung.</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Dinamika Penduduk & Interaksi Ruang</div>
          <p class="module-lead-text">
            Kualitas penduduk diukur melalui <strong>Indeks Pembangunan Manusia (IPM / HDI)</strong> yang mencakup 3 indikator utama:
          </p>
          <div class="formula-box">
            <div class="formula-title">3 Indikator IPM (HDI):</div>
            <div class="formula-item">• Kesehatan (Angka Harapan Hidup)</div>
            <div class="formula-item">• Pendidikan (Rata-rata Lama Sekolah)</div>
            <div class="formula-item">• Ekonomi (Pendapatan Per Kapita)</div>
          </div>
          <div class="tips-box">
            <strong>💡 Pengaruh Interaksi Antarruang:</strong><br>
            Interaksi antara desa dan kota atau antarnegara mendorong alih teknologi, pertukaran budaya, dan peningkatan perdagangan, tetapi juga memicu urbanisasi serta persaingan tenaga kerja.
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Karakteristik Letak & Julukan Benua",
          soal: "Benua Eropa memiliki sebagian besar penduduk bermata biru dan secara historis menjadi pusat kerajaan-kerajaan besar. Meskipun luasnya lebih kecil dari Afrika, mengapa Eropa dan Asia sering disebut sebagai satu daratan Eurasia?",
          diketahui: "Benua Eropa dan Benua Asia berada pada satu lempeng daratan yang menyambung.",
          ditanya: "Batas pemisah alami antara Benua Asia dan Eropa",
          pembahasan: `
            Secara fisik, Asia dan Eropa tidak dipisahkan oleh samudra luas melainkan menyatu membentuk daratan <strong>Eurasia</strong>.<br>
            Keduanya dipisahkan oleh batas alami berupa <strong>Pegunungan Ural</strong>, Laut Kaspia, Pegunungan Kaukasus, dan Laut Hitam.
          `,
          hasil: "Dipisahkan oleh Pegunungan Ural dan Laut Kaspia"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ips-1",
          pertanyaan: "Urutan benua dari yang terluas hingga yang terkecil di dunia adalah ...",
          opsi: [
            { label: "A", teks: "Asia - Afrika - Amerika - Eropa - Australia" },
            { label: "B", teks: "Asia - Amerika - Afrika - Eropa - Australia" },
            { label: "C", teks: "Amerika - Asia - Afrika - Australia - Eropa" },
            { label: "D", teks: "Asia - Amerika - Eropa - Afrika - Australia" }
          ],
          kunci: "B",
          penjelasan: "Urutan luas benua berpenghuni: Asia (±44 juta km²), Amerika (±42 juta km²), Afrika (±30 juta km²), Eropa (±10,3 juta km²), dan Australia (±8,9 juta km²)."
        }
      ]
    },
    {
      id: "ips-bab-2",
      no: 2,
      judul: "Perubahan Sosial Budaya & Globalisasi",
      mapel: "IPS",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "16 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Membedakan bentuk perubahan sosial budaya berdasarkan waktu (evolusi/revolusi), pengaruh (kecil/besar), dan perencanaan.",
        "Mengidentifikasi faktor pendorong dan penghambat perubahan sosial budaya.",
        "Menganalisis dampak positif dan negatif globalisasi di bidang IPTEK, ekonomi, komunikasi, dan budaya."
      ],
      petaKonsep: "Bentuk Perubahan Sosial ➔ Faktor Penyebab & Penghambat ➔ Globalisasi ➔ Sikap Kritis Menghadapi Globalisasi",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Bentuk Perubahan Sosial Budaya</div>
          <div class="formula-box">
            <div class="formula-title">Klasifikasi Perubahan Sosial:</div>
            <div class="formula-item">• Evolusi vs Revolusi: Evolusi berlangsung lambat (perubahan mata pencaharian), Revolusi berlangsung cepat (Revolusi Industri).</div>
            <div class="formula-item">• Pengaruh Kecil vs Besar: Pengaruh kecil tidak mengubah struktur (tren gaya rambut), Pengaruh besar mengubah sendi masyarakat (industrialisasi).</div>
            <div class="formula-item">• Direncanakan vs Tidak Direncanakan: Direncanakan (pembangunan jalan tol), Tidak direncanakan (bencana alam).</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Globalisasi & Dampak Negatifnya</div>
          <p class="module-lead-text">
            Globalisasi menjadikan dunia seakan tanpa batas (<em>borderless</em>) akibat kemajuan transportasi dan teknologi informasi.
          </p>
          <div class="formula-box">
            <div class="formula-title">Tantangan & Dampak Negatif Globalisasi:</div>
            <div class="formula-item">• Westernisasi: Meniru gaya hidup Barat secara berlebihan tanpa seleksi.</div>
            <div class="formula-item">• Konsumerisme: Pola hidup boros dan membeli barang karena gengsi, bukan kebutuhan.</div>
            <div class="formula-item">• Kesenjangan Sosial Ekonomi & Lunturnya Nilai Budaya Lokal.</div>
          </div>
          <div class="tips-box">
            <strong>💡 Sikap Bijak (Glokalisasi):</strong><br>
            Berpikir global namun tetap bertindak lokal: memanfaatkan teknologi digital untuk mempromosikan budaya, batik, dan produk UMKM Indonesia ke pasar dunia.
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Membedakan Modernisasi dan Westernisasi",
          soal: "Seorang pelajar menggunakan aplikasi belajar daring untuk berdiskusi materi sekolah dengan temannya, sementara pelajar lain meniru gaya berpakaian dan pergaulan bebas budaya asing yang bertentangan dengan norma. Manakah yang termasuk modernisasi dan westernisasi?",
          diketahui: "Perilaku 1: Memanfaatkan teknologi belajar. Perilaku 2: Meniru gaya hidup asing tanpa filter norma.",
          ditanya: "Identifikasi modernisasi dan westernisasi",
          pembahasan: `
            • Memanfaatkan teknologi digital untuk efisiensi belajar adalah <strong>Modernisasi</strong> (berorientasi pada kemajuan IPTEK dan rasionalitas).<br>
            • Meniru perilaku dan gaya hidup Barat secara mutlak tanpa menyaring nilai budayanya adalah <strong>Westernisasi</strong>.
          `,
          hasil: "Perilaku 1 = Modernisasi; Perilaku 2 = Westernisasi"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ips-2",
          pertanyaan: "Perubahan sosial budaya yang terjadi secara cepat dan menyangkut sendi-sendi pokok kehidupan masyarakat disebut ...",
          opsi: [
            { label: "A", teks: "Evolusi" },
            { label: "B", teks: "Revolusi" },
            { label: "C", teks: "Asimilasi" },
            { label: "D", teks: "Akulturasi" }
          ],
          kunci: "B",
          penjelasan: "Revolusi adalah perubahan sosial budaya yang berlangsung cepat dan mengubah dasar atau sendi-sendi pokok kehidupan masyarakat (contoh: Revolusi Industri)."
        }
      ]
    },
    {
      id: "ips-bab-3",
      no: 3,
      judul: "Ketergantungan Antarruang & Pengaruhnya pada Ekonomi",
      mapel: "IPS",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "18 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Menjelaskan konsep perdagangan internasional beserta faktor pendorong dan hambatannya.",
        "Memahami peran ekonomi kreatif dalam meningkatkan daya saing bangsa.",
        "Mengidentifikasi pusat-pusat keunggulan ekonomi Indonesia (PT Freeport, Kilang Minyak, Batik) dan pasar bebas (MEA, AFTA, APEC)."
      ],
      petaKonsep: "Perdagangan Internasional (Ekspor-Impor) ➔ Ekonomi Kreatif ➔ Pusat Keunggulan Ekonomi ➔ Pasar Bebas",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Perdagangan Internasional</div>
          <p class="module-lead-text">
            Tidak ada negara yang dapat memenuhi seluruh kebutuhannya sendiri karena perbedaan sumber daya alam, iklim, dan penguasaan teknologi.
          </p>
          <div class="formula-box">
            <div class="formula-title">Kebijakan & Hambatan Perdagangan:</div>
            <div class="formula-item">• Ekspor: Menjual barang/jasa ke luar negeri (menghasilkan devisa).</div>
            <div class="formula-item">• Impor: Membeli barang/jasa dari luar negeri.</div>
            <div class="formula-item">• Proteksi (Tarif/Bea Masuk, Kuota, Larangan Impor): Kebijakan melindungi produsen dalam negeri.</div>
            <div class="formula-item">• Dumping: Menjual barang di luar negeri lebih murah daripada di dalam negeri.</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Ekonomi Kreatif & Pasar Bebas</div>
          <div class="formula-box">
            <div class="formula-title">Ekonomi Kreatif & Organisasi Pasar Bebas:</div>
            <div class="formula-item">• Ekonomi Kreatif: Mengandalkan ide, kreativitas, dan inovasi SDM (kuliner, fesyen, kriya, aplikasi/game, desain).</div>
            <div class="formula-item">• MEA / AFTA: Kawasan perdagangan bebas di tingkat Asia Tenggara (ASEAN).</div>
            <div class="formula-item">• APEC: Kerja sama ekonomi negara-negara lingkar Asia-Pasifik.</div>
            <div class="formula-item">• WTO: Organisasi perdagangan dunia.</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Tujuan Kebijakan Kuota Impor",
          soal: "Pemerintah membatasi jumlah maksimal beras impor yang boleh masuk ke Indonesia pada musim panen raya. Kebijakan perdagangan apakah yang diterapkan pemerintah dan apa tujuannya?",
          diketahui: "Pembatasan jumlah fisik barang impor pada waktu tertentu.",
          ditanya: "Jenis kebijakan dan tujuannya",
          pembahasan: `
            Kebijakan pembatasan jumlah barang impor disebut <strong>Kuota Impor</strong>.<br>
            Tujuannya adalah untuk menjaga kestabilan harga beras lokal agar <strong>petani dalam negeri tetap terlindungi</strong> dan tidak merugi saat panen raya.
          `,
          hasil: "Kuota Impor untuk melindungi produsen/petani dalam negeri"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ips-3",
          pertanyaan: "Kebijakan perdagangan internasional dengan cara menjual barang di luar negeri lebih murah dibandingkan harga di dalam negeri disebut ...",
          opsi: [
            { label: "A", teks: "Tarif" },
            { label: "B", teks: "Kuota" },
            { label: "C", teks: "Subsidi" },
            { label: "D", teks: "Dumping" }
          ],
          kunci: "D",
          penjelasan: "Dumping adalah politik harga menjual barang di pasar luar negeri lebih murah daripada harga di pasar dalam negeri untuk menguasai pasar ekspor."
        }
      ]
    },
    {
      id: "ips-bab-4",
      no: 4,
      judul: "Masa Kemerdekaan hingga Masa Reformasi",
      mapel: "IPS",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "20 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Menjelaskan peristiwa sekitar Proklamasi 17 Agustus 1945 dan perjuangan mempertahankan kemerdekaan (diplomasi & fisik).",
        "Membandingkan dinamika politik dan ekonomi pada masa Demokrasi Parlementer, Demokrasi Terpimpin, dan Orde Baru.",
        "Menganalisis latar belakang lahirnya Era Reformasi 1998 dan perubahan ketatanegaraan Indonesia."
      ],
      petaKonsep: "Proklamasi 1945 ➔ Perjuangan Diplomasi (Linggarjati–KMB) ➔ Orde Lama & Orde Baru ➔ Reformasi 1998",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Proklamasi & Perjuangan Diplomasi</div>
          <div class="formula-box">
            <div class="formula-title">Urutan Peristiwa & Perundingan Penting:</div>
            <div class="formula-item">• Rengasdengklok (16 Agustus 1945): Golongan muda mengamankan Soekarno-Hatta agar segera memproklamasikan kemerdekaan.</div>
            <div class="formula-item">• Perundingan Linggarjati (1946) & Renville (1948): Perjuangan diplomasi mempertahankan kedaulatan RI.</div>
            <div class="formula-item">• Konferensi Meja Bundar / KMB (1949): Belanda mengakui kedaulatan Indonesia (RIS).</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Orde Lama, Orde Baru, & Reformasi</div>
          <div class="formula-box">
            <div class="formula-title">Tonggak Sejarah Indonesia:</div>
            <div class="formula-item">• Dekrit Presiden 5 Juli 1959: Menandai berakhirnya Demokrasi Parlementer dan dimulainya Demokrasi Terpimpin (kembali ke UUD 1945).</div>
            <div class="formula-item">• Masa Orde Baru (1966–1998): Fokus pada stabilitas politik dan pembangunan ekonomi melalui Pelita (Pembangunan Lima Tahun).</div>
            <div class="formula-item">• Era Reformasi (1998–sekarang): Dipicu krisis moneter 1997–1998 dan tuntutan pemberantasan KKN; lahirnya otonomi daerah, kebebasan pers, dan pemilu langsung.</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Latar Belakang Peristiwa Rengasdengklok",
          soal: "Mengapa golongan muda membawa Ir. Soekarno dan Drs. Moh. Hatta ke Rengasdengklok pada 16 Agustus 1945?",
          diketahui: "Perbedaan pendapat antara golongan tua dan golongan muda setelah Jepang menyerah kepada Sekutu.",
          ditanya: "Tujuan peristiwa Rengasdengklok",
          pembahasan: `
            Golongan muda ingin menjauhkan Soekarno-Hatta dari pengaruh dan tekanan militer Jepang di Jakarta, serta mendesak agar <strong>Proklamasi Kemerdekaan segera diumumkan atas kekuatan bangsa sendiri</strong> tanpa menunggu janji PPKI buatan Jepang.
          `,
          hasil: "Menjauhkan Soekarno-Hatta dari pengaruh Jepang dan mempercepat Proklamasi"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ips-4",
          pertanyaan: "Peristiwa bersejarah yang menandai pengakuan kedaulatan Indonesia oleh Kerajaan Belanda secara resmi pada akhir tahun 1949 adalah ...",
          opsi: [
            { label: "A", teks: "Perjanjian Linggarjati" },
            { label: "B", teks: "Perjanjian Renville" },
            { label: "C", teks: "Konferensi Meja Bundar (KMB)" },
            { label: "D", teks: "Dekrit Presiden 5 Juli" }
          ],
          kunci: "C",
          penjelasan: "Konferensi Meja Bundar (KMB) di Den Haag menghasilkan pengakuan kedaulatan Indonesia oleh Belanda pada 27 Desember 1949."
        }
      ]
    },
    {
      id: "ips-bab-5",
      no: 5,
      judul: "Lembaga Sosial & Pelestarian Sumber Daya Alam",
      mapel: "IPS",
      kelas: "Kelas IX SMP",
      kurikulum: "Kurikulum Merdeka / Fase D",
      waktuBaca: "15 Menit Baca",
      totalHalaman: 3,
      capaian: [
        "Mengidentifikasi jenis dan fungsi lembaga sosial (keluarga, agama, ekonomi, pendidikan, politik).",
        "Memahami prinsip pengelolaan sumber daya alam berkelanjutan (pembangunan berwawasan lingkungan).",
        "Merancang langkah pelestarian SDA dan mitigasi kerusakan lingkungan di sekitar sekolah dan masyarakat."
      ],
      petaKonsep: "5 Jenis Lembaga Sosial ➔ Pengendalian Sosial ➔ Pembangunan Berkelanjutan ➔ Pelestarian SDA",
      materiHtml: `
        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 1: Peran Lembaga Sosial</div>
          <div class="formula-box">
            <div class="formula-title">5 Lembaga Sosial Utama:</div>
            <div class="formula-item">1. Lembaga Keluarga: Unit terkecil tempat sosialisasi awal, kasih sayang, dan perlindungan.</div>
            <div class="formula-item">2. Lembaga Pendidikan: Mewariskan ilmu pengetahuan, keterampilan, dan nilai moral.</div>
            <div class="formula-item">3. Lembaga Ekonomi: Mengatur produksi, distribusi, dan konsumsi kebutuhan hidup.</div>
            <div class="formula-item">4. Lembaga Agama: Memberi pedoman moral, ketenangan batin, dan hubungan dengan Tuhan.</div>
            <div class="formula-item">5. Lembaga Politik: Mengatur kekuasaan, ketertiban hukum, dan pelayanan publik.</div>
          </div>
        </div>

        <div class="module-section-card">
          <div class="module-badge-topic">Bagian 2: Pelestarian SDA Berkelanjutan</div>
          <p class="module-lead-text">
            Pembangunan berkelanjutan memenuhi kebutuhan generasi sekarang tanpa mengorbankan hak generasi mendatang.
          </p>
          <div class="formula-box">
            <div class="formula-title">Prinsip 4R & Konservasi:</div>
            <div class="formula-item">• Reduce (Mengurangi), Reuse (Menggunakan ulang), Recycle (Mendaur ulang), Replace (Mengganti dengan ramah lingkungan).</div>
            <div class="formula-item">• Reboisasi hutan gundul, sistem tebang pilih, serta penggunaan energi terbarukan (surya, angin, air).</div>
          </div>
        </div>
      `,
      contohSoal: [
        {
          no: 1,
          judul: "Penerapan Prinsip 4R di Sekolah",
          soal: "Siswa Kelas 9B membawa botol minum (tumbler) sendiri dari rumah sehingga mengurangi pembelian air minum kemasan plastik sekali pakai. Prinsip pelestarian lingkungan apakah yang diterapkan?",
          diketahui: "Menggunakan tumbler untuk menekan jumlah sampah plastik sekali pakai.",
          ditanya: "Jenis prinsip 4R",
          pembahasan: `
            Membawa botol minum pribadi yang dapat dipakai berulang kali bertujuan <strong>mengurangi (Reduce)</strong> timbulan sampah plastik sekali pakai sekaligus menerapkan <strong>Reuse</strong>.
          `,
          hasil: "Reduce (mengurangi sampah plastik) dan Reuse"
        }
      ],
      cekPemahaman: [
        {
          id: "cp-ips-5",
          pertanyaan: "Lembaga sosial yang berfungsi sebagai wadah sosialisasi pertama dan utama bagi seorang anak sebelum mengenal masyarakat luas adalah ...",
          opsi: [
            { label: "A", teks: "Lembaga Pendidikan" },
            { label: "B", teks: "Lembaga Keluarga" },
            { label: "C", teks: "Lembaga Ekonomi" },
            { label: "D", teks: "Lembaga Politik" }
          ],
          kunci: "B",
          penjelasan: "Keluarga adalah agen sosialisasi primer (pertama dan utama) yang membentuk kepribadian, bahasa, dan nilai dasar seorang anak."
        }
      ]
    }
  ]
};

// ==========================================================================
// DATA MATERI, BAB, TUGAS, & SOAL BERBEDA PER TINGKAT KELAS (7, 8, 9)
// ==========================================================================
initialData.levelData = {
  "7": {
    label: "Kelas VII SMP",
    babByMapel: {
      matematika: [
        { no: 1, judul: "Bilangan Bulat & Bilangan Pecahan", durasi: "15 Menit Baca", modulId: "k7-mat-1" },
        { no: 2, judul: "Bentuk Aljabar & Operasi Sederhana", durasi: "16 Menit Baca", modulId: "k7-mat-2" },
        { no: 3, judul: "Persamaan & Pertidaksamaan Linear Satu Variabel", durasi: "18 Menit Baca", modulId: "k7-mat-3" },
        { no: 4, judul: "Perbandingan Senilai, Berbalik Nilai, & Aritmetika Sosial", durasi: "15 Menit Baca", modulId: "k7-mat-4" },
        { no: 5, judul: "Garis, Sudut, & Bangun Datar Segitiga/Segiempat", durasi: "18 Menit Baca", modulId: "k7-mat-5" },
        { no: 6, judul: "Penyajian Data & Diagram Statistika Dasar", durasi: "14 Menit Baca", modulId: "k7-mat-6" }
      ],
      ipa: [
        { no: 1, judul: "Hakikat Ilmu Sains, Alat Lab, & Pengukuran Besaran", durasi: "35m", modulId: "k7-ipa-1" },
        { no: 2, judul: "Zat dan Perubahannya (Wujud, Massa Jenis, Perubahan Fisika/Kimia)", durasi: "40m", modulId: "k7-ipa-2" },
        { no: 3, judul: "Suhu, Kalor, dan Pemuaian Benda", durasi: "45m" },
        { no: 4, judul: "Gerak Lurus dan Gaya (Hukum Newton)", durasi: "40m" },
        { no: 5, judul: "Klasifikasi Makhluk Hidup (Kunci Dikotomi & 5 Kingdom)", durasi: "40m" },
        { no: 6, judul: "Ekologi & Keanekaragaman Hayati Indonesia", durasi: "35m" }
      ],
      ips: [
        { no: 1, judul: "Keluarga Awal Kehidupan & Kondisi Geografis Indonesia", durasi: "35m" },
        { no: 2, judul: "Keberagaman Lingkungan Sekitar & Interaksi Sosial", durasi: "40m" },
        { no: 3, judul: "Potensi Ekonomi Lingkungan & Kelangkaan Sumber Daya", durasi: "40m" },
        { no: 4, judul: "Pemberdayaan Masyarakat & Budaya Lokal", durasi: "35m" }
      ],
      pai: [
        { no: 1, judul: "Al-Qur'an dan Sunah sebagai Pedoman Hidup", durasi: "35m" },
        { no: 2, judul: "Meneladani Asmaul Husna (Al-'Alim, Al-Khabir, As-Sami', Al-Bashir)", durasi: "40m" },
        { no: 3, judul: "Menghadirkan Salat dan Zikir dalam Kehidupan", durasi: "40m" },
        { no: 4, judul: "Sujud Syukur, Sujud Sahwi, dan Sujud Tilawah", durasi: "35m" }
      ],
      seni_budaya: [
        { no: 1, judul: "Menggambar Flora, Fauna, dan Alam Benda", durasi: "35m" },
        { no: 2, judul: "Ragam Hias Nusantara pada Media Kayu & Tekstil", durasi: "40m" },
        { no: 3, judul: "Bernyanyi Secara Unisono & Teknik Pernapasan", durasi: "35m" },
        { no: 4, judul: "Gerak Tari Berdasarkan Ruang, Waktu, dan Tenaga", durasi: "35m" }
      ],
      bahasa_arab: [
        { no: 1, judul: "At-Ta'aruf (Perkenalan Diri & Kata Ganti)", durasi: "35m" },
        { no: 2, judul: "Al-Marafiq al-Madrasah (Fasilitas Sekolah)", durasi: "40m" },
        { no: 3, judul: "Al-Adawat al-Madrasiyyah (Peralatan Sekolah)", durasi: "35m" },
        { no: 4, judul: "Al-Alwan (Mengenal Warna dalam Bahasa Arab)", durasi: "35m" }
      ],
      bahasa_inggris: [
        { no: 1, judul: "Greeting, Leave-Taking, Thanking, and Apologizing", durasi: "30m" },
        { no: 2, judul: "Introducing Self & Others (Pronouns & To Be)", durasi: "35m" },
        { no: 3, judul: "Telling Time, Days, Dates, and Months", durasi: "35m" },
        { no: 4, judul: "Descriptive Text: Describing People, Animals, & Things", durasi: "40m" }
      ],
      bahasa_indonesia: [
        { no: 1, judul: "Menjelajah Nusantara lewat Teks Deskripsi", durasi: "35m" },
        { no: 2, judul: "Berkelana di Dunia Imajinasi: Puisi Rakyat & Cerita Fantasi", durasi: "40m" },
        { no: 3, judul: "Hal yang Baik bagi Tubuh: Teks Prosedur", durasi: "35m" },
        { no: 4, judul: "Aksi Nyata Para Pelindung Bumi: Teks Berita", durasi: "40m" }
      ],
      bahasa_sunda: [
        { no: 1, judul: "Paguneman (Percakapan Sehari-hari Basa Lemes)", durasi: "35m" },
        { no: 2, judul: "Kaulinan Barudak (Permainan Tradisional Sunda)", durasi: "35m" },
        { no: 3, judul: "Wawangkongan & Pangalaman Pribadi", durasi: "35m" },
        { no: 4, judul: "Pupujian & Sajak Sunda Dasar", durasi: "35m" }
      ]
    },
    modules: {
      "k7-mat-1": {
        id: "k7-mat-1",
        no: 1,
        judul: "Bilangan Bulat & Bilangan Pecahan",
        mapel: "Matematika",
        kelas: "Kelas VII SMP",
        kurikulum: "Kurikulum Merdeka / Fase D",
        waktuBaca: "15 Menit Baca",
        capaian: [
          "Membandingkan dan mengurutkan bilangan bulat positif, nol, dan negatif.",
          "Melakukan operasi hitung campuran pada bilangan bulat dan pecahan.",
          "Menyelesaikan masalah kontekstual menggunakan konsep bilangan bulat dan pecahan."
        ],
        petaKonsep: "Garis Bilangan ➔ Operasi Bilangan Bulat ➔ Pecahan & Desimal ➔ Soal Kontekstual",
        materiHtml: `
          <div class="module-section-card">
            <div class="module-badge-topic">Bagian 1: Bilangan Bulat & Garis Bilangan</div>
            <p class="module-lead-text">
              Bilangan bulat terdiri atas bilangan bulat negatif (..., -3, -2, -1), nol (0), dan bilangan bulat positif (1, 2, 3, ...). Semakin ke kanan pada garis bilangan, nilainya semakin besar.
            </p>
            <div class="formula-box">
              <div class="formula-title">Aturan Tanda Perkalian & Pembagian:</div>
              <div class="formula-item">• (+) × (+) = (+)  dan  (-) × (-) = (+)</div>
              <div class="formula-item">• (+) × (-) = (-)  dan  (-) × (+) = (-)</div>
              <div class="formula-item">• Urutan Operasi (KABATAKU): Kurung ➔ Kali/Bagi ➔ Tambah/Kurang</div>
            </div>
          </div>
          <div class="module-section-card">
            <div class="module-badge-topic">Bagian 2: Operasi Bilangan Pecahan</div>
            <div class="formula-box">
              <div class="formula-title">Rumus Cepat Pecahan:</div>
              <div class="formula-item">• Penjumlahan/Pengurangan: Samakan penyebut (KPK) terlebih dahulu</div>
              <div class="formula-item">• Perkalian: (a/b) × (c/d) = (a × c) / (b × d)</div>
              <div class="formula-item">• Pembagian: (a/b) ÷ (c/d) = (a/b) × (d/c)</div>
            </div>
          </div>
        `,
        contohSoal: [
          {
            no: 1,
            judul: "Operasi Campuran Suhu Ruangan",
            soal: "Suhu di dalam kulkas mula-mula -4°C. Setelah listrik padam selama 2 jam, suhu naik 3°C setiap jam. Berapakah suhu kulkas sekarang?",
            diketahui: "Suhu awal = -4°C, kenaikan = 3°C/jam selama 2 jam",
            ditanya: "Suhu akhir kulkas",
            pembahasan: "Kenaikan total = 2 × 3°C = 6°C.<br>Suhu akhir = -4°C + 6°C = <strong>2°C</strong>.",
            hasil: "2°C"
          }
        ],
        cekPemahaman: [
          {
            id: "cp-k7-mat-1",
            pertanyaan: "Hasil dari -12 + 8 × (-3) adalah ...",
            opsi: [
              { label: "A", teks: "12" },
              { label: "B", teks: "-36" },
              { label: "C", teks: "-12" },
              { label: "D", teks: "36" }
            ],
            kunci: "B",
            penjelasan: "Kerjakan perkalian terlebih dahulu: 8 × (-3) = -24. Lalu -12 + (-24) = -36."
          }
        ]
      },
      "k7-mat-2": {
        id: "k7-mat-2",
        no: 2,
        judul: "Bentuk Aljabar & Operasi Sederhana",
        mapel: "Matematika",
        kelas: "Kelas VII SMP",
        kurikulum: "Kurikulum Merdeka / Fase D",
        waktuBaca: "16 Menit Baca",
        capaian: [
          "Mengidentifikasi suku, koefisien, variabel, dan konstanta pada bentuk aljabar.",
          "Menyederhanakan penjumlahan, pengurangan, dan perkalian suku sejenis."
        ],
        petaKonsep: "Unsur Aljabar ➔ Suku Sejenis ➔ Penjumlahan & Pengurangan ➔ Sifat Distributif",
        materiHtml: `
          <div class="module-section-card">
            <div class="module-badge-topic">Unsur-Unsur Bentuk Aljabar</div>
            <p class="module-lead-text">Misalkan pada bentuk <strong>5x + 3y - 7</strong>:</p>
            <div class="formula-box">
              <div class="formula-item">• <strong>Variabel:</strong> huruf pengganti bilangan (x dan y)</div>
              <div class="formula-item">• <strong>Koefisien:</strong> angka di depan variabel (5 adalah koefisien x, 3 adalah koefisien y)</div>
              <div class="formula-item">• <strong>Konstanta:</strong> bilangan tanpa variabel (-7)</div>
              <div class="formula-item">• <strong>Suku Sejenis:</strong> suku dengan variabel dan pangkat yang sama (hanya suku sejenis yang bisa dijumlahkan/dikurangkan)</div>
            </div>
          </div>
        `,
        contohSoal: [
          {
            no: 1,
            judul: "Menyederhanakan Suku Sejenis",
            soal: "Sederhanakan bentuk aljabar 4x + 5y - 2x + 3y.",
            diketahui: "4x + 5y - 2x + 3y",
            ditanya: "Bentuk paling sederhana",
            pembahasan: "Kelompokkan suku sejenis: (4x - 2x) + (5y + 3y) = <strong>2x + 8y</strong>.",
            hasil: "2x + 8y"
          }
        ],
        cekPemahaman: [
          {
            id: "cp-k7-mat-2",
            pertanyaan: "Bentuk sederhana dari 3(2x - 4) + 5x adalah ...",
            opsi: [
              { label: "A", teks: "11x - 12" },
              { label: "B", teks: "11x - 4" },
              { label: "C", teks: "6x - 12" },
              { label: "D", teks: "8x - 12" }
            ],
            kunci: "A",
            penjelasan: "3(2x - 4) = 6x - 12. Kemudian 6x - 12 + 5x = 11x - 12."
          }
        ]
      }
    },
    quizzes: {
      matematika: [
        {
          no: 1,
          topik: "Bilangan Bulat (Kelas 7)",
          pertanyaan: "Hasil dari (-15) + 24 ÷ (-3) × 2 adalah ...",
          opsi: [
            { label: "A", teks: "-31" },
            { label: "B", teks: "-6" },
            { label: "C", teks: "1" },
            { label: "D", teks: "-23" }
          ],
          kunci: "A",
          pembahasan: "Kerjakan bagi dan kali dari kiri: 24 ÷ (-3) = -8, lalu -8 × 2 = -16. Terakhir (-15) + (-16) = -31."
        },
        {
          no: 2,
          topik: "Pecahan (Kelas 7)",
          pertanyaan: "Hasil dari 3/4 + 2/5 adalah ...",
          opsi: [
            { label: "A", teks: "5/9" },
            { label: "B", teks: "23/20" },
            { label: "C", teks: "19/20" },
            { label: "D", teks: "6/20" }
          ],
          kunci: "B",
          pembahasan: "Samakan penyebut menjadi 20: 15/20 + 8/20 = 23/20."
        },
        {
          no: 3,
          topik: "Aljabar Dasar (Kelas 7)",
          pertanyaan: "Hasil penyederhanaan dari 7a - 3b + 2a + 5b adalah ...",
          opsi: [
            { label: "A", teks: "9a + 2b" },
            { label: "B", teks: "9a - 8b" },
            { label: "C", teks: "5a + 2b" },
            { label: "D", teks: "11ab" }
          ],
          kunci: "A",
          pembahasan: "Gabungkan suku sejenis: (7a + 2a) + (-3b + 5b) = 9a + 2b."
        },
        {
          no: 4,
          topik: "PLSV (Kelas 7)",
          pertanyaan: "Nilai x yang memenuhi persamaan 3x - 5 = 16 adalah ...",
          opsi: [
            { label: "A", teks: "5" },
            { label: "B", teks: "6" },
            { label: "C", teks: "7" },
            { label: "D", teks: "8" }
          ],
          kunci: "C",
          pembahasan: "3x = 16 + 5 ➔ 3x = 21 ➔ x = 21 / 3 = 7."
        }
      ],
      ipa: [
        {
          no: 1,
          topik: "Pengukuran & Besaran (Kelas 7)",
          pertanyaan: "Manakah yang termasuk kelompok besaran pokok dalam Satuan Internasional (SI)?",
          opsi: [
            { label: "A", teks: "Panjang, Massa, dan Waktu" },
            { label: "B", teks: "Kecepatan, Luas, dan Volume" },
            { label: "C", teks: "Massa Jenis, Gaya, dan Suhu" },
            { label: "D", teks: "Energi, Daya, dan Kuat Arus" }
          ],
          kunci: "A",
          pembahasan: "Panjang (meter), Massa (kilogram), dan Waktu (sekon) termasuk 7 besaran pokok SI."
        },
        {
          no: 2,
          topik: "Zat & Perubahannya (Kelas 7)",
          pertanyaan: "Peristiwa berikut yang merupakan contoh perubahan kimia adalah ...",
          opsi: [
            { label: "A", teks: "Es batu mencair di ruang terbuka" },
            { label: "B", teks: "Kertas dibakar menjadi abu" },
            { label: "C", teks: "Air mendidih menjadi uap" },
            { label: "D", teks: "Gula dilarutkan dalam air" }
          ],
          kunci: "B",
          pembahasan: "Pembakaran kertas menghasilkan zat baru (abu dan asap) yang tidak bisa kembali menjadi kertas, sehingga merupakan perubahan kimia."
        },
        {
          no: 3,
          topik: "Klasifikasi Makhluk Hidup (Kelas 7)",
          pertanyaan: "Ilmu yang mempelajari pengelompokan makhluk hidup disebut ...",
          opsi: [
            { label: "A", teks: "Ekologi" },
            { label: "B", teks: "Taksonomi" },
            { label: "C", teks: "Anatomi" },
            { label: "D", teks: "Genetika" }
          ],
          kunci: "B",
          pembahasan: "Taksonomi adalah cabang biologi yang khusus membahas penamaan dan pengelompokan (klasifikasi) makhluk hidup."
        }
      ],
      bahasa_inggris: [
        {
          no: 1,
          topik: "Greeting & Leave Taking (Kelas 7)",
          pertanyaan: "Rina: 'Good morning, Andi. How are you today?' — Andi: '...'",
          opsi: [
            { label: "A", teks: "Good night, Rina." },
            { label: "B", teks: "I'm fine, thank you. And you?" },
            { label: "C", teks: "See you tomorrow." },
            { label: "D", teks: "I am sorry." }
          ],
          kunci: "B",
          pembahasan: "Ungkapan untuk menjawab kabar 'How are you today?' yang tepat adalah 'I'm fine, thank you. And you?'."
        },
        {
          no: 2,
          topik: "Pronouns & To Be (Kelas 7)",
          pertanyaan: "My sister and I ... students at SMP EduSmart.",
          opsi: [
            { label: "A", teks: "am" },
            { label: "B", teks: "is" },
            { label: "C", teks: "are" },
            { label: "D", teks: "be" }
          ],
          kunci: "C",
          pembahasan: "Subjek 'My sister and I' setara dengan 'We' (jamak), sehingga kata kerja bantu (to be) yang benar adalah 'are'."
        }
      ],
      bahasa_indonesia: [
        {
          no: 1,
          topik: "Teks Deskripsi (Kelas 7)",
          pertanyaan: "Tujuan utama dari teks deskripsi adalah ...",
          opsi: [
            { label: "A", teks: "Menggambarkan suatu objek secara rinci seolah pembaca ikut merasakan/melihatnya" },
            { label: "B", teks: "Menjelaskan langkah-langkah membuat sesuatu" },
            { label: "C", teks: "Menyampaikan pendapat pro dan kontra" },
            { label: "D", teks: "Menceritakan kejadian bersejarah secara kronologis" }
          ],
          kunci: "A",
          pembahasan: "Teks deskripsi melukiskan objek, tempat, atau peristiwa secara konkret dan terperinci menggunakan pancaindra."
        }
      ],
      ips: [
        {
          no: 1,
          topik: "Kondisi Geografis Indonesia (Kelas 7)",
          pertanyaan: "Secara astronomis, wilayah Indonesia terletak di antara ...",
          opsi: [
            { label: "A", teks: "6°LU - 11°LS dan 95°BT - 141°BT" },
            { label: "B", teks: "6°LS - 11°LU dan 95°BB - 141°BB" },
            { label: "C", teks: "11°LU - 20°LU dan 90°BT - 130°BT" },
            { label: "D", teks: "0° - 15°LS dan 100°BT - 150°BT" }
          ],
          kunci: "A",
          pembahasan: "Letak astronomis Indonesia berada pada 6°LU–11°LS dan 95°BT–141°BT."
        }
      ],
      pai: [
        {
          no: 1,
          topik: "Asmaul Husna (Kelas 7)",
          pertanyaan: "Asmaul Husna yang artinya Allah Maha Mengetahui segala sesuatu yang tampak maupun tersembunyi adalah ...",
          opsi: [
            { label: "A", teks: "Al-'Alim" },
            { label: "B", teks: "As-Sami'" },
            { label: "C", teks: "Al-Bashir" },
            { label: "D", teks: "Al-Khabir" }
          ],
          kunci: "A",
          pembahasan: "Al-'Alim berarti Yang Maha Mengetahui secara menyeluruh."
        }
      ]
    },
    tugasList: [
      {
        id: "tugas-k7-mat",
        judul: "Latihan Soal Bilangan Bulat & Aljabar Dasar",
        mapel: "Matematika",
        guru: "Budi Santoso, S.Pd",
        deadline: "2026-12-10T23:59:00",
        tenggatTeks: "Kamis (12.30 - 13.50)",
        status: "belum",
        poin: 100,
        icon: "📐",
        warna: "#16A34A",
        deskripsi: "Kerjakan kuis operasi bilangan bulat, pecahan, dan penyederhanaan bentuk aljabar Kelas 7."
      },
      {
        id: "tugas-k7-ipa",
        judul: "Pengukuran Besaran Pokok & Perubahan Zat",
        mapel: "IPA",
        guru: "Dra. Siti Rahmah, M.Pd",
        deadline: "2026-12-11T23:59:00",
        tenggatTeks: "Jumat (09.00 - 10.20)",
        status: "belum",
        poin: 100,
        icon: "🔬",
        warna: "#0284C7",
        deskripsi: "Evaluasi pemahaman tentang satuan SI dan perbedaan perubahan fisika serta kimia untuk Kelas 7."
      },
      {
        id: "tugas-k7-bing",
        judul: "Greeting, Self Introduction, & To Be",
        mapel: "Bahasa Inggris",
        guru: "Sarah Wijaya, M.Hum",
        deadline: "2026-12-12T23:59:00",
        tenggatTeks: "Sabtu (12.00)",
        status: "belum",
        poin: 100,
        icon: "🌏",
        warna: "#9333EA",
        deskripsi: "Kuis dialog perkenalan diri dan penggunaan kata ganti dalam bahasa Inggris Kelas 7."
      }
    ]
  },

  "8": {
    label: "Kelas VIII SMP",
    babByMapel: {
      matematika: [
        { no: 1, judul: "Pola Bilangan & Barisan Aritmetika Sederhana", durasi: "15 Menit Baca", modulId: "k8-mat-1" },
        { no: 2, judul: "Teorema Pythagoras & Tripel Pythagoras", durasi: "18 Menit Baca", modulId: "k8-mat-2" },
        { no: 3, judul: "Relasi, Fungsi, & Grafik Koordinat Kartesius", durasi: "16 Menit Baca", modulId: "k8-mat-3" },
        { no: 4, judul: "Persamaan Garis Lurus & Gradien", durasi: "18 Menit Baca", modulId: "k8-mat-4" },
        { no: 5, judul: "Sistem Persamaan Linear Dua Variabel (SPLDV)", durasi: "20 Menit Baca", modulId: "k8-mat-5" },
        { no: 6, judul: "Lingkaran & Bangun Ruang Sisi Datar (Kubus, Balok, Prisma)", durasi: "18 Menit Baca", modulId: "k8-mat-6" }
      ],
      ipa: [
        { no: 1, judul: "Pengenalan Sel Hewan, Tumbuhan, & Mikroskop", durasi: "40m", modulId: "k8-ipa-1" },
        { no: 2, judul: "Struktur & Fungsi Sistem Pencernaan serta Pernapasan Manusia", durasi: "45m" },
        { no: 3, judul: "Usaha, Energi, dan Pesawat Sederhana", durasi: "45m" },
        { no: 4, judul: "Getaran, Gelombang, Bunyi, & Sifat Cahaya", durasi: "50m" },
        { no: 5, judul: "Unsur, Senyawa, dan Pemisahan Campuran", durasi: "40m" },
        { no: 6, judul: "Struktur Bumi, Lempeng Tektonik, & Mitigasi Bencana", durasi: "40m" }
      ],
      ips: [
        { no: 1, judul: "Kondisi Geografis & Pelestarian Sumber Daya Alam", durasi: "40m" },
        { no: 2, judul: "Kemajemukan Masyarakat Indonesia & Mobilitas Sosial", durasi: "45m" },
        { no: 3, judul: "Nasionalisme & Jati Diri Bangsa pada Masa Pergerakan", durasi: "45m" },
        { no: 4, judul: "Perdagangan Antarpulau & Pembangunan Perekonomian Indonesia", durasi: "40m" }
      ],
      pai: [
        { no: 1, judul: "Menginspirasi Alam dengan Al-Qur'an: Pelestarian Lingkungan", durasi: "40m" },
        { no: 2, judul: "Meyakini Kitab-Kitab Allah & Menjadi Generasi Toleran", durasi: "40m" },
        { no: 3, judul: "Menjadi Pribadi Berintegritas dengan Sifat Amanah & Jujur", durasi: "40m" },
        { no: 4, judul: "Ibadah dengan Disiplin: Salat Gerhana, Istisqa, & Jenazah", durasi: "45m" }
      ],
      seni_budaya: [
        { no: 1, judul: "Menggambar Perspektif & Ilustrasi", durasi: "40m" },
        { no: 2, judul: "Membuat Poster & Ragam Desain Komunikasi Visual", durasi: "40m" },
        { no: 3, judul: "Lagu Daerah & Alat Musik Tradisional Nusantara", durasi: "40m" },
        { no: 4, judul: "Tari Tradisional Berdasarkan Pola Lantai & Iringan", durasi: "40m" }
      ],
      bahasa_arab: [
        { no: 1, judul: "As-Sa'ah (Mengenal Jam & Waktu dalam Bahasa Arab)", durasi: "40m" },
        { no: 2, judul: "Yaumiyatuna (Aktivitas Sehari-hari / Fi'il Mudhari')", durasi: "45m" },
        { no: 3, judul: "Al-Hiwayah (Hobi dan Kegemaran Siswa)", durasi: "40m" },
        { no: 4, judul: "Ar-Riyadhah (Olahraga & Kebugaran)", durasi: "40m" }
      ],
      bahasa_inggris: [
        { no: 1, judul: "Simple Past Tense & Recount Text (Celebrating Independence Day)", durasi: "40m" },
        { no: 2, judul: "Expression of Asking & Giving Opinion", durasi: "35m" },
        { no: 3, judul: "Degree of Comparison (Positive, Comparative, Superlative)", durasi: "40m" },
        { no: 4, judul: "Short Functional Text: Greeting Cards, Notices, & Messages", durasi: "35m" }
      ],
      bahasa_indonesia: [
        { no: 1, judul: "Menulis Teks Laporan Hasil Observasi (LHO)", durasi: "40m" },
        { no: 2, judul: "Membuat Iklan, Slogan, dan Poster Efektif", durasi: "35m" },
        { no: 3, judul: "Menulis Artikel Ilmiah Populer & Teks Eksplanasi", durasi: "45m" },
        { no: 4, judul: "Mengulas Karya Fiksi & Menulis Puisi Modern", durasi: "40m" }
      ],
      bahasa_sunda: [
        { no: 1, judul: "Kawih Sunda & Pupuh Asmarandana/Kinanti", durasi: "40m" },
        { no: 2, judul: "Warta (Menyusun & Membaca Berita Basa Sunda)", durasi: "40m" },
        { no: 3, judul: "Sisindiran (Rarakitan, Paparikan, & Wawangsalan)", durasi: "40m" },
        { no: 4, judul: "Artikel Budaya & Tata Krama Basa", durasi: "40m" }
      ]
    },
    modules: {
      "k8-mat-2": {
        id: "k8-mat-2",
        no: 2,
        judul: "Teorema Pythagoras & Tripel Pythagoras",
        mapel: "Matematika",
        kelas: "Kelas VIII SMP",
        kurikulum: "Kurikulum Merdeka / Fase D",
        waktuBaca: "18 Menit Baca",
        capaian: [
          "Membuktikan dan menggunakan Teorema Pythagoras untuk menentukan panjang sisi segitiga siku-siku.",
          "Mengidentifikasi jenis segitiga dan bilangan Tripel Pythagoras."
        ],
        petaKonsep: "Segitiga Siku-Siku ➔ Rumus c² = a² + b² ➔ Tripel Pythagoras ➔ Penerapan Kontekstual",
        materiHtml: `
          <div class="module-section-card">
            <div class="module-badge-topic">Bagian 1: Bunyi & Rumus Teorema Pythagoras</div>
            <p class="module-lead-text">
              Pada segitiga siku-siku, kuadrat panjang sisi miring (hipotenusa, <em>c</em>) sama dengan jumlah kuadrat panjang dua sisi siku-sikunya (<em>a</em> dan <em>b</em>).
            </p>
            <div class="formula-box">
              <div class="formula-title">Rumus Pythagoras:</div>
              <div class="formula-item">• c² = a² + b²  ➔  c = √(a² + b²)</div>
              <div class="formula-item">• a² = c² - b²  ➔  a = √(c² - b²)</div>
              <div class="formula-item">• b² = c² - a²  ➔  b = √(c² - a²)</div>
            </div>
            <div class="tips-box">
              <strong>💡 Tripel Pythagoras Populer:</strong><br>
              • (3, 4, 5) dan kelipatannya: (6, 8, 10), (9, 12, 15)<br>
              • (5, 12, 13) dan (10, 24, 26)<br>
              • (7, 24, 25) dan (8, 15, 17)
            </div>
          </div>
        `,
        contohSoal: [
          {
            no: 1,
            judul: "Menghitung Panjang Tangga",
            soal: "Sebuah tangga bersandar pada dinding. Jarak kaki tangga ke dinding adalah 6 m dan tinggi ujung tangga di dinding 8 m. Berapa panjang tangga tersebut?",
            diketahui: "a = 6 m, b = 8 m",
            ditanya: "Sisi miring c (panjang tangga)",
            pembahasan: "c = √(6² + 8²) = √(36 + 64) = √100 = <strong>10 m</strong>.",
            hasil: "10 meter"
          }
        ],
        cekPemahaman: [
          {
            id: "cp-k8-mat-2",
            pertanyaan: "Pasangan tiga bilangan berikut yang merupakan Tripel Pythagoras adalah ...",
            opsi: [
              { label: "A", teks: "4, 5, 6" },
              { label: "B", teks: "5, 12, 13" },
              { label: "C", teks: "6, 7, 10" },
              { label: "D", teks: "8, 12, 15" }
            ],
            kunci: "B",
            penjelasan: "5² + 12² = 25 + 144 = 169 = 13². Jadi (5, 12, 13) adalah Tripel Pythagoras."
          }
        ]
      }
    },
    quizzes: {
      matematika: [
        {
          no: 1,
          topik: "Teorema Pythagoras (Kelas 8)",
          pertanyaan: "Sebuah segitiga siku-siku memiliki panjang sisi penyiku 9 cm dan 12 cm. Panjang sisi miring (hipotenusa) segitiga tersebut adalah ...",
          opsi: [
            { label: "A", teks: "14 cm" },
            { label: "B", teks: "15 cm" },
            { label: "C", teks: "16 cm" },
            { label: "D", teks: "21 cm" }
          ],
          kunci: "B",
          pembahasan: "c = √(9² + 12²) = √(81 + 144) = √225 = 15 cm."
        },
        {
          no: 2,
          topik: "Gradien Garis Lurus (Kelas 8)",
          pertanyaan: "Gradien garis dengan persamaan y = 3x - 7 adalah ...",
          opsi: [
            { label: "A", teks: "-7" },
            { label: "B", teks: "7" },
            { label: "C", teks: "3" },
            { label: "D", teks: "-3" }
          ],
          kunci: "C",
          pembahasan: "Pada bentuk eksplisit y = mx + c, koefisien x (m) adalah gradiennya. Maka m = 3."
        },
        {
          no: 3,
          topik: "SPLDV (Kelas 8)",
          pertanyaan: "Diketahui sistem persamaan x + y = 10 dan x - y = 4. Nilai x dan y berturut-turut adalah ...",
          opsi: [
            { label: "A", teks: "x = 7 dan y = 3" },
            { label: "B", teks: "x = 6 dan y = 4" },
            { label: "C", teks: "x = 8 dan y = 2" },
            { label: "D", teks: "x = 3 dan y = 7" }
          ],
          kunci: "A",
          pembahasan: "Eliminasi dengan menjumlahkan kedua persamaan: 2x = 14 ➔ x = 7. Substitusi ke x + y = 10 ➔ y = 3."
        },
        {
          no: 4,
          topik: "Relasi & Fungsi (Kelas 8)",
          pertanyaan: "Diketahui fungsi f(x) = 2x + 5. Nilai dari f(4) adalah ...",
          opsi: [
            { label: "A", teks: "11" },
            { label: "B", teks: "13" },
            { label: "C", teks: "9" },
            { label: "D", teks: "15" }
          ],
          kunci: "B",
          pembahasan: "f(4) = 2(4) + 5 = 8 + 5 = 13."
        }
      ],
      ipa: [
        {
          no: 1,
          topik: "Sel (Kelas 8)",
          pertanyaan: "Organel sel yang berfungsi sebagai tempat respirasi sel untuk menghasilkan energi (ATP) adalah ...",
          opsi: [
            { label: "A", teks: "Mitokondria" },
            { label: "B", teks: "Ribosom" },
            { label: "C", teks: "Vakuola" },
            { label: "D", teks: "Dinding Sel" }
          ],
          kunci: "A",
          pembahasan: "Mitokondria dijuluki 'powerhouse of the cell' karena menghasilkan energi melalui respirasi seluler."
        },
        {
          no: 2,
          topik: "Usaha & Pesawat Sederhana (Kelas 8)",
          pertanyaan: "Sebuah benda didorong dengan gaya 50 N sehingga berpindah sejauh 4 meter. Besar usaha yang dilakukan adalah ...",
          opsi: [
            { label: "A", teks: "12,5 Joule" },
            { label: "B", teks: "54 Joule" },
            { label: "C", teks: "200 Joule" },
            { label: "D", teks: "100 Joule" }
          ],
          kunci: "C",
          pembahasan: "Usaha W = F × s = 50 N × 4 m = 200 Joule."
        },
        {
          no: 3,
          topik: "Getaran & Gelombang (Kelas 8)",
          pertanyaan: "Jika sebuah bandul bergetar sebanyak 60 kali dalam waktu 15 detik, maka frekuensinya adalah ...",
          opsi: [
            { label: "A", teks: "0,25 Hz" },
            { label: "B", teks: "4 Hz" },
            { label: "C", teks: "45 Hz" },
            { label: "D", teks: "75 Hz" }
          ],
          kunci: "B",
          pembahasan: "Frekuensi f = n / t = 60 / 15 = 4 Hz."
        }
      ],
      bahasa_inggris: [
        {
          no: 1,
          topik: "Simple Past Tense (Kelas 8)",
          pertanyaan: "Yesterday, my friends and I ... to the school library to borrow science books.",
          opsi: [
            { label: "A", teks: "go" },
            { label: "B", teks: "goes" },
            { label: "C", teks: "went" },
            { label: "D", teks: "going" }
          ],
          kunci: "C",
          pembahasan: "Karena ada keterangan waktu lampau 'Yesterday', gunakan Verb 2 dari 'go' yaitu 'went'."
        },
        {
          no: 2,
          topik: "Degree of Comparison (Kelas 8)",
          pertanyaan: "Mount Everest is the ... mountain in the world.",
          opsi: [
            { label: "A", teks: "high" },
            { label: "B", teks: "higher" },
            { label: "C", teks: "highest" },
            { label: "D", teks: "most high" }
          ],
          kunci: "C",
          pembahasan: "Kata 'the ... in the world' menunjukkan bentuk superlative (paling), sehingga menggunakan 'highest'."
        }
      ],
      bahasa_indonesia: [
        {
          no: 1,
          topik: "Teks Laporan Hasil Observasi (Kelas 8)",
          pertanyaan: "Struktur pembuka dalam teks Laporan Hasil Observasi yang berisi pengenalan objek secara umum disebut ...",
          opsi: [
            { label: "A", teks: "Deskripsi bagian" },
            { label: "B", teks: "Pernyataan umum / Definisi umum" },
            { label: "C", teks: "Simpulan" },
            { label: "D", teks: "Orientasi" }
          ],
          kunci: "B",
          pembahasan: "Bagian awal teks LHO adalah pernyataan umum (definisi umum) yang mengklasifikasikan objek yang diamati."
        }
      ]
    },
    tugasList: [
      {
        id: "tugas-k8-mat",
        judul: "Kuis Teorema Pythagoras & SPLDV",
        mapel: "Matematika",
        guru: "Budi Santoso, S.Pd",
        deadline: "2026-12-10T23:59:00",
        tenggatTeks: "Kamis (12.30 - 13.50)",
        status: "belum",
        poin: 100,
        icon: "📐",
        warna: "#16A34A",
        deskripsi: "Latihan soal segitiga siku-siku Pythagoras, gradien garis, dan SPLDV untuk Kelas 8."
      },
      {
        id: "tugas-k8-ipa",
        judul: "Organel Sel, Usaha, & Getaran Gelombang",
        mapel: "IPA",
        guru: "Dra. Siti Rahmah, M.Pd",
        deadline: "2026-12-11T23:59:00",
        tenggatTeks: "Jumat (09.00 - 10.20)",
        status: "belum",
        poin: 100,
        icon: "🔬",
        warna: "#0284C7",
        deskripsi: "Kuis evaluasi pengenalan sel, perhitungan usaha (W = F × s), dan frekuensi getaran Kelas 8."
      },
      {
        id: "tugas-k8-bing",
        judul: "Recount Text & Degree of Comparison",
        mapel: "Bahasa Inggris",
        guru: "Sarah Wijaya, M.Hum",
        deadline: "2026-12-12T23:59:00",
        tenggatTeks: "Sabtu (12.00)",
        status: "belum",
        poin: 100,
        icon: "🌏",
        warna: "#9333EA",
        deskripsi: "Latihan Simple Past Tense dan perbandingan kata sifat Bahasa Inggris Kelas 8."
      }
    ]
  }
};
