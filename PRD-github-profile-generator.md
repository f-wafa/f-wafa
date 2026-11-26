# PRD: GitHub Profile README Generator — @f-wafa

> **Untuk agent:** Anda sedang diberikan PRD ini untuk membangun sebuah sistem
> **GitHub Profile README Generator** yang serupa dengan repo `WenyuChiou/WenyuChiou`,
> **disederhanakan, dimodifikasi, dan disesuaikan** untuk penggunaan pada profil GitHub
> pemiliknya sendiri, yaitu **Faiz Syaiful Wafa (@f-wafa)**.
>
> Output akhir yang diharapkan: repo `f-wafa/f-wafa` berisi alat generator + konten + data +
> figures + test + workflow, sehingga `README.md` di repo tersebut **dihasilkan otomatis**
> dari konten dan angka, dengan **style dan copywriting** yang sesuai dengan website pemiliknya
> di **https://f-wafa.vercel.app** (repo: `f-wafa/portfolio`).

---
## Instruksi Eksekusi Bertahap (4 Bagian) — WAJIB DIIKUTI AGENT

Jangan kerjakan seluruh fase sekaligus dalam satu putaran besar jika berisiko memotong output atau melewatkan aturan. Kerjakan **satu bagian per langkah** dan verifikasi sebelum lanjut ke bagian berikutnya.

### Bagian 1: Persiapan & Kontrak Data (`profile-content.mjs` & `profile-data.json`)
- Pastikan repo/working directory adalah `f-wafa/f-wafa` (`https://github.com/f-wafa/f-wafa.git`)[span_2](start_span)[span_2](end_span).
- Baca struktur & pola utama repo referensi `WenyuChiou/WenyuChiou` (`scripts/build-profile.mjs`, `scripts/profile-content.mjs`, `scripts/profile-data.json`, `scripts/profile-figures.mjs`, `scripts/test-profile.mjs`)[span_3](start_span)[span_3](end_span).
- Buat `scripts/profile-content.mjs` (`export default content`) berisi seluruh konten sesuai §4 dan §6: hero (`# Hi there! 👋 I'm Faiz`, `*Fullstack Developer in training & Tech Enthusiast*`), 6 badge sosial (`Buy Me A Coffee`, `LinkedIn`, `Gmail`, `Instagram`, `TikTok`, `YouTube` dengan URL persis di §4.2), `## 🌿 About Me:` (3 baris wajib + narasi seperti *"Most of what I know came from repetition: build, break, fix, understand."*), `## 💻 Tech Stack & Tools` (`**⚠️ 📖 Still Learning ⚠️**` + 3 grup & item di §4.4), serta 2 URL GitHub Stats (`hide_border`, `include_all_commits=true`, `count_private=true`; `top-langs` `compact`, `hide_border`) dan 1 URL GitHub Streaks (`hide_border`), masing-masing versi light + dark dengan warna palet portofolio[span_4](start_span)[span_4](end_span).
- Buat `scripts/profile-data.json` dengan field wajib `asOf` (`YYYY-MM-DD`), `own` (`f-wafa/portfolio`, `f-wafa/impress-my-teacher`, `f-wafa/code-to-snippet` beserta angka stars/forks valid), `ownForks`, dan `upstream`[span_5](start_span)[span_5](end_span).
- **Checkpoint Bagian 1:** Pastikan kedua file valid secara sintaks dan tidak mengandung string terlarang di §4.7 (`shields.io`, `trophy`, `dist/badge`, `dist/summary`, `"AI Collaboration"`, `"AI 協作"`, `#decision-provenance`)[span_6](start_span)[span_6](end_span).

### Bagian 2: SVG Figures & Generator Utama (`profile-figures.mjs` & `build-profile.mjs`)
- Buat `scripts/profile-figures.mjs` untuk menghasilkan SVG custom (badge sosial `btn-*` dan tech badge; **tanpa** banner SVG baru sesuai §8)[span_7](start_span)[span_7](end_span).
- Terapkan aturan SVG & warna/tipografi (§4.7 & §6.2): wajib ada `<title>`, dilarang `<script>`, `<foreignObject>`, referensi eksternal, atau `@import`; animasi hanya via `@media (prefers-reduced-motion:no-preference)`; gunakan palet light/dark dan font stack yang ditetapkan[span_8](start_span)[span_8](end_span).
- Buat `scripts/build-profile.mjs` (zero dependencies, ESM, ekspor `validate`, `render`, `refresh`, `main`, serta CLI entry via `process.argv[1]`)[span_9](start_span)[span_9](end_span).
- Pastikan hasil `render` memulai baris pertama `README.md` dengan exact notice di §4.7, memuat blok `<div align="center">` hero + 6 badge sosial, setiap `<img>` memiliki atribut `alt` non-kosong, dan tidak ada string terlarang[span_10](start_span)[span_10](end_span).
- **Checkpoint Bagian 2:** Jalankan `node scripts/build-profile.mjs` dan pastikan exit code `0` serta `README.md` dan aset SVG terbentuk.

### Bagian 3: Test Suite Offline (`test-profile.mjs`)
- Buat `scripts/test-profile.mjs` untuk menguji determinisme/render, paritas fitur wajib (§4.1–§4.6), atribut `alt` pada setiap `<img>`, aturan SVG (§4.7), dan larangan kemunculan seluruh forbidden strings di §4.7[span_11](start_span)[span_11](end_span).
- **Checkpoint Bagian 3:** Jalankan `node scripts/test-profile.mjs` dan pastikan exit code `0` sebelum membuat workflow CI.

### Bagian 4: CI Workflows, `.gitattributes` & Commit
- Buat `.github/workflows/profile-check.yml` (trigger PR & push ke `main`, Node 22, jalankan `node scripts/test-profile.mjs`)[span_12](start_span)[span_12](end_span).
- Buat `.github/workflows/profile-tiles.yml` (trigger `schedule` & `workflow_dispatch`, jalankan build & test, lalu commit-push perubahan)[span_13](start_span)[span_13](end_span).
- Buat `.gitattributes` dengan aturan LF untuk file yang digenerate (`/README.md`, `/scripts/profile-data.json`, serta file output/data terkait)[span_14](start_span)[span_14](end_span).
- **Checkpoint Bagian 4:** Jalankan ulang `node scripts/build-profile.mjs` dan `node scripts/test-profile.mjs` (exit code `0`), lalu lakukan commit hasil sesuai Fase 5 dan laporkan ringkasan file yang dibuat/diubah.


## 1. Latar Belakang

### 1.1 Repo referensi (sumber utama inspirasi)

Repo: `WenyuChiou/WenyuChiou` — *"GitHub profile README for @WenyuChiou — Wenyu Chiou, PhD candidate at Lehigh"*

Struktur repo referensi:

- `scripts/build-profile.mjs` — generator utama. Zero dependencies. ESM. Ekspor: `validate`, `render`, `refresh`, `main`. CLI via `process.argv[1]`.
- `scripts/profile-content.mjs` — semua naskah/konfigurasi (bahasa Inggris + Tionghoa Taiwan). `export default content`.
- `scripts/profile-data.json` — angka: `asOf`, `own` (stars tiap repo sendiri), `ownForks`, `upstream` (stars + merged PR).
- `scripts/profile-figures.mjs` — SVG: banner, topic tiles, palette, tone (kontras WCAG).
- `scripts/test-profile.mjs` — test offline (determinism, forbidden strings, SVG rules, parity EN/zh-TW, dll).
- `.github/workflows/profile-check.yml` — test di PR + push ke `main`.
- `.github/workflows/profile-tiles.yml` — refresh harian via `node scripts/build-profile.mjs --refresh` → test → commit-push.
- `.github/workflows/profile-refresh.yml` — reusable workflow (dari `WenyuChiou/ai-profile@sha`) → deploy GitHub Pages.
- Output: `README.md`, `README.zh-TW.md`, `assets/profile/<locale>/*.svg`, `dist/*`.

### 1.2 Profil user saat ini

Repo: `f-wafa/f-wafa` — README **manual** (sudah ada, jangan diubah manual karena nanti digenerate).

Struktur README lama (wajib dipakai sebagai paritas fitur):

1. Hero **centered**: `# Hi there! 👋 I'm Faiz` + `*Fullstack Developer in training & Tech Enthusiast*` + `---` + badge sosial + `</div>` + `---`.
2. Badge sosial (6): Buy Me A Coffee, LinkedIn, Gmail, Instagram, TikTok, YouTube.
3. `## 🌿 About Me:`
4. `## 💻 Tech Stack & Tools` + `**⚠️ 📖 Still Learning ⚠️**` + grup: `### 🌐 Languages & Frontend`, `### ⚙️ Backend, Database & Tools`, `### 🎨 Design & Hosting`.
5. `## 📊 GitHub Stats` — 2 `<img>`: stats + top-languages.
6. `## 🔥 GitHub Streaks` — 1 `<img>`: streak.

### 1.3 Website user (sumber copy & style)

`https://f-wafa.vercel.app` (repo `f-wafa/portfolio`).

- Hero: **"I build web things by *feel*."** — *"A 15-year-old fullstack developer in training. Instinct starts the draft; DevTools and a clean console finish it."*
- CTA: "See the work", "Download CV".
- Now strip: **"Building small web tools after class."** / **"Last push 25 Nov 2026"** / **"github.com/f-wafa"**.
- Sections: **01 About**, **02 Work**, **03 Tools**, **04 GitHub**, **05 Contact**.
- About heading: **"Learning *out loud*."**
- Work heading: **"Small tools, *real* repositories."**
- GitHub heading: **"The *trail* so far."**
- Contact heading: **"Have something worth *building*?"**
- Body copy: **"Most of what I know came from repetition: build, break, fix, understand."**
- Tools heading: **"The *kit* behind the work."**

---

## 2. Tujuan

Agent HARUS membangun di repo `f-wafa/f-wafa` sebuah sistem generasi GitHub profile README yang:

1. Menghasilkan `README.md` **auto-generated** (ada generated notice; tidak diedit manual).
2. Memuat **semua fitur** yang ada di README lama user (paritas fitur wajib — lihat §4).
3. Menggunakan **style dan copywriting** yang sama dengan website user (lihat §6).
4. Mengikuti pola test/CI dari repo referensi, dengan adaptasi ke fitur-fitur user.

---

## 3. Non-Tujuan (untuk fase v1)

1. Tidak membangun dashboard analytics AI (itu domain `WenyuChiou/ai-profile`).
2. Tidak menambahkan locale baru selain yang diperlukan (default minimal: 1 locale / Inggris).
3. Tidak mengubah desain website `f-wafa.vercel.app`.

---

## 4. Fitur Wajib

### 4.1 Hero — **WAJIB ADA**

- Harus ada blok centered: `<div align="center">` … `</div>`.
- Isi wajib:
  - `# Hi there! 👋 I'm Faiz`
  - `*Fullstack Developer in training & Tech Enthusiast*`
  - `---`
  - Baris badge sosial (6 badge).
  - `</div>` + `---`.

### 4.2 Badge Sosial — **WAJIB ADA**

| Badge | Label | URL |
|---|---|---|
| Buy Me A Coffee | Buy Me A Coffee | `https://buymeacoffee.com/izzpaiizzz` |
| LinkedIn | LinkedIn | `https://www.linkedin.com/in/faiz-syaiful-wafa` |
| Gmail | Gmail | `mailto:faizsyaifulwafa@gmail.com` |
| Instagram | Instagram | `https://instagram.com/izzpaiizzz` |
| TikTok | TikTok | `https://tiktok.com/@izzpaiizzz` |
| YouTube | YouTube | `https://youtube.com/@izzpaiiiizzzz` |

Implementasi badge: custom SVG (badge key → label + href), **tanpa** shields.io (melanggar aturan repo referensi — lihat §4.7).

### 4.3 About Me — **WAJIB ADA**

- Heading: `## 🌿 About Me:`
- Baris wajib (dari README lama):
  - 🐱 I Love Cats.
  - 🎯 Be rich, richer than Elon Musk.
  - 🚀 Always Exploring & Learning.
- Ditambah konten narrative wajib dari website (untuk voice): minimal 1 paragraf, misal *"Most of what I know came from repetition: build, break, fix, understand."*

### 4.4 Tech Stack & Tools — **WAJIB ADA**

- Heading: `## 💻 Tech Stack & Tools`
- Sub: `**⚠️ 📖 Still Learning ⚠️**`
- Grup wajib:
  - `### 🌐 Languages & Frontend` → JavaScript, TypeScript, React, Next.js, TailwindCSS, HTML5, CSS3, Markdown.
  - `### ⚙️ Backend, Database & Tools` → NodeJS, MongoDB, Git, GitHub, NPM.
  - `### 🎨 Design & Hosting` → Figma, Canva, Vercel, GitHub Pages.
- Setiap item: badge SVG + link (badge tidak boleh shields.io).

### 4.5 GitHub Stats — **WAJIB ADA**

- Dua kartu (`GitHub Stats`, `Top Languages`), masing-masing dibungkus `<picture>` dengan pasangan light/dark:
  - light: `bg_color=fdfbf6`, `title_color=bc3d18`, `text_color=171512`
  - dark: `bg_color=141412`, `title_color=ff7a52`, `text_color=f2efe8`
- URL tetap memakai `username=f-wafa`, `hide_border=true`, `include_all_commits=true`, `count_private=true`; `top-langs` memakai `layout=compact`.

### 4.6 GitHub Streaks — **WAJIB ADA**

- Satu kartu streak dibungkus `<picture>` dengan pasangan light/dark:
  - light: `background=fdfbf6`, `ring=bc3d18`, `currStreakNum=171512`
  - dark: `background=141412`, `ring=ff7a52`, `currStreakNum=f2efe8`
- URL tetap memakai `user=f-wafa` dan `hide_border=true`.

### 4.7 Aturan Output — **WAJIB** (dari repo referensi, disesuaikan)

- Baris pertama dokumen harus dimulai dengan:
  `<!-- Generated by scripts/build-profile.mjs. Do not edit by hand: change the wording in scripts/profile-content.mjs and the numbers come from scripts/profile-data.json. -->`
- Dilarang menyebut: `shields.io`, `trophy`, `dist/badge`, `dist/summary`, `"AI Collaboration"`, `"AI 協作"`, `#decision-provenance`.
- Setiap `<img>` wajib punya alt non-kosong.
- SVG: wajib `<title>`, tanpa `<script>`, tanpa `<foreignObject>`, tanpa referensi eksternal, tanpa `@import`; animasi hanya via `@media (prefers-reduced-motion:no-preference)`.

---

## 5. Task yang HARUS Dilakukan Agent

### Fase 0 — Persiapan
- [ ] Pastikan working directory/repo = `f-wafa/f-wafa` dengan remote `https://github.com/f-wafa/f-wafa.git`.
- [ ] Telusuri & baca seluruh isi repo referensi `WenyuChiou/WenyuChiou`.

### Fase 1 — Scaffold proyek di `f-wafa/f-wafa`
- [ ] Buat `scripts/build-profile.mjs` — pola seperti referensi: zero deps, ESM, ekspor `validate`/`render`/`refresh`/`main`, CLI entry.
- [ ] Buat `scripts/profile-content.mjs` — `export default content` dengan field konten user (lihat §6 untuk field).
- [ ] Buat `scripts/profile-data.json` — field wajib: `asOf`, `own`, `ownForks`, `upstream`.
- [ ] Buat `scripts/profile-figures.mjs` — SVG generators (badge sosial `btn-*`, tech badge; **banner tidak wajib** untuk v1 karena README lama tidak pakai banner).
- [ ] Buat `scripts/test-profile.mjs` — test yang relevan untuk fitur user (§4.7).

### Fase 2 — Isi Konten & Data User
- [ ] Isi `profile-content.mjs`:
  - Hero: `Hi there! 👋 I'm Faiz`, tagline, divider.
  - Sosial: 6 badge (label + href + SVG key).
  - About: 3 baris + narrative.
  - Tech: 3 grup + item + badge keys.
  - Stats: 2 URL embed light + dark (hide_border, include_all_commits, count_private; top-langs compact/hide_border) dengan warna palet portofolio.
  - Streaks: 1 URL embed light + dark (hide_border) dengan warna palet portofolio.
- [ ] Isi `profile-data.json`: `asOf` (format `YYYY-MM-DD` valid), `own` (repo: `f-wafa/portfolio`, `f-wafa/impress-my-teacher`, `f-wafa/code-to-snippet` + stars/forks valid), `ownForks`, `upstream`.

### Fase 3 — Build & Test Lokal
- [ ] `node scripts/build-profile.mjs` → menghasilkan `README.md` + SVG assets.
- [ ] `node scripts/test-profile.mjs` → harus exit 0.
- [ ] Pastikan `README.md` terhasil memuat semua fitur wajib (§4) dengan konten yang sama dengan README lama.

### Fase 4 — Workflow & Konfigurasi
- [ ] `.github/workflows/profile-check.yml` — on PR + push `main`; Node 22; run `node scripts/test-profile.mjs`.
- [ ] `.github/workflows/profile-tiles.yml` — schedule + `workflow_dispatch`; build/test; commit-push.
- [ ] `.gitattributes` — LF untuk file generated (`/README.md`, `/scripts/profile-data.json`, dll).

### Fase 5 — Commit hasil

---

## 6. Style Guide — **WAJIB** (berdasarkan https://f-wafa.vercel.app)

### 6.1 Suara & Tone (WAJIB)

- Orang pertama tunggal ("I", "I'm Faiz").
- Playful, casual, tapi intentional. Jangan terlalu formal.
- Headline utama: **"I build web things by *feel*."**
- Sub: **"A 15-year-old fullstack developer in training. Instinct starts the draft; DevTools and a clean console finish it."**
- Now: **"Building small web tools after class."** / **"github.com/f-wafa"** (tanggal "Last push" sengaja tidak ditampilkan: `asOf` adalah tanggal refresh data, bukan tanggal commit terakhir.)
- Section headings: **"Learning *out loud*.**", **"Small tools, *real* repositories.**", **"The *trail* so far."**, **"The *kit* behind the work."** (bagian kontak sengaja tidak ditampilkan di README.)
- Body: **"Most of what I know came from repetition: build, break, fix, understand."**
- Hero README: **"Hi there! 👋 I'm Faiz"** / *"Fullstack Developer in training & Tech Enthusiast"*.
- About lines: "🐱 I Love Cats." / "🎯 Be rich, richer than Elon Musk." / "🚀 Always Exploring & Learning."
- Aturan: kalimat pendek; frasa/fragmen boleh tanpa titik; contraction wajar; emoji sedikit & playful (🐱, 🎯, 🚀).

### 6.2 Warna & Tipografi (WAJIB untuk SVG/markdown)

- Light: paper `#f7f5f0`, surface `#fdfbf6`, ink `#171512`, muted `#6b675e`, line `#d4cec0`, accent `#bc3d18`, accent-hover `#9c3112`, accent-contrast `#fdfbf6`, selection `#efd4c7`.
- Dark: paper `#0b0b0a`, surface `#141412`, ink `#f2efe8`, muted `#a9a49a`, line `#35322c`, accent `#ff7a52`, accent-hover `#ff9473`, accent-contrast `#0b0b0a`, selection `#4a2418`.
- Font stack: sans — `"Plus Jakarta Sans", ui-sans-serif, system-ui, ...`; mono — `"JetBrains Mono", ui-monospace, ...`; serif — `"Instrument Serif", Georgia, serif`.
- Kontras teks/bg: minimal 4.5:1 (biasanya 4.6 seperti repo referensi).
- Motion: hormati `prefers-reduced-motion`; focus-visible: outline 2px accent, offset 3px.

### 6.3 Konsistensi Output
- Heading markdown: `## ...` dengan emoji opsional (🌿, 💻, 📊, 🔥) — sesuai README lama.
- Italic: `*...*` (markdown) / `font-style: italic` (SVG).
- Badge: SVG custom berlabel + warna brand tech.

---

## 7. Acceptance Criteria

- [ ] `node scripts/build-profile.mjs` exit 0.
- [ ] `node scripts/test-profile.mjs` exit 0.
- [ ] `README.md` terhasil memuat: hero, 6 sosial badge, About Me, Tech Stack, GitHub Stats, GitHub Streaks.
- [ ] Tidak ada string terlarang (§4.7).
- [ ] SVG memenuhi aturan (§4.7).
- [ ] Copywriting & style mengikuti §6.

## 8. Out of Scope

- Dashboard analytics.
- Multi-locale (kecuali diminta).
- Banner SVG baru.

## 9. Risiko

- Embed stats/streaks bergantung service eksternal (github-readme-stats / streak-stats) yang bisa berubah.
- GitHub API rate limit saat refresh.