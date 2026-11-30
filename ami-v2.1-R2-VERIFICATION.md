# VERIFICATION — Paket Ami v2.1 (DRAF)

Cara memeriksa: jalankan `md5sum <file>` dan bandingkan dengan tabel di bawah.
MD5 baseline dicatat dari file kanonis terverifikasi pada audit 2026-11-30, sebelum draf disusun.
MD5 draf dicatat dari file draf pada saat paket ini ditutup (2026-11-30; diperbarui pada Revisi 2 setelah empat penyesuaian Rama, 2026-11-30).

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
| 01-skills/makefun-game-development/SKILL.md | 490 | 15.555 | `28b42d561f7726d97e12bb277b9eb3c7` | 2.1.0 |
| 02-reference/MAKEFUN_KNOWLEDGE_BASE.md | 879 | 118.086 | `4dd2eea95da42f8782fe433a74de7b92` | Edisi v2.1 (2026-11-30, Revisi 2) |

## Bukti audit baris (dari diff unified di folder `diffs/`)

- Knowledge Base: **0 baris terhapus, 0 baris ditulis ulang** — penyesuaian murni penambahan.
- makefun-winner-research: hanya 2 hunk diff — kepala versi, dan §11 + §12–§14. §1–§10 identik.
- Satu-satunya teks lama yang terhapus di seluruh paket: dua daftar prioritas 4 tingkat, dua kalimat pastel §9 game-development, satu kalimat persetujuan §17 game-development, dan baris judul/versi/rujukan administratif game-development. Rinciannya di CHANGELOG.md.
- Revisi 2 (2026-11-30, empat penyesuaian Rama): diff dibuat ulang dari baseline yang sama; delta bersih competitive-agent +49/−9, winner-research +47/−5, game-development +37/−9, Knowledge Base +16/−0. Pemeriksaan konflik ulang: lihat AUDIT-REPORT.md §7.

## Status

DRAF — disiapkan hanya untuk pemeriksaan Rama. Tidak dipasang, tidak diunggah, tidak diaktifkan.
Setiap perubahan isi setelah tanggal di atas membatalkan MD5 pada tabel draf dan wajib dicatat ulang.
