# Sealius Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox syntax.

**Goal:** Rombak portofolio memakai identitas Sealius (arah A: langit dan pulau pixel).

**Architecture:** Aset brand diekstrak jadi data piksel dan dirender sebagai SVG. Maskot adalah satu komponen berlapis dengan pose. Efek pointer berupa satu canvas global.

**Tech Stack:** React 19, Vite 8, framer-motion 12, react-router 7, `@fontsource-variable/nunito` (satu-satunya tambahan).

**Spec:** `docs/superpowers/specs/2026-12-13-sealius-portfolio-design.md`

## Global Constraints

- Navy `#1C2059`, periwinkle `#8590D3`/`#94ABF4`, lavender `#F1EFF9`; kuning diambil dari maskot.
- Pixel art hanya untuk ilustrasi, ikon, bingkai. Paragraf pakai Nunito.
- Tanpa form, tanpa teks "Send me mail", tanpa gradient glow atau kartu blur, tanpa angka karangan.
- Lima route dan `HashRouter` tetap. Data proyek, penghargaan, skill tidak diubah.
- Commit hanya kalau diminta.

## Review Focus

- `prefers-reduced-motion`: semua konten tetap terlihat, tanpa animasi atau partikel.
- Layar sentuh: tidak ada kursor atau canvas efek; reaksi maskot jalan lewat tap.
- Lebar 375px: tidak ada scroll horizontal.
- Keyboard: dialog proyek bisa ditutup Esc, fokus kembali ke kartu; fokus selalu terlihat.
- Clipboard ditolak atau tidak ada: tombol salin tidak crash, email tetap bisa dipilih.

## Tasks

### Task 1: Aset brand
**Files:** Create `src/brand/*.json|js`, `public/favicon.svg`, `scripts/extract-brand.swift`
- [ ] Render `AFL3/00_Brand_Asset_Guide.pdf`, sampling grid piksel untuk maskot, helm, controller, wordmark, aksen.
- [ ] `PixelArt({ art, className, title })` merender SVG `crispEdges`.
- [ ] Verifikasi: render ulang dan bandingkan visual dengan sumber.

### Task 2: Tema, navbar, footer
**Files:** Modify `src/index.css`, `src/App.jsx`, `src/components/Navbar*`, `Footer*`, `index.html`; Create `src/components/Sky.jsx`, `Island.jsx`
- [ ] Token warna, Nunito, panel `.panel`, tombol `.button`.
- [ ] Navbar: kepala maskot, menu lipat di bawah 760px. Footer: ombak, maskot berenang, wordmark, ikon kontak.

### Task 3: Maskot
**Files:** Create `src/components/Mascot.jsx` + css, `src/brand/poses.js`
- [ ] `Mascot({ pose, size, interactive, onPoke })`; pose: `idle | wave | sleep | surprised | cheer | mail | game | read | swim | peek`.
- [ ] Idle: berkedip dan bernapas; 20 detik tanpa input → `sleep`; pointer bergerak → `surprised` lalu kembali; klik → bergantian lompat, guling, kaget.

### Task 4: Halaman
**Files:** Modify `src/pages/*`, `src/components/ProjectCard*`; Create `src/data/content.js`, `src/components/ProjectDialog.jsx`
- [ ] Home, About, Projects (dialog: Esc, panah), Achievements, Contact (salin email, pose per kontak).

### Task 5: Pointer
**Files:** Create `src/components/PointerFX.jsx`; Delete `CustomCursor.jsx`, `SpotlightCard*`, `Magnetic.jsx`
- [ ] Kursor CSS pixel, jejak gelembung, empat siku pengunci pada `a, button, [data-lock]`, letupan bintang. Hanya `(pointer: fine)` tanpa reduced motion. rAF berhenti saat kosong.

### Task 6: Verifikasi
- [ ] `npm run build` dan `npm run lint` lolos.
- [ ] Browser: lima halaman di desktop dan 375px, tanpa error console, cek tiap butir Review Focus.
