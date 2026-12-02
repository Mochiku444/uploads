# CHANGELOG — Paket Ami v2.1 (TERPASANG / AKTIF)

Disiapkan 2026-11-30 atas persetujuan Rama terhadap perbaikan C1, C2, dan enam rekomendasi arsitektur dari laporan audit konflik.
**Status: TERPASANG / AKTIF sejak 2026-11-30 atas otorisasi eksplisit Rama. Saat pertama disiapkan, paket ini berstatus DRAF untuk pemeriksaan — belum dipasang dan belum diaktifkan, dengan salinan file draf tersedia di GitHub (repo uploads, nama berkas berawalan `ami-v2.1-R4-DRAFT-`) untuk pemeriksaan; baris status ini diselaraskan pada revisi audit 2026-11-30.**
Basis: empat file kanonis terverifikasi audit 2026-11-30. File asli tidak diubah (MD5 file asli tetap sama — lihat VERIFICATION.md).
Diff lengkap per file tersedia di folder `diffs/` paket ini.

---

## Revisi 2 — 2026-11-30 (atas pemeriksaan Rama)

Rama memeriksa ketujuh dokumen draf dan meminta empat penyesuaian sebelum draf dinyatakan final. Keempatnya diterapkan; checksum diperbarui (VERIFICATION.md), diff keempat file dibuat ulang dari baseline yang sama, dan pemeriksaan konflik diulang (hasilnya di AUDIT-REPORT.md §7). File asli tetap tidak diubah; draf tetap tidak dipasang, tidak diunggah, tidak diaktifkan. Angka "Sesudah" pada bagian 1–4 di bawah adalah angka Revisi 2.

1. **Istilah sistem diganti di seluruh dokumen:** "Four-Skill System" → **"Four-Part System (Three Skills + Knowledge Base)"**. Knowledge Base tidak pernah lagi disebut skill: judul bagian di competitive-agent, kalimat rujukan prioritas di competitive-agent dan winner-research §11, baris versi ketiga skill ("aligned across the three skills of the Four-Part System…; the Knowledge Base carries the same edition stamp"), serta cap edisi dan catatan edisi di Knowledge Base semuanya disesuaikan.
2. **Level 2 dipertahankan dengan batas tegas:** Top 10 Performance Review tetap milik competitive-agent dan hanya menilai entri kita sendiri. Ditambahkan kalimat batas keras di competitive-agent ("no competitor entry, competitor metric, or competitor source may be examined under Level 2…") dan kalimat cermin di winner-research §14 ("No competitor entry or metric may be examined as part of a Level 2 review."). §8 winner-research tidak berubah.
3. **Provenans pastel diperjelas:** paragraf "Provenance (Ami edition)" ditambahkan di kepala bagian Pastel Color System (competitive-agent): preferensi ditetapkan penulis paket (2026-11-29) dan diwarisi bersama paket; instruksi desain eksplisit operator yang sedang memakai paket mengesampingkannya untuk proyek yang bersangkutan (peringkat prioritas 2). Judul bagian disesuaikan ("standing preference… — see provenance note"); penunjuk §9 game-development dan cap sinkron KB §C membawa kalimat provenans yang sama; butir pastel di "Division of labor" diselaraskan.
4. **Catatan potret KB:** cap edisi dan catatan edisi Knowledge Base kini menyatakan edisi ini adalah potret versi kerja per 2026-11-30 pukul **09:52 WIB**; record Boost X (ditambahkan ke versi kerja pukul 10:16 WIB) **tidak** termasuk; catatan versi kerja tidak pernah disalin ke edisi ini tanpa pemeriksaan dan sanitasi. Record Boost X tidak dimasukkan.

Delta bersih Revisi 2 terhadap baseline (dari diff yang dibuat ulang): competitive-agent **+49 / −9**, winner-research **+47 / −5**, game-development **+37 / −9**, Knowledge Base **+16 / −0** (tetap murni aditif). Baris baseline tambahan yang terganti oleh Revisi 2 hanyalah baris nama/judul/baris versi yang memang diganti pada butir 1 dan judul bagian pastel pada butir 3 — tidak ada aturan yang hilang.

---

## Revisi 3 — 2026-11-30 (penyelarasan terakhir atas pemeriksaan Rama)

Dua penyelarasan terakhir diterapkan; checksum diperbarui (VERIFICATION.md), diff keempat file dibuat ulang dari baseline yang sama, dan pemeriksaan konflik terakhir dijalankan atas keempat file (AUDIT-REPORT.md §8). competitive-agent dan winner-research TIDAK berubah pada revisi ini (MD5 sama dengan Revisi 2); angka "Sesudah" game-development dan Knowledge Base di bawah adalah angka Revisi 3. File asli tetap tidak diubah; draf tetap tidak dipasang, tidak diunggah, tidak diaktifkan.

1. **game-development §4 butir 4–6 diselaraskan (sumber-tunggal riset):** butir lama — "Activate the Winner Research skill according to its rules.", "Study relevant high-view projects individually.", "Record useful findings in the Knowledge Base." — yang menyatakan ulang prosedur riset dan pencatatan milik winner-research, diganti penunjuk murni: jalankan Activation A persis di bawah kondisi aktivasi winner-research (daftar periksa ini tidak menciptakan pemicu riset sendiri), gunakan hasil riset yang dihasilkan winner-research (tanpa prosedur riset terpisah atau paralel dari skill ini), dan temuan dicatat ke Knowledge Base melalui alur winner-research (skill ini hanya membaca dan menerapkannya). Tujuan dan alur lama dipertahankan: riset tetap mendahului pengembangan konsep; butir 1–3 dan 7–10 tidak berubah.
2. **Knowledge Base §C diperjelas tanpa mengubah catatan lama:** seluruh bagian pastel dipertahankan utuh (append-only). Cap sinkron §C dan catatan edisi kini menegaskan teks lengkap pastel di §C adalah salinan referensi historis yang bersifat non-otoritatif; satu-satunya sumber aturan pastel yang kanonis adalah makefun-competitive-agent. Diff KB tetap murni aditif — tidak ada baris lama yang dihapus atau diubah.

Delta bersih Revisi 3 terhadap baseline: competitive-agent **+49 / −9** (tidak berubah), winner-research **+47 / −5** (tidak berubah), game-development **+40 / −12**, Knowledge Base **+17 / −0**.

---

## Koreksi Integritas — 2026-11-30 (atas temuan pemeriksaan Rama)

Rama melaporkan dugaan nilai Revisi 2 yang tertinggal di dokumen verifikasi. Pemeriksaan ulang penuh dilakukan: MD5, jumlah baris, dan ukuran byte dihitung ulang langsung dari keempat file Revisi 3, dan salinan GitHub (nama file R3) diunduh segar lalu dibandingkan byte-per-byte dengan file lokal. **Hasil: tidak ada nilai basi** — VERIFICATION dan AUDIT-REPORT sudah memuat nilai Revisi 3 yang sebenarnya:

| File | Baris | Byte | MD5 Revisi 3 (aktual) | MD5 Revisi 2 (sudah terganti) |
|---|---|---|---|---|
| competitive-agent | 220 | 23.539 | `9ba95a6f9b98df2a04c63874eae8d437` | sama (tidak berubah di Revisi 3) |
| winner-research | 333 | 17.346 | `d8ef5b92ab0f6890f51d696ff6f5a909` | sama (tidak berubah di Revisi 3) |
| game-development | 490 | 15.842 | `c8bd49b79ee11c4959003f41a7c8c009` | `28b42d561f7726d97e12bb277b9eb3c7` |
| Knowledge Base | 880 | 118.687 | `97a3aa3066ca49278b587f394b4d3ab8` | `4dd2eea95da42f8782fe433a74de7b92` |

Nilai `c8bd49b7…` dan `97a3aa30…` yang dikira nilai Revisi 2 sebenarnya adalah nilai Revisi 3 (dihitung setelah perubahan §4 dan §C); nilai Revisi 2 yang sesungguhnya — `28b42d56…` dan `4dd2eea9…` — hanya ada di dokumen bernama R2. Ketujuh file bernama R3 di GitHub terbukti identik byte-per-byte dengan file lokal (MD5 unduhan = MD5 lokal). Soal jumlah baris yang terbaca berbeda dari halaman raw GitHub: jumlah baris resmi dihitung dari karakter newline berkas (`wc -l`); bila MD5 berkas unduhan sama dengan tabel, isinya identik dan perbedaan angka hanyalah cara hitung penampil. Keempat diff dibuat ulang dari baseline kanonis yang sama terhadap file Revisi 3 ini: competitive-agent +49/−9, winner-research +47/−5 (2 hunk; §1–§10 utuh), game-development +40/−12, Knowledge Base +17/−0 (append-only utuh).

## Revisi 4 (R4) — 2026-11-30 (integrasi pelajaran UX dari proyek training WHISPERS OF THE DEEP)

Atas perintah Rama setelah proyek training WHISPERS OF THE DEEP selesai dengan skill yang terpasang saat ini: satu pelajaran UX yang terverifikasi diintegrasikan ke draf — **hanya** ke makefun-game-development. Tidak ada file lain yang diubah: competitive-agent, winner-research, dan Knowledge Base identik byte-per-byte dengan Revisi 3. Tidak ditemukan ketergantungan atau ketidakkonsistenan yang mengharuskan perubahan di file lain — standar baru ini murni soal desain kontrol dan QA game, wilayah game-development §10 dan §15.

### Ditambahkan ke game-development (versi 2.1.0 → 2.1.1)

- **§10 — subbagian baru "Mobile Control UX — Dynamic Floating Joystick (v2.1 R4 addition)"**: prinsip desain yang fleksibel — untuk game mobile dengan pergerakan karakter, pertimbangkan Dynamic Floating Joystick sebagai default yang disukai bila sesuai genre dan gameplay; **bukan mandat** (jangan paksakan bila kontrol tetap, tap-to-move, gestur, atau metode masukan lain lebih cocok). Perilaku yang diharapkan bila dipakai: joystick muncul di posisi sentuh awal dan posisi itu menjadi origin; arah dan besar drag mengendalikan gerakan dengan handle ter-clamp pada radius maksimum; jari dilepas → joystick hilang dan input reset ke nol; sentuhan berikutnya boleh memunculkan joystick di posisi berbeda; pointer ID aktif dilacak agar jari lain tidak mengganggu masukan gerakan; multitouch untuk tombol aksi terpisah tetap terjaga; gerakan tidak pernah nyangkut setelah lepas jari, perubahan orientasi, atau resize; kontrol keyboard dan mouse desktop tetap independen sepenuhnya.
- **Referensi praktis di §10**: WHISPERS OF THE DEEP v1.1.0 (proyek training, 2026-11-30) — sentuh di mana saja pada separuh kiri layar memunculkan joystick, tombol aksi di sisi kanan, rotasi di tengah drag me-reset stick, dan permainan desktop lulus uji regresi tanpa perubahan. Radius handle 42 px dan dead zone game itu dicatat tegas sebagai pilihan implementasi spesifik game tersebut, **bukan konstanta universal**.
- **§15 — subbagian baru "Control Testing (v2.1 R4 addition)"**: daftar uji kontrol yang wajib benar-benar dilakukan (posisi sentuh berbeda, gerakan diagonal, lepas dan memunculkan lagi, multitouch termasuk interaksi tombol aksi, perubahan orientasi dan resize, tidak ada gerakan nyangkut, regresi desktop bila didukung) ditambah aturan kejujuran pengujian: jangan pernah mengklaim pengujian perangkat fisik bila hanya pengujian browser/emulator yang dilakukan.

### Diubah

- Baris versi game-development: 2.1.0 → 2.1.1, ditambah catatan revisi R4. Ini satu-satunya baris Revisi 3 yang diganti; seluruh penambahan lain murni aditif (diff R3→R4: **+32/−1**).

### Tidak berubah

- Hierarki prioritas enam tingkat, gerbang aktivasi riset, dan seluruh aturan Revisi 3 lainnya utuh; tidak ada persyaratan yang dihapus atau dilemahkan.
- Diff kanonis game-development terhadap baseline terpasang dibuat ulang: **+71/−12** (Revisi 3: +40/−12). Diff R3→R4 disimpan terpisah sebagai `diffs/game-development.r3-to-r4.diff`.
- Folder backup dan rollback pra-v2.1 tidak disentuh.

### Koreksi dokumentasi R4 — 2026-11-30 (atas pemeriksaan Rama)

Dua koreksi dokumentasi diterapkan setelah Rama memeriksa R4; isi aturan tidak berubah:

1. **Header game-development**: kalimat yang menyatakan nomor versi ketiga skill selaras dihapus. Versi kini dinyatakan per-file: nomor versi tiap skill mengikuti revisi file masing-masing — game-development 2.1.1, sedangkan competitive-agent dan winner-research tetap 2.1.0.
2. **Status pembuka changelog ini**: status "belum diunggah di mana pun" dikoreksi. Salinan draf R4 sudah diunggah ke GitHub untuk pemeriksaan; status yang benar: **belum dipasang dan belum diaktifkan; file draf tersedia untuk pemeriksaan.**

Checksum game-development diperbarui (lihat VERIFICATION.md) dan kedua diff game-development dibuat ulang; angka diff tidak berubah (+71/−12 kanonis, +32/−1 dari Revisi 3).

## Instalasi — 2026-11-30 (TERPASANG / AKTIF)

Atas otorisasi eksplisit Rama, paket ini telah dipasang ke `~/workspace/custom-skills/`: competitive-agent v2.1.0 (R3), winner-research v2.1.0 (R3), game-development v2.1.1 (R4) — MD5 terverifikasi satu per satu (`9ba95a6f…`, `d8ef5b92…`, `bf902855…`), uji asap lulus, Knowledge Base aktif tidak berubah, backup & rollback pra-v2.1 tetap utuh.

Audit dokumentasi sesudah pemasangan mencatat dua hal. (1) **Label DRAF**: header ketiga file SKILL.md masih memuat kata-kata pra-pemasangan "(DRAFT — prepared for review; not installed until the user approves)"; kata-kata itu sengaja dipertahankan byte-per-byte karena mengubahnya akan mengubah MD5 file aktif yang terverifikasi — status resmi ketiga skill adalah **TERPASANG / AKTIF** sebagaimana dicatat di sini, di VERIFICATION.md, dan di AUDIT-REPORT.md §11. (2) **Jumlah baris**: jumlah resmi adalah 220 / 333 / 521 baris (sama dengan hitung newline maupun baris logis, dan sama pada file aktif maupun salinan GitHub yang MD5-nya identik); angka berbeda di GitHub adalah metrik tampilan baris non-kosong (sloc 162 / 217 / 386), bukan perbedaan isi. Rincian: AUDIT-REPORT.md §11.

## Patch Status & Klarifikasi — 2026-11-30 (atas perintah Rama)

Patch minimal pada ketiga skill terpasang (dicerminkan ke salinan paket; nomor versi tidak berubah; tidak ada aturan yang dihapus):

1. **Status header**: "(DRAFT — prepared for review; not installed until the user approves)" → "(FINAL / APPROVED — installed and active since 2026-11-30 at the user's explicit authorization)" di ketiga skill. (Ini menyelesaikan catatan label DRAF pada bagian Instalasi di atas.)
2. **winner-research §5**: paragraf klarifikasi kewenangan pembaruan Knowledge Base — hanya melalui Activation A/B yang sah; di luar aktivasi tidak ada riset/perubahan KB; temuan lama tidak pernah dihapus atau ditimpa.
3. **game-development §9**: paragraf klarifikasi cakupan Pastel Color System — proyek game/UI/visual saja; tidak dipaksakan ke bounty teks; palet sesuai tema dan bervariasi (jangan selalu ungu); oranye bukan default.

MD5 sesudah patch: competitive-agent `10ae3d68…` (220 baris), winner-research `1ba56876…` (335 baris), game-development `2e876874…` (523 baris). Audit menyeluruh yang menyertai patch ini (integritas Knowledge Base read-only: utuh; verifikasi checksum manifest: cocok; konsistensi antar-skill: lulus) dirinci di AUDIT-REPORT.md §12 dan VERIFICATION.md.

## Perbaikan Terakhir — Versioning Per File — 2026-11-30 (atas perintah Rama)

Kalimat "Versioning is aligned across the three skills…" pada header competitive-agent dan winner-research diganti dengan aturan versioning independen per file (versi tiap skill hanya maju mengikuti revisinya sendiri; kompatibilitas antar-skill tetap wajib dijaga), sejajar dengan redaksi game-development yang sudah benar — game-development tidak diubah. Tepat satu baris berubah di masing-masing file; nomor versi tetap. MD5 akhir: competitive-agent `df27e33a…` (220 baris, 23.781 B), winner-research `1e62653a…` (335 baris, 18.029 B), game-development `2e876874…` (tidak berubah). Ini menutup temuan terakhir yang terbuka dari audit menyeluruh. Rincian: AUDIT-REPORT.md §13.

---

## 1. makefun-competitive-agent — SKILL.md

Sebelum: 180 baris · 16.744 byte · MD5 `1f540c84aa078024547a4c5bc1657157` (tanpa nomor versi)
Sesudah (draf R3; nilai tidak berubah dari R2): 220 baris · 23.539 byte · MD5 `9ba95a6f9b98df2a04c63874eae8d437` · **Versi 2.1.0**

### Ditambahkan
- Kepala versi: "Version: 2.1.0 · Revised: 2026-11-30 · Package: Ami v2.1 (DRAFT)" + petunjuk verifikasi checksum.
- Paragraf penegasan gerbang di bagian Roles and Priority Order: "Activation conditions are gates, not ranks…" — kondisi aktivasi winner-research mengatur KAPAN riset berjalan, bukan peringkat prioritas.
- **Tabel kepemilikan keputusan** (satu-satunya tabel; skill lain menunjuk ke sini) + **aturan sumber-tunggal** di bagian Four-Part System (Three Skills + Knowledge Base).
- Catatan sumber-tunggal di akhir bagian Pastel Color System (bagian ini adalah salinan kanonis sistem pastel).
- Bagian baru **"Three-Level Evaluation (v2.1)"**: Level 1 Final Post-mortem (= Activation B, milik winner-research); Level 2 Top 10 Performance Review (entri sendiri saja, secara eksplisit BUKAN aktivasi winner-research); Level 3 Mid-Project Review (evaluasi diri selama pengembangan; secara eksplisit tidak pernah memicu riset kompetitor atau membuka Activation A/B).
- Bagian baru **"Capability Modules (v2.1)"**: **Automated QA & Testing** dan **Submission Performance Analyzer** (keduanya milik skill ini) + rujukan silang ke modul yang tinggal di skill lain (Competitive Intelligence & Flexible Research di winner-research §12–§13; Game Progression Architect & Visual & UX Excellence di game-development §8 dan §10).
- Baris rujukan silang di akhir bagian Quality Assurance menuju modul Automated QA & Testing.

### Diubah (redaksi)
- Daftar prioritas lama 4 tingkat di "Roles and Priority Order" **diganti** daftar unified 6 tingkat yang sama dengan bagian Four-Part System dan game-development §3. Hasil praktis daftar lama dipertahankan: aturan bounty tetap pertama, Knowledge Base tetap terakhir; kondisi aktivasi yang dulu berperingkat #2 kini diatur oleh paragraf gerbang di atas.

### Dihapus
- Tidak ada hal lain yang dihapus. Seluruh aturan universal, alur kerja kategori, paleta pastel, langkah iterasi, dan butir QA byte-identik dengan versi sebelumnya (bukti: diff hanya memuat perubahan di atas).

---

## 2. makefun-winner-research — SKILL.md

Sebelum: 291 baris · 12.963 byte · MD5 `7c0456389ab4ddf49454ae391e431698` (tanpa nomor versi)
Sesudah (draf R3; nilai tidak berubah dari R2): 333 baris · 17.346 byte · MD5 `d8ef5b92ab0f6890f51d696ff6f5a909` · **Versi 2.1.0**

### Ditambahkan
- Kepala versi 2.1.0 (skema seragam Four-Part System).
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
Sesudah (draf, Revisi 3): 490 baris · 15.842 byte · MD5 `c8bd49b79ee11c4959003f41a7c8c009` · **Versi 2.1.0**

### Ditambahkan
- Kalimat penegasan gerbang di §3 (kondisi aktivasi winner-research adalah gerbang, bukan peringkat).
- **§8 sub-bagian "Game Progression Architect (v2.1 capability)"**: metode desain progresi 7 langkah (peta core loop, irama unlock, kurva kesulitan ajar-uji-putar, sumber & penampung mata uang, kait retensi, konten progresi berbasis data, penalaan berbasis bukti).
- **§10 sub-bagian "Visual & UX Excellence (v2.1 capability)"**: pemeriksaan keunggulan 5 poin (judge-view, one-frame test, konsistensi, audit feedback, penghapusan friksi).
- Baris rujukan silang di §15 menuju modul Automated QA & Testing di competitive-agent.
- Keterangan kurung di §17 yang mendokumentasikan penyelarasan redaksi persetujuan.

### Diubah (redaksi)
- Baris judul "# makefun-game-development-SKILL.md" → "# makefun-game-development"; versi 1.0.0 → 2.1.0 dengan baris revisi/paket (penomoran diseragamkan di ketiga skill; silsilah 1.0.0 dicatat di baris versi).
- §2: rujukan berkas saudara kini memakai lokasi kanonis (nama folder + `SKILL.md`) menggantikan nama gaya unduhan ("makefun-competitive-agent-SKILL.md" dst.).
- §9: dua kalimat pastel yang berdiri sendiri **diganti** penunjuk ke salinan kanonis Pastel Color System di competitive-agent (sumber-tunggal); isi identitas visual §9 lainnya tidak berubah.
- §17: redaksi persetujuan diselaraskan menjadi bentuk mutlak yang sama dengan competitive-agent: "Never submit without the user's explicit approval." (sebelumnya bersyarat: "…when explicit approval is required").

### Dihapus
- Tidak ada hal lain. Seluruh bagian genre, daftar QA, dan Definition of Done byte-identik di luar perubahan di atas.

---

## 4. MAKEFUN_KNOWLEDGE_BASE.md — Edisi Bersih Ami

Sebelum: 863 baris · 114.501 byte · MD5 `ec895b6bf7eb622ed47d87f83542bbaa`
Sesudah (draf, Revisi 3): 880 baris · 118.687 byte · MD5 `97a3aa3066ca49278b587f394b4d3ab8`

### Ditambahkan (HANYA penambahan — 0 baris dihapus, 0 baris ditulis ulang; terverifikasi dari diff)
- Blok **CAP EDISI v2.1** tepat di bawah judul: label "REFERENSI — prioritas terakhir (ke-6)", aturan "bila berbeda dengan skill, skill yang berlaku", dan spanduk satu baris soal koreksi view counts yang menunjuk ke KOREKSI TEKNIS sebelum pembaca mengutip Bagian 3 §4.
- Baris **pengingat peringkat** di kepala Bagian 2.
- **Cap sinkron** di akhir Bagian 2 §C: salinan pastel disinkronkan dengan competitive-agent 2026-11-30; sumber tunggalnya adalah skill itu.
- **Catatan Edisi v2.1** ditambahkan di akhir berkas (sesuai aturan append-only berkas ini): sifat aditif edisi, daftar penyesuaian, rujukan tempat kemampuan baru tinggal (di skill, bukan di KB), dan hierarki yang berlaku.

### Diubah / Dihapus
- Tidak ada. Seluruh catatan lama byte-identik.

---

## Mekanisme versi & checksum (baru di v2.1)
- Ketiga skill membawa skema yang sama: **Version per file (skema awal v2.1: 2.1.0; sesudah revisi audit 2026-11-30, dua putaran: competitive-agent 2.1.2, winner-research 2.1.2, game-development 2.1.3) · Revised 2026-11-30 · Package Ami v2.1**; Knowledge Base membawa cap edisi yang sama (bukan nomor versi skill).
- Integritas diverifikasi dengan MD5 yang tercatat di VERIFICATION.md (baseline dan draf).
- Setiap perubahan berikutnya wajib menaikkan versi, memperbarui tanggal revisi, dan mencatat MD5 baru di VERIFICATION.md serta entri di changelog ini.

---

## Revisi audit menyeluruh — 2026-11-30 (atas audit Rama + tiga koreksi wajib; sesudah pemasangan)

Rama mengaudit ketiga skill, Knowledge Base aktif, KB edisi paket R4, dan VERIFICATION.md. Rencana revisi disetujui dengan tiga koreksi wajib (batas Standard maksimal 20 proyek; tier Light tidak mengurangi kewajiban riset dasar; indikator "menjanjikan" yang dapat diperiksa dengan alasan tercatat), lalu dikerjakan persis sesuai rencana. Backup pra-revisi: `~/workspace/makefun/install-backup-20261130-pre-audit-revision/`.

### Ditambah
- **winner-research §5:** paragraf pengecualian pelajaran proyek-sendiri (Level 2/Level 3; hanya data sendiri; bukan aktivasi; append-only berlabel level).
- **winner-research §12:** batas operasional ketiga tier + lima indikator "menjanjikan" yang dapat diperiksa + aturan lantai (tier tidak pernah mengurangi §§2–4/§10; Activation B minimum Standard; Light bukan lintasan final Activation B).
- **winner-research §14:** satu kalimat rujukan silang pencatatan Level 2/Level 3 ke pengecualian §5.
- **competitive-agent:** kalimat pencatatan pelajaran Level 3 ke Knowledge Base di bawah pengecualian yang sama.
- Diff revisi per skill (`diffs/<skill>.audit-revision-20261130.diff`); AUDIT-REPORT §14; bagian Dua keadaan Knowledge Base dan tabel garis waktu jumlah baris di VERIFICATION.md.

### Diubah
- **competitive-agent** baris 55, 182, 201: izin pencatatan Knowledge Base yang tanpa batas diikat ke pengecualian §5 winner-research. Versi 2.1.0 → 2.1.1.
- **winner-research** §12: tiga definisi tier ditulis ulang dengan batas operasional. Versi 2.1.0 → 2.1.1.
- **game-development:** satu baris header — koreksi rujukan versi kedua skill lain; aturannya tidak berubah. Versi 2.1.1 → 2.1.2.
- **VERIFICATION.md:** judul/status diselaraskan ke TERPASANG/AKTIF; tabel file diperbarui ke nilai aktual; dua keadaan KB dibedakan; catatan jumlah baris menjadi garis waktu.
- Judul/status pembuka AUDIT-REPORT.md dan changelog ini diselaraskan (riwayat status lama tetap tercatat di isinya).

### Tidak diubah (dikunci Rama, terverifikasi dari diff)
- Gerbang Activation A/B, hierarki prioritas, pembagian tugas tiga skill, standar QA, aturan persetujuan eksplisit sebelum submission.
- Isi Knowledge Base — tidak ada catatan lama yang dihapus atau ditulis ulang; KB tidak disentuh revisi ini.

---

## Revisi audit putaran kedua — 2026-11-30 (atas audit Rama terhadap hasil putaran pertama; sesudah pemasangan)

Rama menyetujui hanya tiga perbaikan dan mengunci sisanya (gerbang Activation A/B, pembagian peran, prioritas, QA, persetujuan submission). Backup pra-putaran: `~/workspace/makefun/install-backup-20261130-pre-audit2/`.

### Ditambah
- **UPLOAD-MANIFEST.md** (berkas baru di paket): manifest lengkap 10 berkas unggahan final — nama, versi, URL, ukuran, MD5 terverifikasi unduhan segar — plus baris checksum VERIFICATION.md lokal. Tidak ada klaim uji instalasi lokal atau pemulihan backup (belum pernah diuji).
- **winner-research §12, butir Light:** satu kalimat penegas himpunan wajib Activation A = himpunan seleksi Standard; sampel Light diambil dari himpunan itu dan sisanya tetap wajib pada kedalaman Standard.
- Diff revisi putaran ini (`diffs/<skill>.audit2-revision-20261130.diff`); AUDIT-REPORT §15; satu butir bukti audit baru di VERIFICATION.md.

### Diubah
- **winner-research §12, indikator "menjanjikan" (3):** ambang subjektif diganti rumus numerik — baris authored proyek ≥2× median himpunan seleksi (atau median field bila datanya mencakup seluruh field, dengan pilihan median dicatat); nilai aktual + median wajib dicatat. Versi 2.1.1 → 2.1.2.
- **competitive-agent:** satu baris header (rujukan versi). Aturan tidak berubah. Versi 2.1.1 → 2.1.2.
- **game-development:** satu baris header (rujukan versi). Aturan tidak berubah. Versi 2.1.2 → 2.1.3.
- **VERIFICATION.md:** tabel file terpasang, rantai MD5 status, dan garis waktu jumlah baris diperbarui ke nilai putaran ini.

### Tidak diubah (dikunci Rama, terverifikasi dari diff)
- Definisi Standard di §12 (persis kata per kata), gerbang Activation A/B, hierarki prioritas, pembagian tugas tiga skill, standar QA, aturan persetujuan eksplisit sebelum submission.
- Isi Knowledge Base — tidak disentuh putaran ini.

---

## Perapian terbatas — 2026-11-30 (atas temuan audit terakhir Rama; sesudah penetapan versi final 22:23 WIB)

Hanya tiga perbaikan; **tanpa kenaikan versi** (klarifikasi dokumentasi/metodologi/riwayat — tidak ada aturan, ambang, gerbang, atau kewajiban yang berubah; nomor versi final dipertahankan; perubahan byte dilacak lewat checksum + manifest). Backup pra-perapian: `~/workspace/makefun/install-backup-20261130-pre-tidy3/`.

### Diubah
- **competitive-agent (tetap 2.1.2):** blok status header kini membedakan status persetujuan versi (FINAL / APPROVED + riwayatnya), status berkas terpasang (keberadaan file + MD5, terverifikasi langsung), dan status aktivasi runtime (per-sesi; tidak diklaim permanen). Frasa "installed and active" tanpa dasar verifikasi dihapus dari file ini. Delta +1/−1. MD5 baru `8b995296…` (220 baris, 25.258 byte).
- **winner-research (tetap 2.1.2):** §12 ditambah butir metodologi penghitungan authored lines (hanya kode yang ditulis untuk proyek; dependency/vendor/generated/minified/build dikecualikan; alat + konfigurasi sama untuk satu selection set; alat/versi/metode/jumlah/median wajib dicatat; data tidak cukup → **not assessable**, tidak diperkirakan). Delta +1/−0. MD5 baru `0a259e8d…` (339 baris, 23.476 byte).
- **game-development (tetap 2.1.3):** blok riwayat versi di header disusun ulang — Dynamic Floating Joystick + Control Testing diatribusikan ke isi paket R4 (2.1.1); kenaikan 2.1.2/2.1.3 dinyatakan sebagai koreksi rujukan header saja; versi aktif ditegaskan 2.1.3. Delta +1/−1. MD5 baru `9afffa15…` (523 baris, 19.735 byte).
- **VERIFICATION.md, AUDIT-REPORT.md (§16), changelog ini, UPLOAD-MANIFEST.md:** diperbarui ke nilai perapian; diff perapian disimpan sebagai `diffs/<skill>.tidy-revision-20261130.diff`; diff kanonis dibuat ulang (competitive-agent +51/−11, winner-research +53/−5, game-development +72/−11).

### Tidak diubah (dikunci)
- Nomor versi ketiga skill, gerbang Activation A/B, hierarki prioritas, pembagian tugas, standar QA, aturan persetujuan submission, definisi Standard §12, ambang 2× median, indikator (1)(2)(4)(5), isi Knowledge Base (aktif maupun paket).
- Frasa status header winner-research & game-development ("installed and active since 2026-11-30…") — di luar cakupan Fix 1; dilaporkan apa adanya di AUDIT-REPORT §16 untuk keputusan Rama.

---

## Perbaikan header — 2026-11-30 (atas perintah Rama sesudah pemeriksaan laporan perapian)

Satu perbaikan tambahan, ruang lingkup hanya header winner-research dan game-development; **tanpa kenaikan versi**; competitive-agent tidak disentuh. Backup pra-perbaikan: `~/workspace/makefun/install-backup-20261130-pre-headerfix/`.

### Diubah
- **winner-research (tetap 2.1.2), baris 12:** frasa "(FINAL / APPROVED — installed and active since 2026-11-30 at the user's explicit authorization)" → "(FINAL / APPROVED — package approved on 2026-11-30; installed files verified, runtime activation not independently verified)" (rumusan persis dari Rama). Delta +1/−1. MD5 baru `1bc9ac57…` (339 baris, 23.505 byte).
- **game-development (tetap 2.1.3), baris 8:** penggantian frasa yang sama persis. Delta +1/−1. MD5 baru `878092ab…` (523 baris, 19.764 byte).
- **VERIFICATION.md, AUDIT-REPORT.md (§17), changelog ini, UPLOAD-MANIFEST.md:** diperbarui ke nilai perbaikan header; diff disimpan sebagai `diffs/<skill>.headerfix-revision-20261130.diff`; diff kanonis tidak berubah angkanya (winner-research +53/−5, game-development +72/−11).

### Tidak diubah (dikunci)
- Nomor versi ketiga skill, competitive-agent (MD5 tetap `8b995296…`), isi dan aturan inti kedua skill yang diperbaiki, gerbang Activation A/B, hierarki prioritas, pembagian tugas, standar QA, aturan persetujuan submission, isi Knowledge Base (aktif maupun paket). Sapuan akhir: tidak ada salinan skill mana pun yang masih memuat frasa "installed and active"; sisanya hanya kutipan historis di dokumen dan berkas diff lama.

---

## Perbaikan status dokumen verifikasi — 2026-11-30 (atas temuan audit independen ChatGPT)

Perbaikan DOKUMENTASI SAJA pada VERIFICATION.md; ketiga skill tidak diubah; **tanpa kenaikan versi**. Backup pra-perbaikan: `~/workspace/makefun/install-backup-20261130-pre-verifstatus/`.

### Diubah
- **VERIFICATION.md:** label status "TERPASANG / AKTIF" diganti menjadi "TERPASANG / FILE TERVERIFIKASI — AKTIVASI RUNTIME BELUM DIVERIFIKASI" pada judul, baris status pembuka, dan bagian Status; paragraf klarifikasi cakupan ditambahkan (pemeriksaan file/checksum/ukuran/konsistensi salinan membuktikan isi berkas, bukan keberhasilan runtime memuat/mengaktifkan skill; aktivasi runtime belum diverifikasi secara independen). MD5 baru `4bbc5906…` (27.306 byte).
- **AUDIT-REPORT.md (§18), changelog ini, UPLOAD-MANIFEST.md:** diperbarui; salinan GitHub VERIFICATION-AMI-V2.1-R4-REVISED.md diunggah ulang dan terverifikasi dari unduhan segar.

### Tidak diubah (dikunci)
- Ketiga skill final (MD5 tetap `8b995296…` / `1bc9ac57…` / `878092ab…`), nomor versi, gerbang Activation A/B, hierarki prioritas, pembagian tugas, standar QA, aturan persetujuan submission, isi Knowledge Base. Tidak ada klaim runtime aktif atau teruji.
