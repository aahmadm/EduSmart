// ==========================================================================
// EduSmart - Aplikasi Belajar Siswa (Main Logic & State Management)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // ==========================================================================
  // HELPER LEVEL KELAS (7, 8, 9), CUSTOM CONTENT GURU, & STORE AKUN TERPUSAT
  // ==========================================================================
  const ACCOUNTS_STORAGE_KEY = "edusmart_accounts";
  const ACTIVE_ACCOUNT_KEY = "edusmart_active_account_id";
  const CUSTOM_CONTENT_KEY = "edusmart_custom_content";
  const STORE_VERSION_KEY = "edusmart_store_version";
  const CURRENT_STORE_VERSION = "v3_guru_murid_zero";

  if (localStorage.getItem(STORE_VERSION_KEY) !== CURRENT_STORE_VERSION) {
    localStorage.removeItem(ACCOUNTS_STORAGE_KEY);
    localStorage.removeItem(ACTIVE_ACCOUNT_KEY);
    localStorage.removeItem("edusmart_tasks");
    localStorage.removeItem("edusmart_streak");
    localStorage.setItem(STORE_VERSION_KEY, CURRENT_STORE_VERSION);
  }

  const todayDateStr = new Date().toISOString().split("T")[0];
  const indonesianDays = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const currentDayIndex = new Date().getDay();
  const currentDayName = indonesianDays[currentDayIndex];

  const getUserLevel = (user) => {
    if (user && user.level && ["7", "8", "9"].includes(String(user.level))) {
      return String(user.level);
    }
    const match = String((user && user.kelas) || "").match(/[789]/);
    return match ? match[0] : "9";
  };

  const getLevelRoman = (level) => {
    if (String(level) === "7") return "VII";
    if (String(level) === "8") return "VIII";
    return "IX";
  };

  const makeLocalAvatarSvg = (name = "S") => {
    const initials = String(name).trim().split(/\s+/).slice(0, 2).map(w => w.charAt(0).toUpperCase()).join("") || "S";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150"><rect width="150" height="150" rx="75" fill="#16A34A"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="56" font-weight="700">${initials}</text></svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };

  const getDefaultTasksForLevel = (level, isDemoDefault = false) => {
    const lvl = String(level || "9");
    let raw = initialData.tugasList;
    if ((lvl === "7" || lvl === "8") && initialData.levelData && initialData.levelData[lvl]) {
      raw = initialData.levelData[lvl].tugasList;
    }
    const cloned = JSON.parse(JSON.stringify(raw || []));
    if (!isDemoDefault) {
      return cloned.map(t => ({
        ...t,
        status: "belum",
        nilai: null,
        feedback: ""
      }));
    }
    return cloned;
  };

  const getDefaultCompletedModules = (level, isDemoDefault = false) => {
    if (!isDemoDefault) return [];
    const done = [];
    initialData.mapelUtama.forEach(m => {
      (m.babList || []).forEach(b => {
        if (b.selesai) done.push(`${level}:${m.id}:${b.no}`);
      });
    });
    return done;
  };

  const createDefaultStreak = (isDemoDefault = false) => {
    if (isDemoDefault) {
      return {
        count: 5,
        longestStreak: 12,
        lastActiveDate: todayDateStr,
        todayCompleted: true,
        freezes: 1,
        totalCheckins: 28,
        weekly: { Senin: true, Selasa: true, Rabu: true, Kamis: true, Jumat: true, Sabtu: true, Minggu: false }
      };
    }
    return {
      count: 0,
      longestStreak: 0,
      lastActiveDate: null,
      todayCompleted: false,
      freezes: 1,
      totalCheckins: 0,
      weekly: { Senin: false, Selasa: false, Rabu: false, Kamis: false, Jumat: false, Sabtu: false, Minggu: false }
    };
  };

  const validateStreakDates = (streak) => {
    if (!streak || !streak.lastActiveDate) return streak || createDefaultStreak(false);
    if (streak.lastActiveDate !== todayDateStr) {
      const last = new Date(streak.lastActiveDate);
      const curr = new Date(todayDateStr);
      const diffTime = Math.abs(curr - last);
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streak.todayCompleted = false;
        if (currentDayName === "Senin") {
          streak.weekly = { Senin: false, Selasa: false, Rabu: false, Kamis: false, Jumat: false, Sabtu: false, Minggu: false };
        }
      } else if (diffDays > 1) {
        if (streak.freezes > 0) {
          streak.freezes--;
          streak.todayCompleted = false;
        } else {
          streak.count = 0;
          streak.todayCompleted = false;
          streak.weekly = { Senin: false, Selasa: false, Rabu: false, Kamis: false, Jumat: false, Sabtu: false, Minggu: false };
        }
      }
    }
    return streak;
  };

  const normalizeAccount = (acc) => {
    const role = acc.role === "guru" ? "guru" : "murid";
    const level = getUserLevel(acc);
    const streak = validateStreakDates(acc.streak ? { ...acc.streak } : createDefaultStreak(false));
    return {
      ...acc,
      role,
      level,
      kelas: role === "guru" ? (acc.kelas || "Guru") : (acc.kelas || `${level}B`),
      mapelGuru: acc.mapelGuru || "Semua Mapel",
      detailLain: acc.detailLain || (role === "guru" ? "Pengajar / Admin EduSmart" : "Tahun Ajaran 2025/2026 • Semester Ganjil"),
      sekolah: acc.sekolah || initialData.user.sekolah,
      nisn: acc.nisn || (role === "guru" ? "GURU-001" : "-"),
      noHp: acc.noHp || "-",
      poin: typeof acc.poin === "number" ? acc.poin : 0,
      peringkatKelas: acc.peringkatKelas || 1,
      targetHarianPersen: typeof acc.targetHarianPersen === "number" ? acc.targetHarianPersen : 0,
      waktuBelajarHariIni: acc.waktuBelajarHariIni || "0j 0m",
      streakHari: streak.count,
      streak,
      taskProgress: (acc.taskProgress && typeof acc.taskProgress === "object") ? acc.taskProgress : {},
      tasks: Array.isArray(acc.tasks) ? acc.tasks : [],
      completedModules: Array.isArray(acc.completedModules) ? acc.completedModules : [],
      quizScores: (acc.quizScores && typeof acc.quizScores === "object") ? acc.quizScores : {},
      badges: Array.isArray(acc.badges) ? acc.badges : [],
      notifications: Array.isArray(acc.notifications)
        ? acc.notifications
        : [{
            id: `welcome-${Date.now()}`,
            tipe: "info",
            judul: role === "guru" ? "Selamat Datang di Mode Guru! 👩‍🏫" : "Selamat Datang di EduSmart! 🎓",
            pesan: role === "guru"
              ? `Akun Guru ${acc.nama} siap digunakan. Buka Panel Guru untuk menambah modul, soal, tugas ADL, jadwal, dan mengelola profil murid.`
              : `Akun Murid ${acc.nama} (Kelas ${acc.kelas || level}) dimulai dari 0. Modul dan tugas akan muncul setelah ditambahkan oleh Guru.`,
            waktu: "Baru saja",
            belumDibaca: true
          }]
    };
  };

  const saveAccounts = (accounts) => {
    try {
      localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
    } catch (e) {
      alert("Penyimpanan browser penuh. Coba hapus sebagian gambar/data lama.");
    }
  };

  const loadAccounts = () => {
    let accounts = null;
    try {
      accounts = JSON.parse(localStorage.getItem(ACCOUNTS_STORAGE_KEY));
    } catch (e) {
      accounts = null;
    }
    if (!Array.isArray(accounts) || accounts.length === 0) {
      accounts = [
        normalizeAccount({
          id: "default_murid",
          ...initialData.user,
          role: "murid",
          level: "9",
          kelas: "9B",
          email: "murid@edusmart.sch.id",
          password: "edusmart123",
          avatar: makeLocalAvatarSvg(initialData.user.nama)
        }),
        normalizeAccount({
          id: "default_guru",
          nama: "Guru EduSmart",
          role: "guru",
          level: "9",
          kelas: "Guru",
          mapelGuru: "Semua Mapel",
          detailLain: "Pengajar / Admin EduSmart",
          sekolah: initialData.user.sekolah,
          nisn: "NIP-19850101",
          email: "guru@edusmart.sch.id",
          noHp: "0812-0000-0001",
          password: "guru123",
          avatar: makeLocalAvatarSvg("Guru")
        })
      ];
      saveAccounts(accounts);
    } else {
      accounts = accounts.map(normalizeAccount);
      saveAccounts(accounts);
    }
    return accounts;
  };

  const loadCustomContent = () => {
    let data = null;
    try {
      data = JSON.parse(localStorage.getItem(CUSTOM_CONTENT_KEY));
    } catch (e) {
      data = null;
    }
    if (!data || typeof data !== "object") {
      data = { materi: [], soal: [], tugas: [], jadwal: {} };
    }
    if (!Array.isArray(data.materi)) data.materi = [];
    if (!Array.isArray(data.soal)) data.soal = [];
    if (!Array.isArray(data.tugas)) data.tugas = [];
    if (!data.jadwal || typeof data.jadwal !== "object") data.jadwal = {};
    return data;
  };

  const saveCustomContent = (data) => {
    try {
      localStorage.setItem(CUSTOM_CONTENT_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      alert("Gagal menyimpan ke penyimpanan lokal: ukuran gambar terlalu besar / kuota penuh.");
      return false;
    }
  };

  let accountsList = loadAccounts();
  let activeAccountId = localStorage.getItem(ACTIVE_ACCOUNT_KEY) || accountsList[0].id;
  let activeAccount = accountsList.find(a => a.id === activeAccountId) || accountsList[0];
  localStorage.setItem(ACTIVE_ACCOUNT_KEY, activeAccount.id);

  const validSchoolDays = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
  const defaultSelectedDay = validSchoolDays.includes(currentDayName) ? currentDayName : "Senin";

  // 1. Inisialisasi State Aplikasi (Sesuai Akun Aktif)
  let appState = {
    user: { ...activeAccount },
    quotes: [...initialData.quotes],
    quoteIndex: 0,
    currentTab: "view-home",
    selectedDay: defaultSelectedDay,
    taskFilter: "semua",
    taskProgress: activeAccount.taskProgress || {},
    tasks: [],
    streak: activeAccount.streak,
    completedModules: activeAccount.completedModules,
    quizScores: activeAccount.quizScores,
    badges: activeAccount.badges,
    notifications: activeAccount.notifications,
    isDarkMode: localStorage.getItem("edusmart_theme") === "dark"
  };

  const refreshTasksForActiveUser = () => {
    const custom = loadCustomContent();
    const isGuru = appState.user.role === "guru";
    const lvl = getUserLevel(appState.user);
    const relevant = custom.tugas.filter(t => isGuru || String(t.level) === lvl);
    appState.tasks = relevant.map(t => {
      const prog = (appState.taskProgress && appState.taskProgress[t.id]) || {};
      const mapelObj = initialData.mapelUtama.find(m => m.id === t.mapelId);
      return {
        ...t,
        mapel: t.mapel || (mapelObj ? mapelObj.nama : "Matematika"),
        status: prog.status || "belum",
        nilai: typeof prog.nilai === "number" ? prog.nilai : null,
        feedback: prog.feedback || ""
      };
    });
  };
  refreshTasksForActiveUser();

  const syncActiveAccountProgress = () => {
    accountsList = loadAccounts();
    const idx = accountsList.findIndex(a => a.id === activeAccount.id);
    const updatedAcc = {
      ...activeAccount,
      ...appState.user,
      role: appState.user.role === "guru" ? "guru" : "murid",
      level: getUserLevel(appState.user),
      streakHari: appState.streak.count,
      taskProgress: appState.taskProgress,
      streak: appState.streak,
      completedModules: appState.completedModules,
      quizScores: appState.quizScores,
      badges: appState.badges,
      notifications: appState.notifications
    };
    activeAccount = updatedAcc;
    if (idx !== -1) {
      accountsList[idx] = updatedAcc;
    } else {
      accountsList.push(updatedAcc);
    }
    saveAccounts(accountsList);
  };

  // Mengembalikan daftar mapel & bab sesuai Level akun (7, 8, 9) + materi guru
  const getSubjectsForLevel = (level) => {
    const lvl = String(level || getUserLevel(appState.user));
    const levelCfg = initialData.levelData && initialData.levelData[lvl];
    const customContent = loadCustomContent();

    const isGuru = appState.user.role === "guru";
    return initialData.mapelUtama.map(baseMapel => {
      const customMateriList = customContent.materi
        .filter(m => (isGuru || String(m.level) === lvl) && m.mapelId === baseMapel.id)
        .map((m, i) => ({
          no: i + 1,
          judul: isGuru ? `[Kls ${m.level}] ${m.judul}` : m.judul,
          durasi: m.durasi || "15 Menit Baca",
          modulId: m.id,
          isCustom: true,
          customData: m
        }));

      const mergedBabList = customMateriList.map(bab => {
        const moduleKey = `${lvl}:${baseMapel.id}:${bab.isCustom ? bab.modulId : bab.no}`;
        const isDone = appState.completedModules.includes(moduleKey);
        return {
          ...bab,
          moduleKey,
          selesai: isDone,
          aktif: !isDone && bab.no === 1
        };
      });

      const doneCount = mergedBabList.filter(b => b.selesai).length;
      const progress = mergedBabList.length > 0 ? Math.round((doneCount / mergedBabList.length) * 100) : 0;

      return {
        ...baseMapel,
        level: lvl,
        totalBab: mergedBabList.length,
        progress,
        babList: mergedBabList
      };
    });
  };

  // Trigger Aktivitas Belajar untuk Memperpanjang / Mempertahankan Streak
  const triggerStreakActivity = (source = "Aktivitas Belajar") => {
    const streak = appState.streak;

    if (!streak.todayCompleted) {
      streak.count++;
      streak.todayCompleted = true;
      streak.lastActiveDate = todayDateStr;
      streak.weekly[currentDayName] = true;
      streak.totalCheckins = (streak.totalCheckins || 0) + 1;
      if (streak.count > streak.longestStreak) {
        streak.longestStreak = streak.count;
      }

      // Bonus Poin Streak
      appState.user.poin += 25;
      appState.user.streakHari = streak.count;

      // Cek apakah mencapai milestone (misal 5 hari untuk lencana)
      if (streak.count >= 5) {
        let badge = appState.badges.find(b => b.nama.includes("Streak Master"));
        if (!badge) {
          appState.badges.push({
            nama: "Streak Master",
            icon: "🔥",
            desc: `Berhasil belajar ${streak.count} hari berturut-turut`,
            didapat: true
          });
        } else {
          badge.didapat = true;
        }
        renderBadges();
      }

      // Kirim Notifikasi
      appState.notifications.unshift({
        id: `streak-${Date.now()}`,
        tipe: "info",
        judul: `Runtunan Belajar Meningkat! 🔥`,
        pesan: `Selamat! Kamu telah aktif belajar hari ini (${source}). Runtunan belajarmu meningkat menjadi ${streak.count} Hari berturut-turut! (+25 Poin)`,
        waktu: "Baru saja",
        belumDibaca: true
      });
      renderNotifications();

      alert(`🎉 Hore! Runtunan Belajar (Streak) meningkat menjadi ${streak.count} Hari berturut-turut! 🔥\nAnda mendapatkan bonus +25 Poin karena konsisten belajar.`);
    }

    syncActiveAccountProgress();
    renderHeader();
    renderWeeklyStreakWidget();
  };

  // Render Widget Mini Runtunan Mingguan di Beranda
  const renderWeeklyStreakWidget = () => {
    const statusTextEl = document.getElementById("weekly-streak-status-text");
    const todayPillEl = document.getElementById("weekly-today-pill");
    const daysRowEl = document.getElementById("weekly-days-row");
    const berandaStreakVal = document.getElementById("stat-streak-value");
    const berandaStreakSub = document.getElementById("stat-streak-sub");
    const profileStreakVal = document.getElementById("profile-stat-streak");

    const streak = appState.streak;
    if (berandaStreakVal) berandaStreakVal.textContent = `${streak.count} Hari`;
    if (profileStreakVal) profileStreakVal.textContent = `${streak.count} Hari`;

    if (berandaStreakSub) {
      berandaStreakSub.textContent = streak.todayCompleted ? "✓ Hari ini aktif!" : "⚡ Belum check-in";
      berandaStreakSub.style.color = streak.todayCompleted ? "var(--success)" : "#EA580C";
    }

    if (statusTextEl) {
      statusTextEl.textContent = `${streak.count} Hari Konsisten`;
    }

    if (todayPillEl) {
      if (streak.todayCompleted) {
        todayPillEl.className = "weekly-streak-badge";
        todayPillEl.textContent = "Hari ini Aktif ✓";
      } else {
        todayPillEl.className = "weekly-streak-badge pending";
        todayPillEl.textContent = "⚡ Belum Aktif";
      }
    }

    if (!daysRowEl) return;
    daysRowEl.innerHTML = "";

    const weekDaysOrder = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
    const shortNames = {
      Senin: "Sen",
      Selasa: "Sel",
      Rabu: "Rab",
      Kamis: "Kam",
      Jumat: "Jum",
      Sabtu: "Sab",
      Minggu: "Min"
    };

    weekDaysOrder.forEach(day => {
      const isDayActive = !!streak.weekly[day];
      const isToday = (day === currentDayName);

      const node = document.createElement("div");
      node.className = `weekly-day-node ${isDayActive ? "active" : ""} ${isToday ? "today" : ""}`;

      let iconContent = "⚪";
      if (isDayActive) {
        iconContent = "🔥";
      } else if (isToday && !streak.todayCompleted) {
        iconContent = "⏳";
      }

      node.innerHTML = `
        <span class="weekly-day-name">${shortNames[day]}</span>
        <div class="weekly-day-circle">${iconContent}</div>
      `;
      daysRowEl.appendChild(node);
    });
  };

  // Render Streak Hub Modal Sheet Lengkap
  const renderStreakHub = () => {
    const content = document.getElementById("streak-hub-content");
    if (!content) return;

    const streak = appState.streak;
    const weekDaysOrder = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
    const shortNames = {
      Senin: "Sen",
      Selasa: "Sel",
      Rabu: "Rab",
      Kamis: "Kam",
      Jumat: "Jum",
      Sabtu: "Sab",
      Minggu: "Min"
    };

    let daysHtml = weekDaysOrder.map(day => {
      const isDayActive = !!streak.weekly[day];
      const isToday = (day === currentDayName);
      let icon = isDayActive ? "🔥" : (isToday && !streak.todayCompleted ? "⏳" : "⚪");
      return `
        <div class="weekly-day-node ${isDayActive ? 'active' : ''} ${isToday ? 'today' : ''}">
          <span class="weekly-day-name">${shortNames[day]}</span>
          <div class="weekly-day-circle">${icon}</div>
        </div>
      `;
    }).join("");

    const milestones = [
      { days: 3, label: "Pelajar Rajin", points: 50, icon: "🥉" },
      { days: 7, label: "Pejuang Tangguh (Lencana 🔥)", points: 150, icon: "🥈" },
      { days: 14, label: "Master Disiplin", points: 300, icon: "🥇" },
      { days: 30, label: "Legenda Prestasi", points: 1000, icon: "💎" }
    ];

    let milestonesHtml = milestones.map(m => {
      const isDone = streak.count >= m.days;
      const progress = Math.min(streak.count, m.days);
      const pct = Math.round((progress / m.days) * 100);

      return `
        <div class="milestone-item-row ${isDone ? 'achieved' : ''}">
          <div class="milestone-icon-wrap">${m.icon}</div>
          <div class="milestone-info">
            <div class="milestone-title">${m.days} Hari: ${m.label}</div>
            <div class="milestone-reward">+${m.points} Poin Belajar</div>
            ${!isDone ? `
              <div style="width: 100%; height: 5px; background: var(--border-color); border-radius: 99px; overflow: hidden; margin-top: 4px;">
                <div style="width: ${pct}%; height: 100%; background: #EA580C; border-radius: 99px;"></div>
              </div>
            ` : ''}
          </div>
          <span class="milestone-status-badge ${isDone ? 'badge-achieved' : 'badge-progress'}">
            ${isDone ? '✓ Tercapai' : `${progress}/${m.days} Hari`}
          </span>
        </div>
      `;
    }).join("");

    content.innerHTML = `
      <!-- Hero Flame Card -->
      <div class="streak-hero-card">
        <div class="streak-flame-giant">🔥</div>
        <div class="streak-count-giant">${streak.count} HARI</div>
        <div style="font-weight: 800; font-size: 15px; margin-top: 2px;">Runtunan Belajar Aktif!</div>
        <p style="font-size: 12px; opacity: 0.95; line-height: 1.45; max-width: 290px; margin: 4px auto 0;">
          ${streak.todayCompleted 
            ? 'Hebat! Api belajarmu tetap menyala hari ini. Terus pertahankan ritme belajarmu besok!' 
            : 'Api belajarmu butuh energi hari ini! Selesaikan kuis atau klaim untuk menjaga runtunan.'}
        </p>
        <div class="streak-hero-badge">
          ${streak.todayCompleted ? '✓ Hari Ini Selesai Belajar' : '⚡ Belum Check-in Hari Ini'}
        </div>
      </div>

      <!-- Weekly Calendar Track -->
      <div style="background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-lg); padding: 12px 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <span style="font-size: 12px; font-weight: 800; color: var(--text-main);">Jadwal Runtunan Minggu Ini:</span>
          <span style="font-size: 11px; color: var(--text-muted);">${streak.count} hari berturut-turut</span>
        </div>
        <div class="weekly-days-row">
          ${daysHtml}
        </div>
      </div>

      <!-- Quick Stats Row -->
      <div class="streak-stats-row">
        <div class="streak-stat-box">
          <div class="streak-stat-val" style="color: #EA580C;">${streak.longestStreak} Hari</div>
          <div class="streak-stat-lbl">Rekor Terpanjang</div>
        </div>
        <div class="streak-stat-box">
          <div class="streak-stat-val" style="color: var(--primary);">${streak.totalCheckins || 28} Hari</div>
          <div class="streak-stat-lbl">Total Hari Belajar</div>
        </div>
        <div class="streak-stat-box">
          <div class="streak-stat-val" style="color: #0284C7;">${streak.freezes || 1} ❄️</div>
          <div class="streak-stat-lbl">Streak Freeze</div>
        </div>
      </div>

      <!-- Milestone Target Card -->
      <div class="streak-milestone-card">
        <div style="font-size: 12.5px; font-weight: 800; color: var(--text-main); margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
          <span>🎯</span> Target & Hadiah Runtunan Belajar
        </div>
        <div style="display: flex; flex-direction: column; gap: 4px;">
          ${milestonesHtml}
        </div>
      </div>

      <!-- Action Row: Tombol Aksi + Tombol Keluar Berbentuk X dalam Lingkaran (Tidak Memanjangkan Halaman) -->
      <div style="display: flex; align-items: center; gap: 10px; margin-top: 6px;">
        ${!streak.todayCompleted ? `
          <button class="continue-btn" id="btn-claim-streak-action" style="flex: 1; background: linear-gradient(135deg, #EA580C 0%, #F97316 100%); font-size: 13px; padding: 11px 14px;">
            🔥 Klaim Streak Hari Ini (+25 Poin)
          </button>
        ` : `
          <button class="continue-btn" id="btn-quick-quiz-from-streak" style="flex: 1; font-size: 13px; padding: 11px 14px;">
            ⚡ Kerjakan Kuis Kilat
          </button>
        `}
        <button class="streak-circle-close-btn" id="btn-exit-streak-hub" data-close="modal-streak-hub" title="Keluar dari Halaman Runtunan" aria-label="Keluar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
    `;

    const exitBtn = document.getElementById("btn-exit-streak-hub");
    if (exitBtn) {
      exitBtn.addEventListener("click", () => {
        document.getElementById("modal-streak-hub").classList.remove("active");
      });
    }

    const claimBtn = document.getElementById("btn-claim-streak-action");
    if (claimBtn) {
      claimBtn.addEventListener("click", () => {
        triggerStreakActivity("Check-in Harian");
        renderStreakHub();
      });
    }

    const quizBtn = document.getElementById("btn-quick-quiz-from-streak");
    if (quizBtn) {
      quizBtn.addEventListener("click", () => {
        document.getElementById("modal-streak-hub").classList.remove("active");
        openKuisKilatSelector();
      });
    }
  };

  const openStreakHub = () => {
    renderStreakHub();
    document.getElementById("modal-streak-hub").classList.add("active");
  };

  // Terapkan Tema (Light/Dark)
  const applyTheme = (isDark) => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    const themeStatus = document.getElementById("theme-status-text");
    if (themeStatus) themeStatus.textContent = isDark ? "Dark" : "Light";
    localStorage.setItem("edusmart_theme", isDark ? "dark" : "light");
  };
  applyTheme(appState.isDarkMode);

  // Update Jam Status Bar
  const updateClock = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const clockEl = document.getElementById("current-time");
    if (clockEl) clockEl.textContent = `${hours}:${minutes}`;
  };
  updateClock();
  setInterval(updateClock, 30000);

  // 2. Render Header & Informasi Siswa (Sesuai Wireframe)
  const renderHeader = () => {
    const user = appState.user;
    document.getElementById("header-user-name").textContent = user.nama;
    document.getElementById("greeting-name").textContent = user.nama;
    const fallbackAvatar = makeLocalAvatarSvg(user.nama);
    [document.getElementById("header-avatar"), document.getElementById("profile-avatar-img"), document.getElementById("sidebar-user-avatar")].forEach(imgEl => {
      if (!imgEl) return;
      imgEl.onerror = () => { imgEl.onerror = null; imgEl.src = fallbackAvatar; };
      imgEl.src = user.avatar || fallbackAvatar;
    });
    const isGuru = user.role === "guru";
    const sidebarName = document.getElementById("sidebar-user-name");
    if (sidebarName) sidebarName.textContent = user.nama;
    const sidebarSub = document.getElementById("sidebar-user-sub");
    if (sidebarSub) {
      sidebarSub.textContent = isGuru
        ? `Akun Guru • ${user.mapelGuru || "Pengajar"}`
        : `Siswa Aktif • Kelas ${user.kelas} SMP`;
    }
    document.getElementById("greeting-kelas").textContent = isGuru ? "Guru" : user.kelas;
    document.getElementById("greeting-detail-lain").textContent = user.detailLain;

    // Pisahkan tampilan menu Guru vs Murid
    const btnOpenAdminEl = document.getElementById("btn-open-admin");
    const btnProfileAdminEl = document.getElementById("btn-profile-admin");
    const guruBannerEl = document.getElementById("guru-home-banner");
    if (btnOpenAdminEl) btnOpenAdminEl.style.display = isGuru ? "flex" : "none";
    if (btnProfileAdminEl) btnProfileAdminEl.style.display = isGuru ? "flex" : "none";
    if (guruBannerEl) guruBannerEl.style.display = isGuru ? "flex" : "none";

    // Greeting berdasarkan jam
    const hour = new Date().getHours();
    let salam = "Halo";
    if (hour >= 4 && hour < 11) salam = "Selamat Pagi";
    else if (hour >= 11 && hour < 15) salam = "Selamat Siang";
    else if (hour >= 15 && hour < 18) salam = "Selamat Sore";
    else salam = "Selamat Malam";
    document.getElementById("greeting-greeting-text").textContent = salam;

    // Stats di Profile
    document.getElementById("profile-name").textContent = user.nama;
    document.getElementById("profile-badge-class").textContent = user.kelas;
    document.getElementById("profile-school-name").textContent = user.sekolah;
    document.getElementById("profile-stat-points").textContent = user.poin.toLocaleString();
    document.getElementById("profile-stat-rank").textContent = `#${user.peringkatKelas}`;
    document.getElementById("profile-stat-streak").textContent = `${user.streakHari} Hari`;

    document.getElementById("info-nisn").textContent = user.nisn;
    document.getElementById("info-email").textContent = user.email;
    document.getElementById("info-phone").textContent = user.noHp;

    // Badge Kelas di Halaman Tugas & Jadwal
    const tugasBadge = document.getElementById("tugas-class-badge");
    if (tugasBadge) tugasBadge.textContent = `Kelas ${user.kelas}`;
    const tugasSub = document.getElementById("tugas-class-subtitle");
    if (tugasSub) tugasSub.textContent = `Tugas mandiri, PR, dan latihan kuis harian siswa Kelas ${user.kelas}`;
    const jadwalBadge = document.getElementById("jadwal-class-badge");
    if (jadwalBadge) jadwalBadge.textContent = `Kelas ${user.kelas}`;
    const jadwalSub = document.getElementById("jadwal-class-subtitle");
    if (jadwalSub) jadwalSub.textContent = `Kalender waktu & mata pelajaran mingguan Kelas ${user.kelas}`;

    // Stats di Beranda
    document.getElementById("stat-streak-value").textContent = `${appState.streak.count} Hari`;
    document.getElementById("stat-target-value").textContent = `${user.targetHarianPersen}%`;
    document.getElementById("stat-time-value").textContent = user.waktuBelajarHariIni;
  };

  const renderContinueLearningCard = () => {
    const level = getUserLevel(appState.user);
    const subjects = getSubjectsForLevel(level);
    const activeSubject = subjects.find(m => m.babList.length > 0) || subjects[0];

    const durEl = document.getElementById("continue-duration-text");
    const titleEl = document.getElementById("continue-title-text");
    const subEl = document.getElementById("continue-sub-text");
    const fillEl = document.getElementById("continue-progress-fill");
    const progTextEl = document.getElementById("continue-progress-text");

    if (!activeSubject || activeSubject.babList.length === 0) {
      if (durEl) durEl.textContent = "0 Modul";
      if (titleEl) titleEl.textContent = appState.user.role === "guru" ? "Belum Ada Modul" : `Materi Kelas ${getLevelRoman(level)}`;
      if (subEl) subEl.textContent = appState.user.role === "guru"
        ? "Ketuk untuk mulai menambahkan modul pelajaran di Panel Guru"
        : "Belum ada modul tersedia. Menunggu guru menambahkan materi.";
      if (fillEl) fillEl.style.width = "0%";
      if (progTextEl) progTextEl.textContent = "0% (0/0 Bab)";
      return;
    }

    const nextBab = activeSubject.babList.find(b => !b.selesai) || activeSubject.babList[0];
    const doneCount = activeSubject.babList.filter(b => b.selesai).length;
    const totalCount = activeSubject.babList.length;

    if (durEl) durEl.textContent = nextBab ? (nextBab.durasi || "15 Menit Baca") : "15 Menit Baca";
    if (titleEl) titleEl.textContent = `${activeSubject.nama} Kelas ${getLevelRoman(level)}`;
    if (subEl) subEl.textContent = nextBab ? `Bab ${nextBab.no}: ${nextBab.judul}` : "Semua bab selesai";
    if (fillEl) fillEl.style.width = `${activeSubject.progress}%`;
    if (progTextEl) progTextEl.textContent = `${activeSubject.progress}% (${doneCount}/${totalCount} Bab)`;
  };

  // 3. Quotes Card Logic (Sesuai Wireframe Albert Einstein)
  const renderQuote = () => {
    const q = appState.quotes[appState.quoteIndex];
    const textEl = document.getElementById("quote-text-display");
    const authorEl = document.getElementById("quote-author-display");
    
    // Animasi transisi halus
    textEl.style.opacity = "0";
    authorEl.style.opacity = "0";
    setTimeout(() => {
      textEl.textContent = `"${q.text}"`;
      authorEl.textContent = `— ${q.author}`;
      textEl.style.opacity = "1";
      authorEl.style.opacity = "1";
    }, 150);
  };

  document.getElementById("btn-refresh-quote").addEventListener("click", () => {
    appState.quoteIndex = (appState.quoteIndex + 1) % appState.quotes.length;
    renderQuote();
  });

  // 4. Render Grid 6 Mapel yang Dipelajari (Sesuai 6 kotak berikon ketupat pada wireframe)
  const renderSubjectsGrid = () => {
    const container = document.getElementById("subjects-grid-container");
    container.innerHTML = "";

    const levelSubjects = getSubjectsForLevel(getUserLevel(appState.user));
    levelSubjects.forEach((mapel) => {
      const card = document.createElement("div");
      card.className = "subject-item-card";
      card.innerHTML = `
        <div class="subject-icon-box" style="background-color: ${mapel.warnaBg}; border-color: ${mapel.warna}33;">
          <div class="subject-inner-diamond" style="background: ${mapel.warna}; box-shadow: 0 4px 10px ${mapel.warna}40;">
            <span>${mapel.icon}</span>
          </div>
        </div>
        <div class="subject-name">${mapel.nama}</div>
        <div class="subject-subinfo">${mapel.totalBab} Bab • ${mapel.progress}%</div>
      `;

      card.addEventListener("click", () => openSubjectDetail(mapel));
      container.appendChild(card);
    });
  };

  // ==========================================================================
  // LAYAR MODUL PEMBELAJARAN INTERAKTIF (STANDALONE MODULE READER)
  // Menampilkan ringkasan teori, formula penting, contoh soal, & cek pemahaman
  // ==========================================================================
  let activeModuleState = {
    mapel: null,
    bab: null,
    moduleData: null,
    currentTab: "konsep"
  };

  const renderModuleTabContent = (tabKey) => {
    const container = document.getElementById("module-reader-content");
    if (!container || !activeModuleState.moduleData) return;

    const mod = activeModuleState.moduleData;
    activeModuleState.currentTab = tabKey;

    if (tabKey === "konsep") {
      // Tab 1: Konsep & Rumus
      let capaianListHtml = (mod.capaian || []).map(c => `<li>${c}</li>`).join("");
      const modClassLabel = mod.kelas || `Kelas ${getLevelRoman(getUserLevel(appState.user))} SMP`;
      const modImageHtml = mod.gambar
        ? `<img src="${mod.gambar}" alt="Gambar Materi ${mod.judul}" class="module-uploaded-image">`
        : "";

      container.innerHTML = `
        <div class="module-section-card" style="border-top: 4px solid var(--primary);">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
            <div>
              <div class="module-badge-topic">Kurikulum Merdeka • ${modClassLabel}</div>
              <h2 style="font-size: 16px; font-weight: 800; color: var(--text-main); margin-top: 4px;">
                Bab ${mod.no}: ${mod.judul}
              </h2>
            </div>
            <span style="font-size: 26px;">${activeModuleState.mapel?.icon || "📐"}</span>
          </div>
          ${modImageHtml}

          <div style="background: var(--bg-card-subtle); padding: 10px 12px; border-radius: var(--radius-md); font-size: 12px; margin-top: 6px;">
            <div style="font-weight: 800; color: var(--text-main); margin-bottom: 4px;">🎯 Tujuan Pembelajaran:</div>
            <ul style="padding-left: 18px; line-height: 1.55; color: var(--text-secondary); margin: 0;">
              ${capaianListHtml}
            </ul>
          </div>

          ${mod.petaKonsep ? `
            <div style="font-size: 11.5px; color: var(--text-muted); background: var(--bg-app); padding: 8px 10px; border-radius: 6px; border: 1px dashed var(--border-color); margin-top: 4px;">
              <strong>Peta Alur Materi:</strong> ${mod.petaKonsep}
            </div>
          ` : ''}
        </div>

        ${mod.materiHtml}
      `;
    } else if (tabKey === "contoh") {
      // Tab 2: Contoh Soal & Pembahasan Bertahap
      if (!mod.contohSoal || mod.contohSoal.length === 0) {
        container.innerHTML = `<div class="module-section-card"><p>Belum ada contoh soal untuk bab ini.</p></div>`;
        return;
      }

      let examplesHtml = mod.contohSoal.map(ex => `
        <div class="example-card">
          <span class="example-badge">💡 Contoh Soal #${ex.no}</span>
          <div class="example-title">${ex.judul}</div>
          <div class="example-problem">
            <strong>Soal Kasus:</strong><br>
            ${ex.soal}
          </div>
          <div class="example-step-section">
            <div><strong>Diketahui:</strong> ${ex.diketahui}</div>
            <div><strong>Ditanyakan:</strong> ${ex.ditanya}</div>
            <div class="example-solution-box">
              <strong style="color: #16A34A; display: block; margin-bottom: 4px;">Langkah Pembahasan:</strong>
              ${ex.pembahasan}
            </div>
            <div style="margin-top: 6px; font-weight: 800; color: var(--primary);">
              Jawaban Akhir: ${ex.hasil}
            </div>
          </div>
        </div>
      `).join("");

      container.innerHTML = `
        <div style="font-size: 13px; font-weight: 700; color: var(--text-secondary); padding: 0 4px;">
          Pelajari ${mod.contohSoal.length} contoh soal kontekstual dan cara penyelesaiannya:
        </div>
        ${examplesHtml}
      `;
    } else if (tabKey === "latihan") {
      // Tab 3: Cek Pemahaman Interaktif
      if (!mod.cekPemahaman || mod.cekPemahaman.length === 0) {
        container.innerHTML = `<div class="module-section-card"><p>Belum ada latihan pemahaman.</p></div>`;
        return;
      }

      let checksHtml = mod.cekPemahaman.map((cp, idx) => {
        let optionsHtml = cp.opsi.map(op => `
          <button class="check-option-item" data-cpid="${cp.id}" data-opkey="${op.label}" data-correct="${op.label === cp.kunci}">
            <span style="font-weight: 800; min-width: 20px;">${op.label}.</span>
            <span>${op.teks}</span>
          </button>
        `).join("");

        return `
          <div class="check-card" id="card-${cp.id}">
            <div class="check-header">
              <span>✍️</span> Cek Pemahaman Cepat #${idx + 1}
            </div>
            <div class="check-question-text">
              ${cp.pertanyaan}
            </div>
            <div class="check-options-list">
              ${optionsHtml}
            </div>
            <div class="check-feedback-box" id="feedback-${cp.id}"></div>
          </div>
        `;
      }).join("");

      container.innerHTML = `
        <div style="background: var(--bg-card-subtle); padding: 12px; border-radius: var(--radius-md); font-size: 12.5px; color: var(--text-secondary); line-height: 1.5;">
          <strong>⚡ Uji Pemahaman Mandiri:</strong> Pilih salah satu jawaban di bawah ini untuk menguji pemahaman konsep Anda secara langsung.
        </div>
        ${checksHtml}
      `;

      // Event listener tombol opsi cek pemahaman interaktif
      container.querySelectorAll(".check-option-item").forEach(btn => {
        btn.addEventListener("click", () => {
          const cpId = btn.dataset.cpid;
          const isCorrect = btn.dataset.correct === "true";
          const opKey = btn.dataset.opkey;
          const card = document.getElementById(`card-${cpId}`);
          const feedback = document.getElementById(`feedback-${cpId}`);
          const questionData = mod.cekPemahaman.find(q => q.id === cpId);

          // Kunci semua tombol pada pertanyaan ini
          card.querySelectorAll(".check-option-item").forEach(opt => {
            opt.disabled = true;
            opt.style.cursor = "default";
            if (opt.dataset.correct === "true") {
              opt.classList.add("selected-correct");
            }
          });

          if (isCorrect) {
            btn.classList.add("selected-correct");
            feedback.className = "check-feedback-box show";
            feedback.style.background = "#DCFCE7";
            feedback.style.border = "1px solid #86EFAC";
            feedback.style.color = "#166534";
            feedback.innerHTML = `
              <strong>🎉 Luar Biasa, Jawaban Anda Benar! (${opKey})</strong><br>
              ${questionData.penjelasan}
            `;
          } else {
            btn.classList.add("selected-wrong");
            feedback.className = "check-feedback-box show";
            feedback.style.background = "#FEE2E2";
            feedback.style.border = "1px solid #FCA5A5";
            feedback.style.color = "#991B1B";
            feedback.innerHTML = `
              <strong>Jawaban Kurang Tepat (${opKey})</strong><br>
              Kunci Jawaban yang Benar adalah <strong>${questionData.kunci}</strong>.<br>
              ${questionData.penjelasan}
            `;
          }
        });
      });
    }

    container.scrollTop = 0;
  };

  const openModuleReader = (mapel, bab) => {
    // Sembunyikan modal detail jika terbuka
    const modalDetail = document.getElementById("modal-detail-mapel");
    if (modalDetail) modalDetail.classList.remove("active");

    const level = mapel.level || getUserLevel(appState.user);
    const levelRoman = getLevelRoman(level);
    const levelClassText = `Kelas ${levelRoman} SMP`;

    // Ambil data modul sesuai level (Custom Guru / Level 7 & 8 / Level 9)
    let moduleData = null;
    if (bab.isCustom && bab.customData) {
      const m = bab.customData;
      moduleData = {
        id: m.id,
        no: bab.no,
        judul: m.judul,
        mapel: mapel.nama,
        kelas: levelClassText,
        kurikulum: "Materi Tambahan Guru • Kurikulum Merdeka",
        waktuBaca: m.durasi || "15 Menit Baca",
        gambar: m.gambar || "",
        capaian: [
          `Memahami materi ${m.judul} (${mapel.nama} ${levelClassText}).`,
          "Mengamati ilustrasi/gambar pendukung dan contoh soal yang diberikan guru."
        ],
        petaKonsep: `${mapel.nama} (${levelClassText}) ➔ ${m.judul}`,
        materiHtml: `
          <div class="module-section-card">
            <div class="module-badge-topic">Penjelasan Guru</div>
            <p class="module-lead-text" style="white-space: pre-line;">${m.isi}</p>
          </div>
        `,
        contohSoal: m.contoh ? [{
          no: 1,
          judul: `Contoh Soal: ${m.judul}`,
          soal: m.contoh,
          diketahui: `Materi ${m.judul}`,
          ditanya: "Penyelesaian",
          pembahasan: m.contoh.replace(/\n/g, "<br>"),
          hasil: "Lihat pembahasan guru"
        }] : [],
        cekPemahaman: []
      };
    } else if (level !== "9" && initialData.levelData && initialData.levelData[level] && initialData.levelData[level].modules && bab.modulId) {
      moduleData = initialData.levelData[level].modules[bab.modulId] || null;
    } else if (level === "9" && mapel.id === "matematika" && initialData.modulMatematikaKelas9) {
      moduleData = initialData.modulMatematikaKelas9.find(m => m.id === bab.modulId || m.no === bab.no);
    }

    if (!moduleData) {
      moduleData = {
        id: `modul-${level}-${mapel.id}-${bab.no}`,
        no: bab.no,
        judul: bab.judul,
        mapel: mapel.nama,
        kelas: levelClassText,
        kurikulum: "Kurikulum Merdeka / Fase D",
        waktuBaca: bab.durasi || "15 Menit Baca",
        capaian: [
          "Memahami kompetensi dasar dan konsep inti materi pembelajaran.",
          "Menganalisis contoh penerapan kontekstual dalam kehidupan nyata.",
          "Mengerjakan latihan mandiri untuk memperkuat penguasaan materi."
        ],
        petaKonsep: `${mapel.nama} ➔ Bab ${bab.no}: ${bab.judul} ➔ Ringkasan Materi & Evaluasi`,
        materiHtml: `
          <div class="module-section-card">
            <div class="module-badge-topic">Capaian Pembelajaran Bab ${bab.no}</div>
            <p class="module-lead-text">
              Modul ini membahas materi esensial <strong>${bab.judul}</strong> untuk siswa <strong>${mapel.nama}</strong> ${levelClassText} sesuai kurikulum.
            </p>
            <div class="formula-box">
              <div class="formula-title">Tujuan Pembelajaran:</div>
              <div class="formula-item">• Memahami konsep dasar dan formula penting.</div>
              <div class="formula-item">• Mampu memecahkan soal latihan dengan tepat.</div>
            </div>
            <div class="tips-box">
              <strong>💡 Rekomendasi:</strong> Bacalah ringkasan materi dan coba kuis latihan untuk menguji pemahaman.
            </div>
          </div>
        `,
        contohSoal: [
          {
            no: 1,
            judul: `Latihan Pemahaman ${bab.judul}`,
            soal: `Pelajari konsep utama bab ini dan lanjutkan ke kuis evaluasi berkala untuk menguji kemampuan Anda.`,
            diketahui: `Materi Bab ${bab.no} ${mapel.nama}`,
            ditanya: `Pemahaman konsep materi`,
            pembahasan: `Pelajari rangkuman konsep dan lanjutkan ke evaluasi kuis.`,
            hasil: `Kompetensi Terpenuhi`
          }
        ],
        cekPemahaman: [
          {
            id: `cp-${mapel.id}-${bab.no}`,
            pertanyaan: `Apakah Anda sudah memahami materi pokok ${bab.judul}?`,
            opsi: [
              { label: "A", teks: "Ya, saya sudah memahami konsepnya" },
              { label: "B", teks: "Perlu latihan soal lebih lanjut" }
            ],
            kunci: "A",
            penjelasan: "Bagus! Silakan lanjutkan ke kuis evaluasi untuk menguji pemahaman."
          }
        ]
      };
    }

    activeModuleState = {
      mapel: mapel,
      bab: bab,
      moduleData: moduleData,
      currentTab: "konsep"
    };

    // Update Header
    document.getElementById("module-screen-badge-icon").textContent = mapel.icon || "📐";
    document.getElementById("module-screen-mapel-text").textContent = `${mapel.nama} • ${levelClassText}`;
    document.getElementById("module-screen-title").textContent = `Bab ${bab.no}: ${moduleData.judul}`;
    document.getElementById("module-meta-duration").textContent = moduleData.waktuBaca || bab.durasi || "15 Menit Baca";

    // Update Status
    const isDone = bab.selesai;
    const statusEl = document.getElementById("module-meta-status");
    const statusIcon = document.getElementById("module-meta-status-icon");
    const statusText = document.getElementById("module-meta-status-text");
    if (isDone) {
      statusEl.className = "module-meta-tag status";
      statusIcon.textContent = "✓";
      statusText.textContent = "Sudah Selesai";
    } else {
      statusEl.className = "module-meta-tag";
      statusIcon.textContent = "📖";
      statusText.textContent = "Sedang Dipelajari";
    }

    // Tombol Tandai Selesai
    const completeBtn = document.getElementById("btn-mark-module-complete");
    const completeIcon = document.getElementById("module-complete-icon");
    const completeText = document.getElementById("module-complete-text");
    if (isDone) {
      completeBtn.classList.add("already-done");
      completeIcon.textContent = "✓";
      completeText.textContent = "Modul Selesai";
    } else {
      completeBtn.classList.remove("already-done");
      completeIcon.textContent = "✅";
      completeText.textContent = "Tandai Selesai (+20 Poin)";
    }

    // Reset Tab aktif ke "konsep"
    document.querySelectorAll(".module-nav-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.moduletab === "konsep");
    });

    renderModuleTabContent("konsep");

    // Buka tampilan layar modul
    document.getElementById("module-reader-screen").classList.add("active");
  };

  // 5. Modal Detail Mapel
  const openSubjectDetail = (mapel) => {
    document.getElementById("modal-mapel-icon").textContent = mapel.icon;
    document.getElementById("modal-mapel-nama").textContent = mapel.nama;
    document.getElementById("modal-mapel-sub").textContent = `${mapel.subnama} • Kelas ${getLevelRoman(mapel.level || getUserLevel(appState.user))} SMP`;
    document.getElementById("modal-mapel-progress-text").textContent = `${mapel.progress}% Selesai (${mapel.babList.filter(b => b.selesai).length}/${mapel.babList.length} Bab)`;

    const chapterList = document.getElementById("modal-chapter-list");
    chapterList.innerHTML = "";

    if (mapel.babList.length === 0) {
      chapterList.innerHTML = `
        <div style="text-align: center; padding: 24px 14px; color: var(--text-muted); background: var(--bg-app); border: 1.5px dashed var(--border-color); border-radius: var(--radius-md);">
          <div style="font-size: 32px; margin-bottom: 6px;">📚</div>
          <div style="font-weight: 700; font-size: 13.5px; color: var(--text-main); margin-bottom: 4px;">Belum Ada Modul Materi</div>
          <p style="font-size: 12px; line-height: 1.45;">Modul untuk ${mapel.nama} Kelas ${getLevelRoman(mapel.level || getUserLevel(appState.user))} masih kosong. Guru dapat menambahkan modul melalui Akun Guru.</p>
        </div>
      `;
    }

    mapel.babList.forEach((bab) => {
      const item = document.createElement("div");
      item.className = `chapter-item ${bab.selesai ? "completed" : ""}`;
      item.style.cursor = "pointer";
      item.innerHTML = `
        <div class="chapter-left">
          <div class="chapter-number" style="${bab.selesai ? 'background: #DCFCE7; color: #16A34A;' : ''}">
            ${bab.selesai ? "✓" : bab.no}
          </div>
          <div class="chapter-info">
            <h4>${bab.judul}</h4>
            <p>📖 Modul • ${bab.durasi || bab.waktuBaca || "15 Menit Baca"} ${bab.selesai ? "• Selesai ✓" : bab.aktif ? "• Sedang Dipelajari" : "• Belum Selesai"}</p>
          </div>
        </div>
        <button class="task-action-btn" style="${bab.selesai ? 'background: var(--bg-card-subtle); color: var(--text-secondary);' : 'background: var(--primary); color: #fff;'}">
          ${bab.selesai ? "Pelajari Lagi" : "Buka Modul"}
        </button>
      `;

      // Klik tombol atau baris bab langsung membuka Layar Modul Pembelajaran
      const triggerModule = () => openModuleReader(mapel, bab);
      item.querySelector("button").addEventListener("click", (e) => {
        e.stopPropagation();
        triggerModule();
      });
      item.addEventListener("click", triggerModule);

      chapterList.appendChild(item);
    });

    const btnUjian = document.getElementById("modal-btn-ujian");
    if (btnUjian) {
      btnUjian.onclick = () => {
        document.getElementById("modal-detail-mapel").classList.remove("active");
        const matchingTask = appState.tasks.find(t => t.mapel.toLowerCase().includes(mapel.nama.toLowerCase()) || mapel.nama.toLowerCase().includes(t.mapel.toLowerCase()));
        startQuiz(matchingTask || {
          id: `kuis-${mapel.id}`,
          mapel: mapel.nama,
          judul: `Kuis Evaluasi: ${mapel.nama}`,
          poin: 100,
          soalKey: mapel.soalKey
        });
      };
    }

    document.getElementById("modal-detail-mapel").classList.add("active");
  };

  // 6. Modal Mapel Lain (Katalog Semua Mapel)
  const renderAllSubjectsModal = () => {
    const listContainer = document.getElementById("all-subjects-list");
    const searchInput = document.getElementById("search-mapel-input");

    const renderList = (filterText = "") => {
      listContainer.innerHTML = "";
      const all = [...getSubjectsForLevel(getUserLevel(appState.user)), ...initialData.mapelLain];
      const filtered = all.filter(m => m.nama.toLowerCase().includes(filterText.toLowerCase()));

      if (filtered.length === 0) {
        listContainer.innerHTML = `<div style="text-align: center; padding: 20px; color: var(--text-muted);">Mata pelajaran tidak ditemukan</div>`;
        return;
      }

      filtered.forEach(mapel => {
        const row = document.createElement("div");
        row.style.cssText = `
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          background: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: background 0.2s;
        `;
        row.innerHTML = `
          <div style="display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 22px;">${mapel.icon}</span>
            <div>
              <div style="font-weight: 700; font-size: 14px;">${mapel.nama}</div>
              <div style="font-size: 11px; color: var(--text-muted);">${mapel.subnama || 'Kurikulum Merdeka'}</div>
            </div>
          </div>
          <span style="font-size: 12px; font-weight: 700; color: var(--primary);">${mapel.progress || 0}%</span>
        `;
        row.addEventListener("click", () => {
          document.getElementById("modal-mapel-lain").classList.remove("active");
          if (mapel.babList) {
            openSubjectDetail(mapel);
          } else {
            alert(`Membuka silabus mata pelajaran ${mapel.nama}`);
          }
        });
        listContainer.appendChild(row);
      });
    };

    renderList();
    searchInput.addEventListener("input", (e) => renderList(e.target.value));
  };

  // 7. Render Tab 2: Tugas (ADL - Aktivitas Daftar Lembar Tugas)
  const renderTasks = () => {
    const container = document.getElementById("tasks-list-container");
    container.innerHTML = "";

    const counts = {
      semua: appState.tasks.length,
      belum: appState.tasks.filter(t => t.status === "belum").length,
      dinilai: appState.tasks.filter(t => t.status === "dinilai").length,
      selesai: appState.tasks.filter(t => t.status === "selesai").length
    };

    document.getElementById("count-semua").textContent = counts.semua;
    document.getElementById("count-belum").textContent = counts.belum;
    document.getElementById("count-dinilai").textContent = counts.dinilai;
    document.getElementById("count-selesai").textContent = counts.selesai;

    const filtered = appState.tasks.filter(t => {
      if (appState.taskFilter === "semua") return true;
      return t.status === appState.taskFilter;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 45px 20px; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-xl); border: 1.5px dashed var(--border-color);">
          <div style="font-size: 42px; margin-bottom: 10px;">📋</div>
          <h4 style="font-weight: 700; font-size: 15px; color: var(--text-main); margin-bottom: 4px;">Daftar Tugas Kosong</h4>
          <p style="font-size: 12.5px; line-height: 1.5;">Tidak ada tugas pada kategori ini. Semua tugas telah dibersihkan.</p>
        </div>
      `;
      renderDeadlineReminder();
      return;
    }

    filtered.forEach(task => {
      const item = document.createElement("div");
      item.className = "task-card-item";

      const badgeClass = task.status === "belum" ? "status-belum" : task.status === "dinilai" ? "status-dinilai" : "status-selesai";
      const statusText = task.status === "belum" ? "Belum Dikumpulkan" : task.status === "dinilai" ? `Nilai: ${task.nilai}/100` : "Telah Selesai";

      item.innerHTML = `
        <div class="task-header-row">
          <span class="task-mapel-tag">${task.mapel}</span>
          <span class="task-status-badge ${badgeClass}">${statusText}</span>
        </div>
        <div class="task-title">${task.judul}</div>
        <div class="task-desc">${task.deskripsi}</div>
        ${task.feedback ? `<div style="background: #F8FAFC; border-left: 3px solid var(--primary); padding: 6px 10px; font-size: 11.5px; color: var(--text-secondary); border-radius: 4px;">💬 Catatan Guru: "${task.feedback}"</div>` : ''}
        <div class="task-footer-row">
          <div class="task-deadline">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            Tenggat: ${task.tenggatTeks || new Date(task.deadline).toLocaleDateString("id-ID", { day: 'numeric', month: 'short' })}
          </div>
          ${task.status === "belum" ? `
            <button class="task-action-btn" data-action="quiz" data-id="${task.id}">⚡ Kerjakan Kuis</button>
          ` : `
            <button class="task-action-btn" style="background: var(--bg-card-subtle); color: var(--text-secondary);" data-action="view" data-id="${task.id}">Lihat Nilai & Berkas</button>
          `}
        </div>
      `;

      const actionBtn = item.querySelector(".task-action-btn");
      if (actionBtn && task.status === "belum") {
        actionBtn.addEventListener("click", () => {
          startQuiz(task);
        });
      } else if (actionBtn) {
        actionBtn.addEventListener("click", () => {
          showInteractiveModal(`Detail Tugas: ${task.judul}`, `
            <div>
              <div style="font-weight: 700; margin-bottom: 6px; font-size: 14px;">Status: <span style="color: var(--success);">Telah Selesai Dikumpulkan ✓</span></div>
              <div style="font-size: 13px; color: var(--text-secondary); margin-bottom: 12px;">Nilai yang diperoleh: <strong style="color: var(--primary); font-size: 16px;">${task.nilai || 100}/100</strong></div>
              ${task.feedback ? `<div style="background: var(--bg-card-subtle); border-left: 3px solid var(--primary); padding: 8px 12px; font-size: 12px; border-radius: 4px; margin-bottom: 14px;">💬 <strong>Catatan Guru:</strong><br>${task.feedback}</div>` : ''}
              <button class="continue-btn" id="btn-re-quiz" style="width: 100%;">
                Kerjakan Ulang Kuis 🔄
              </button>
            </div>
          `);
          const reBtn = document.getElementById("btn-re-quiz");
          if (reBtn) {
            reBtn.addEventListener("click", () => {
              document.getElementById("modal-interactive").classList.remove("active");
              startQuiz(task);
            });
          }
        });
      }

      container.appendChild(item);
    });
  };

  // Filter Chips Tugas
  document.querySelectorAll(".filter-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      appState.taskFilter = chip.dataset.filter;
      renderTasks();
    });
  });

  const parseTimeRangeMinutes = (jamStr = "") => {
    const matches = String(jamStr).match(/(\d{1,2})[.:](\d{2})/g);
    if (!matches || matches.length < 2) return null;
    const toMin = (s) => {
      const parts = s.split(/[.:]/).map(Number);
      return parts[0] * 60 + parts[1];
    };
    return { start: toMin(matches[0]), end: toMin(matches[1]) };
  };

  const getScheduleForLevelDay = (level, day) => {
    const custom = loadCustomContent();
    const key = `${level}:${day}`;
    if (custom.jadwal && Array.isArray(custom.jadwal[key])) {
      return custom.jadwal[key];
    }
    const kelasLabel = appState.user.role === "guru" ? `Kelas ${level}` : appState.user.kelas;
    return (initialData.jadwal[day] || []).map(item => ({
      ...item,
      ruang: String(item.ruang || "").replace(/\{kelas\}/g, kelasLabel)
    }));
  };

  // 8. Render Tab 3: Jadwal Mapel Fungsional (Sesuai Jam Real-Time)
  const renderSchedule = () => {
    const container = document.getElementById("schedule-items-container");
    if (!container) return;
    container.innerHTML = "";

    // Sinkronkan highlight tombol hari aktif
    document.querySelectorAll(".day-pill").forEach(p => {
      p.classList.toggle("active", p.dataset.day === appState.selectedDay);
    });

    const level = getUserLevel(appState.user);
    const items = getScheduleForLevelDay(level, appState.selectedDay);
    if (items.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 45px 20px; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-xl); border: 1.5px dashed var(--border-color);">
          <div style="font-size: 42px; margin-bottom: 10px;">📅</div>
          <h4 style="font-weight: 700; font-size: 15px; color: var(--text-main); margin-bottom: 4px;">Jadwal Pelajaran Kosong</h4>
          <p style="font-size: 12.5px; line-height: 1.5;">Belum ada jadwal untuk hari <strong>${appState.selectedDay}</strong>.</p>
        </div>
      `;
      return;
    }

    const now = new Date();
    const nowDay = indonesianDays[now.getDay()];
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const isToday = appState.selectedDay === nowDay;
    let foundUpcoming = false;

    items.forEach(sch => {
      const range = parseTimeRangeMinutes(sch.jam);
      let isLive = false;
      let statusBadge = "";

      if (isToday && range) {
        if (nowMinutes >= range.start && nowMinutes < range.end) {
          isLive = true;
          statusBadge = `<span class="schedule-status-pill live">🟢 Berlangsung</span>`;
        } else if (nowMinutes >= range.end) {
          statusBadge = `<span class="schedule-status-pill done">✓ Selesai</span>`;
        } else if (!foundUpcoming) {
          foundUpcoming = true;
          statusBadge = `<span class="schedule-status-pill upcoming">⏳ Berikutnya</span>`;
        }
      }

      const card = document.createElement("div");
      card.className = `schedule-card ${isLive ? "active-class" : ""}`;
      card.innerHTML = `
        <div class="schedule-icon-wrap">${sch.icon || "📘"}</div>
        <div class="schedule-details">
          <div class="schedule-time">${sch.jam}${statusBadge}</div>
          <div class="schedule-subject">${sch.mapel}</div>
          <div class="schedule-room">📍 ${sch.ruang || "-"} • ${sch.guru || "-"}</div>
        </div>
      `;
      container.appendChild(card);
    });
  };
  setInterval(renderSchedule, 60000);

  document.querySelectorAll(".day-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".day-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      appState.selectedDay = pill.dataset.day;
      renderSchedule();
    });
  });

  // 9. Render Lencana di Tab Profil
  const renderBadges = () => {
    const container = document.getElementById("badges-container");
    if (!container) return;
    container.innerHTML = "";

    const badges = appState.badges || [];

    if (badges.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 32px 16px; color: var(--text-muted); background: var(--bg-card); border-radius: var(--radius-xl); border: 1.5px dashed var(--border-color); grid-column: span 2; width: 100%;">
          <div style="font-size: 38px; margin-bottom: 8px;">🎖️</div>
          <h4 style="font-weight: 700; font-size: 14.5px; color: var(--text-main); margin-bottom: 4px;">Belum Ada Lencana Prestasi</h4>
          <p style="font-size: 12px; line-height: 1.5; max-width: 280px; margin: 0 auto 12px;">Kerjakan tugas kuis atau jaga streak harian akunmu untuk mulai membuka lencana prestasi!</p>
          <button class="filter-chip" id="btn-reset-badge-catalog" style="font-size: 11.5px; padding: 6px 14px; font-weight: 700;">
            + Tampilkan Tantangan Lencana (Terkunci)
          </button>
        </div>
      `;

      const btnCatalog = document.getElementById("btn-reset-badge-catalog");
      if (btnCatalog) {
        btnCatalog.addEventListener("click", () => {
          appState.badges = [
            { nama: "Streak Master", icon: "🔥", desc: "Belajar 5 hari berturut-turut", didapat: false },
            { nama: "Peneliti Muda IPA", icon: "🔬", desc: "Menyelesaikan modul IPA Terpadu", didapat: false },
            { nama: "Master Matematika", icon: "📐", desc: "Skor sempurna latihan Matematika", didapat: false },
            { nama: "Penutur Bahasa", icon: "🗣️", desc: "Selesaikan kuis bahasa daerah/asing", didapat: false },
            { nama: "Juara Kuis Kilat", icon: "🏆", desc: "Skor 80+ pada kuis evaluasi SMP", didapat: false }
          ];
          syncActiveAccountProgress();
          renderBadges();
        });
      }
      return;
    }

    badges.forEach(badge => {
      const box = document.createElement("div");
      box.className = "badge-item";
      box.style.opacity = badge.didapat ? "1" : "0.55";
      box.innerHTML = `
        <div class="badge-icon">${badge.icon}</div>
        <div style="flex: 1; min-width: 0;">
          <div class="badge-name">${badge.nama} ${badge.didapat ? '<span style="color: var(--success); font-weight: 800;">✓</span>' : '<span style="color: var(--text-muted); font-size: 11px;">🔒</span>'}</div>
          <div class="badge-desc">${badge.desc}</div>
        </div>
      `;
      container.appendChild(box);
    });
  };

  // 10. Navigasi 4 Tab Bawah (Home, Tugas ADL, Jadwal, Profil)
  const switchTab = (targetId) => {
    document.querySelectorAll(".view-screen").forEach(view => {
      view.classList.remove("active-view");
    });
    const targetView = document.getElementById(targetId);
    if (targetView) targetView.classList.add("active-view");

    document.querySelectorAll(".nav-item-btn").forEach(btn => {
      if (btn.dataset.target === targetId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    appState.currentTab = targetId;

    // Trigger re-render bila diperlukan
    if (targetId === "view-tugas") renderTasks();
    if (targetId === "view-jadwal") renderSchedule();
    if (targetId === "view-profil") renderBadges();
  };

  document.querySelectorAll(".nav-item-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.target);
    });
  });

  // Shortcut klik avatar header -> pindah ke Profil
  document.getElementById("btn-open-profile-from-header").addEventListener("click", () => {
    switchTab("view-profil");
  });

  // Listener Pembuka Runtunan Belajar (Streak Hub)
  const btnStreakHub = document.getElementById("btn-open-streak-hub");
  if (btnStreakHub) {
    btnStreakHub.addEventListener("click", () => openStreakHub());
  }

  const weeklyStreakWidget = document.getElementById("weekly-streak-widget");
  if (weeklyStreakWidget) {
    weeklyStreakWidget.addEventListener("click", () => openStreakHub());
  }

  const btnStreakProfile = document.getElementById("btn-open-streak-profile");
  if (btnStreakProfile) {
    btnStreakProfile.addEventListener("click", () => openStreakHub());
  }

  // 11. Modal Helper & Dialogs
  const showInteractiveModal = (title, htmlContent) => {
    document.getElementById("interactive-title").textContent = title;
    document.getElementById("interactive-content").innerHTML = htmlContent;
    document.getElementById("modal-interactive").classList.add("active");
  };

  // Close modals listener
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetModal = document.getElementById(btn.dataset.close);
      if (targetModal) targetModal.classList.remove("active");
    });
  });

  // Close modal when clicking outside sheet
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.remove("active");
    });
  });

  // Modal Notifikasi
  const renderNotifications = () => {
    const container = document.getElementById("notification-list-container");
    container.innerHTML = "";

    const hasUnread = appState.notifications.some(n => n.belumDibaca);
    document.getElementById("notif-badge").style.display = hasUnread ? "block" : "none";

    appState.notifications.forEach(n => {
      const card = document.createElement("div");
      card.style.cssText = `
        padding: 12px 14px;
        background: ${n.belumDibaca ? 'var(--primary-bg)' : 'var(--bg-app)'};
        border-radius: var(--radius-md);
        border: 1px solid var(--border-color);
      `;
      card.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
          <strong style="font-size: 13px; color: var(--text-main);">${n.judul}</strong>
          <span style="font-size: 10.5px; color: var(--text-muted);">${n.waktu}</span>
        </div>
        <p style="font-size: 12px; color: var(--text-secondary); line-height: 1.4;">${n.pesan}</p>
      `;
      container.appendChild(card);
    });
  };

  document.getElementById("btn-notification").addEventListener("click", () => {
    renderNotifications();
    document.getElementById("modal-notifikasi").classList.add("active");
    // Tandai sudah dibaca setelah dibuka
    setTimeout(() => {
      appState.notifications.forEach(n => n.belumDibaca = false);
      syncActiveAccountProgress();
      const badge = document.getElementById("notif-badge");
      if (badge) badge.style.display = "none";
    }, 1500);
  });

  // Sidebar Menu Drawer (Hamburger)
  const sidebar = document.getElementById("sidebar-menu");
  document.getElementById("btn-menu").addEventListener("click", () => {
    sidebar.classList.add("active");
  });
  document.getElementById("btn-close-sidebar").addEventListener("click", () => {
    sidebar.classList.remove("active");
  });
  sidebar.addEventListener("click", (e) => {
    if (e.target === sidebar) sidebar.classList.remove("active");
  });

  // Sidebar Actions
  document.getElementById("btn-toggle-theme").addEventListener("click", () => {
    appState.isDarkMode = !appState.isDarkMode;
    applyTheme(appState.isDarkMode);
  });

  document.getElementById("btn-menu-offline").addEventListener("click", () => {
    alert("Semua modul materi IPA Terpadu dan Matematika SMP telah disimpan secara offline di perangkat Anda.");
    sidebar.classList.remove("active");
  });

  document.getElementById("btn-menu-grade").addEventListener("click", () => {
    sidebar.classList.remove("active");
    const quizEntries = Object.values(appState.quizScores || {});
    const gradedTasks = (appState.tasks || []).filter(t => typeof t.nilai === "number");
    const allScores = [
      ...quizEntries.map(q => ({ label: `Kuis ${q.mapelNama}`, nilai: q.bestScore, ket: `${q.attempts}x percobaan` })),
      ...gradedTasks.map(t => ({ label: t.judul, nilai: t.nilai, ket: `${t.mapel} (${t.status === "dinilai" ? "Dinilai" : "Selesai"})` }))
    ];
    const avg = allScores.length > 0
      ? (allScores.reduce((acc, s) => acc + s.nilai, 0) / allScores.length).toFixed(1)
      : "-";

    const rowsHtml = allScores.length > 0
      ? allScores.map(s => `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; background: var(--bg-app); border: 1px solid var(--border-color); border-radius: 10px;">
            <div style="min-width: 0; padding-right: 10px;">
              <div style="font-weight: 700; font-size: 13px; color: var(--text-main);">${s.label}</div>
              <div style="font-size: 11px; color: var(--text-muted);">${s.ket}</div>
            </div>
            <strong style="font-size: 15px; color: var(--primary);">${s.nilai}</strong>
          </div>
        `).join("")
      : `<p style="font-size: 12.5px; color: var(--text-muted); text-align: center; padding: 14px 0;">Belum ada nilai kuis atau tugas untuk akun ini. Kerjakan kuis untuk melihat nilai rapor!</p>`;

    showInteractiveModal(`📊 Rapor Nilai • ${appState.user.nama}`, `
      <div style="display: flex; flex-direction: column; gap: 10px;">
        <div style="background: var(--primary-bg); border: 1px solid var(--border-color); border-radius: 12px; padding: 12px; display: flex; justify-content: space-between; align-items: center;">
          <div>
            <div style="font-size: 11px; font-weight: 700; color: var(--primary);">KELAS ${appState.user.kelas} • LEVEL ${getUserLevel(appState.user)}</div>
            <div style="font-size: 14px; font-weight: 800; color: var(--text-main);">Rata-rata Nilai Akun</div>
          </div>
          <div style="font-size: 22px; font-weight: 900; color: var(--primary);">${avg}</div>
        </div>
        ${rowsHtml}
      </div>
    `);
  });

  document.getElementById("btn-menu-help").addEventListener("click", () => {
    showInteractiveModal("Pusat Bantuan", `
      <div style="line-height: 1.6;">
        <h4 style="font-weight: 700; margin-bottom: 6px;">Cara Menggunakan Aplikasi Belajar SMP:</h4>
        <p style="margin-bottom: 8px;">1. <strong>Beranda:</strong> Pantau streak harian, materi IPA & Matematika, dan pilih 6 mapel utama.</p>
        <p style="margin-bottom: 8px;">2. <strong>Tugas (ADL):</strong> Kelola tugas, upload laporan praktikum, dan lihat nilai guru.</p>
        <p style="margin-bottom: 8px;">3. <strong>Jadwal:</strong> Cek ruangan dan jadwal pelajaran dari Senin hingga Jumat.</p>
        <p>4. <strong>Profil:</strong> Pantau poin belajar, peringkat kelas, dan lencana prestasi.</p>
      </div>
    `);
    sidebar.classList.remove("active");
  });

  document.getElementById("btn-menu-about").addEventListener("click", () => {
    showInteractiveModal("Tentang EduSmart SMP", `
      <div style="text-align: center; padding: 10px 0;">
        <div style="font-size: 36px; margin-bottom: 10px;">🎓</div>
        <h3 style="font-size: 16px; font-weight: 800; margin-bottom: 4px;">EduSmart SMP Edition</h3>
        <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;">Versi 2.4.0 (Kurikulum Merdeka Jenjang SMP)</p>
        <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5;">
          Aplikasi pendamping belajar siswa Sekolah Menengah Pertama (SMP) untuk memfasilitasi pembelajaran interaktif IPA, Matematika, IPS, dan mapel terpadu lainnya.
        </p>
      </div>
    `);
    sidebar.classList.remove("active");
  });

  const authModal = document.getElementById("modal-auth");
  const authFeedback = document.getElementById("auth-feedback");
  const formRegister = document.getElementById("form-register");
  const formLogin = document.getElementById("form-login");
  const authAccountsPanel = document.getElementById("auth-accounts-panel");
  const authAccountsListEl = document.getElementById("auth-accounts-list");

  const showAuthFeedback = (msg, type = "error") => {
    if (!authFeedback) return;
    authFeedback.textContent = msg;
    authFeedback.className = `auth-feedback ${type}`;
    authFeedback.style.display = "block";
  };

  const clearAuthFeedback = () => {
    if (authFeedback) authFeedback.style.display = "none";
  };

  const applyActiveAccount = (account) => {
    const normalized = normalizeAccount(account);
    activeAccount = normalized;
    appState.user = { ...normalized };
    appState.taskProgress = normalized.taskProgress || {};
    appState.streak = normalized.streak;
    appState.completedModules = normalized.completedModules;
    appState.quizScores = normalized.quizScores;
    appState.badges = normalized.badges;
    appState.notifications = normalized.notifications;
    refreshTasksForActiveUser();
    localStorage.setItem(ACTIVE_ACCOUNT_KEY, normalized.id);
    syncActiveAccountProgress();

    renderHeader();
    renderContinueLearningCard();
    renderSubjectsGrid();
    renderSchedule();
    renderTasks();
    renderDeadlineReminder();
    renderBadges();
    renderNotifications();
    renderWeeklyStreakWidget();
    renderAccountsList();
  };

  const renderAccountsList = () => {
    if (!authAccountsListEl) return;
    accountsList = loadAccounts();
    authAccountsListEl.innerHTML = accountsList.map(acc => {
      const isCurrent = acc.id === activeAccount.id;
      return `
        <div class="auth-account-item ${isCurrent ? "active" : ""}">
          <div class="auth-account-info">
            <img src="${acc.avatar}" alt="Avatar" class="auth-account-avatar">
            <div class="auth-account-meta">
              <div class="auth-account-name">${acc.nama} <span class="role-pill ${acc.role === "guru" ? "guru" : "murid"}">${acc.role === "guru" ? "GURU" : "MURID"}</span> ${isCurrent ? "(Aktif)" : ""}</div>
              <div class="auth-account-sub">${acc.role === "guru" ? `${acc.mapelGuru || "Pengajar"} • ${acc.email}` : `Kelas ${acc.kelas} (Lvl ${getUserLevel(acc)}) • ${acc.poin || 0} Poin • 🔥 ${acc.streak ? acc.streak.count : 0}`}</div>
            </div>
          </div>
          <div class="auth-account-actions">
            ${!isCurrent ? `<button type="button" class="auth-use-btn" data-switch-id="${acc.id}">Pakai</button>` : ""}
            ${accountsList.length > 1 && !isCurrent ? `<button type="button" class="auth-del-btn" data-delete-id="${acc.id}" title="Hapus Akun">✕</button>` : ""}
          </div>
        </div>
      `;
    }).join("");

    authAccountsListEl.querySelectorAll("[data-switch-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = accountsList.find(a => a.id === btn.dataset.switchId);
        if (target) {
          applyActiveAccount(target);
          authModal.classList.remove("active");
        }
      });
    });

    authAccountsListEl.querySelectorAll("[data-delete-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        accountsList = accountsList.filter(a => a.id !== btn.dataset.deleteId);
        saveAccounts(accountsList);
        renderAccountsList();
      });
    });
  };

  const switchAuthTab = (tabName) => {
    clearAuthFeedback();
    document.querySelectorAll("[data-auth-tab]").forEach(b => {
      b.classList.toggle("active", b.dataset.authTab === tabName);
    });
    if (formRegister) formRegister.style.display = tabName === "register" ? "flex" : "none";
    if (formLogin) formLogin.style.display = tabName === "login" ? "flex" : "none";
    if (authAccountsPanel) authAccountsPanel.style.display = tabName === "accounts" ? "block" : "none";
    if (tabName === "accounts") renderAccountsList();
  };

  const openAuthModal = (defaultTab = "register") => {
    switchAuthTab(defaultTab);
    if (authModal) authModal.classList.add("active");
  };

  document.querySelectorAll("[data-auth-tab]").forEach(btn => {
    btn.addEventListener("click", () => switchAuthTab(btn.dataset.authTab));
  });

  const btnOpenAuth = document.getElementById("btn-open-auth");
  if (btnOpenAuth) {
    btnOpenAuth.addEventListener("click", () => {
      sidebar.classList.remove("active");
      openAuthModal("register");
    });
  }

  const btnProfileAuth = document.getElementById("btn-profile-auth");
  if (btnProfileAuth) {
    btnProfileAuth.addEventListener("click", () => openAuthModal("register"));
  }

  const regRoleSelect = document.getElementById("reg-role");
  const regStudentFields = document.getElementById("reg-student-fields");
  const regGuruFields = document.getElementById("reg-guru-fields");
  const regLevelSelect = document.getElementById("reg-level");
  const regKelasInput = document.getElementById("reg-kelas");

  const syncRegisterRoleFields = () => {
    const isGuru = regRoleSelect && regRoleSelect.value === "guru";
    if (regStudentFields) regStudentFields.style.display = isGuru ? "none" : "flex";
    if (regGuruFields) regGuruFields.style.display = isGuru ? "block" : "none";
  };
  if (regRoleSelect) {
    regRoleSelect.addEventListener("change", syncRegisterRoleFields);
    syncRegisterRoleFields();
  }

  if (regLevelSelect && regKelasInput) {
    regLevelSelect.addEventListener("change", () => {
      const lvl = regLevelSelect.value;
      const suffix = regKelasInput.value.replace(/^[789]/, "") || "A";
      regKelasInput.value = `${lvl}${suffix}`;
    });
  }

  if (formRegister) {
    formRegister.addEventListener("submit", (e) => {
      e.preventDefault();
      const role = (regRoleSelect ? regRoleSelect.value : "murid") === "guru" ? "guru" : "murid";
      const nama = document.getElementById("reg-nama").value.trim();
      const level = (regLevelSelect ? regLevelSelect.value : "9") || "9";
      const kelas = role === "guru"
        ? "Guru"
        : (regKelasInput.value.trim() || `${level}A`).toUpperCase();
      const tahunAjaran = (document.getElementById("reg-tahun-ajaran")?.value.trim()) || "Tahun Ajaran 2025/2026";
      const mapelGuru = (document.getElementById("reg-mapel-guru")?.value.trim()) || "Semua Mapel";
      const nisnInput = document.getElementById("reg-nisn").value.trim();
      const email = document.getElementById("reg-email").value.trim().toLowerCase();
      const noHp = document.getElementById("reg-hp").value.trim() || "-";
      const password = document.getElementById("reg-password").value;

      if (!nama || !email || password.length < 4) {
        showAuthFeedback("Mohon isi nama, email valid, dan kata sandi min. 4 karakter.", "error");
        return;
      }

      accountsList = loadAccounts();
      if (accountsList.some(a => a.email.toLowerCase() === email)) {
        showAuthFeedback("Email sudah terdaftar. Silakan masuk atau gunakan email lain.", "error");
        return;
      }

      const newAccount = normalizeAccount({
        id: `${role}_${Date.now()}`,
        role,
        nama,
        level,
        kelas,
        mapelGuru,
        detailLain: role === "guru" ? `Pengajar • ${mapelGuru}` : tahunAjaran,
        nisn: nisnInput || (role === "guru" ? `NIP-${Date.now().toString().slice(-6)}` : String(Math.floor(1000000000 + Math.random() * 9000000000))),
        sekolah: initialData.user.sekolah,
        email,
        noHp,
        password,
        avatar: makeLocalAvatarSvg(nama),
        streakHari: 0,
        targetHarianPersen: 0,
        waktuBelajarHariIni: "0j 0m",
        poin: 0,
        peringkatKelas: accountsList.filter(a => a.role !== "guru").length + 1
      });

      accountsList.push(newAccount);
      saveAccounts(accountsList);
      applyActiveAccount(newAccount);
      formRegister.reset();
      if (regRoleSelect) regRoleSelect.value = "murid";
      if (regLevelSelect) regLevelSelect.value = "9";
      if (regKelasInput) regKelasInput.value = "9B";
      syncRegisterRoleFields();
      authModal.classList.remove("active");
    });
  }

  if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
      e.preventDefault();
      const identifier = document.getElementById("login-identifier").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;

      accountsList = loadAccounts();
      const matched = accountsList.find(a =>
        (a.email.toLowerCase() === identifier || a.nisn === identifier) && a.password === password
      );

      if (!matched) {
        showAuthFeedback("Email/NISN atau kata sandi salah.", "error");
        return;
      }

      applyActiveAccount(matched);
      formLogin.reset();
      authModal.classList.remove("active");
    });
  }

  document.getElementById("btn-logout").addEventListener("click", () => {
    if (confirm("Apakah Anda yakin ingin keluar atau ganti akun?")) {
      sidebar.classList.remove("active");
      openAuthModal("login");
    }
  });

  // Tombol "Mapel Lain" di Card Beranda
  document.getElementById("btn-open-mapel-lain").addEventListener("click", () => {
    renderAllSubjectsModal();
    document.getElementById("modal-mapel-lain").classList.add("active");
  });

  // Card "Lanjutkan Belajar" di Beranda
  document.getElementById("btn-continue-learning").addEventListener("click", () => {
    const subjects = getSubjectsForLevel(getUserLevel(appState.user));
    const subjectWithMod = subjects.find(m => m.babList.length > 0);
    if (subjectWithMod) {
      const activeBab = subjectWithMod.babList.find(b => !b.selesai) || subjectWithMod.babList[0];
      openModuleReader(subjectWithMod, activeBab);
    } else if (appState.user.role === "guru") {
      openAdminScreen("materi");
    } else {
      alert("Belum ada modul materi yang ditambahkan oleh guru untuk kelasmu.");
    }
  });

  // Setup Event Listener untuk Layar Modul Pembelajaran (Module Reader)
  document.querySelectorAll(".module-nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".module-nav-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      renderModuleTabContent(tab.dataset.moduletab);
    });
  });

  const closeModuleReader = () => {
    document.getElementById("module-reader-screen").classList.remove("active");
    if (activeModuleState.mapel) {
      openSubjectDetail(activeModuleState.mapel);
    }
  };
  const btnModuleBack = document.getElementById("btn-module-back");
  if (btnModuleBack) btnModuleBack.addEventListener("click", closeModuleReader);

  const btnModuleClose = document.getElementById("btn-module-close");
  if (btnModuleClose) btnModuleClose.addEventListener("click", closeModuleReader);

  // Tandai Modul Selesai (+20 Poin Belajar & Progres Mapel)
  const btnMarkComplete = document.getElementById("btn-mark-module-complete");
  if (btnMarkComplete) {
    btnMarkComplete.addEventListener("click", () => {
      if (!activeModuleState.bab) return;
      const bab = activeModuleState.bab;
      const mapel = activeModuleState.mapel;

      if (!bab.selesai) {
        bab.selesai = true;
        bab.aktif = false;

        const level = mapel.level || getUserLevel(appState.user);
        const modKey = bab.moduleKey || `${level}:${mapel.id}:${bab.isCustom ? bab.modulId : bab.no}`;
        if (!appState.completedModules.includes(modKey)) {
          appState.completedModules.push(modKey);
        }

        // Tambah poin siswa
        appState.user.poin += 20;
        appState.user.targetHarianPersen = Math.min(100, (appState.user.targetHarianPersen || 0) + 25);

        // Hitung ulang progres mata pelajaran & simpan ke akun aktif
        const doneCount = mapel.babList.filter(b => b.selesai).length;
        mapel.progress = Math.round((doneCount / mapel.babList.length) * 100);
        syncActiveAccountProgress();
        renderHeader();
        renderSubjectsGrid();
        renderContinueLearningCard();

        // Perbarui streak aktivitas harian
        triggerStreakActivity(`Selesai Belajar Modul: ${bab.judul}`);

        // Update tampilan tombol di footer modul
        btnMarkComplete.classList.add("already-done");
        document.getElementById("module-complete-icon").textContent = "✓";
        document.getElementById("module-complete-text").textContent = "Modul Selesai";

        // Update tag status di header modul
        const statusEl = document.getElementById("module-meta-status");
        if (statusEl) {
          statusEl.className = "module-meta-tag status";
          document.getElementById("module-meta-status-icon").textContent = "✓";
          document.getElementById("module-meta-status-text").textContent = "Sudah Selesai";
        }

        alert(`🎉 Luar Biasa!\n\nAnda telah menyelesaikan Modul Bab ${bab.no}: "${bab.judul}".\n+20 Poin Belajar berhasil diperoleh dan progres mata pelajaran telah diperbarui!`);
      } else {
        alert(`Modul Bab ${bab.no} sudah selesai dipelajari sebelumnya. Sangat baik untuk terus membaca ulang materi!`);
      }
    });
  }

  // Tombol Lanjut ke Kuis dari Footer Modul
  const btnModuleQuiz = document.getElementById("btn-goto-module-quiz");
  if (btnModuleQuiz) {
    btnModuleQuiz.addEventListener("click", () => {
      const mapel = activeModuleState.mapel || getSubjectsForLevel(getUserLevel(appState.user)).find(m => m.id === "matematika");
      document.getElementById("module-reader-screen").classList.remove("active");

      const matchingTask = appState.tasks.find(t => t.mapel.toLowerCase().includes(mapel.nama.toLowerCase()) || mapel.nama.toLowerCase().includes(t.mapel.toLowerCase()));
      startQuiz(matchingTask || {
        id: `kuis-${mapel.id}`,
        mapel: mapel.nama,
        judul: `Kuis Evaluasi: ${mapel.nama}`,
        poin: 100,
        soalKey: mapel.soalKey || "kuisMatematikaKelas9"
      });
    });
  }

  // Urgent Task Reminder Click -> Langsung buka tugas kuis yang belum dikerjakan
  document.getElementById("btn-open-urgent-task").addEventListener("click", () => {
    const urgentTask = appState.tasks.find(t => t.status === "belum");
    if (urgentTask) {
      startQuiz(urgentTask);
    } else {
      switchTab("view-tugas");
    }
  });

  // Kuis Kilat: Pemilih Mengerjakan Tugas yang Belum Selesai (IPA, Matematika, B. Inggris)
  const openKuisKilatSelector = () => {
    const pendingTasks = appState.tasks.filter(t => t.status === "belum");
    if (pendingTasks.length === 0) {
      showInteractiveModal("⚡ Kuis Kilat - Tugas Sekolah", `
        <div style="text-align: center; padding: 20px 10px;">
          <div style="font-size: 46px; margin-bottom: 12px;">🎉</div>
          <h4 style="font-size: 16px; font-weight: 800; color: var(--text-main); margin-bottom: 6px;">Semua Tugas Selesai!</h4>
          <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5; margin-bottom: 18px;">
            Luar biasa! Kamu sudah menyelesaikan seluruh tugas kuis kilat jenjang SMP. Semua tugas telah dikumpulkan dengan nilai optimal.
          </p>
          ${getUserLevel(appState.user) === "9" ? `
            <button class="continue-btn" id="btn-practice-edusmart-k9" style="width: 100%; margin-bottom: 10px;">
              🌟 Kuis Spesial Kelas 9: EduSmart, Pembuat &amp; Umum (12 Soal)
            </button>
          ` : ""}
          <button class="continue-btn" id="btn-practice-free" style="width: 100%; background: var(--bg-card-subtle); color: var(--text-main);">
            Latihan Bebas (Kuis Matematika) 🔄
          </button>
        </div>
      `);
      const eduK9Btn = document.getElementById("btn-practice-edusmart-k9");
      if (eduK9Btn) {
        eduK9Btn.addEventListener("click", () => {
          document.getElementById("modal-interactive").classList.remove("active");
          startQuiz({
            id: "kuis-spesial-edusmart-k9",
            mapel: "EduSmart & Umum",
            judul: "Kuis Kelas 9: EduSmart, Pembuat & Umum",
            poin: 120,
            soalKey: "kuisEduSmartUmumKelas9"
          });
        });
      }
      const freeBtn = document.getElementById("btn-practice-free");
      if (freeBtn) {
        freeBtn.addEventListener("click", () => {
          document.getElementById("modal-interactive").classList.remove("active");
          startQuiz(null);
        });
      }
      return;
    }

    let taskItemsHtml = pendingTasks.map((t) => {
      let icon = "📚";
      let badgeColor = "var(--primary)";
      if (t.mapel === "IPA") { icon = "🔬"; badgeColor = "#0284C7"; }
      else if (t.mapel === "Matematika") { icon = "📐"; badgeColor = "#4F46E5"; }
      else if (t.mapel === "IPS") { icon = "🌍"; badgeColor = "#059669"; }
      else if (t.mapel === "PAI") { icon = "🕌"; badgeColor = "#0D9488"; }
      else if (t.mapel === "Seni Budaya" || t.mapel === "Seni budaya") { icon = "🎨"; badgeColor = "#EA580C"; }
      else if (t.mapel === "Bahasa Arab") { icon = "📜"; badgeColor = "#16A34A"; }
      else if (t.mapel === "Bahasa Inggris" || t.mapel === "B. Inggris") { icon = "🌏"; badgeColor = "#9333EA"; }
      else if (t.mapel === "Bahasa Indonesia") { icon = "📚"; badgeColor = "#E11D48"; }
      else if (t.mapel === "Bahasa Sunda") { icon = "🎋"; badgeColor = "#D97706"; }

      const questionCount = t.soalKey && initialData[t.soalKey] ? initialData[t.soalKey].length : 5;

      return `
        <div style="background: var(--bg-card); border: 1.5px solid var(--border-color); border-radius: var(--radius-md); padding: 12px 14px; display: flex; flex-direction: column; gap: 8px;">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <span style="font-size: 11px; font-weight: 800; color: ${badgeColor}; background: var(--bg-card-subtle); padding: 3px 8px; border-radius: 6px;">
              ${icon} ${t.mapel}
            </span>
            <span style="font-size: 11px; color: #EA580C; font-weight: 700;">
              ⏰ ${t.tenggatTeks || 'Tenggat Dekat'}
            </span>
          </div>
          <div>
            <div style="font-weight: 800; font-size: 13.5px; color: var(--text-main); margin-bottom: 2px;">${t.judul}</div>
            <div style="font-size: 11.5px; color: var(--text-muted);">${t.deskripsi}</div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px; padding-top: 8px; border-top: 1px dashed var(--border-color);">
            <span style="font-size: 11.5px; color: var(--text-secondary); font-weight: 600;">
              📝 ${questionCount} Soal • +${t.poin} Poin
            </span>
            <button class="continue-btn btn-start-task-quiz" data-task-id="${t.id}" style="padding: 6px 14px; font-size: 12px; border-radius: var(--radius-full);">
              Kerjakan ⚡
            </button>
          </div>
        </div>
      `;
    }).join("");

    showInteractiveModal("⚡ Kuis Kilat: Tugas Belum Selesai", `
      <div>
        <p style="font-size: 12.5px; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.45;">
          Berikut tugas SMP yang belum dikerjakan. Pilih tugas untuk diselesaikan langsung melalui kuis kilat interaktif:
        </p>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${taskItemsHtml}
        </div>
      </div>
    `);

    setTimeout(() => {
      document.querySelectorAll(".btn-start-task-quiz").forEach(btn => {
        btn.addEventListener("click", () => {
          const taskId = btn.dataset.taskId;
          const targetTask = appState.tasks.find(t => t.id === taskId);
          document.getElementById("modal-interactive").classList.remove("active");
          if (targetTask) {
            startQuiz(targetTask);
          }
        });
      });
    }, 50);
  };

  // Quick Action Buttons (Improvisasi Tengah Jenjang SMP)
  document.getElementById("quick-action-quiz").addEventListener("click", () => {
    openKuisKilatSelector();
  });

  // ==========================================================================
  // SISTEM AI TUTOR SOKRATIK (BIMBINGAN LANGKAH DEMI LANGKAH TANPA LANGSUNG JAWABAN)
  // ==========================================================================
  let aiTutorChatHistory = [
    {
      id: "ai-welcome",
      sender: "ai",
      type: "welcome",
      text: `Halo ${appState.user.nama}! 👋 Aku <strong>AI Tutor Sokratik EduSmart</strong>.<br><br>Aku di sini untuk membimbingmu memahami konsep dan memecahkan soal-soal pelajaran <strong>tanpa langsung memberikan jawaban akhir</strong>. Aku akan memandu langkah demi langkah agar kamu benar-benar paham cara mengerjakannya! 💡<br><br>Silakan pilih pertanyaan contoh di atas atau ketik soal yang ingin kamu pelajari.`
    }
  ];

  let currentPendingChallenge = null;

  const renderAiTutorMessages = () => {
    const area = document.getElementById("ai-tutor-messages-area");
    if (!area) return;

    area.innerHTML = aiTutorChatHistory.map(msg => {
      if (msg.sender === "user") {
        return `
          <div class="ai-msg-row ai-outgoing">
            <div class="ai-user-avatar">${(appState.user.nama || "S").charAt(0).toUpperCase()}</div>
            <div class="ai-msg-bubble">
              <p>${msg.text}</p>
            </div>
          </div>
        `;
      } else {
        if (msg.type === "welcome" || msg.type === "simple") {
          return `
            <div class="ai-msg-row ai-incoming">
              <div class="ai-avatar-icon">🤖</div>
              <div class="ai-msg-bubble">
                <div class="ai-msg-sender">AI Tutor Pembimbing • Kelas ${appState.user.kelas}</div>
                <div style="font-size: 13px; line-height: 1.6; color: var(--text-main);">${msg.text}</div>
              </div>
            </div>
          `;
        }

        // Socratic Step-by-Step Response Card
        return `
          <div class="ai-msg-row ai-incoming">
            <div class="ai-avatar-icon">🤖</div>
            <div class="ai-msg-bubble">
              <div class="ai-msg-sender">AI Tutor Pembimbing • Bimbingan Langkah demi Langkah</div>

              <!-- Langkah 1: Analisis Masalah -->
              <div class="socratic-step-card">
                <div class="step-card-header">
                  <span class="step-badge">Langkah 1</span>
                  <strong>Identifikasi & Analisis Masalah</strong>
                </div>
                <div class="step-card-body">
                  ${msg.stepAnalysis}
                </div>
              </div>

              <!-- Langkah 2: Konsep & Formula Kunci -->
              <div class="socratic-step-card">
                <div class="step-card-header">
                  <span class="step-badge">Langkah 2</span>
                  <strong>Konsep / Formula Kunci yang Digunakan</strong>
                </div>
                <div class="step-card-body">
                  <div class="ai-formula-highlight">${msg.stepFormula}</div>
                  <div style="margin-top: 4px;">${msg.stepStrategy}</div>
                </div>
              </div>

              <!-- Langkah 3: Pengerjaan Terbimbing -->
              <div class="socratic-step-card">
                <div class="step-card-header">
                  <span class="step-badge">Langkah 3</span>
                  <strong>Pengerjaan Terbimbing</strong>
                </div>
                <div class="step-card-body">
                  ${msg.stepExecution}
                </div>
              </div>

              <!-- Langkah 4: Giliran Siswa (Tantangan Sokratik) -->
              <div class="socratic-step-card" style="border: 1.5px solid #FDE68A; background: #FFFDF5;">
                <div class="step-card-header" style="background: #FEF3C7;">
                  <span class="step-badge challenge">Langkah 4</span>
                  <strong style="color: #92400E;">🎯 Sekarang Giliranmu Menyelesaikan!</strong>
                </div>
                <div class="step-card-body">
                  <p class="challenge-prompt">${msg.challengePrompt}</p>
                </div>
              </div>

              <!-- Action Buttons -->
              <div class="ai-msg-actions">
                <button class="ai-action-btn hint-btn" data-hint-id="${msg.id}">
                  💡 Butuh Petunjuk Tambahan
                </button>
                <button class="ai-action-btn reveal-btn" data-reveal-id="${msg.id}">
                  🔍 Buka Kunci Jawaban Lengkap
                </button>
              </div>
            </div>
          </div>
        `;
      }
    }).join("");

    // Event listener untuk tombol bantuan sokratik
    area.querySelectorAll(".hint-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const msgId = btn.dataset.hintId;
        const msg = aiTutorChatHistory.find(m => m.id === msgId);
        if (msg && msg.hintText) {
          aiTutorChatHistory.push({
            id: `hint-${Date.now()}`,
            sender: "ai",
            type: "simple",
            text: `💡 <strong>Petunjuk Tambahan untukmu:</strong><br>${msg.hintText}`
          });
          renderAiTutorMessages();
        }
      });
    });

    area.querySelectorAll(".reveal-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const msgId = btn.dataset.revealId;
        const msg = aiTutorChatHistory.find(m => m.id === msgId);
        if (msg && msg.fullSolution) {
          aiTutorChatHistory.push({
            id: `sol-${Date.now()}`,
            sender: "ai",
            type: "simple",
            text: `🔍 <strong>Kunci Jawaban & Pembahasan Lengkap:</strong><br>${msg.fullSolution}`
          });
          renderAiTutorMessages();
        }
      });
    });

    area.scrollTo({ top: area.scrollHeight, behavior: 'smooth' });
  };

  const generateSocraticResponse = (query) => {
    const q = query.toLowerCase();

    // 1. Cek apakah ini jawaban dari tantangan sebelumnya
    if (currentPendingChallenge) {
      const targetAns = currentPendingChallenge.answerKeywords;
      const isMatch = targetAns.some(k => q.includes(k.toLowerCase()));

      if (isMatch) {
        const solvedMsg = {
          id: `eval-${Date.now()}`,
          sender: "ai",
          type: "simple",
          text: `🎉 <strong>Luar Biasa, Jawabanmu Tepat Sekali!</strong><br><br>${currentPendingChallenge.praiseText}<br><br><strong>Kunci Akhir:</strong> ${currentPendingChallenge.fullAnswer}<br><br>Hebat! Dengan menyelesaikan langkah ini sendiri, pemahaman konsepmu menjadi jauh lebih kuat. Ada soal atau materi lain yang ingin kamu diskusikan?`
        };
        currentPendingChallenge = null;
        return solvedMsg;
      }
    }

    // 2. Persamaan Kuadrat (x² - 5x + 6 = 0 / akar / pemfaktoran)
    if (q.includes("persamaan kuadrat") || q.includes("x²") || q.includes("x^2") || q.includes("akar kuadrat") || (q.includes("akar") && q.includes("5x"))) {
      currentPendingChallenge = {
        answerKeywords: ["2", "3", "x=2", "x=3", "dua", "tiga"],
        praiseText: "Kamu berhasil menemukan bahwa pembuat nol dari (x - 2)(x - 3) = 0 adalah x = 2 atau x = 3!",
        fullAnswer: "x₁ = 2 atau x₂ = 3."
      };
      return {
        id: `socr-${Date.now()}`,
        sender: "ai",
        type: "socratic",
        stepAnalysis: `Persamaan kuadrat yang diberikan adalah <strong>x² - 5x + 6 = 0</strong>.<br>Bentuk umum persamaan kuadrat: ax² + bx + c = 0.<br>Maka kita ketahui:<br>• Koefisien a = 1<br>• Koefisien b = -5<br>• Konstanta c = 6`,
        stepFormula: `Metode Pemfaktoran: (x + p)(x + q) = 0`,
        stepStrategy: `Kita harus mencari dua bilangan p dan q yang memenuhi dua syarat sekaligus:<br>1. Hasil kali: p × q = c = 6<br>2. Hasil jumlah: p + q = b = -5`,
        stepExecution: `Mari kita uji pasangan faktor dari 6:<br>• 1 × 6 = 6, tetapi 1 + 6 = 7 (bukan -5)<br>• (-1) × (-6) = 6, tetapi (-1) + (-6) = -7 (bukan -5)<br>• 2 × 3 = 6, tetapi 2 + 3 = 5 (bukan -5)<br>• <strong>(-2) × (-3) = 6</strong>, dan <strong>(-2) + (-3) = -5</strong> ➔ <em>Cocok!</em><br><br>Maka faktor persamaannya menjadi: <strong>(x - 2)(x - 3) = 0</strong>.`,
        challengePrompt: `Agar perkalian (x - 2)(x - 3) menghasilkan 0, maka salah satu faktornya harus bernilai 0.<br>Coba kamu tentukan: <strong>Berapakah nilai x₁ dan x₂ yang memenuhi persamaan tersebut?</strong><br><em>(Ketik jawabanmu di kolom chat di bawah!)</em>`,
        hintText: `Ingat konsep pembuat nol:<br>Jika (x - 2) = 0, maka x = ...?<br>Jika (x - 3) = 0, maka x = ...?`,
        fullSolution: `(x - 2) = 0 ➔ <strong>x₁ = 2</strong><br>(x - 3) = 0 ➔ <strong>x₂ = 3</strong><br>Jadi akar-akar penyelesaiannya adalah <strong>x = 2 atau x = 3</strong>.`
      };
    }

    // 3. Bentuk Akar (√72 + √50 - √18)
    if (q.includes("bentuk akar") || q.includes("72") || q.includes("akar") && (q.includes("50") || q.includes("18"))) {
      currentPendingChallenge = {
        answerKeywords: ["8", "8√2", "8 akar 2", "delapan"],
        praiseText: "Perhitunganmu tepat! (6 + 5 - 3) = 8, sehingga hasilnya adalah 8√2.",
        fullAnswer: "8√2."
      };
      return {
        id: `socr-${Date.now()}`,
        sender: "ai",
        type: "socratic",
        stepAnalysis: `Kita ingin menyederhanakan operasi hitung bentuk akar: <strong>√72 + √50 - √18</strong>.`,
        stepFormula: `Sifat Bentuk Akar: √(a × b) = √a × √b (dengan a bilangan kuadrat sempurna)`,
        stepStrategy: `Bentuk akar hanya bisa dijumlahkan atau dikurangkan jika bilangan di dalam akarnya sama (akar sejenis). Kita harus memecah setiap angka di dalam akar menjadi faktor kuadrat sempurna (4, 9, 16, 25, 36, 49, dst).`,
        stepExecution: `Mari kita sederhanakan satu per satu:<br>• √72 = √(36 × 2) = √36 × √2 = <strong>6√2</strong><br>• √50 = √(25 × 2) = √25 × √2 = <strong>5√2</strong><br>• √18 = √(9 × 2) = √9 × √2 = <strong>3√2</strong><br><br>Sekarang gabungkan suku-sukunya: 6√2 + 5√2 - 3√2 = (6 + 5 - 3)√2.`,
        challengePrompt: `Ketiga suku sekarang sudah sama-sama memiliki akar √2.<br><strong>Sekarang coba kamu hitung: Berapakah hasil akhir dari (6 + 5 - 3)√2 ?</strong>`,
        hintText: `Hitung operasi bilangan bulat di dalam kurung: 6 ditambah 5, lalu dikurangi 3. Kemudian tempelkan √2 di belakangnya.`,
        fullSolution: `6 + 5 - 3 = 8.<br>Maka hasil akhirnya adalah <strong>8√2</strong>.`
      };
    }

    // 4. Kesebangunan Bayangan (Pohon 6m, bayangan 4m, bayangan tiang 10m)
    if (q.includes("bayangan") || q.includes("pohon") || q.includes("sebangun") || q.includes("tiang")) {
      currentPendingChallenge = {
        answerKeywords: ["15", "15m", "15 meter", "lima belas"],
        praiseText: "Luar biasa! 60 dibagi 4 adalah 15 meter, tinggi tiang bendera sudah kamu temukan dengan benar!",
        fullAnswer: "15 meter."
      };
      return {
        id: `socr-${Date.now()}`,
        sender: "ai",
        type: "socratic",
        stepAnalysis: `Kita memiliki dua objek pada waktu yang sama:<br>• Pohon: Tinggi = 6 meter, Bayangan = 4 meter.<br>• Tiang Bendera: Tinggi = t (dicari), Bayangan = 10 meter.`,
        stepFormula: `Perbandingan Kesebangunan: (Tinggi Tiang) / (Tinggi Pohon) = (Bayangan Tiang) / (Bayangan Pohon)`,
        stepStrategy: `Karena sinar matahari datang pada sudut yang sama di waktu yang sama, objek dan bayangannya membentuk dua segitiga siku-siku yang sebangun. Sisi-sisi yang bersesuaian memiliki rasio yang senilai.`,
        stepExecution: `Masukkan angka ke dalam persamaan perbandingan:<br>t / 6 = 10 / 4<br><br>Gunakan perkalian silang untuk mencari nilai t:<br>t = (6 × 10) / 4<br>t = 60 / 4`,
        challengePrompt: `Langkah terakhir sangat mudah!<br><strong>Coba kamu hitung: Berapakah hasil dari 60 ÷ 4 untuk mendapatkan tinggi tiang bendera tersebut?</strong>`,
        hintText: `60 dibagi 2 adalah 30, lalu 30 dibagi 2 lagi adalah ... ?`,
        fullSolution: `t = 60 / 4 = <strong>15 meter</strong>.<br>Jadi tinggi tiang bendera tersebut adalah 15 meter.`
      };
    }

    // 5. IPA: Golongan Darah & Jantung
    if (q.includes("golongan darah") || q.includes("darah") || q.includes("jantung") || q.includes("donor") || q.includes("resipien")) {
      currentPendingChallenge = {
        answerKeywords: ["ab", "semua", "a, b, ab, o", "a b ab o", "resipien universal"],
        praiseText: "Benar sekali! Pasien bergolongan darah AB tidak memiliki antibodi anti-A maupun anti-B, sehingga aman menerima darah dari semua golongan (A, B, AB, dan O).",
        fullAnswer: "Golongan darah A, B, AB, dan O (semua golongan darah)."
      };
      return {
        id: `socr-${Date.now()}`,
        sender: "ai",
        type: "socratic",
        stepAnalysis: `Transfusi darah ditentukan oleh kecocokan antara <strong>Aglutinogen (Antigen)</strong> pada eritrosit donor dengan <strong>Aglutinin (Antibodi)</strong> pada plasma darah resipien.`,
        stepFormula: `Aturan Transfusi Darah Sistem ABO:<br>• Golongan A: Antigen A, Antibodi anti-B<br>• Golongan B: Antigen B, Antibodi anti-A<br>• Golongan AB: Antigen A & B, Tanpa Antibodi<br>• Golongan O: Tanpa Antigen, Antibodi anti-A & anti-B`,
        stepStrategy: `Penggumpalan (aglutinasi) terjadi jika Antigen donor bertemu dengan Antibodi yang sejenis pada resipien (misal Antigen A bertemu Anti-A).<br>Oleh karena itu, Golongan O disebut <em>Donor Universal</em>, sedangkan Golongan AB disebut <em>Resipien Universal</em>.`,
        stepExecution: `Karakteristik penting golongan darah AB:<br>Karena plasma darah golongan AB TIDAK memiliki antibodi anti-A maupun anti-B, maka sel darah merah donor dari golongan apa pun tidak akan digumpalkan di dalam tubuhnya.`,
        challengePrompt: `Berdasarkan prinsip Resipien Universal di atas:<br><strong>Jika seorang pasien bergolongan darah AB membutuhkan transfusi darurat, golongan darah apa sajakah yang aman ia terima?</strong>`,
        hintText: `Ingat julukannya: 'Resipien Universal' (resipien = penerima, universal = umum/seluruh).`,
        fullSolution: `Pasien golongan AB dapat menerima darah dari <strong>golongan A, B, AB, maupun O</strong> (semua golongan darah aman).`
      };
    }

    // 6. Bahasa Inggris: Procedure Text
    if (q.includes("procedure") || q.includes("recipe") || q.includes("inggris") || q.includes("imperative")) {
      currentPendingChallenge = {
        answerKeywords: ["pour", "stir", "tuang", "aduk"],
        praiseText: "Tepat sekali! 'Pour' (tuangkan) dan 'Stir' (aduk) adalah imperative verbs (kata kerja perintah/aksi) yang menjadi ciri utama teks prosedur.",
        fullAnswer: "Pour dan Stir."
      };
      return {
        id: `socr-${Date.now()}`,
        sender: "ai",
        type: "socratic",
        stepAnalysis: `Procedure Text bertujuan untuk menjelaskan bagaimana sesuatu dibuat, digunakan, atau dilakukan melalui serangkaian langkah teratur.`,
        stepFormula: `Generic Structure: Goal/Aim ➔ Materials/Ingredients ➔ Steps/Methods`,
        stepStrategy: `Ciri kebahasaan penting:<br>1. Menggunakan <em>Simple Present Tense</em>.<br>2. Menggunakan <em>Imperative Sentences</em> (kalimat perintah diawali kata kerja bentuk pertama tanpa subjek).<br>3. Menggunakan <em>Temporal Connectives</em> (First, Next, Then, Finally).`,
        stepExecution: `Perhatikan contoh kalimat instruksi dalam resep teh manis berikut:<br><em>'First, boil the water. Then, <strong>pour</strong> the hot water into the cup and <strong>stir</strong> well.'</em>`,
        challengePrompt: `Pada kalimat instruksi di atas, terdapat kata kerja aksi/perintah (imperative verb).<br><strong>Sebutkan kata kerja perintah yang terdapat pada kalimat kedua ('... the hot water into the cup and ... well')!</strong>`,
        hintText: `Ada 2 kata kerja tindakan: satu berarti 'menuangkan', dan satu berarti 'mengaduk'.`,
        fullSolution: `Kata kerja imperatifnya adalah <strong>Pour</strong> (tuangkan) dan <strong>Stir</strong> (aduk).`
      };
    }

    // 7. Bahasa Arab: Jam & Waktu (As-Sa'ah)
    if (q.includes("jam") || q.includes("sa'ah") || q.includes("arab") || q.includes("waktu")) {
      currentPendingChallenge = {
        answerKeywords: ["al-khaamisah", "an-nishf", "wan-nishfu", "lima", "khamisah"],
        praiseText: "Mumtaz! Polanya adalah اَلسَّاعَةُ الْخَامِسَةُ (jam lima) + وَالنِّصْفُ (lebih 30 menit).",
        fullAnswer: "اَلسَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ (As-saa'atul khaamisatu wan-nishfu)."
      };
      return {
        id: `socr-${Date.now()}`,
        sender: "ai",
        type: "socratic",
        stepAnalysis: `Menyatakan jam/waktu dalam bahasa Arab menggunakan pola bilangan bertingkat bentuk feminin (muannats): <strong>فَاعِلَة (Faa'ilah)</strong>.`,
        stepFormula: `Rumus Waktu: اَلسَّاعَةُ + (Angka Jam) + [وَ (lebih) / إِلَّا (kurang)] + [Menit]`,
        stepStrategy: `Kaidah kunci:<br>• Jam 1: Al-Waahidah<br>• Jam 2: Ats-Tsaaniyah<br>• Jam 3: Ats-Tsaalitsah<br>• Jam 4: Ar-Raabi'ah<br>• Jam 5: Al-Khaamisah<br>• Lebih 30 Menit (setengah): وَالنِّصْفُ (wan-nishf)<br>• Lebih 15 Menit (seperempat): وَالرُّبْعُ (war-rub'u)`,
        stepExecution: `Jika ingin menyusun kalimat waktu pukul <strong>05.30</strong> (Jam lima lebih tiga puluh menit):<br>1. Kata jam: اَلسَّاعَةُ (As-saa'ah)<br>2. Jam lima: الْخَامِسَةُ (Al-khaamisah)<br>3. Dan setengah: وَالنِّصْفُ (Wan-nishf)`,
        challengePrompt: `<strong>Coba kamu rangkai ketiga bagian di atas menjadi satu kalimat utuh bahasa Arab untuk menyatakan pukul 05.30!</strong>`,
        hintText: `Gabungkan kata: As-saa'ah + Al-khaamisah + Wan-nishf.`,
        fullSolution: `Pukul 05.30 dalam bahasa Arab adalah: <strong>اَلسَّاعَةُ الْخَامِسَةُ وَالنِّصْفُ</strong> (As-saa'atul khaamisatu wan-nishfu).`
      };
    }

    // 8. Default Smart Fallback Socratic Guide
    return {
      id: `socr-${Date.now()}`,
      sender: "ai",
      type: "socratic",
      stepAnalysis: `Pertanyaanmu: <em>"${query}"</em>.<br>Mari kita bedah topik ini berdasarkan kompetensi materi Kelas 9 SMP.`,
      stepFormula: `Prinsip Dasar Pembelajaran: Pahami Definisi ➔ Temukan Pola / Formula ➔ Terapkan pada Kasus`,
      stepStrategy: `Dalam menyelesaikan masalah pembelajaran, mulailah dengan menentukan data atau konsep inti yang menjadi kunci, kemudian hubungkan dengan hukum atau rumus yang berlaku.`,
      stepExecution: `Langkah awal yang dianjurkan guru:<br>1. Catat konsep utama dan variabel yang diketahui.<br>2. Identifikasi rumus atau kaidah kurikulum yang relevan.<br>3. Uji langkah penyelesaian secara bertahap tanpa terburu-buru mengambil kesimpulan.`,
      challengePrompt: `<strong>Berdasarkan pemahaman awalmu, bagian manakah dari materi ini yang paling ingin kamu bedah lebih lanjut?</strong> Coba ketik dugaan jawaban atau langkah pertamamu!`,
      hintText: `Kamu bisa menanyakan contoh rumus, langkah pengerjaan khusus, atau meminta kunci jawaban lengkap.`,
      fullSolution: `Untuk materi ini, pastikan kamu mempelajari modul lengkap pada menu mata pelajaran terkait atau kerjakan kuis evaluasi berkala untuk latihan intensif!`
    };
  };

  const sendAiTutorMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    // Tambah pesan user
    aiTutorChatHistory.push({
      id: `usr-${Date.now()}`,
      sender: "user",
      text: trimmed
    });
    renderAiTutorMessages();

    // Reset textarea
    const inputEl = document.getElementById("ai-tutor-user-input");
    if (inputEl) {
      inputEl.value = "";
      inputEl.style.height = "auto";
    }

    // Beri jeda seolah AI sedang berpikir menganalisis langkah
    setTimeout(() => {
      const response = generateSocraticResponse(trimmed);
      aiTutorChatHistory.push(response);
      renderAiTutorMessages();
    }, 450);
  };

  const openAiTutorScreen = () => {
    const screen = document.getElementById("ai-tutor-screen");
    if (screen) {
      screen.classList.add("active");
      renderAiTutorMessages();
    }
  };

  const closeAiTutorScreen = () => {
    const screen = document.getElementById("ai-tutor-screen");
    if (screen) {
      screen.classList.remove("active");
    }
  };

  // Event listener tombol AI Tutor
  const btnAiBack = document.getElementById("btn-ai-tutor-back");
  if (btnAiBack) btnAiBack.addEventListener("click", closeAiTutorScreen);

  const btnAiReset = document.getElementById("btn-ai-tutor-reset");
  if (btnAiReset) {
    btnAiReset.addEventListener("click", () => {
      if (confirm("Mulai sesi baru dengan AI Tutor? Riwayat obrolan saat ini akan dibersihkan.")) {
        aiTutorChatHistory = [
          {
            id: `ai-welcome-${Date.now()}`,
            sender: "ai",
            type: "welcome",
            text: `Halo ${appState.user.nama || 'Ahmad Rayhan'}! Sesi baru telah dimulai. 👋<br><br>Aku siap membimbingmu memahami konsep dan memecahkan soal-soal pelajaran langkah demi langkah. Apa yang ingin kamu pelajari hari ini?`
          }
        ];
        currentPendingChallenge = null;
        renderAiTutorMessages();
      }
    });
  }

  const btnAiSend = document.getElementById("btn-ai-tutor-send");
  const aiTextarea = document.getElementById("ai-tutor-user-input");

  if (btnAiSend && aiTextarea) {
    btnAiSend.addEventListener("click", () => {
      sendAiTutorMessage(aiTextarea.value);
    });

    aiTextarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendAiTutorMessage(aiTextarea.value);
      }
    });

    // Auto-expand textarea
    aiTextarea.addEventListener("input", () => {
      aiTextarea.style.height = "auto";
      aiTextarea.style.height = Math.min(aiTextarea.scrollHeight, 80) + "px";
    });
  }

  // Quick Suggestion Chips di AI Tutor
  document.querySelectorAll(".ai-chip-btn").forEach(chip => {
    chip.addEventListener("click", () => {
      const query = chip.dataset.query;
      sendAiTutorMessage(query);
    });
  });

  // Hubungkan Pill "Tanya AI Tutor" di Beranda langsung ke Layar AI Tutor Sokratik
  document.getElementById("quick-action-ai").addEventListener("click", () => {
    openAiTutorScreen();
  });

  document.getElementById("quick-action-notes").addEventListener("click", () => {
    showInteractiveModal("Catatan Saya 📝", `
      <div style="text-align: center; padding: 32px 16px; color: var(--text-muted); background: var(--bg-card-subtle); border-radius: var(--radius-lg); border: 1.5px dashed var(--border-color);">
        <div style="font-size: 38px; margin-bottom: 8px;">📝</div>
        <h4 style="font-weight: 700; font-size: 14.5px; color: var(--text-main); margin-bottom: 4px;">Catatan Saya Kosong</h4>
        <p style="font-size: 12.5px; line-height: 1.5;">Belum ada catatan belajar tersimpan. Semua catatan sebelumnya telah dibersihkan.</p>
      </div>
    `);
  });

  document.getElementById("quick-action-forum").addEventListener("click", () => {
    showInteractiveModal(`Diskusi Kelas ${appState.user.kelas} 👥`, `
      <div style="text-align: center; padding: 32px 16px; color: var(--text-muted); background: var(--bg-card-subtle); border-radius: var(--radius-lg); border: 1.5px dashed var(--border-color);">
        <div style="font-size: 38px; margin-bottom: 8px;">💬</div>
        <h4 style="font-weight: 700; font-size: 14.5px; color: var(--text-main); margin-bottom: 4px;">Diskusi Kelas Kosong</h4>
        <p style="font-size: 12.5px; line-height: 1.5;">Belum ada percakapan di forum Diskusi Kelas ${appState.user.kelas}. Semua diskusi sebelumnya telah dibersihkan.</p>
      </div>
    `);
  });

  // Render Pengingat Deadline Terdekat di Beranda
  const renderDeadlineReminder = () => {
    const reminderEl = document.getElementById("btn-open-urgent-task");
    if (!reminderEl) return;

    const urgentTask = appState.tasks.find(t => t.status === "belum");

    if (!urgentTask) {
      reminderEl.style.borderLeftColor = "var(--success)";
      reminderEl.style.background = "var(--bg-card)";
      reminderEl.innerHTML = `
        <div class="reminder-left">
          <span class="reminder-icon">🎉</span>
          <div>
            <div class="reminder-title" style="color: var(--success);">Semua Tugas Selesai</div>
            <div class="reminder-sub" style="color: var(--text-muted);">Tidak ada tugas kuis tertunda</div>
          </div>
        </div>
        <button class="reminder-btn" style="color: var(--success); border-color: var(--success);">Cek ADL</button>
      `;
    } else {
      reminderEl.style.borderLeftColor = "#F97316";
      reminderEl.style.background = "#FFF7ED";
      reminderEl.innerHTML = `
        <div class="reminder-left">
          <span class="reminder-icon">⏰</span>
          <div>
            <div class="reminder-title">${urgentTask.judul}</div>
            <div class="reminder-sub">${urgentTask.mapel} • ${urgentTask.tenggatTeks || 'Segera'}</div>
          </div>
        </div>
        <button class="reminder-btn">Kerjakan ⚡</button>
      `;
    }
  };

  // ==========================================================================
  // LOGIKA KUIS INTERAKTIF (LAYAR KHUSUS TERSENDIRI / STANDALONE QUIZ SCREEN)
  // ==========================================================================
  let quizState = {
    activeTask: null,
    questions: initialData.kuisMatematikaKelas9 || [],
    currentIndex: 0,
    userAnswers: {},
    score: 0,
    timerSeconds: 0,
    timerInterval: null,
    isFinished: false
  };

  const closeStandaloneQuiz = () => {
    if (quizState.timerInterval) clearInterval(quizState.timerInterval);
    const screen = document.getElementById("quiz-standalone-screen");
    if (screen) screen.classList.remove("active");
    quizState.isFinished = false;
  };

  const startQuiz = (task = null) => {
    // Tutup modal lain yang mungkin sedang aktif
    document.querySelectorAll(".modal-overlay").forEach(m => m.classList.remove("active"));

    // Jika tidak spesifik memilih tugas, pilih tugas pertama yang belum dikerjakan
    if (!task) {
      const pendingTasks = appState.tasks.filter(t => t.status === "belum");
      if (pendingTasks.length > 0) {
        task = pendingTasks[0];
      }
    }

    const mapelNameToId = (name = "") => {
      const n = name.toLowerCase();
      if (n.includes("ipa")) return "ipa";
      if (n.includes("ips")) return "ips";
      if (n.includes("pai")) return "pai";
      if (n.includes("seni")) return "seni_budaya";
      if (n.includes("arab")) return "bahasa_arab";
      if (n.includes("inggris")) return "bahasa_inggris";
      if (n.includes("indonesia")) return "bahasa_indonesia";
      if (n.includes("sunda")) return "bahasa_sunda";
      return "matematika";
    };

    const userLevel = getUserLevel(appState.user);
    const activeMapelId = mapelNameToId(task ? task.mapel : "Matematika");
    quizState.activeTask = task;
    quizState.activeMapelId = activeMapelId;
    quizState.isFinished = false;
    quizState.alreadySaved = false;

    let baseQuestions = [];
    const lvlQuizzes = initialData.levelData && initialData.levelData[userLevel] && initialData.levelData[userLevel].quizzes;
    if (userLevel !== "9" && lvlQuizzes && lvlQuizzes[activeMapelId]) {
      baseQuestions = lvlQuizzes[activeMapelId];
    } else if (task && task.soalKey && initialData[task.soalKey]) {
      baseQuestions = initialData[task.soalKey];
    } else if (activeMapelId === "ipa") {
      baseQuestions = initialData.kuisIpaKelas9;
    } else if (activeMapelId === "bahasa_inggris") {
      baseQuestions = initialData.kuisBingKelas9;
    } else if (activeMapelId === "ips") {
      baseQuestions = initialData.kuisIpsKelas9;
    } else if (activeMapelId === "pai") {
      baseQuestions = initialData.kuisPaiKelas9;
    } else if (activeMapelId === "seni_budaya") {
      baseQuestions = initialData.kuisSeniBudayaKelas9;
    } else if (activeMapelId === "bahasa_arab") {
      baseQuestions = initialData.kuisArabKelas9;
    } else if (activeMapelId === "bahasa_indonesia") {
      baseQuestions = initialData.kuisBindoKelas9;
    } else if (activeMapelId === "bahasa_sunda") {
      baseQuestions = initialData.kuisSundaKelas9;
    } else {
      baseQuestions = initialData.kuisMatematikaKelas9;
    }

    const customContent = loadCustomContent();
    const customQuestions = customContent.soal
      .filter(s => String(s.level) === userLevel && s.mapelId === activeMapelId);

    const combinedQuestions = [...(baseQuestions || []), ...customQuestions].map((q, idx) => ({
      ...q,
      no: idx + 1
    }));

    quizState.questions = combinedQuestions;
    quizState.currentIndex = 0;
    quizState.userAnswers = {};
    quizState.score = 0;
    quizState.timerSeconds = 0;

    // Atur Header Layar Kuis
    const mapelTextEl = document.getElementById("quiz-screen-mapel-text");
    const badgeIconEl = document.getElementById("quiz-screen-badge-icon");
    const titleEl = document.getElementById("quiz-screen-title");

    const subjectIconMap = {
      "Matematika": "📐",
      "IPA": "🔬",
      "IPS": "🌍",
      "PAI": "🕌",
      "Seni Budaya": "🎨",
      "Seni budaya": "🎨",
      "Bahasa Arab": "📜",
      "Bahasa Inggris": "🌏",
      "B. Inggris": "🌏",
      "Bahasa Indonesia": "📚",
      "Bahasa Sunda": "🎋"
    };

    let subjectName = "Matematika";
    let subjectIcon = "📐";
    if (task) {
      subjectName = task.mapel;
      subjectIcon = subjectIconMap[task.mapel] || "📚";
    }

    if (mapelTextEl) mapelTextEl.textContent = subjectName;
    if (badgeIconEl) badgeIconEl.textContent = subjectIcon;
    if (titleEl) titleEl.textContent = task ? task.judul : "Kuis Latihan Matematika SMP";

    // Tampilkan kembali bagian progress dan footer jika sebelumnya disembunyikan
    const progressSec = document.getElementById("quiz-progress-section");
    const footerSec = document.getElementById("quiz-screen-footer");
    if (progressSec) progressSec.style.display = "block";
    if (footerSec) footerSec.style.display = "flex";

    if (quizState.timerInterval) clearInterval(quizState.timerInterval);
    const timerDisplay = document.getElementById("quiz-timer-display");
    if (timerDisplay) timerDisplay.textContent = "00:00";

    quizState.timerInterval = setInterval(() => {
      quizState.timerSeconds++;
      if (timerDisplay) {
        const m = String(Math.floor(quizState.timerSeconds / 60)).padStart(2, "0");
        const s = String(quizState.timerSeconds % 60).padStart(2, "0");
        timerDisplay.textContent = `${m}:${s}`;
      }
    }, 1000);

    renderQuizQuestion();

    // Buka Layar Kuis Khusus
    const screen = document.getElementById("quiz-standalone-screen");
    if (screen) screen.classList.add("active");
  };

  const renderQuizQuestion = () => {
    const container = document.getElementById("quiz-content-area");
    if (!container) return;

    const q = quizState.questions[quizState.currentIndex];
    const total = quizState.questions.length;
    const progressPct = ((quizState.currentIndex + 1) / total) * 100;
    const answered = quizState.userAnswers[quizState.currentIndex];
    const correctOpt = q.opsi.find(o => o.label === q.kunci);

    // Update Progress Bar & Meta di Header
    const stepTextEl = document.getElementById("quiz-step-text");
    const topicTextEl = document.getElementById("quiz-topic-text");
    const progressFillEl = document.getElementById("quiz-progress-fill");
    if (stepTextEl) stepTextEl.textContent = `Soal ${quizState.currentIndex + 1} dari ${total}`;
    if (topicTextEl) topicTextEl.textContent = q.topik || (quizState.activeTask ? quizState.activeTask.mapel : 'Materi SMP');
    if (progressFillEl) progressFillEl.style.width = `${progressPct}%`;

    // Render Opsi Jawaban
    let optionsHtml = q.opsi.map(opt => {
      let stateClass = "";
      let badgeHtml = "";
      if (answered) {
        stateClass += " disabled";
        const isThisCorrect = (opt.label === q.kunci);
        const isUserChoice = (answered.selected === opt.label);

        if (isThisCorrect) {
          stateClass += " highlight-correct";
          badgeHtml = `<span class="option-status-pill pill-correct">✓ Jawaban Benar</span>`;
        }
        if (isUserChoice) {
          if (answered.isCorrect) {
            stateClass += " selected-correct";
          } else {
            stateClass += " selected-wrong";
            badgeHtml = `<span class="option-status-pill pill-wrong">✕ Pilihan Anda</span>`;
          }
        }
      }
      return `
        <button class="quiz-option-btn ${stateClass}" data-label="${opt.label}" ${answered ? 'disabled' : ''}>
          <div class="quiz-option-letter">${opt.label}</div>
          <div style="flex: 1; font-weight: ${answered && opt.label === q.kunci ? '700' : 'normal'}; line-height: 1.4;">${opt.teks}</div>
          ${badgeHtml}
        </button>
      `;
    }).join("");

    // Render Kotak Penjelasan & Banner Jawaban jika sudah dijawab
    let explanationHtml = "";
    if (answered) {
      const bannerClass = answered.isCorrect ? "banner-correct" : "banner-wrong";
      const iconText = answered.isCorrect ? "✓" : "✕";
      const titleText = answered.isCorrect ? "Jawaban Anda Benar! (+10 Poin)" : "Jawaban Anda Kurang Tepat!";
      const descText = answered.isCorrect 
        ? `Pilihan <strong>${q.kunci} (${correctOpt.teks})</strong> tepat sekali.` 
        : `Jawaban yang benar adalah: <strong>${q.kunci}. ${correctOpt.teks}</strong>`;

      explanationHtml = `
        <div class="answer-result-banner ${bannerClass}">
          <div class="banner-icon-badge">${iconText}</div>
          <div>
            <div style="font-weight: 800; font-size: 13.5px;">${titleText}</div>
            <div style="font-size: 12px; margin-top: 2px;">${descText}</div>
          </div>
        </div>

        <div class="quiz-explanation-box">
          <div class="quiz-explanation-title">
            <span>💡</span> Pembahasan & Konsep ${quizState.activeTask ? quizState.activeTask.mapel : 'Pelajaran'}:
          </div>
          <div class="quiz-explanation-content">
            ${q.pembahasan.replace(/\n/g, "<br>")}
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div style="animation: fadeIn 0.2s ease-out;">
        <div class="quiz-question-card">
          <div class="quiz-topic-tag">${q.topik || (quizState.activeTask ? quizState.activeTask.mapel : 'Kuis SMP')}</div>
          ${q.gambar ? `<img src="${q.gambar}" alt="Gambar Soal" class="quiz-question-image">` : ''}
          <div class="quiz-question-text">${q.pertanyaan}</div>
        </div>

        <div class="quiz-options-container" id="quiz-options-list">
          ${optionsHtml}
        </div>

        ${explanationHtml}
      </div>
    `;

    // Update Bottom Footer Action Bar
    const footerStatusText = document.getElementById("quiz-footer-status-text");
    const footerStatusIcon = document.querySelector(".footer-status-icon");
    const nextBtn = document.getElementById("btn-quiz-next-action");

    if (!answered) {
      if (footerStatusText) footerStatusText.textContent = "Pilih salah satu jawaban yang benar";
      if (footerStatusIcon) footerStatusIcon.textContent = "💡";
      if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.className = "quiz-footer-btn";
        nextBtn.innerHTML = `Lanjut ▶`;
      }

      // Pasang listener pada tombol opsi
      container.querySelectorAll(".quiz-option-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const selectedLabel = btn.dataset.label;
          const isCorrect = selectedLabel === q.kunci;
          quizState.userAnswers[quizState.currentIndex] = {
            selected: selectedLabel,
            isCorrect: isCorrect
          };
          if (isCorrect) {
            quizState.score += 10;
          }
          renderQuizQuestion();

          // Scroll otomatis agar feedback & pembahasan langsung terlihat nyaman
          setTimeout(() => {
            container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
          }, 50);
        });
      });
    } else {
      const isLast = (quizState.currentIndex === total - 1);
      if (footerStatusText) {
        footerStatusText.innerHTML = answered.isCorrect 
          ? `<strong style="color: var(--success);">Benar!</strong> Tekan tombol untuk lanjut` 
          : `<strong style="color: var(--danger);">Kurang tepat.</strong> Pelajari pembahasannya`;
      }
      if (footerStatusIcon) footerStatusIcon.textContent = answered.isCorrect ? "🎉" : "📖";
      if (nextBtn) {
        nextBtn.disabled = false;
        if (isLast) {
          nextBtn.className = "quiz-footer-btn btn-finish";
          nextBtn.innerHTML = `Lihat Hasil 🏆`;
        } else {
          nextBtn.className = "quiz-footer-btn";
          nextBtn.innerHTML = `Soal Berikutnya ▶`;
        }
      }
    }
  };

  // Listener untuk Tombol Lanjut di Footer Bawah
  const footerNextBtn = document.getElementById("btn-quiz-next-action");
  if (footerNextBtn) {
    footerNextBtn.addEventListener("click", () => {
      const total = quizState.questions.length;
      if (quizState.currentIndex < total - 1) {
        quizState.currentIndex++;
        renderQuizQuestion();
        const container = document.getElementById("quiz-content-area");
        if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        finishQuiz();
      }
    });
  }

  // Tombol Keluar dari Kuis (App Bar Kiri Atas)
  const exitQuizBtn = document.getElementById("btn-quiz-exit");
  if (exitQuizBtn) {
    exitQuizBtn.addEventListener("click", () => {
      if (quizState.isFinished) {
        closeStandaloneQuiz();
      } else {
        document.getElementById("modal-confirm-exit-quiz").classList.add("active");
      }
    });
  }

  // Konfirmasi Keluar Kuis
  const cancelExitBtn = document.getElementById("btn-cancel-exit-quiz");
  if (cancelExitBtn) {
    cancelExitBtn.addEventListener("click", () => {
      document.getElementById("modal-confirm-exit-quiz").classList.remove("active");
    });
  }

  const confirmExitBtn = document.getElementById("btn-confirm-exit-quiz");
  if (confirmExitBtn) {
    confirmExitBtn.addEventListener("click", () => {
      document.getElementById("modal-confirm-exit-quiz").classList.remove("active");
      closeStandaloneQuiz();
    });
  }

  const finishQuiz = () => {
    if (quizState.timerInterval) clearInterval(quizState.timerInterval);
    quizState.isFinished = true;

    const container = document.getElementById("quiz-content-area");
    if (!container) return;

    // Sembunyikan progress track dan footer saat menampilkan layar hasil
    const progressSec = document.getElementById("quiz-progress-section");
    const footerSec = document.getElementById("quiz-screen-footer");
    if (progressSec) progressSec.style.display = "none";
    if (footerSec) footerSec.style.display = "none";

    const titleEl = document.getElementById("quiz-screen-title");
    if (titleEl) titleEl.textContent = "Hasil Evaluasi Kuis";

    const total = quizState.questions.length;
    let correctCount = 0;
    for (let i = 0; i < total; i++) {
      if (quizState.userAnswers[i] && quizState.userAnswers[i].isCorrect) {
        correctCount++;
      }
    }
    const finalScore = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const earnedPoints = quizState.activeTask ? (quizState.activeTask.poin || finalScore) : finalScore;

    let taskCompletedHtml = "";
    if (quizState.activeTask) {
      taskCompletedHtml = `
        <div style="background: #ECFDF5; border: 1.5px solid #A7F3D0; border-radius: var(--radius-md); padding: 12px 14px; margin-bottom: 14px; text-align: left;">
          <div style="display: flex; align-items: center; gap: 8px; color: var(--success); font-weight: 800; font-size: 13.5px;">
            <span>✓</span> Tugas Berhasil Diselesaikan & Dikumpulkan!
          </div>
          <div style="font-size: 12px; color: var(--text-secondary); margin-top: 4px; line-height: 1.4;">
            Tugas <strong>${quizState.activeTask.judul}</strong> (${quizState.activeTask.mapel}) kini berstatus <em>Telah Selesai</em> pada menu Tugas (ADL).
          </div>
        </div>
      `;
    }

    if (!quizState.alreadySaved) {
      quizState.alreadySaved = true;

      // Simpan nilai kuis per akun
      const lvl = getUserLevel(appState.user);
      const mapelId = quizState.activeMapelId || "matematika";
      const scoreKey = `${lvl}:${mapelId}`;
      const mapelObj = initialData.mapelUtama.find(m => m.id === mapelId);
      const prevScore = appState.quizScores[scoreKey];
      appState.quizScores[scoreKey] = {
        mapelId,
        mapelNama: (quizState.activeTask && quizState.activeTask.mapel) || (mapelObj ? mapelObj.nama : "Matematika"),
        level: lvl,
        latestScore: finalScore,
        bestScore: prevScore ? Math.max(prevScore.bestScore, finalScore) : finalScore,
        attempts: prevScore ? prevScore.attempts + 1 : 1,
        updatedAt: new Date().toISOString()
      };

      // Simpan status selesai & nilai tugas jika berasal dari ADL (per akun)
      if (quizState.activeTask) {
        appState.taskProgress[quizState.activeTask.id] = {
          status: "selesai",
          nilai: finalScore,
          feedback: ""
        };
        refreshTasksForActiveUser();

        appState.notifications.unshift({
          id: `notif-${Date.now()}`,
          tipe: "tugas",
          judul: `Tugas ${quizState.activeTask.mapel} Selesai!`,
          pesan: `Tugas "${quizState.activeTask.judul}" berhasil dikumpulkan dengan perolehan nilai ${finalScore}/100.`,
          waktu: "Baru saja",
          belumDibaca: true
        });

        renderNotifications();
        renderTasks();
        renderDeadlineReminder();
      }

      // Update poin siswa & stats
      appState.user.poin += earnedPoints;
      appState.user.targetHarianPersen = Math.min(100, (appState.user.targetHarianPersen || 0) + 25);

      // Unlock badge per akun jika skor tinggi
      if (finalScore >= 80) {
        let badge = appState.badges.find(b => b.nama.includes("Juara Kuis"));
        if (badge) {
          badge.didapat = true;
        } else {
          appState.badges.push({
            nama: "Juara Kuis Kilat",
            icon: "🏆",
            desc: `Skor ${finalScore} pada kuis evaluasi SMP`,
            didapat: true
          });
        }
        renderBadges();
      }

      syncActiveAccountProgress();
      renderHeader();
      triggerStreakActivity("Menyelesaikan Kuis");
    }

    const mins = Math.floor(quizState.timerSeconds / 60);
    const secs = quizState.timerSeconds % 60;
    const timeFormatted = `${mins}m ${secs}d`;

    const subjectTitle = quizState.activeTask ? quizState.activeTask.mapel : "Materi SMP";
    let feedbackTeks = "";
    if (finalScore >= 90) {
      feedbackTeks = `Luar biasa! Pemahaman ${subjectTitle} kamu sangat mendalam dan matang! 🌟`;
    } else if (finalScore >= 70) {
      feedbackTeks = `Bagus sekali! Kamu sudah memahami sebagian besar materi ${subjectTitle} dengan sangat baik! 👍`;
    } else {
      feedbackTeks = `Usaha yang bagus! Pelajari kembali pembahasan di bawah untuk memperkuat konsep ${subjectTitle}! 💪`;
    }

    container.innerHTML = `
      <div class="quiz-result-card" style="animation: fadeIn 0.3s ease-out;">
        <div class="quiz-result-score-circle">
          <span class="quiz-result-score-number">${finalScore}</span>
          <span class="quiz-result-score-label">SKOR ANDA</span>
        </div>

        <h3 style="font-size: 18px; font-weight: 800; color: var(--text-main); margin-bottom: 6px;">
          ${finalScore >= 70 ? 'Selamat! Kuis Berhasil Diselesaikan 🎉' : 'Kuis Telah Selesai 📚'}
        </h3>
        <p style="font-size: 13px; color: var(--text-secondary); max-width: 320px; margin: 0 auto 16px; line-height: 1.45;">
          ${feedbackTeks}
        </p>

        ${taskCompletedHtml}

        <div style="background: #FFF7ED; border: 1.5px solid #FFEDD5; border-radius: var(--radius-md); padding: 10px 14px; margin-bottom: 14px; display: flex; align-items: center; justify-content: space-between;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 20px;">🔥</span>
            <div style="text-align: left;">
              <div style="font-weight: 800; font-size: 13px; color: #EA580C;">Runtunan Belajar (Streak) Terjaga!</div>
              <div style="font-size: 11px; color: var(--text-secondary);">${appState.streak.count} Hari Berturut-turut Aktif</div>
            </div>
          </div>
          <span style="font-size: 11px; font-weight: 800; color: #C2410C; background: #FFEDD5; padding: 3px 8px; border-radius: 99px;">✓ Terverifikasi</span>
        </div>

        <div class="quiz-result-stats">
          <div class="quiz-result-stat-box">
            <div class="quiz-result-stat-val" style="color: var(--success);">${correctCount}</div>
            <div class="quiz-result-stat-lbl">Jawaban Benar</div>
          </div>
          <div class="quiz-result-stat-box">
            <div class="quiz-result-stat-val" style="color: var(--danger);">${total - correctCount}</div>
            <div class="quiz-result-stat-lbl">Jawaban Salah</div>
          </div>
          <div class="quiz-result-stat-box">
            <div class="quiz-result-stat-val" style="color: var(--primary);">${timeFormatted}</div>
            <div class="quiz-result-stat-lbl">Waktu Pengerjaan</div>
          </div>
        </div>

        <div style="background: var(--primary-bg); border-radius: var(--radius-md); padding: 10px 14px; margin-bottom: 16px; display: flex; align-items: center; justify-content: space-between;">
          <span style="font-size: 12.5px; font-weight: 700; color: var(--primary-dark);">Poin Belajar Didapat:</span>
          <span style="font-size: 15px; font-weight: 900; color: var(--primary);">+${earnedPoints} Poin ⭐</span>
        </div>

        <div style="display: flex; flex-direction: column; gap: 8px;">
          <button class="continue-btn" id="btn-review-quiz" style="width: 100%; background: var(--bg-card); color: var(--text-main); border: 1.5px solid var(--border-color);">
            📖 Tinjau Semua Pembahasan Soal
          </button>
          <button class="continue-btn" id="btn-restart-quiz" style="width: 100%;">
            🔄 Ulangi Kuis Ini
          </button>
          <button class="filter-chip" id="btn-close-standalone-quiz" style="width: 100%; padding: 12px; margin-top: 4px; font-weight: 700;">
            🏠 Selesai & Kembali ke Aplikasi
          </button>
        </div>
      </div>
    `;

    document.getElementById("btn-restart-quiz").addEventListener("click", () => {
      startQuiz(quizState.activeTask);
    });

    document.getElementById("btn-review-quiz").addEventListener("click", () => {
      renderQuizReview();
    });

    document.getElementById("btn-close-standalone-quiz").addEventListener("click", () => {
      closeStandaloneQuiz();
    });
  };

  const renderQuizReview = () => {
    const container = document.getElementById("quiz-content-area");
    if (!container) return;

    let reviewItemsHtml = quizState.questions.map((q, idx) => {
      const userAns = quizState.userAnswers[idx];
      const isCorrect = userAns && userAns.isCorrect;
      const correctOpt = q.opsi.find(o => o.label === q.kunci);
      const userOpt = userAns ? q.opsi.find(o => o.label === userAns.selected) : null;
      return `
        <div style="background: var(--bg-card); border: 1.5px solid ${isCorrect ? 'var(--border-color)' : 'var(--danger)'}; border-radius: var(--radius-md); padding: 12px; margin-bottom: 10px; text-align: left;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
            <span style="font-size: 11px; font-weight: 800; color: var(--primary);">SOAL NO. ${q.no} • ${q.topik || 'Materi'}</span>
            <span style="font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: var(--radius-full); background: ${isCorrect ? '#DCFCE7' : '#FEE2E2'}; color: ${isCorrect ? 'var(--success)' : 'var(--danger)'};">
              ${isCorrect ? '✓ Benar' : '✕ Salah'}
            </span>
          </div>
          ${q.gambar ? `<img src="${q.gambar}" alt="Gambar Soal" class="quiz-question-image">` : ''}<p style="font-size: 13px; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">${q.pertanyaan}</p>
          <div style="font-size: 12px; margin-bottom: 8px; line-height: 1.6;">
            <div><span style="color: var(--text-muted);">Pilihan Anda:</span> <strong style="color: ${isCorrect ? 'var(--success)' : 'var(--danger)'};">${userAns ? `${userAns.selected}. ${userOpt ? userOpt.teks : ''}` : '-'}</strong></div>
            <div><span style="color: var(--text-muted);">Kunci Jawaban yang Benar:</span> <strong style="color: var(--success);">${q.kunci}. ${correctOpt ? correctOpt.teks : ''}</strong></div>
          </div>
          <div style="background: var(--bg-app); border-left: 3px solid var(--primary); padding: 8px 10px; border-radius: 4px; font-size: 11.5px; color: var(--text-secondary); line-height: 1.45;">
            <strong>Pembahasan:</strong><br>${q.pembahasan.replace(/\n/g, "<br>")}
          </div>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div style="animation: fadeIn 0.25s ease-out;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
          <h4 style="font-size: 15px; font-weight: 800;">Tinjauan ${quizState.questions.length} Pembahasan Soal</h4>
          <button class="filter-chip" id="btn-back-to-results" style="font-size: 11.5px; padding: 5px 12px;">Kembali ke Skor</button>
        </div>
        <div style="max-height: 60vh; overflow-y: auto; padding-right: 2px;">
          ${reviewItemsHtml}
        </div>
        <button class="continue-btn" id="btn-close-review" style="width: 100%; margin-top: 14px;">
          Selesai & Tutup Layar Kuis
        </button>
      </div>
    `;

    document.getElementById("btn-back-to-results").addEventListener("click", () => {
      finishQuiz();
    });

    document.getElementById("btn-close-review").addEventListener("click", () => {
      closeStandaloneQuiz();
    });
  };

  // ==========================================================================
  // PORTAL GURU & ADMIN (KELOLA MATERI & SOAL TERPISAH + UPLOAD GAMBAR)
  // ==========================================================================
  const adminScreen = document.getElementById("admin-standalone-screen");
  const adminFeedback = document.getElementById("admin-feedback");
  const adminPanelMateri = document.getElementById("admin-panel-materi");
  const adminPanelSoal = document.getElementById("admin-panel-soal");

  let pendingMateriImageData = "";
  let pendingSoalImageData = "";

  const showAdminFeedback = (msg, type = "success") => {
    if (!adminFeedback) return;
    adminFeedback.textContent = msg;
    adminFeedback.className = `auth-feedback ${type}`;
    adminFeedback.style.display = "block";
    setTimeout(() => {
      if (adminFeedback) adminFeedback.style.display = "none";
    }, 3500);
  };

  const compressImageFile = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawDataUrl = ev.target.result;
      const img = new Image();
      img.onload = () => {
        try {
          const maxW = 800;
          let w = img.width;
          let h = img.height;
          if (w > maxW) {
            h = Math.round((h * maxW) / w);
            w = maxW;
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          callback(canvas.toDataURL("image/jpeg", 0.78));
        } catch (err) {
          callback(rawDataUrl);
        }
      };
      img.onerror = () => callback(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const getMapelNameById = (id) => {
    const found = initialData.mapelUtama.find(m => m.id === id);
    return found ? found.nama : id;
  };

  const setMateriPreview = (dataUrl) => {
    pendingMateriImageData = dataUrl || "";
    const wrap = document.getElementById("admin-materi-image-preview-wrap");
    const img = document.getElementById("admin-materi-image-preview");
    if (wrap && img) {
      if (pendingMateriImageData) {
        img.src = pendingMateriImageData;
        wrap.style.display = "flex";
      } else {
        img.src = "";
        wrap.style.display = "none";
      }
    }
  };

  const setSoalPreview = (dataUrl) => {
    pendingSoalImageData = dataUrl || "";
    const wrap = document.getElementById("admin-soal-image-preview-wrap");
    const img = document.getElementById("admin-soal-image-preview");
    if (wrap && img) {
      if (pendingSoalImageData) {
        img.src = pendingSoalImageData;
        wrap.style.display = "flex";
      } else {
        img.src = "";
        wrap.style.display = "none";
      }
    }
  };

  const resetMateriForm = () => {
    const form = document.getElementById("form-admin-materi");
    if (form) form.reset();
    document.getElementById("admin-materi-edit-id").value = "";
    document.getElementById("admin-materi-form-title").textContent = "➕ Tambah Materi Pelajaran";
    document.getElementById("btn-save-admin-materi").textContent = "Simpan Materi ke EduSmart";
    document.getElementById("btn-cancel-edit-materi").style.display = "none";
    document.getElementById("admin-materi-durasi").value = "15 Menit Baca";
    setMateriPreview("");
  };

  const resetSoalForm = () => {
    const form = document.getElementById("form-admin-soal");
    if (form) form.reset();
    document.getElementById("admin-soal-edit-id").value = "";
    document.getElementById("admin-soal-form-title").textContent = "➕ Tambah Soal Kuis";
    document.getElementById("btn-save-admin-soal").textContent = "Simpan Soal ke EduSmart";
    document.getElementById("btn-cancel-edit-soal").style.display = "none";
    setSoalPreview("");
  };

  const renderAdminMateriList = () => {
    const container = document.getElementById("admin-materi-list");
    if (!container) return;
    const filterVal = document.getElementById("admin-filter-materi-level")?.value || "all";
    const data = loadCustomContent();
    const list = data.materi.filter(m => filterVal === "all" || String(m.level) === filterVal);

    if (list.length === 0) {
      container.innerHTML = `<p style="font-size: 12.5px; color: var(--text-muted); text-align: center; padding: 14px 0;">Belum ada materi tambahan dari guru untuk filter ini.</p>`;
      return;
    }

    container.innerHTML = list.map(m => `
      <div class="admin-item-row">
        <div class="admin-item-top">
          <div>
            <div class="admin-item-badges">
              <span class="admin-pill">Kelas ${m.level}</span>
              <span class="admin-pill">${getMapelNameById(m.mapelId)}</span>
            </div>
            <div style="font-weight: 800; font-size: 13.5px; color: var(--text-main); margin-top: 6px;">${m.judul}</div>
            <div style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">${(m.isi || "").slice(0, 110)}${(m.isi || "").length > 110 ? "..." : ""}</div>
          </div>
        </div>
        ${m.gambar ? `<img src="${m.gambar}" alt="Gambar Materi" class="admin-item-thumb">` : ""}
        <div class="admin-item-actions">
          <button type="button" class="auth-use-btn" data-edit-materi="${m.id}">Edit</button>
          <button type="button" class="auth-del-btn" data-del-materi="${m.id}">Hapus</button>
        </div>
      </div>
    `).join("");

    container.querySelectorAll("[data-edit-materi]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = loadCustomContent().materi.find(m => m.id === btn.dataset.editMateri);
        if (!target) return;
        document.getElementById("admin-materi-edit-id").value = target.id;
        document.getElementById("admin-materi-level").value = String(target.level);
        document.getElementById("admin-materi-mapel").value = target.mapelId;
        document.getElementById("admin-materi-judul").value = target.judul;
        document.getElementById("admin-materi-durasi").value = target.durasi || "15 Menit Baca";
        document.getElementById("admin-materi-isi").value = target.isi || "";
        document.getElementById("admin-materi-contoh").value = target.contoh || "";
        setMateriPreview(target.gambar || "");
        document.getElementById("admin-materi-form-title").textContent = "✏️ Edit Materi Pelajaran";
        document.getElementById("btn-save-admin-materi").textContent = "Perbarui Materi";
        document.getElementById("btn-cancel-edit-materi").style.display = "inline-block";
        document.querySelector(".admin-screen-content")?.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll("[data-del-materi]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm("Hapus materi ini?")) return;
        const current = loadCustomContent();
        current.materi = current.materi.filter(m => m.id !== btn.dataset.delMateri);
        saveCustomContent(current);
        renderAdminMateriList();
        renderSubjectsGrid();
        renderContinueLearningCard();
      });
    });
  };

  const renderAdminSoalList = () => {
    const container = document.getElementById("admin-soal-list");
    if (!container) return;
    const filterVal = document.getElementById("admin-filter-soal-level")?.value || "all";
    const data = loadCustomContent();
    const list = data.soal.filter(s => filterVal === "all" || String(s.level) === filterVal);

    if (list.length === 0) {
      container.innerHTML = `<p style="font-size: 12.5px; color: var(--text-muted); text-align: center; padding: 14px 0;">Belum ada soal tambahan dari guru untuk filter ini.</p>`;
      return;
    }

    container.innerHTML = list.map(s => `
      <div class="admin-item-row">
        <div class="admin-item-top">
          <div>
            <div class="admin-item-badges">
              <span class="admin-pill">Kelas ${s.level}</span>
              <span class="admin-pill">${getMapelNameById(s.mapelId)}</span>
              <span class="admin-pill">Kunci: ${s.kunci}</span>
            </div>
            <div style="font-weight: 800; font-size: 13px; color: var(--text-main); margin-top: 6px;">${s.topik || "Soal Kuis"}</div>
            <div style="font-size: 12.5px; color: var(--text-secondary); margin-top: 2px;">${s.pertanyaan}</div>
          </div>
        </div>
        ${s.gambar ? `<img src="${s.gambar}" alt="Gambar Soal" class="admin-item-thumb">` : ""}
        <div class="admin-item-actions">
          <button type="button" class="auth-use-btn" data-edit-soal="${s.id}">Edit</button>
          <button type="button" class="auth-del-btn" data-del-soal="${s.id}">Hapus</button>
        </div>
      </div>
    `).join("");

    container.querySelectorAll("[data-edit-soal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = loadCustomContent().soal.find(s => s.id === btn.dataset.editSoal);
        if (!target) return;
        document.getElementById("admin-soal-edit-id").value = target.id;
        document.getElementById("admin-soal-level").value = String(target.level);
        document.getElementById("admin-soal-mapel").value = target.mapelId;
        document.getElementById("admin-soal-topik").value = target.topik || "";
        document.getElementById("admin-soal-pertanyaan").value = target.pertanyaan || "";
        document.getElementById("admin-soal-a").value = target.opsi?.[0]?.teks || "";
        document.getElementById("admin-soal-b").value = target.opsi?.[1]?.teks || "";
        document.getElementById("admin-soal-c").value = target.opsi?.[2]?.teks || "";
        document.getElementById("admin-soal-d").value = target.opsi?.[3]?.teks || "";
        document.getElementById("admin-soal-kunci").value = target.kunci || "A";
        document.getElementById("admin-soal-pembahasan").value = target.pembahasan || "";
        setSoalPreview(target.gambar || "");
        document.getElementById("admin-soal-form-title").textContent = "✏️ Edit Soal Kuis";
        document.getElementById("btn-save-admin-soal").textContent = "Perbarui Soal";
        document.getElementById("btn-cancel-edit-soal").style.display = "inline-block";
        document.querySelector(".admin-screen-content")?.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll("[data-del-soal]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm("Hapus soal ini?")) return;
        const current = loadCustomContent();
        current.soal = current.soal.filter(s => s.id !== btn.dataset.delSoal);
        saveCustomContent(current);
        renderAdminSoalList();
      });
    });
  };

  const adminPanelTugas = document.getElementById("admin-panel-tugas");
  const adminPanelMurid = document.getElementById("admin-panel-murid");
  const adminPanelJadwal = document.getElementById("admin-panel-jadwal");

  const resetTugasForm = () => {
    document.getElementById("form-admin-tugas")?.reset();
    const editEl = document.getElementById("admin-tugas-edit-id");
    if (editEl) editEl.value = "";
    const titleEl = document.getElementById("admin-tugas-form-title");
    if (titleEl) titleEl.textContent = "➕ Tambah Tugas (ADL)";
    const saveEl = document.getElementById("btn-save-admin-tugas");
    if (saveEl) saveEl.textContent = "Simpan Tugas untuk Murid";
    const cancelEl = document.getElementById("btn-cancel-edit-tugas");
    if (cancelEl) cancelEl.style.display = "none";
    const poinEl = document.getElementById("admin-tugas-poin");
    if (poinEl) poinEl.value = "100";
  };

  const renderAdminTugasList = () => {
    const container = document.getElementById("admin-tugas-list");
    if (!container) return;
    const filterVal = document.getElementById("admin-filter-tugas-level")?.value || "all";
    const data = loadCustomContent();
    const list = data.tugas.filter(t => filterVal === "all" || String(t.level) === filterVal);

    if (list.length === 0) {
      container.innerHTML = `<p style="font-size: 12.5px; color: var(--text-muted); text-align: center; padding: 14px 0;">Belum ada tugas yang dibuat untuk filter ini.</p>`;
      return;
    }

    container.innerHTML = list.map(t => `
      <div class="admin-item-row">
        <div class="admin-item-badges">
          <span class="admin-pill">Kelas ${t.level}</span>
          <span class="admin-pill">${getMapelNameById(t.mapelId)}</span>
          <span class="admin-pill">+${t.poin || 100} Poin</span>
        </div>
        <div style="font-weight: 800; font-size: 13.5px; color: var(--text-main);">${t.judul}</div>
        <div style="font-size: 12px; color: var(--text-secondary);">${t.deskripsi}</div>
        <div style="font-size: 11px; color: var(--text-muted);">⏰ Tenggat: ${t.tenggatTeks || "-"}</div>
        <div class="admin-item-actions">
          <button type="button" class="auth-use-btn" data-edit-tugas="${t.id}">Edit</button>
          <button type="button" class="auth-del-btn" data-del-tugas="${t.id}">Hapus</button>
        </div>
      </div>
    `).join("");

    container.querySelectorAll("[data-edit-tugas]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = loadCustomContent().tugas.find(t => t.id === btn.dataset.editTugas);
        if (!target) return;
        document.getElementById("admin-tugas-edit-id").value = target.id;
        document.getElementById("admin-tugas-level").value = String(target.level);
        document.getElementById("admin-tugas-mapel").value = target.mapelId;
        document.getElementById("admin-tugas-judul").value = target.judul;
        document.getElementById("admin-tugas-deskripsi").value = target.deskripsi || "";
        document.getElementById("admin-tugas-tenggat").value = target.tenggatTeks || "";
        document.getElementById("admin-tugas-poin").value = target.poin || 100;
        document.getElementById("admin-tugas-form-title").textContent = "✏️ Edit Tugas (ADL)";
        document.getElementById("btn-save-admin-tugas").textContent = "Perbarui Tugas";
        document.getElementById("btn-cancel-edit-tugas").style.display = "inline-block";
        document.querySelector(".admin-screen-content")?.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll("[data-del-tugas]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm("Hapus tugas ini dari daftar ADL murid?")) return;
        const current = loadCustomContent();
        current.tugas = current.tugas.filter(t => t.id !== btn.dataset.delTugas);
        saveCustomContent(current);
        refreshTasksForActiveUser();
        renderAdminTugasList();
        renderTasks();
        renderDeadlineReminder();
      });
    });
  };

  const renderAdminMuridList = () => {
    const container = document.getElementById("admin-murid-list");
    const countEl = document.getElementById("admin-murid-count");
    if (!container) return;
    const students = loadAccounts().filter(a => a.role !== "guru");
    if (countEl) countEl.textContent = `${students.length} Murid`;

    if (students.length === 0) {
      container.innerHTML = `<p style="font-size: 12.5px; color: var(--text-muted); text-align: center; padding: 14px 0;">Belum ada akun murid terdaftar.</p>`;
      return;
    }

    container.innerHTML = students.map(s => `
      <div class="admin-item-row">
        <div class="admin-item-badges">
          <span class="admin-pill">Kelas ${s.kelas}</span>
          <span class="admin-pill">Level ${getUserLevel(s)}</span>
          <span class="admin-pill">${s.poin || 0} Poin</span>
        </div>
        <div style="font-weight: 800; font-size: 13.5px; color: var(--text-main);">${s.nama}</div>
        <div style="font-size: 12px; color: var(--text-secondary);">${s.detailLain || "-"} • ${s.sekolah || "-"}</div>
        <div style="font-size: 11px; color: var(--text-muted);">NISN: ${s.nisn || "-"} • ${s.email}</div>
        <div class="admin-item-actions">
          <button type="button" class="auth-use-btn" data-edit-murid="${s.id}">Edit Profil</button>
          <button type="button" class="admin-cancel-edit-btn" data-reset-murid="${s.id}">Reset Progres</button>
          <button type="button" class="auth-del-btn" data-del-murid="${s.id}">Hapus</button>
        </div>
      </div>
    `).join("");

    container.querySelectorAll("[data-edit-murid]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = loadAccounts().find(a => a.id === btn.dataset.editMurid);
        if (!target) return;
        document.getElementById("admin-murid-edit-id").value = target.id;
        document.getElementById("admin-murid-nama").value = target.nama || "";
        document.getElementById("admin-murid-level").value = getUserLevel(target);
        document.getElementById("admin-murid-kelas").value = target.kelas || "";
        document.getElementById("admin-murid-tahun").value = target.detailLain || "";
        document.getElementById("admin-murid-sekolah").value = target.sekolah || "";
        document.getElementById("admin-murid-nisn").value = target.nisn || "";
        document.getElementById("admin-murid-hp").value = target.noHp || "";
        document.getElementById("admin-murid-email").value = target.email || "";
        const card = document.getElementById("admin-edit-murid-card");
        if (card) card.style.display = "block";
        document.querySelector(".admin-screen-content")?.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    container.querySelectorAll("[data-reset-murid]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm("Reset semua progres (poin, streak, modul selesai, nilai tugas/kuis) murid ini kembali ke 0?")) return;
        const all = loadAccounts();
        const idx = all.findIndex(a => a.id === btn.dataset.resetMurid);
        if (idx !== -1) {
          all[idx].poin = 0;
          all[idx].targetHarianPersen = 0;
          all[idx].waktuBelajarHariIni = "0j 0m";
          all[idx].streak = createDefaultStreak(false);
          all[idx].streakHari = 0;
          all[idx].completedModules = [];
          all[idx].taskProgress = {};
          all[idx].quizScores = {};
          all[idx].badges = [];
          saveAccounts(all);
          renderAdminMuridList();
          renderAccountsList();
          showAdminFeedback(`Progres ${all[idx].nama} berhasil di-reset ke 0.`, "success");
        }
      });
    });

    container.querySelectorAll("[data-del-murid]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!confirm("Hapus akun murid ini secara permanen?")) return;
        const all = loadAccounts().filter(a => a.id !== btn.dataset.delMurid);
        saveAccounts(all);
        renderAdminMuridList();
        renderAccountsList();
      });
    });
  };

  const renderAdminJadwalList = () => {
    const container = document.getElementById("admin-jadwal-list");
    const titleEl = document.getElementById("admin-jadwal-list-title");
    if (!container) return;
    const lvl = document.getElementById("admin-jadwal-level")?.value || "9";
    const hari = document.getElementById("admin-jadwal-hari")?.value || "Senin";
    if (titleEl) titleEl.textContent = `Jadwal Kelas ${lvl} • Hari ${hari}`;

    const list = getScheduleForLevelDay(lvl, hari);
    if (list.length === 0) {
      container.innerHTML = `<p style="font-size: 12.5px; color: var(--text-muted); text-align: center; padding: 14px 0;">Jadwal kosong untuk Kelas ${lvl} hari ${hari}.</p>`;
      return;
    }

    container.innerHTML = list.map((item, idx) => `
      <div class="admin-item-row">
        <div class="admin-item-top">
          <div>
            <span class="admin-pill">${item.jam}</span>
            <div style="font-weight: 800; font-size: 13.5px; color: var(--text-main); margin-top: 4px;">${item.mapel}</div>
            <div style="font-size: 11.5px; color: var(--text-secondary);">📍 ${item.ruang || "-"} • ${item.guru || "-"}</div>
          </div>
          <button type="button" class="auth-del-btn" data-del-jadwal-idx="${idx}">Hapus</button>
        </div>
      </div>
    `).join("");

    container.querySelectorAll("[data-del-jadwal-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.delJadwalIdx);
        const data = loadCustomContent();
        const key = `${lvl}:${hari}`;
        const currentList = [...getScheduleForLevelDay(lvl, hari)];
        currentList.splice(idx, 1);
        data.jadwal[key] = currentList;
        saveCustomContent(data);
        renderAdminJadwalList();
        renderSchedule();
      });
    });
  };

  const openAdminScreen = (defaultTab = "materi") => {
    if (appState.user.role !== "guru") {
      alert("Akses ditolak: Panel ini khusus untuk Akun Guru. Silakan masuk atau daftar sebagai Guru.");
      return;
    }
    document.querySelectorAll("[data-admintab]").forEach(b => {
      b.classList.toggle("active", b.dataset.admintab === defaultTab);
    });
    if (adminPanelMateri) adminPanelMateri.style.display = defaultTab === "materi" ? "flex" : "none";
    if (adminPanelSoal) adminPanelSoal.style.display = defaultTab === "soal" ? "flex" : "none";
    if (adminPanelTugas) adminPanelTugas.style.display = defaultTab === "tugas" ? "flex" : "none";
    if (adminPanelMurid) adminPanelMurid.style.display = defaultTab === "murid" ? "flex" : "none";
    if (adminPanelJadwal) adminPanelJadwal.style.display = defaultTab === "jadwal" ? "flex" : "none";

    renderAdminMateriList();
    renderAdminSoalList();
    renderAdminTugasList();
    renderAdminMuridList();
    renderAdminJadwalList();
    if (adminScreen) adminScreen.classList.add("active");
  };

  document.querySelectorAll("[data-admintab]").forEach(btn => {
    btn.addEventListener("click", () => openAdminScreen(btn.dataset.admintab));
  });

  document.getElementById("btn-open-admin")?.addEventListener("click", () => {
    sidebar.classList.remove("active");
    openAdminScreen("materi");
  });
  document.getElementById("btn-profile-admin")?.addEventListener("click", () => openAdminScreen("materi"));
  document.getElementById("btn-home-open-admin")?.addEventListener("click", () => openAdminScreen("materi"));
  document.getElementById("btn-admin-back")?.addEventListener("click", () => {
    if (adminScreen) adminScreen.classList.remove("active");
    refreshTasksForActiveUser();
    renderSubjectsGrid();
    renderContinueLearningCard();
    renderTasks();
    renderDeadlineReminder();
    renderSchedule();
  });

  // Form Tugas Guru
  document.getElementById("btn-cancel-edit-tugas")?.addEventListener("click", resetTugasForm);
  document.getElementById("admin-filter-tugas-level")?.addEventListener("change", renderAdminTugasList);
  document.getElementById("form-admin-tugas")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("admin-tugas-edit-id").value;
    const mapelId = document.getElementById("admin-tugas-mapel").value;
    const item = {
      id: editId || `ctugas-${Date.now()}`,
      level: document.getElementById("admin-tugas-level").value,
      mapelId,
      mapel: getMapelNameById(mapelId),
      judul: document.getElementById("admin-tugas-judul").value.trim(),
      deskripsi: document.getElementById("admin-tugas-deskripsi").value.trim(),
      tenggatTeks: document.getElementById("admin-tugas-tenggat").value.trim(),
      deadline: new Date(Date.now() + 7 * 86400000).toISOString(),
      poin: Number(document.getElementById("admin-tugas-poin").value) || 100,
      guru: appState.user.nama
    };
    const data = loadCustomContent();
    if (editId) {
      const idx = data.tugas.findIndex(t => t.id === editId);
      if (idx !== -1) data.tugas[idx] = item;
    } else {
      data.tugas.push(item);
    }
    if (saveCustomContent(data)) {
      resetTugasForm();
      refreshTasksForActiveUser();
      renderAdminTugasList();
      renderTasks();
      renderDeadlineReminder();
      showAdminFeedback(`Tugas "${item.judul}" untuk Kelas ${item.level} berhasil disimpan!`, "success");
    }
  });

  // Form Edit Profil Murid oleh Guru
  document.getElementById("btn-cancel-edit-murid")?.addEventListener("click", () => {
    const card = document.getElementById("admin-edit-murid-card");
    if (card) card.style.display = "none";
  });
  document.getElementById("form-admin-murid")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("admin-murid-edit-id").value;
    const all = loadAccounts();
    const idx = all.findIndex(a => a.id === editId);
    if (idx === -1) return;
    const newLevel = document.getElementById("admin-murid-level").value;
    const newNama = document.getElementById("admin-murid-nama").value.trim();
    all[idx] = {
      ...all[idx],
      nama: newNama,
      level: newLevel,
      kelas: document.getElementById("admin-murid-kelas").value.trim().toUpperCase(),
      detailLain: document.getElementById("admin-murid-tahun").value.trim(),
      sekolah: document.getElementById("admin-murid-sekolah").value.trim(),
      nisn: document.getElementById("admin-murid-nisn").value.trim(),
      noHp: document.getElementById("admin-murid-hp").value.trim(),
      email: document.getElementById("admin-murid-email").value.trim().toLowerCase()
    };
    saveAccounts(all);
    document.getElementById("admin-edit-murid-card").style.display = "none";
    renderAdminMuridList();
    renderAccountsList();
    showAdminFeedback(`Profil murid "${newNama}" berhasil diperbarui!`, "success");
  });

  // Form Jadwal Pelajaran Guru
  document.getElementById("admin-jadwal-level")?.addEventListener("change", renderAdminJadwalList);
  document.getElementById("admin-jadwal-hari")?.addEventListener("change", renderAdminJadwalList);
  document.getElementById("btn-reset-admin-jadwal")?.addEventListener("click", () => {
    const lvl = document.getElementById("admin-jadwal-level").value;
    const hari = document.getElementById("admin-jadwal-hari").value;
    if (!confirm(`Reset jadwal Kelas ${lvl} hari ${hari} ke jadwal default?`)) return;
    const data = loadCustomContent();
    delete data.jadwal[`${lvl}:${hari}`];
    saveCustomContent(data);
    renderAdminJadwalList();
    renderSchedule();
    showAdminFeedback(`Jadwal Kelas ${lvl} hari ${hari} dikembalikan ke default.`, "success");
  });
  document.getElementById("form-admin-jadwal")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const lvl = document.getElementById("admin-jadwal-level").value;
    const hari = document.getElementById("admin-jadwal-hari").value;
    const mulai = document.getElementById("admin-jadwal-mulai").value.replace(":", ".");
    const selesai = document.getElementById("admin-jadwal-selesai").value.replace(":", ".");
    const mapel = document.getElementById("admin-jadwal-mapel").value.trim();
    const guru = document.getElementById("admin-jadwal-guru").value.trim() || appState.user.nama;
    const ruang = document.getElementById("admin-jadwal-ruang").value.trim() || `Ruang Kelas ${lvl}`;

    const data = loadCustomContent();
    const key = `${lvl}:${hari}`;
    const list = [...getScheduleForLevelDay(lvl, hari)];
    list.push({
      id: `cjadwal-${Date.now()}`,
      jam: `${mulai} - ${selesai}`,
      mapel,
      guru,
      ruang,
      icon: "📘"
    });
    list.sort((a, b) => {
      const ra = parseTimeRangeMinutes(a.jam);
      const rb = parseTimeRangeMinutes(b.jam);
      return (ra ? ra.start : 0) - (rb ? rb.start : 0);
    });
    data.jadwal[key] = list;
    if (saveCustomContent(data)) {
      document.getElementById("admin-jadwal-mapel").value = "";
      renderAdminJadwalList();
      renderSchedule();
      showAdminFeedback(`Jadwal "${mapel}" (${mulai} - ${selesai}) ditambahkan!`, "success");
    }
  });

  document.getElementById("admin-materi-image")?.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) compressImageFile(file, setMateriPreview);
  });
  document.getElementById("btn-clear-materi-image")?.addEventListener("click", () => {
    const input = document.getElementById("admin-materi-image");
    if (input) input.value = "";
    setMateriPreview("");
  });

  document.getElementById("admin-soal-image")?.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) compressImageFile(file, setSoalPreview);
  });
  document.getElementById("btn-clear-soal-image")?.addEventListener("click", () => {
    const input = document.getElementById("admin-soal-image");
    if (input) input.value = "";
    setSoalPreview("");
  });

  document.getElementById("btn-cancel-edit-materi")?.addEventListener("click", resetMateriForm);
  document.getElementById("btn-cancel-edit-soal")?.addEventListener("click", resetSoalForm);
  document.getElementById("admin-filter-materi-level")?.addEventListener("change", renderAdminMateriList);
  document.getElementById("admin-filter-soal-level")?.addEventListener("change", renderAdminSoalList);

  document.getElementById("form-admin-materi")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("admin-materi-edit-id").value;
    const item = {
      id: editId || `cmat-${Date.now()}`,
      level: document.getElementById("admin-materi-level").value,
      mapelId: document.getElementById("admin-materi-mapel").value,
      judul: document.getElementById("admin-materi-judul").value.trim(),
      durasi: document.getElementById("admin-materi-durasi").value.trim() || "15 Menit Baca",
      isi: document.getElementById("admin-materi-isi").value.trim(),
      contoh: document.getElementById("admin-materi-contoh").value.trim(),
      gambar: pendingMateriImageData
    };
    const data = loadCustomContent();
    if (editId) {
      const idx = data.materi.findIndex(m => m.id === editId);
      if (idx !== -1) data.materi[idx] = item;
    } else {
      data.materi.push(item);
    }
    if (saveCustomContent(data)) {
      resetMateriForm();
      renderAdminMateriList();
      renderSubjectsGrid();
      renderContinueLearningCard();
      showAdminFeedback(`Materi "${item.judul}" untuk Kelas ${item.level} berhasil disimpan!`, "success");
    }
  });

  document.getElementById("form-admin-soal")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("admin-soal-edit-id").value;
    const item = {
      id: editId || `csoal-${Date.now()}`,
      level: document.getElementById("admin-soal-level").value,
      mapelId: document.getElementById("admin-soal-mapel").value,
      topik: document.getElementById("admin-soal-topik").value.trim(),
      pertanyaan: document.getElementById("admin-soal-pertanyaan").value.trim(),
      gambar: pendingSoalImageData,
      opsi: [
        { label: "A", teks: document.getElementById("admin-soal-a").value.trim() },
        { label: "B", teks: document.getElementById("admin-soal-b").value.trim() },
        { label: "C", teks: document.getElementById("admin-soal-c").value.trim() },
        { label: "D", teks: document.getElementById("admin-soal-d").value.trim() }
      ],
      kunci: document.getElementById("admin-soal-kunci").value,
      pembahasan: document.getElementById("admin-soal-pembahasan").value.trim()
    };
    const data = loadCustomContent();
    if (editId) {
      const idx = data.soal.findIndex(s => s.id === editId);
      if (idx !== -1) data.soal[idx] = item;
    } else {
      data.soal.push(item);
    }
    if (saveCustomContent(data)) {
      resetSoalForm();
      renderAdminSoalList();
      showAdminFeedback(`Soal "${item.topik}" untuk Kelas ${item.level} berhasil disimpan!`, "success");
    }
  });

  // ==========================================================================
  // APPLE-STYLE FLOATING TOAST & UBAH FOTO PROFIL (SQUARE CROP + PERSISTENT)
  // ==========================================================================
  let toastTimer = null;
  const showAppleToast = (message) => {
    const toastEl = document.getElementById("edusmart-toast");
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  };

  const cropSquareAvatarFile = (file, callback) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawDataUrl = ev.target.result;
      const img = new Image();
      img.onload = () => {
        try {
          const size = 256;
          const minSide = Math.min(img.width, img.height);
          const sx = Math.round((img.width - minSide) / 2);
          const sy = Math.round((img.height - minSide) / 2);
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          callback(canvas.toDataURL("image/jpeg", 0.84));
        } catch (err) {
          callback(rawDataUrl);
        }
      };
      img.onerror = () => callback(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const avatarFileInput = document.getElementById("profile-avatar-input");
  const triggerAvatarPicker = () => {
    if (avatarFileInput) avatarFileInput.click();
  };

  document.getElementById("btn-change-avatar")?.addEventListener("click", triggerAvatarPicker);
  document.getElementById("btn-change-avatar-text")?.addEventListener("click", triggerAvatarPicker);
  document.getElementById("profile-avatar-img")?.addEventListener("click", triggerAvatarPicker);

  if (avatarFileInput) {
    avatarFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      cropSquareAvatarFile(file, (croppedDataUrl) => {
        appState.user.avatar = croppedDataUrl;
        syncActiveAccountProgress();
        renderHeader();
        renderAccountsList();
        showAppleToast("✓ Foto profil berhasil diperbarui");
        avatarFileInput.value = "";
      });
    });
  }

  document.getElementById("btn-reset-avatar")?.addEventListener("click", () => {
    appState.user.avatar = makeLocalAvatarSvg(appState.user.nama);
    syncActiveAccountProgress();
    renderHeader();
    renderAccountsList();
    showAppleToast("✓ Foto profil dikembalikan ke default");
  });

  // ==========================================================================
  // MINI-GAMES EDUKASI: KAHOOT SPEED QUIZ + WORDWALL MATCH-UP & 3D MEMORY
  // ==========================================================================
  const mgScreen = document.getElementById("minigames-standalone-screen");
  const mgStage = document.getElementById("minigames-stage");
  const mgHeaderTitle = document.getElementById("minigames-header-title");
  const mgHeaderBadge = document.getElementById("minigames-header-badge");

  let mgTimerInterval = null;
  let mgSelectedSubject = "all";

  const clearMgTimer = () => {
    if (mgTimerInterval) {
      clearInterval(mgTimerInterval);
      mgTimerInterval = null;
    }
  };

  const shuffleArray = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const MINI_GAME_PAIRS = {
    "7": [
      { mapel: "matematika", left: "(-12) + 8 × (-3)", right: "-36" },
      { mapel: "matematika", left: "3x - 5 = 16", right: "x = 7" },
      { mapel: "matematika", left: "3/4 + 2/5", right: "23/20" },
      { mapel: "ipa", left: "Satuan SI Massa", right: "Kilogram (kg)" },
      { mapel: "ipa", left: "Kertas dibakar jadi abu", right: "Perubahan Kimia" },
      { mapel: "ipa", left: "Ilmu klasifikasi makhluk hidup", right: "Taksonomi" },
      { mapel: "bahasa_inggris", left: "To be untuk 'We / They'", right: "are" },
      { mapel: "ips", left: "Letak Astronomis Indonesia", right: "6°LU–11°LS, 95°–141°BT" },
      { mapel: "pai", left: "Arti Asmaul Husna Al-'Alim", right: "Maha Mengetahui" }
    ],
    "8": [
      { mapel: "matematika", left: "Rumus Pythagoras", right: "c² = a² + b²" },
      { mapel: "matematika", left: "Tripel Pythagoras", right: "5, 12, 13" },
      { mapel: "matematika", left: "Gradien y = 3x - 7", right: "m = 3" },
      { mapel: "ipa", left: "Penghasil energi (ATP) sel", right: "Mitokondria" },
      { mapel: "ipa", left: "Rumus Usaha (W)", right: "W = F × s" },
      { mapel: "ipa", left: "Rumus Frekuensi (f)", right: "f = n / t" },
      { mapel: "bahasa_inggris", left: "Verb 2 dari 'go'", right: "went" },
      { mapel: "bahasa_inggris", left: "Superlative dari 'high'", right: "highest" },
      { mapel: "bahasa_indonesia", left: "Bagian awal Teks LHO", right: "Pernyataan Umum" }
    ],
    "9": [
      { mapel: "matematika", left: "2³ × 2⁴ ÷ 2²", right: "2⁵ = 32" },
      { mapel: "matematika", left: "√72 + √50 - √18", right: "8√2" },
      { mapel: "matematika", left: "Akar x² - 5x + 6 = 0", right: "x = 2 atau x = 3" },
      { mapel: "matematika", left: "Volume Tabung", right: "π × r² × t" },
      { mapel: "ipa", left: "Pembelahan sel kelamin", right: "Meiosis" },
      { mapel: "ipa", left: "Rumus Hukum Ohm", right: "V = I × R" },
      { mapel: "bahasa_inggris", left: "Tujuan Procedure Text", right: "Langkah membuat sesuatu" },
      { mapel: "ips", left: "Integrasi ekonomi dunia", right: "Globalisasi" },
      { mapel: "pai", left: "Berserah diri setelah usaha", right: "Tawakal" },
      { mapel: "edusmart_umum", left: "Tim pembuat EduSmart", right: "Gabriel, Ahmad, Faris, Alvarez" },
      { mapel: "edusmart_umum", left: "Metode AI Tutor EduSmart", right: "Metode Sokratik" },
      { mapel: "edusmart_umum", left: "Planet terbesar Tata Surya", right: "Jupiter" },
      { mapel: "edusmart_umum", left: "Gas terbanyak di atmosfer (78%)", right: "Nitrogen" },
      { mapel: "edusmart_umum", left: "Ibu kota Jepang", right: "Tokyo" },
      { mapel: "edusmart_umum", left: "Tanggal Proklamasi RI", right: "17 Agustus 1945" }
    ]
  };

  const getMiniGameQuestions = (level, mapelFilter) => {
    const custom = loadCustomContent();
    let pool = [];

    // 1. Soal buatan guru untuk level ini
    custom.soal.forEach(s => {
      if (String(s.level) === level && (mapelFilter === "all" || s.mapelId === mapelFilter)) {
        pool.push(s);
      }
    });

    // 2. Soal bawaan level
    if (level !== "9" && initialData.levelData && initialData.levelData[level] && initialData.levelData[level].quizzes) {
      const qMap = initialData.levelData[level].quizzes;
      Object.keys(qMap).forEach(mId => {
        if (mapelFilter === "all" || mId === mapelFilter) {
          pool = pool.concat(qMap[mId]);
        }
      });
    } else {
      const k9Keys = {
        matematika: "kuisMatematikaKelas9",
        ipa: "kuisIpaKelas9",
        ips: "kuisIpsKelas9",
        pai: "kuisPaiKelas9",
        seni_budaya: "kuisSeniBudayaKelas9",
        bahasa_arab: "kuisArabKelas9",
        bahasa_inggris: "kuisBingKelas9",
        bahasa_indonesia: "kuisBindoKelas9",
        bahasa_sunda: "kuisSundaKelas9",
        edusmart_umum: "kuisEduSmartUmumKelas9"
      };
      Object.keys(k9Keys).forEach(mId => {
        if (mapelFilter === "all" || mId === mapelFilter) {
          pool = pool.concat(initialData[k9Keys[mId]] || []);
        }
      });
    }

    if (pool.length === 0) {
      pool = initialData.kuisMatematikaKelas9 || [];
    }
    return shuffleArray(pool).slice(0, 6);
  };

  const getMiniGamePairs = (level, mapelFilter, count = 5) => {
    const custom = loadCustomContent();
    let pairs = [];

    // Ambil pasangan dari soal guru juga!
    custom.soal.forEach(s => {
      if (String(s.level) === level && (mapelFilter === "all" || s.mapelId === mapelFilter)) {
        const correctOpt = (s.opsi || []).find(o => o.label === s.kunci);
        if (correctOpt) {
          pairs.push({
            mapel: s.mapelId,
            left: s.pertanyaan.length > 52 ? s.pertanyaan.slice(0, 49) + "..." : s.pertanyaan,
            right: correctOpt.teks
          });
        }
      }
    });

    const base = (MINI_GAME_PAIRS[level] || MINI_GAME_PAIRS["9"]).filter(
      p => mapelFilter === "all" || p.mapel === mapelFilter
    );
    pairs = pairs.concat(base);

    if (pairs.length < count) {
      pairs = pairs.concat(MINI_GAME_PAIRS[level] || MINI_GAME_PAIRS["9"]);
    }
    // Deduplicate by left text
    const seen = new Set();
    const unique = pairs.filter(p => {
      if (seen.has(p.left)) return false;
      seen.add(p.left);
      return true;
    });
    return shuffleArray(unique).slice(0, count);
  };

  const finishMiniGame = (gameTitle, score, detailText) => {
    clearMgTimer();
    const rewardPoints = Math.max(20, Math.round(score / 10));
    appState.user.poin += rewardPoints;
    appState.user.miniGameBest = Math.max(appState.user.miniGameBest || 0, score);
    syncActiveAccountProgress();
    renderHeader();
    triggerStreakActivity(`Mini-Game: ${gameTitle}`);
    showAppleToast(`🎮 +${rewardPoints} Poin dari ${gameTitle}!`);

    mgStage.innerHTML = `
      <div class="quiz-result-card" style="animation: appleFadeUp 0.35s var(--ease-apple);">
        <div class="quiz-result-score-circle" style="background: linear-gradient(135deg, #16A34A, #22C55E); color: #fff;">
          <span class="quiz-result-score-number" style="color: #fff;">${score}</span>
          <span class="quiz-result-score-label" style="color: rgba(255,255,255,0.9);">SKOR GAME</span>
        </div>
        <h3 style="font-size: 19px; font-weight: 800; color: var(--text-main); margin-bottom: 6px;">${gameTitle} Selesai! 🎉</h3>
        <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 16px; line-height: 1.5;">${detailText}</p>
        <div style="background: var(--primary-bg); border-radius: 16px; padding: 12px 16px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center;">
          <span style="font-size: 13px; font-weight: 700; color: var(--primary-dark);">Bonus Poin Akun</span>
          <span style="font-size: 16px; font-weight: 900; color: var(--primary);">+${rewardPoints} Poin ⭐</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          <button type="button" class="auth-submit-btn" id="btn-mg-back-lobby">🎮 Pilih Mini-Game Lain</button>
          <button type="button" class="filter-chip" id="btn-mg-exit-all" style="padding: 12px; font-weight: 700;">🏠 Kembali ke Beranda</button>
        </div>
      </div>
    `;
    document.getElementById("btn-mg-back-lobby")?.addEventListener("click", renderMiniGamesLobby);
    document.getElementById("btn-mg-exit-all")?.addEventListener("click", closeMiniGamesScreen);
  };

  // --- GAME 1: KAHOOT-STYLE SPEED QUIZ ("CEPAT TEPAT") ---
  const startKahootGame = () => {
    clearMgTimer();
    const level = getUserLevel(appState.user);
    const questions = getMiniGameQuestions(level, mgSelectedSubject);
    let idx = 0;
    let score = 0;
    let combo = 0;
    let correctCount = 0;
    const shapes = ["▲", "◆", "●", "■"];
    const colors = ["c-red", "c-blue", "c-amber", "c-green"];

    if (mgHeaderTitle) mgHeaderTitle.textContent = "⚡ Cepat Tepat (Ala Kahoot)";

    const renderStep = () => {
      clearMgTimer();
      if (idx >= questions.length) {
        finishMiniGame(
          "Cepat Tepat",
          score,
          `Kamu menjawab benar ${correctCount} dari ${questions.length} soal Kelas ${getLevelRoman(level)} dengan cepat dan tepat!`
        );
        return;
      }

      const q = questions[idx];
      let timeLeft = 15.0;
      let locked = false;

      mgStage.innerHTML = `
        <div class="mg-hud">
          <span class="mg-hud-pill">📝 ${idx + 1}/${questions.length}</span>
          <span class="mg-hud-pill" style="color: #EA580C;">🔥 Combo x${combo}</span>
          <span class="mg-hud-pill" style="color: var(--primary);">⭐ ${score}</span>
        </div>
        <div class="mg-timer-track"><div class="mg-timer-fill" id="mg-k-timer-fill" style="width: 100%;"></div></div>
        <div class="quiz-question-card" style="animation: appleFadeUp 0.28s var(--ease-apple);">
          <div class="quiz-topic-tag">${q.topik || "Tantangan Cepat"} • <span id="mg-k-sec">15</span>d</div>
          ${q.gambar ? `<img src="${q.gambar}" alt="Gambar Soal" class="quiz-question-image">` : ""}
          <div class="quiz-question-text">${q.pertanyaan}</div>
        </div>
        <div class="mg-kahoot-grid">
          ${q.opsi.map((op, i) => `
            <button type="button" class="mg-kahoot-btn ${colors[i % 4]}" data-label="${op.label}">
              <span class="mg-kahoot-shape">${shapes[i % 4]}</span>
              <span>${op.teks}</span>
            </button>
          `).join("")}
        </div>
        <div id="mg-k-feedback"></div>
      `;

      const fillEl = document.getElementById("mg-k-timer-fill");
      const secEl = document.getElementById("mg-k-sec");
      const fbEl = document.getElementById("mg-k-feedback");

      const handleAnswer = (selectedLabel) => {
        if (locked) return;
        locked = true;
        clearMgTimer();
        const isCorrect = selectedLabel === q.kunci;

        mgStage.querySelectorAll(".mg-kahoot-btn").forEach(btn => {
          btn.disabled = true;
          if (btn.dataset.label === q.kunci) {
            btn.classList.add("correct-pop");
          } else {
            btn.classList.add("dimmed");
          }
        });

        if (isCorrect) {
          correctCount++;
          combo++;
          const speedBonus = Math.round(timeLeft * 10);
          const mult = combo >= 3 ? 2 : combo === 2 ? 1.5 : 1;
          const gained = Math.round((100 + speedBonus) * mult);
          score += gained;
          fbEl.innerHTML = `<div class="auth-feedback success" style="margin: 0;">🎉 Benar! +${gained} Skor (Bonus Kecepatan &amp; Combo x${combo})</div>`;
        } else {
          combo = 0;
          fbEl.innerHTML = `<div class="auth-feedback error" style="margin: 0;">${selectedLabel ? "✕ Kurang tepat!" : "⏰ Waktu habis!"} Jawaban benar: <strong>${q.kunci}</strong>. ${q.pembahasan || ""}</div>`;
        }

        setTimeout(() => {
          idx++;
          renderStep();
        }, 1650);
      };

      mgStage.querySelectorAll(".mg-kahoot-btn").forEach(btn => {
        btn.addEventListener("click", () => handleAnswer(btn.dataset.label));
      });

      mgTimerInterval = setInterval(() => {
        timeLeft = Math.max(0, timeLeft - 0.2);
        const pct = (timeLeft / 15) * 100;
        if (fillEl) {
          fillEl.style.width = `${pct}%`;
          fillEl.style.backgroundColor = timeLeft <= 5 ? "#EF4444" : timeLeft <= 9 ? "#F59E0B" : "#16A34A";
        }
        if (secEl) secEl.textContent = Math.ceil(timeLeft);
        if (timeLeft <= 0) handleAnswer(null);
      }, 200);
    };

    renderStep();
  };

  // --- GAME 2: WORDWALL-STYLE MATCH-UP ("COCOKKAN KARTU") ---
  const startMatchUpGame = () => {
    clearMgTimer();
    const level = getUserLevel(appState.user);
    const pairs = getMiniGamePairs(level, mgSelectedSubject, 5);
    const leftCards = shuffleArray(pairs.map((p, i) => ({ id: i, text: p.left })));
    const rightCards = shuffleArray(pairs.map((p, i) => ({ id: i, text: p.right })));

    let selectedLeft = null;
    let selectedRight = null;
    let matchedIds = new Set();
    let score = 0;
    let mistakes = 0;
    let elapsedSec = 0;

    if (mgHeaderTitle) mgHeaderTitle.textContent = "🧩 Cocokkan Kartu (Ala Wordwall)";

    mgStage.innerHTML = `
      <div class="mg-hud">
        <span class="mg-hud-pill" id="mg-m-progress">🧩 0/${pairs.length}</span>
        <span class="mg-hud-pill" id="mg-m-time">⏱️ 0d</span>
        <span class="mg-hud-pill" style="color: var(--primary);" id="mg-m-score">⭐ 0</span>
      </div>
      <div style="font-size: 12.5px; color: var(--text-secondary); text-align: center;">
        Ketuk 1 kartu di <strong>kiri</strong> lalu ketuk pasangannya di <strong>kanan</strong>!
      </div>
      <div class="mg-match-board">
        <div class="mg-match-col" id="mg-col-left">
          ${leftCards.map(c => `<button type="button" class="mg-match-card" data-side="left" data-id="${c.id}">${c.text}</button>`).join("")}
        </div>
        <div class="mg-match-col" id="mg-col-right">
          ${rightCards.map(c => `<button type="button" class="mg-match-card" data-side="right" data-id="${c.id}">${c.text}</button>`).join("")}
        </div>
      </div>
    `;

    mgTimerInterval = setInterval(() => {
      elapsedSec++;
      const tEl = document.getElementById("mg-m-time");
      if (tEl) tEl.textContent = `⏱️ ${elapsedSec}d`;
    }, 1000);

    const checkMatch = () => {
      if (selectedLeft === null || selectedRight === null) return;
      const lBtn = mgStage.querySelector(`[data-side="left"][data-id="${selectedLeft}"]`);
      const rBtn = mgStage.querySelector(`[data-side="right"][data-id="${selectedRight}"]`);

      if (selectedLeft === selectedRight) {
        matchedIds.add(selectedLeft);
        lBtn.classList.remove("selected");
        rBtn.classList.remove("selected");
        lBtn.classList.add("matched");
        rBtn.classList.add("matched");
        score += 120;
        document.getElementById("mg-m-progress").textContent = `🧩 ${matchedIds.size}/${pairs.length}`;
        document.getElementById("mg-m-score").textContent = `⭐ ${score}`;
        selectedLeft = null;
        selectedRight = null;

        if (matchedIds.size === pairs.length) {
          const timeBonus = Math.max(0, 150 - elapsedSec * 2);
          setTimeout(() => {
            finishMiniGame(
              "Cocokkan Kartu",
              score + timeBonus,
              `Semua ${pairs.length} pasangan cocok dalam ${elapsedSec} detik (${mistakes} kesalahan)!`
            );
          }, 420);
        }
      } else {
        mistakes++;
        score = Math.max(0, score - 20);
        document.getElementById("mg-m-score").textContent = `⭐ ${score}`;
        lBtn.classList.add("wrong");
        rBtn.classList.add("wrong");
        setTimeout(() => {
          lBtn.classList.remove("selected", "wrong");
          rBtn.classList.remove("selected", "wrong");
          selectedLeft = null;
          selectedRight = null;
        }, 420);
      }
    };

    mgStage.querySelectorAll(".mg-match-card").forEach(btn => {
      btn.addEventListener("click", () => {
        const side = btn.dataset.side;
        const id = Number(btn.dataset.id);
        if (matchedIds.has(id)) return;

        mgStage.querySelectorAll(`[data-side="${side}"]`).forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        if (side === "left") selectedLeft = id;
        else selectedRight = id;
        checkMatch();
      });
    });
  };

  // --- GAME 3: WORDWALL-STYLE 3D FLIP MEMORY CARDS ("MEMORI KARTU") ---
  const startMemoryGame = () => {
    clearMgTimer();
    const level = getUserLevel(appState.user);
    const pairs = getMiniGamePairs(level, mgSelectedSubject, 6);
    const deck = shuffleArray([
      ...pairs.map((p, i) => ({ pairId: i, text: p.left, uid: `l-${i}` })),
      ...pairs.map((p, i) => ({ pairId: i, text: p.right, uid: `r-${i}` }))
    ]);

    let flipped = [];
    let matchedCount = 0;
    let moves = 0;
    let lockBoard = false;

    if (mgHeaderTitle) mgHeaderTitle.textContent = "🃏 Memori Kartu 3D (Ala Wordwall)";

    mgStage.innerHTML = `
      <div class="mg-hud">
        <span class="mg-hud-pill" id="mg-mem-pairs">🃏 0/${pairs.length}</span>
        <span class="mg-hud-pill" id="mg-mem-moves">👆 0 Langkah</span>
      </div>
      <div style="font-size: 12.5px; color: var(--text-secondary); text-align: center;">
        Balik 2 kartu untuk menemukan pasangan <strong>konsep &amp; jawabannya</strong>!
      </div>
      <div class="mg-memory-grid">
        ${deck.map(card => `
          <div class="mg-mem-card" data-uid="${card.uid}" data-pair="${card.pairId}">
            <div class="mg-mem-inner">
              <div class="mg-mem-face mg-mem-front">?</div>
              <div class="mg-mem-face mg-mem-back">${card.text}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    mgStage.querySelectorAll(".mg-mem-card").forEach(cardEl => {
      cardEl.addEventListener("click", () => {
        if (lockBoard || cardEl.classList.contains("flipped") || cardEl.classList.contains("matched")) return;
        cardEl.classList.add("flipped");
        flipped.push(cardEl);

        if (flipped.length === 2) {
          moves++;
          document.getElementById("mg-mem-moves").textContent = `👆 ${moves} Langkah`;
          const [first, second] = flipped;
          if (first.dataset.pair === second.dataset.pair) {
            first.classList.add("matched");
            second.classList.add("matched");
            matchedCount++;
            document.getElementById("mg-mem-pairs").textContent = `🃏 ${matchedCount}/${pairs.length}`;
            flipped = [];
            if (matchedCount === pairs.length) {
              const finalScore = Math.max(200, 900 - moves * 25);
              setTimeout(() => {
                finishMiniGame(
                  "Memori Kartu 3D",
                  finalScore,
                  `Berhasil mencocokkan semua ${pairs.length} pasangan materi dalam ${moves} langkah!`
                );
              }, 500);
            }
          } else {
            lockBoard = true;
            setTimeout(() => {
              first.classList.remove("flipped");
              second.classList.remove("flipped");
              flipped = [];
              lockBoard = false;
            }, 850);
          }
        }
      });
    });
  };

  // --- LOBBY MINI-GAMES ---
  const renderMiniGamesLobby = () => {
    clearMgTimer();
    const level = getUserLevel(appState.user);
    if (mgHeaderTitle) mgHeaderTitle.textContent = "Arena Mini-Games Belajar";
    if (mgHeaderBadge) mgHeaderBadge.textContent = `Mini-Games • Kelas ${getLevelRoman(level)}`;

    mgStage.innerHTML = `
      <div class="mg-hero-card">
        <div>
          <div style="font-size: 11px; font-weight: 800; opacity: 0.9; text-transform: uppercase; letter-spacing: 0.5px;">Belajar Sambil Bermain</div>
          <h3 style="font-size: 18px; font-weight: 800; margin: 4px 0;">Pilih Mini-Game Favoritmu!</h3>
          <p style="font-size: 12px; opacity: 0.92; line-height: 1.4;">Materi otomatis menyesuaikan Kelas ${getLevelRoman(level)} &amp; soal dari gurumu.</p>
        </div>
        <div class="mg-hero-score">
          <div style="font-size: 10px; font-weight: 700; opacity: 0.85;">SKOR TERBAIK</div>
          <div style="font-size: 20px; font-weight: 900;">${appState.user.miniGameBest || 0}</div>
        </div>
      </div>

      <div class="admin-card" style="padding: 12px 14px;">
        <div class="auth-field">
          <label for="mg-subject-select">Filter Mata Pelajaran</label>
          <select id="mg-subject-select" class="auth-input">
            <option value="all" ${mgSelectedSubject === "all" ? "selected" : ""}>✨ Campuran Semua Mapel</option>
            ${level === "9" ? `<option value="edusmart_umum" ${mgSelectedSubject === "edusmart_umum" ? "selected" : ""}>🌟 EduSmart, Pembuat &amp; Pengetahuan Umum (Kls 9)</option>` : ""}
            <option value="matematika" ${mgSelectedSubject === "matematika" ? "selected" : ""}>📐 Matematika</option>
            <option value="ipa" ${mgSelectedSubject === "ipa" ? "selected" : ""}>🔬 IPA</option>
            <option value="bahasa_inggris" ${mgSelectedSubject === "bahasa_inggris" ? "selected" : ""}>🌏 Bahasa Inggris</option>
            <option value="ips" ${mgSelectedSubject === "ips" ? "selected" : ""}>🌍 IPS</option>
            <option value="pai" ${mgSelectedSubject === "pai" ? "selected" : ""}>🕌 PAI</option>
            <option value="bahasa_indonesia" ${mgSelectedSubject === "bahasa_indonesia" ? "selected" : ""}>📚 Bahasa Indonesia</option>
          </select>
        </div>
      </div>

      <div class="mg-mode-grid">
        <div class="mg-mode-card" id="btn-play-kahoot">
          <div class="mg-mode-icon" style="background: linear-gradient(135deg, #EF4444, #F59E0B);">⚡</div>
          <div>
            <span class="mg-mode-tag" style="background: #FEF3C7; color: #B45309;">Ala Kahoot!</span>
            <div style="font-weight: 800; font-size: 15px; color: var(--text-main);">Cepat Tepat</div>
            <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px; line-height: 1.4;">Jawab soal dalam 15 detik dengan 4 tombol warna &amp; kumpulkan bonus combo!</p>
          </div>
        </div>

        <div class="mg-mode-card" id="btn-play-matchup">
          <div class="mg-mode-icon" style="background: linear-gradient(135deg, #16A34A, #0D9488);">🧩</div>
          <div>
            <span class="mg-mode-tag" style="background: var(--primary-bg); color: var(--primary);">Ala Wordwall</span>
            <div style="font-weight: 800; font-size: 15px; color: var(--text-main);">Cocokkan Kartu</div>
            <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px; line-height: 1.4;">Hubungkan konsep, rumus, dan jawaban yang saling berpasangan secepat mungkin.</p>
          </div>
        </div>

        <div class="mg-mode-card" id="btn-play-memory">
          <div class="mg-mode-icon" style="background: linear-gradient(135deg, #2563EB, #7C3AED);">🃏</div>
          <div>
            <span class="mg-mode-tag" style="background: #EEF2FF; color: #4338CA;">Ala Wordwall</span>
            <div style="font-weight: 800; font-size: 15px; color: var(--text-main);">Memori Kartu 3D</div>
            <p style="font-size: 12px; color: var(--text-secondary); margin-top: 2px; line-height: 1.4;">Balik kartu 3D dan temukan pasangan materi &amp; jawaban dengan langkah minimal.</p>
          </div>
        </div>
      </div>
    `;

    document.getElementById("mg-subject-select")?.addEventListener("change", (e) => {
      mgSelectedSubject = e.target.value;
    });
    document.getElementById("btn-play-kahoot")?.addEventListener("click", startKahootGame);
    document.getElementById("btn-play-matchup")?.addEventListener("click", startMatchUpGame);
    document.getElementById("btn-play-memory")?.addEventListener("click", startMemoryGame);
  };

  const openMiniGamesScreen = () => {
    renderMiniGamesLobby();
    if (mgScreen) mgScreen.classList.add("active");
  };

  const closeMiniGamesScreen = () => {
    clearMgTimer();
    if (mgScreen) mgScreen.classList.remove("active");
  };

  document.getElementById("quick-action-games")?.addEventListener("click", openMiniGamesScreen);
  document.getElementById("btn-open-games")?.addEventListener("click", () => {
    sidebar.classList.remove("active");
    openMiniGamesScreen();
  });
  document.getElementById("btn-minigames-back")?.addEventListener("click", closeMiniGamesScreen);
  document.getElementById("btn-minigames-home")?.addEventListener("click", renderMiniGamesLobby);

  // Initial Boot
  renderHeader();
  renderContinueLearningCard();
  renderQuote();
  renderSubjectsGrid();
  renderSchedule();
  renderTasks();
  renderDeadlineReminder();
  renderBadges();
  renderNotifications();
  renderWeeklyStreakWidget();

  // Kontrol Skala & Ukuran Tampilan Smartphone (100%, 88%, 78%)
  const phoneFrame = document.getElementById("smartphone-frame");
  document.querySelectorAll(".scale-toggle-btn[data-scale]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".scale-toggle-btn[data-scale]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const scale = btn.dataset.scale;
      if (phoneFrame) {
        phoneFrame.style.transform = `scale(${scale})`;
        if (scale === "1") {
          phoneFrame.style.marginBottom = "0px";
        } else if (scale === "0.88") {
          phoneFrame.style.marginBottom = "-95px";
        } else if (scale === "0.78") {
          phoneFrame.style.marginBottom = "-175px";
        }
      }
    });
  });

  // Tombol Layar Penuh (Fullscreen Toggle)
  const fullBtn = document.getElementById("btn-toggle-fullscreen");
  if (fullBtn) {
    fullBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
        fullBtn.textContent = "✕ Exit";
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
        fullBtn.textContent = "⛶ Full";
      }
    });
  }

  // Interaksi Dynamic Island Khas Smartphone
  const dynamicIsland = document.getElementById("dynamic-island");
  if (dynamicIsland) {
    dynamicIsland.addEventListener("click", () => {
      dynamicIsland.style.width = "175px";
      dynamicIsland.innerHTML = `<span style="color: #fff; font-size: 10.5px; font-weight: 700; white-space: nowrap; padding: 0 4px;">⚡ Belajar Aktif</span><div class="dynamic-island-camera"></div>`;
      setTimeout(() => {
        dynamicIsland.style.width = "110px";
        dynamicIsland.innerHTML = `<div class="dynamic-island-sensor"></div><div class="dynamic-island-camera"></div>`;
      }, 2500);
    });
  }
});
