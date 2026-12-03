# Protokol Validasi Fisik — Sunhaven Atoll v0.3.9 (Poco M3)

Build yang diuji: `sunhaven-0.3.9-af62f55c` — SHA-256 `af62f55c15427ca22cb821a6109e3f1bc0b5116f05ce2c767c419fb308708ff7`
(Build dibekukan — tidak diubah selama validasi. Semua hasil di bawah ini diisi dari pengujian fisik Rama di Poco M3; hasil emulasi TIDAK dihitung sebagai hasil fisik.)

Cara melaporkan: jalankan tiap kelompok uji, lalu balas di chat dengan nomor + hasil (OK / ada masalah + screenshot). Screenshot paling membantu bila diambil persis saat masalah terlihat.

---

## Kelompok 1 — Kontak kaki dengan tanah

Acuan visual: tidak ada celah terang di bawah telapak; ada bayangan kontak lembut tepat di bawah kaki; di lereng badan boleh miring sedikit mengikuti lereng (itu disengaja dan normal).

1.1 **Diam di tanah datar** — Berdiri diam di padang bunga (area rumput luas dekat pondok). Lihat kedua kaki: keduanya harus menapak rata.
1.2 **Diam di lereng** — Berdiri diam di lereng pantai timur (dekat Palm Grove, tanah menurun ke laut) dan di lereng bukit utara (jalan ke Hilltop). Kaki yang di sisi bawah maupun atas lereng harus sama-sama menapak — tidak ada yang menggantung.
1.3 **Berjalan** — Jalan biasa (joystick setengah) melintasi rumput dan pasir. Kaki tumpu tidak boleh terlihat melayang; kaki ayun boleh terangkat sesaat (normal).
1.4 **Berlari** — Joystick penuh. Badan mencondong ke depan sedikit; kaki tidak memantul naik-turun berlebihan.
1.5 **Diagonal** — Bergerak diagonal (joystick miring) di tanah datar dan di lereng. Tidak ada kaki yang menggantung lebih lama dari sesaat.
1.6 **Naik-turun lereng** — Naiki bukit ke shard Hilltop lalu turun lagi. Kaki mengikuti kemiringan tanah, tidak menembus tanah dan tidak melayang saat ganti arah.

Lulus bila: tidak ada satu pun momen diam di mana kaki terlihat menggantung, dan gerakan terasa wajar di semua arah.

## Kelompok 2 — Ukuran HUD

2.1 **Landscape** (posisi bermain biasa, bilah alamat browser terlihat) — Pill "Sun Shards", teks objective, tombol mute & pause: semua terbaca jelas, tidak menutupi seperempat layar, tidak terpotong tepi layar.
2.2 **Portrait** — Putar HP tegak. Pill dan objective tetap ringkas di kiri atas, tombol tetap bulat utuh di kanan atas, tombol INTERACT tetap bulat utuh di kanan bawah dan mudah dijangkau jempol.
2.3 **Bolak-balik orientasi** — Putar HP landscape → portrait → landscape saat bermain. HUD menyesuaikan tanpa tumpang-tindih dan permainan tidak reset.

Lulus bila: semua elemen terbaca di kedua orientasi, tidak ada yang terpotong/bertumpuk, dan layar terasa lega dibanding v0.3.8.

## Kelompok 3 — Prompt & toast

3.1 **Prompt ambil shard** — Dekati shard mana pun (Palm Grove paling dekat dari spawn ke arah timur). Teks "Tap INTERACT to collect Sun Shard" harus muncul di BAWAH-tengah layar — karakter harus terlihat utuh, tidak tertutup teks.
3.2 **Toast terkumpul** — Ambil shard-nya. Toast "Sun Shard collected!" muncul di tempat yang sama di bawah, TIDAK menyentuh teks objective di kiri atas, dan hilang sendiri dalam ±2 detik.
3.3 **Prompt restore** — (Opsional, bila sempat mengumpulkan 8 shard) Di dekat Heart Shrine, prompt restore juga muncul di slot bawah yang sama.

Lulus bila: tidak ada teks yang pernah menutupi karakter atau objective, di kedua orientasi.

## Kelompok 4 — Ambience (suara perangkat fisik)

Gunakan volume HP normal; tanpa headset lebih baik agar sesuai pemakaian biasa.

4.1 **Pantai** — Berdiri di Old Dock / garis pantai ±30 detik. Ombak harus terdengar jelas dan bervariasi — tidak seperti loop pendek yang berulang persis sama.
4.2 **Pedalaman** — Jalan ke Hilltop (bukit utara). Ombak memudar jadi samar, angin terdengar halus. Peralihan saat berjalan harus mulus, tidak meloncat tiba-tiba.
4.3 **Burung** — Diam di mana pun 1–2 menit. Kicau burung muncul sesekali (kira-kira tiap 10–25 detik), pelan, tidak mengganggu, tidak persis sama berulang-ulang.
4.4 **Slider volume ambience** — Di layar awal, geser AMBIENCE VOLUME ke ±30%: ambience harus nyata lebih pelan. Kembalikan ke 80%.
4.5 **Mute & pause** — Tombol mute membungkam semua suara; tombol pause membuat ambience ikut sunyi dan kembali saat resume.
4.6 **Kenyamanan** — Main 3–5 menit. Ambience harus terasa tenang dan tidak melelahkan/mengganggu efek langkah dan musik.

Lulus bila: ombak terasa hidup dan berbeda antara pantai vs bukit, burung halus dan tidak repetitif, kontrol volume/mute/pause berperilaku benar, dan keseluruhan terasa rileks.

## Catatan tambahan (bila terlihat)

- Kelancaran: ada lag/patah-patah saat bergerak atau memutar kamera?
- Langkah kaki: bunyi langkah berubah antara rumput, pasir, dan air dangkal?

---

## Aturan tindak lanjut (disepakati)

- Masalah apa pun yang ditemukan TIDAK diperbaiki di v0.3.9 (build beku). Muse menginvestigasi akar masalahnya, lalu menyiapkan build BARU (v0.3.10) dengan bukti before/after dan regresi lengkap, dan berhenti menunggu persetujuan lagi.
- Tidak ada deployment tanpa persetujuan eksplisit Rama.
- Status keempat kelompok di atas: **UNVERIFIED** sampai Rama melaporkan hasil fisiknya.
