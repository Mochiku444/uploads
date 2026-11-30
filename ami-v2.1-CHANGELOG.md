# CHANGELOG — Paket Ami v2.1 (DRAF)

Disiapkan 2026-11-30 atas persetujuan Rama terhadap perbaikan C1, C2, dan enam rekomendasi arsitektur dari laporan audit konflik.
**Status: DRAF untuk pemeriksaan. Belum dipasang, belum diunggah, belum diaktifkan di mana pun.**
Basis: empat file kanonis terverifikasi audit 2026-11-30. File asli tidak diubah (MD5 file asli tetap sama — lihat VERIFICATION.md).
Diff lengkap per file tersedia di folder `diffs/` paket ini.

---

## 1. makefun-competitive-agent — SKILL.md

Sebelum: 180 baris · 16.744 byte · MD5 `1f540c84aa078024547a4c5bc1657157` (tanpa nomor versi)
Sesudah (draf): 218 baris · 22.473 byte · MD5 `91df227558616949ef43ad853e7d8bda` · **Versi 2.1.0**

### Ditambahkan
- Kepala versi: "Version: 2.1.0 · Revised: 2026-11-30 · Package: Ami v2.1 (DRAFT)" + petunjuk verifikasi checksum.
- Paragraf penegasan gerbang di bagian Roles and Priority Order: "Activation conditions are gates, not ranks…" — kondisi aktivasi winner-research mengatur KAPAN riset berjalan, bukan peringkat prioritas.
- **Tabel kepemilikan keputusan** (satu-satunya tabel; skill lain menunjuk ke sini) + **aturan sumber-tunggal** di bagian Four-Skill System.
- Catatan sumber-tunggal di akhir bagian Pastel Color System (bagian ini adalah salinan kanonis sistem pastel).
- Bagian baru **"Three-Level Evaluation (v2.1)"**: Level 1 Final Post-mortem (= Activation B, milik winner-research); Level 2 Top 10 Performance Review (entri sendiri saja, secara eksplisit BUKAN aktivasi winner-research); Level 3 Mid-Project Review (evaluasi diri selama pengembangan; secara eksplisit tidak pernah memicu riset kompetitor atau membuka Activation A/B).
- Bagian baru **"Capability Modules (v2.1)"**: **Automated QA & Testing** dan **Submission Performance Analyzer** (keduanya milik skill ini) + rujukan silang ke modul yang tinggal di skill lain (Competitive Intelligence & Flexible Research di winner-research §12–§13; Game Progression Architect & Visual & UX Excellence di game-development §8 dan §10).
- Baris rujukan silang di akhir bagian Quality Assurance menuju modul Automated QA & Testing.

### Diubah (redaksi)
- Daftar prioritas lama 4 tingkat di "Roles and Priority Order" **diganti** daftar unified 6 tingkat yang sama dengan bagian Four-Skill System dan game-development §3. Hasil praktis daftar lama dipertahankan: aturan bounty tetap pertama, Knowledge Base tetap terakhir; kondisi aktivasi yang dulu berperingkat #2 kini diatur oleh paragraf gerbang di atas.

### Dihapus
- Tidak ada hal lain yang dihapus. Seluruh aturan universal, alur kerja kategori, paleta pastel, langkah iterasi, dan butir QA byte-identik dengan versi sebelumnya (bukti: diff hanya memuat perubahan di atas).

---

## 2. makefun-winner-research — SKILL.md

Sebelum: 291 baris · 12.963 byte · MD5 `7c0456389ab4ddf49454ae391e431698` (tanpa nomor versi)
Sesudah (draf): 333 baris · 17.114 byte · MD5 `e8678f37955334e3618ba7bf40cfc9ef` · **Versi 2.1.0**

### Ditambahkan
- Kepala versi 2.1.0 (skema seragam empat file).
- **§12 Flexible Research — Depth Tiers Inside the Existing Gates**: kedalaman Light / Standard / Deep di dalam Activation A/B yang sudah terbuka. Tanpa pemicu baru; tanpa pelonggaran §8. Tingkat Light memformalkan praktik "Activation A (light)" yang sudah tercatat di Knowledge Base. Pilihan tingkat dicatat di laporan riset dan catatan KB.
- **§13 Competitive Intelligence**: penataan temuan §2–§3 menjadi lima bagian (peta lapangan, pola tema/konsep, pendorong engagement, intelijen teknis, analisis celah) di dalam aktivasi yang terbuka; aturan tidak-menyalin §3 ditegaskan ulang; secara eksplisit tanpa pemicu baru dan tanpa pengecualian §8.
- **§14 Relationship to the Three-Level Evaluation**: skill ini hanya memiliki Level 1 (= Activation B); Level 2 dan Level 3 milik competitive-agent dan tidak pernah mengaktifkan skill ini; larangan §8 untuk finis Top 10 ditegaskan tidak berubah.

### Diubah (redaksi)
- §11: daftar prioritas lama 4 tingkat **diganti** daftar unified 6 tingkat (teks sama seperti di competitive-agent) + paragraf penegasan gerbang. Uraian peran tiga file di §11 tidak berubah.

### Dihapus
- Tidak ada. **§1–§10 byte-identik** dengan versi sebelumnya — termasuk §8 (larangan aktivasi) dan §2 (aturan verifikasi view counts). Diff hanya punya dua hunk: kepala versi dan §11 + penambahan §12–§14.

---

## 3. makefun-game-development — SKILL.md

Sebelum: 462 baris · 11.855 byte · MD5 `531c6060a2c030318e618ef7a488a06d` · Versi 1.0.0
Sesudah (draf): 490 baris · 15.241 byte · MD5 `79e94758b7103cda298676ee1d09f405` · **Versi 2.1.0**

### Ditambahkan
- Kalimat penegasan gerbang di §3 (kondisi aktivasi winner-research adalah gerbang, bukan peringkat).
- **§8 sub-bagian "Game Progression Architect (v2.1 capability)"**: metode desain progresi 7 langkah (peta core loop, irama unlock, kurva kesulitan ajar-uji-putar, sumber & penampung mata uang, kait retensi, konten progresi berbasis data, penalaan berbasis bukti).
- **§10 sub-bagian "Visual & UX Excellence (v2.1 capability)"**: pemeriksaan keunggulan 5 poin (judge-view, one-frame test, konsistensi, audit feedback, penghapusan friksi).
- Baris rujukan silang di §15 menuju modul Automated QA & Testing di competitive-agent.
- Keterangan kurung di §17 yang mendokumentasikan penyelarasan redaksi persetujuan.

### Diubah (redaksi)
- Baris judul "# makefun-game-development-SKILL.md" → "# makefun-game-development"; versi 1.0.0 → 2.1.0 dengan baris revisi/paket (penomoran diseragamkan keempat file; silsilah 1.0.0 dicatat di baris versi).
- §2: rujukan berkas saudara kini memakai lokasi kanonis (nama folder + `SKILL.md`) menggantikan nama gaya unduhan ("makefun-competitive-agent-SKILL.md" dst.).
- §9: dua kalimat pastel yang berdiri sendiri **diganti** penunjuk ke salinan kanonis Pastel Color System di competitive-agent (sumber-tunggal); isi identitas visual §9 lainnya tidak berubah.
- §17: redaksi persetujuan diselaraskan menjadi bentuk mutlak yang sama dengan competitive-agent: "Never submit without the user's explicit approval." (sebelumnya bersyarat: "…when explicit approval is required").

### Dihapus
- Tidak ada hal lain. Seluruh bagian genre, daftar QA, dan Definition of Done byte-identik di luar perubahan di atas.

---

## 4. MAKEFUN_KNOWLEDGE_BASE.md — Edisi Bersih Ami

Sebelum: 863 baris · 114.501 byte · MD5 `ec895b6bf7eb622ed47d87f83542bbaa`
Sesudah (draf): 878 baris · 116.931 byte · MD5 `4dd3ad18b8f5910477079bdbdcdfc9eb`

### Ditambahkan (HANYA penambahan — 0 baris dihapus, 0 baris ditulis ulang; terverifikasi dari diff)
- Blok **CAP EDISI v2.1** tepat di bawah judul: label "REFERENSI — prioritas terakhir (ke-6)", aturan "bila berbeda dengan skill, skill yang berlaku", dan spanduk satu baris soal koreksi view counts yang menunjuk ke KOREKSI TEKNIS sebelum pembaca mengutip Bagian 3 §4.
- Baris **pengingat peringkat** di kepala Bagian 2.
- **Cap sinkron** di akhir Bagian 2 §C: salinan pastel disinkronkan dengan competitive-agent 2026-11-30; sumber tunggalnya adalah skill itu.
- **Catatan Edisi v2.1** ditambahkan di akhir berkas (sesuai aturan append-only berkas ini): sifat aditif edisi, daftar penyesuaian, rujukan tempat kemampuan baru tinggal (di skill, bukan di KB), dan hierarki yang berlaku.

### Diubah / Dihapus
- Tidak ada. Seluruh catatan lama byte-identik.

---

## Mekanisme versi & checksum (baru di v2.1)
- Keempat file membawa skema yang sama: **Version 2.1.0 · Revised 2026-11-30 · Package Ami v2.1**.
- Integritas diverifikasi dengan MD5 yang tercatat di VERIFICATION.md (baseline dan draf).
- Setiap perubahan berikutnya wajib menaikkan versi, memperbarui tanggal revisi, dan mencatat MD5 baru di VERIFICATION.md serta entri di changelog ini.
