# VERIFICATION — Paket Ami v2.1 R4 (DRAF)

Cara memeriksa: jalankan `md5sum <file>` dan bandingkan dengan tabel di bawah.
MD5 baseline dicatat dari file kanonis terverifikasi pada audit 2026-11-30, sebelum draf disusun.
MD5 draf dicatat dari file draf pada saat paket ini ditutup (2026-11-30; diperbarui pada Revisi 2 setelah empat penyesuaian Rama dan pada Revisi 3 setelah dua penyelarasan terakhir, 2026-11-30; diverifikasi ulang pada koreksi integritas 2026-11-30; dan diperbarui pada Revisi 4 (R4) 2026-11-30 — hanya baris game-development yang berubah — sesuai tabel checksum di bawah).

## File asli (baseline — TIDAK diubah oleh penyusunan draf)

| File kanonis | Baris | Byte | MD5 |
|---|---|---|---|
| makefun-competitive-agent/SKILL.md (terpasang) | 180 | 16.744 | `1f540c84aa078024547a4c5bc1657157` |
| makefun-winner-research/SKILL.md (terpasang) | 291 | 12.963 | `7c0456389ab4ddf49454ae391e431698` |
| makefun-game-development/SKILL.md (terpasang) | 462 | 11.855 | `531c6060a2c030318e618ef7a488a06d` |
| MAKEFUN_KNOWLEDGE_BASE.md (edisi bersih Ami, di GitHub) | 863 | 114.501 | `ec895b6bf7eb622ed47d87f83542bbaa` |
| MAKEFUN_KNOWLEDGE_BASE.md (versi kerja, untuk konteks) | 880 | 118.232 | `c29766d6705958fe4dd1d06825bc5f82` |

Ketiga MD5 skill terpasang di atas diverifikasi ulang SETELAH draf selesai: tetap sama persis — file asli tidak tersentuh. (Diverifikasi ulang lagi setelah Revisi 2 — tetap sama.) Baris versi kerja di atas mencatat keadaan saat audit; berkas kerja sesudahnya terus bertambah secara append-only dalam pekerjaan normal (terakhir: record Tiny Checkers, 2026-11-30) — pertumbuhan itu tidak menyentuh baseline edisi Ami maupun draf.

## File draf v2.1 (paket ini)

| File draf | Baris | Byte | MD5 | Versi |
|---|---|---|---|---|
| 01-skills/makefun-competitive-agent/SKILL.md | 220 | 23.539 | `9ba95a6f9b98df2a04c63874eae8d437` | 2.1.0 |
| 01-skills/makefun-winner-research/SKILL.md | 333 | 17.346 | `d8ef5b92ab0f6890f51d696ff6f5a909` | 2.1.0 |
| 01-skills/makefun-game-development/SKILL.md | 521 | 18.729 | `bf9028552a18647b095cb31674882bcd` | 2.1.1 (R4) |
| 02-reference/MAKEFUN_KNOWLEDGE_BASE.md | 880 | 118.687 | `97a3aa3066ca49278b587f394b4d3ab8` | Edisi v2.1 (2026-11-30, Revisi 3) |

Catatan koreksi integritas (2026-11-30): seluruh nilai pada tabel draf di atas dihitung ulang langsung dari berkas Revisi 3 dan dicocokkan dengan unduhan segar salinan GitHub bernama R3 — identik byte-per-byte (MD5 unduhan = MD5 lokal untuk ketujuh berkas paket). Nilai Revisi 2 — game-development `28b42d561f7726d97e12bb277b9eb3c7`, Knowledge Base `4dd2eea95da42f8782fe433a74de7b92` — tidak lagi tercantum di dokumen bernama R3 mana pun; keduanya hanya ada di dokumen bernama R2.

## Bukti audit baris (dari diff unified di folder `diffs/`)

- Knowledge Base: **0 baris terhapus, 0 baris ditulis ulang** — penyesuaian murni penambahan.
- makefun-winner-research: hanya 2 hunk diff — kepala versi, dan §11 + §12–§14. §1–§10 identik.
- Satu-satunya teks lama yang terhapus di seluruh paket: dua daftar prioritas 4 tingkat, dua kalimat pastel §9 game-development, satu kalimat persetujuan §17 game-development, dan baris judul/versi/rujukan administratif game-development. Rinciannya di CHANGELOG.md.
- Revisi 2 (2026-11-30, empat penyesuaian Rama): diff dibuat ulang dari baseline yang sama; delta bersih competitive-agent +49/−9, winner-research +47/−5, game-development +37/−9, Knowledge Base +16/−0. Pemeriksaan konflik ulang: lihat AUDIT-REPORT.md §7.
- Revisi 3 (2026-11-30, dua penyelarasan terakhir Rama): game-development §4 butir 4–6 menjadi penunjuk Activation A; klarifikasi salinan referensi historis §C di Knowledge Base. Delta bersih: competitive-agent +49/−9 dan winner-research +47/−5 (tidak berubah dari Revisi 2), game-development +40/−12, Knowledge Base +17/−0. Pemeriksaan konflik terakhir: lihat AUDIT-REPORT.md §8.
- Revisi 4 / R4 (2026-11-30, integrasi pelajaran UX Dynamic Floating Joystick dari proyek training WHISPERS OF THE DEEP v1.1.0): **hanya game-development yang berubah dari Revisi 3** — diff R3→R4 +32/−1 (satu-satunya penghapusan adalah baris versi 2.1.0 → 2.1.1), tersimpan di `diffs/game-development.r3-to-r4.diff`; diff kanonis game-development terhadap baseline terpasang dibuat ulang menjadi +71/−12. competitive-agent, winner-research, dan Knowledge Base identik byte-per-byte dengan Revisi 3 (MD5 pada tabel draf tidak berubah untuk ketiganya). Ketiga skill terpasang diverifikasi ulang pada persiapan R4 — tetap `1f540c84…`, `7c045638…`, `531c6060…`; Knowledge Base kerja kini 889 baris (`185a84ac…`, pertumbuhan append-only normal) dan tidak disentuh R4. Pemeriksaan R4: lihat AUDIT-REPORT.md §10.
- Koreksi dokumentasi R4 (2026-11-30, atas pemeriksaan Rama; setelah R4 pertama disusun): (1) header game-development tidak lagi menyatakan nomor versi ketiga skill selaras — kini dinyatakan versi bersifat per-file (game-development 2.1.1; competitive-agent dan winner-research tetap 2.1.0); (2) status pada bagian pembuka CHANGELOG dikoreksi — salinan draf memang sudah diunggah ke GitHub untuk pemeriksaan, status yang benar adalah belum dipasang dan belum diaktifkan. Kedua diff game-development dibuat ulang (angka tidak berubah: kanonis +71/−12, R3→R4 +32/−1); MD5 game-development sesudah koreksi adalah yang tercantum pada tabel draf di atas (`bf902855…`, 521 baris, 18.729 byte). Isi aturan tidak berubah oleh koreksi ini.

## Status

**TERPASANG / AKTIF (INSTALLED / ACTIVE) — sejak 2026-11-30.** Ketiga skill paket ini telah dipasang ke `~/workspace/custom-skills/` atas otorisasi eksplisit Rama ("I explicitly authorize the installation of Ami v2.1 R4"), satu per satu dengan verifikasi MD5 segera setelah setiap penyalinan: competitive-agent 2.1.0 (`9ba95a6f…`), winner-research 2.1.0 (`d8ef5b92…`), game-development 2.1.1 (`bf902855…`). Uji asap lulus (frontmatter, versi, penemuan skill). Knowledge Base aktif tidak diubah (`185a84ac…` sebelum dan sesudah). Folder backup & rollback pra-v2.1 tetap utuh.

Catatan label DRAF (audit dokumentasi 2026-11-30): header di dalam ketiga file SKILL.md masih memuat kata-kata pra-pemasangan "(DRAFT — prepared for review; not installed until the user approves)". Kata-kata itu **sengaja tidak diubah**: mengubah satu karakter pun akan mengubah MD5 file aktif yang sudah terverifikasi. Syarat yang disebut kalimat itu sendiri — persetujuan Rama — telah terpenuhi dan pemasangan telah selesai, jadi status resmi ketiga skill adalah TERPASANG / AKTIF sebagaimana tercatat di bagian ini dan di AUDIT-REPORT.md §11; teks header adalah sisa redaksi pra-pemasangan dan akan diperbarui pada revisi berkas berikutnya bila Rama memerintahkannya. Nama berkas di GitHub tetap memakai nama lama (`ami-v2.1-R4-DRAFT-…`) dan isinya identik byte-per-byte dengan file aktif.

Catatan jumlah baris (audit dokumentasi 2026-11-30): jumlah baris resmi ketiga file aktif adalah competitive-agent **220**, winner-research **333**, game-development **521** — sama dengan dua cara hitung (jumlah karakter newline `wc -l` dan jumlah baris logis; ketiga file diakhiri newline) dan sama pada file aktif maupun salinan GitHub (MD5 identik membuktikan isinya sama). Angka berbeda yang terlihat di GitHub adalah metrik tampilan lain: GitHub menampilkan juga jumlah baris non-kosong (sloc) — competitive-agent 162, winner-research 217, game-development 386 (baris kosong berturut-turut: 58, 116, 135) — dan sebagian penampil menghitung newline terakhir sebagai satu baris kosong tambahan. Perbedaan angka bukan perbedaan isi.

Setiap perubahan isi berkas skill setelah tanggal di atas membatalkan MD5 pada tabel draf dan wajib dicatat ulang.
