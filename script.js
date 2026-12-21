const QUIZ_QUESTIONS = [
  {
    q: "Menurut Kusmana & Hikmat (2015), tiga tingkatan yang tercakup dalam keanekaragaman flora adalah...",
    options: [
      "Keanekaragaman warna, bau, dan ukuran daun",
      "Keanekaragaman jenis, genetik, dan habitat/ekosistem",
      "Keanekaragaman tumbuhan hias, gulma, dan lumut",
      "Keanekaragaman daratan, lautan, dan atmosfer",
    ],
    answer: 1,
    explain:
      "Keanekaragaman flora mencakup keragaman jenis (spesies), variasi genetik di dalam jenis, dan keragaman habitat/ekosistem tempat tumbuhan tersebut hidup (Kusmana & Hikmat, 2015).",
  },
  {
    q: "Mengapa Rafflesia arnoldii disebut tumbuhan holoparasit?",
    options: [
      "Karena hanya tumbuh di perairan tawar dan rawa",
      "Karena menghasilkan oksigen dua kali lebih banyak saat siang hari",
      "Karena tidak memiliki daun dan klorofil sehingga mengambil nutrisi dari inang Tetrastigma spp.",
      "Karena memiliki umbi akar sebagai cadangan makanan utama",
    ],
    answer: 2,
    explain:
      "Rafflesia arnoldii hidup sebagai endoparasit/holoparasit tanpa daun maupun klorofil sehingga tidak berfotosintesis dan sepenuhnya bergantung pada liana inang Tetrastigma spp. (Asiandu, 2021).",
  },
  {
    q: "Manakah ciri khas tumbuhan berbunga kelas Liliopsida (monokotil)?",
    options: [
      "Akar tunggang bercabang dan tulang daun menyirip atau menjari",
      "Dua keping biji dengan ruas batang tidak jelas",
      "Akar serabut, tulang daun sejajar/melengkung, serta koleoriza dan koleoptil",
      "Selalu berhabitus pohon berkayu besar",
    ],
    answer: 2,
    explain:
      "Kelas Liliopsida (monokotil) memiliki akar serabut, ruas batang umumnya jelas, tulang daun sejajar/melengkung, serta pelindung lembaga berupa koleoriza dan koleoptil (Ningati & Hanik, 2025).",
  },
  {
    q: "Apa yang dimaksud dengan fenomena plant blindness yang dibahas oleh Gulo dkk. (2026)?",
    options: [
      "Penyakit daun menguning akibat kekurangan cahaya matahari",
      "Kecenderungan manusia kurang memperhatikan keberadaan dan pentingnya tumbuhan dibanding hewan",
      "Ketidakmampuan tumbuhan hidup di tanah masam",
      "Kerusakan hutan akibat penebangan liar dan kebakaran",
    ],
    answer: 1,
    explain:
      "Plant blindness menggambarkan rendahnya perhatian terhadap tumbuhan dibanding hewan; pengamatan langsung di lingkungan sekitar dapat menumbuhkan plant awareness (Gulo dkk., 2026).",
  },
  {
    q: "Wilayah biogeografi Indonesia manakah yang memiliki kekayaan spesies dan tingkat endemisme tumbuhan tertinggi menurut Kusmana & Hikmat (2015)?",
    options: [
      "Jawa (630 spesies, 5% endemik)",
      "Sulawesi (520 spesies, 7% endemik)",
      "Sunda Kecil (150 spesies, 3% endemik)",
      "Irian Jaya / Papua (1.030 spesies, 55% endemik)",
    ],
    answer: 3,
    explain:
      "Berdasarkan Tabel 1 Kusmana & Hikmat (2015), Papua (Irian Jaya) menempati peringkat tertinggi dengan 1.030 spesies dan 55% endemik, diikuti Kalimantan (900 spesies, 33% endemik).",
  },
  {
    q: "Keberadaan famili pohon apakah yang menjadi indikator kondisi hutan tropis Kalimantan masih tergolong baik karena sensitif terhadap gangguan manusia?",
    options: [
      "Dipterocarpaceae",
      "Cyperaceae",
      "Amaranthaceae",
      "Balsaminaceae",
    ],
    answer: 0,
    explain:
      "Dipterocarpaceae merupakan penyusun utama kanopi hutan Kalimantan dan dikenal sensitif terhadap perubahan lingkungan serta gangguan manusia sehingga menjadi indikator hutan sehat (Juliyanti dkk., 2025).",
  },
  {
    q: "Contoh flora endemik Taman Nasional Kelimutu (zona Wallacea, Pulau Flores) yang disebutkan oleh Wao & Rendo (2026) adalah...",
    options: [
      "Eusideroxylon zwageri dan Gonystylus bancanus",
      "Begonia kelimutuensis dan Rhododendron renschianum",
      "Canna indica dan Aloe vera",
      "Rafflesia arnoldii dan Tetrastigma curtisii",
    ],
    answer: 1,
    explain:
      "Taman Nasional Kelimutu di Kabupaten Ende menyimpan flora endemik Begonia kelimutuensis dan Rhododendron renschianum (Wao & Rendo, 2026).",
  },
  {
    q: "Manakah yang termasuk contoh strategi konservasi ex-situ bagi flora?",
    options: [
      "Melindungi hutan di dalam Taman Nasional Kerinci Seblat",
      "Menetapkan zona inti dan zona rimba di dalam hutan asli",
      "Kebun raya, bank plasma nutfah, kultur jaringan, dan arboretum",
      "Membiarkan seluruh kawasan hutan terbuka tanpa perlindungan hukum",
    ],
    answer: 2,
    explain:
      "Konservasi ex-situ melindungi keanekaragaman hayati di luar habitat aslinya, misalnya melalui kebun raya, bank plasma nutfah, kultur jaringan, dan arboretum (Asiandu, 2021; Juliyanti dkk., 2025).",
  },
];

// ==========================================
// 1. Kuis Interaktif Materi Flora
// ==========================================
const quizBox = document.getElementById("quizBox");
let qIndex = 0;
let score = 0;
let selectedOption = null;
let answered = false;
let finished = false;

function renderQuiz() {
  if (finished) {
    const percent = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    let message = "Bagus sekali! Kamu memahami materi jurnal dengan sangat baik.";
    if (percent < 50) {
      message = "Yuk baca ulang ringkasan materi di atas lalu coba lagi.";
    } else if (percent < 80) {
      message = "Cukup baik! Sedikit lagi semua konsep flora bisa kamu kuasai.";
    }

    quizBox.innerHTML = `
      <span class="cat-pill">Kuis Selesai</span>
      <h3>Skor kamu: ${score} dari ${QUIZ_QUESTIONS.length} (${percent}%)</h3>
      <p>${message}</p>
      <div class="quiz-actions">
        <button type="button" class="wp-btn wp-btn-primary" id="retryQuiz">Ulangi Kuis</button>
        <a href="#daftar-pustaka" class="wp-btn wp-btn-secondary">Lihat Daftar Pustaka</a>
      </div>
    `;

    document.getElementById("retryQuiz").addEventListener("click", () => {
      qIndex = 0;
      score = 0;
      selectedOption = null;
      answered = false;
      finished = false;
      renderQuiz();
    });
    return;
  }

  const current = QUIZ_QUESTIONS[qIndex];
  const isCorrect = answered && selectedOption === current.answer;

  quizBox.innerHTML = `
    <div class="quiz-header">
      <span class="cat-pill">Soal ${qIndex + 1} / ${QUIZ_QUESTIONS.length}</span>
      <span class="quiz-score-pill">Skor sementara: ${score}</span>
    </div>
    <h3>${current.q}</h3>
    <div class="quiz-options">
      ${current.options
        .map((opt, idx) => {
          const classes = ["quiz-option"];
          if (answered) {
            if (idx === current.answer) classes.push("correct");
            else if (idx === selectedOption) classes.push("wrong");
          } else if (selectedOption === idx) {
            classes.push("selected");
          }
          return `
            <button type="button" class="${classes.join(" ")}" data-idx="${idx}" ${answered ? "disabled" : ""}>
              ${opt}
            </button>
          `;
        })
        .join("")}
    </div>
    <div class="quiz-actions">
      ${
        answered
          ? `<button type="button" class="wp-btn wp-btn-primary" id="nextQuestion">${
              qIndex === QUIZ_QUESTIONS.length - 1 ? "Lihat Hasil" : "Soal Berikutnya"
            }</button>`
          : `<button type="button" class="wp-btn wp-btn-primary" id="submitAnswer" ${
              selectedOption === null ? "disabled" : ""
            }>Cek Jawaban</button>`
      }
    </div>
    ${
      answered
        ? `<div class="quiz-result ${isCorrect ? "" : "wrong"}">
            <strong>${isCorrect ? "Benar!" : "Kurang tepat."}</strong> ${current.explain}
          </div>`
        : ""
    }
  `;

  if (!answered) {
    quizBox.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedOption = Number(btn.dataset.idx);
        renderQuiz();
      });
    });

    const submitBtn = document.getElementById("submitAnswer");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        if (selectedOption === null) return;
        answered = true;
        if (selectedOption === current.answer) {
          score += 1;
        }
        renderQuiz();
      });
    }
  } else {
    const nextBtn = document.getElementById("nextQuestion");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        selectedOption = null;
        answered = false;
        if (qIndex + 1 < QUIZ_QUESTIONS.length) {
          qIndex += 1;
        } else {
          finished = true;
        }
        renderQuiz();
      });
    }
  }
}

// ==========================================
// 2. Filter Kategori & Pencarian (ala WordPress)
// ==========================================
const filterableSections = Array.from(document.querySelectorAll(".filterable-section"));
const catButtons = Array.from(document.querySelectorAll(".cat-filter-btn"));
const tagButtons = Array.from(document.querySelectorAll(".wp-tag"));
const headerSearchForm = document.getElementById("headerSearchForm");
const headerSearchInput = document.getElementById("headerSearchInput");
const sidebarSearchForm = document.getElementById("sidebarSearchForm");
const sidebarSearchInput = document.getElementById("sidebarSearchInput");
const filterStatus = document.getElementById("filterStatus");
const filterStatusText = document.getElementById("filterStatusText");
const clearFilterBtn = document.getElementById("clearFilterBtn");
const emptySearchMsg = document.getElementById("emptySearchMsg");
const emptyResetBtn = document.getElementById("emptyResetBtn");

let activeCategory = "all";
let searchQuery = "";

const CATEGORY_LABELS = {
  all: "Semua Materi",
  pengertian: "Pengertian & Peran",
  klasifikasi: "Jenis & Klasifikasi",
  persebaran: "Persebaran Indonesia",
  konservasi: "Konservasi & Ancaman",
  kuis: "Kuis Interaktif",
  pustaka: "Daftar Pustaka",
};

function applyFilters(shouldScroll = false) {
  const q = searchQuery.trim().toLowerCase();
  let visibleCount = 0;

  filterableSections.forEach((section) => {
    const cat = section.dataset.category;
    const catMatch = activeCategory === "all" || cat === activeCategory;
    const textMatch = !q || section.textContent.toLowerCase().includes(q);
    const show = catMatch && textMatch;

    section.classList.toggle("is-hidden", !show);
    if (show) visibleCount += 1;
  });

  catButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === activeCategory);
  });

  const isFiltering = activeCategory !== "all" || q.length > 0;
  filterStatus.hidden = !isFiltering;
  if (isFiltering) {
    const parts = [];
    if (activeCategory !== "all") parts.push(`Kategori: ${CATEGORY_LABELS[activeCategory] || activeCategory}`);
    if (q) parts.push(`Pencarian: "${searchQuery.trim()}"`);
    filterStatusText.textContent = `${parts.join(" • ")} (${visibleCount} bagian)`;
  }

  emptySearchMsg.hidden = visibleCount > 0;

  if (shouldScroll && visibleCount > 0) {
    const firstVisible = filterableSections.find((s) => !s.classList.contains("is-hidden"));
    if (firstVisible) {
      firstVisible.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

function resetFilters() {
  activeCategory = "all";
  searchQuery = "";
  headerSearchInput.value = "";
  sidebarSearchInput.value = "";
  applyFilters(false);
}

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.filter;
    applyFilters(true);
  });
});

document.querySelectorAll(".cat-pill[data-filter]").forEach((pill) => {
  pill.addEventListener("click", (e) => {
    e.preventDefault();
    activeCategory = pill.dataset.filter;
    applyFilters(true);
  });
});

tagButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const term = btn.dataset.search || btn.textContent.trim();
    activeCategory = "all";
    searchQuery = term;
    headerSearchInput.value = term;
    sidebarSearchInput.value = term;
    applyFilters(true);
  });
});

headerSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  activeCategory = "all";
  searchQuery = headerSearchInput.value;
  sidebarSearchInput.value = searchQuery;
  applyFilters(true);
});

sidebarSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  activeCategory = "all";
  searchQuery = sidebarSearchInput.value;
  headerSearchInput.value = searchQuery;
  applyFilters(true);
});

clearFilterBtn.addEventListener("click", resetFilters);
emptyResetBtn.addEventListener("click", resetFilters);

// ==========================================
// 3. Komentar Blog (simpan di localStorage)
// ==========================================
const COMMENTS_KEY = "khflora_wp_comments_v1";
const commentForm = document.getElementById("commentForm");
const commentAuthor = document.getElementById("commentAuthor");
const commentBody = document.getElementById("commentBody");
const commentList = document.getElementById("commentList");
const commentCount = document.getElementById("commentCount");

function loadComments() {
  try {
    const raw = localStorage.getItem(COMMENTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveComments(list) {
  try {
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(list));
  } catch {
    // Abaikan jika penyimpanan browser diblokir
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderComments() {
  const list = loadComments();
  commentCount.textContent = String(list.length);

  if (list.length === 0) {
    commentList.innerHTML = `<p class="comment-empty">Belum ada komentar. Jadilah yang pertama berbagi tanggapan!</p>`;
    return;
  }

  commentList.innerHTML = list
    .map(
      (c) => `
      <div class="comment-item">
        <div class="comment-meta">
          <strong>${escapeHtml(c.author)}</strong>
          <span>${escapeHtml(c.date)}</span>
        </div>
        <p>${escapeHtml(c.body)}</p>
      </div>
    `
    )
    .join("");
}

commentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const author = commentAuthor.value.trim();
  const body = commentBody.value.trim();
  if (!author || !body) return;

  const list = loadComments();
  const now = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  list.unshift({ author, body, date: now });
  saveComments(list);
  commentAuthor.value = "";
  commentBody.value = "";
  renderComments();
});

// ==========================================
// 4. Navigasi Mobile & Scroll Spy Aktif
// ==========================================
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const navAnchors = Array.from(navLinks.querySelectorAll("a"));

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navAnchors.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navAnchors.forEach((a) => a.classList.remove("active"));
    link.classList.add("active");
  });
});

// Tanggal topbar dinamis
const topbarDate = document.getElementById("topbarDate");
if (topbarDate) {
  topbarDate.textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

renderQuiz();
renderComments();
