# 🌱 Kebun Asep — Best Gardening Game

[![Best Gardening Game](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![Rank](https://make.fun/badge/best-gardening-game-20261201-2200/Alim-14-code/best-gardening-game-20261201-2200-r3/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![Reward](https://make.fun/badge/best-gardening-game-20261201-2200/Alim-14-code/best-gardening-game-20261201-2200-r3/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

Tanam, siram, pupuk, panen — sebelum musim 28 hari berakhir. Capai **Panen Raya 1200 koin**!

## Cara main

- **1–7** pilih benih, klik bedengan kosong untuk menanam. **Shift+klik** benih untuk membeli.
- **W** kendi air — siram bedengan; tanah lembap membawa tanaman tumbuh besok. Kendi berisi 12 siraman per hari, isi ulang tiap pagi; hujan menyiram gratis.
- **H** panen — klik tanaman matang. Stroberi tumbuh lagi setelah dipanen!
- **C** pupuk — pulihkan tanah kurus dan percepat tumbuh sehari.
- **X** cangkul — bersihkan tanaman layu atau usir hama.
- **N** akhiri hari. **R** musim baru (setelah musim berakhir). **M** suara.

## Yang membuat kebun ini hidup

- **7 tanaman** dengan jadwal panen sendiri: Kangkung (2 hari) sampai Labu (6 hari).
- **Bonus mingguan**: tiap minggu satu tanaman dibayar ganda.
- **Target mingguan**: penuhi kuota panen, dapat hadiah koin langsung.
- **Tanah membawa antar hari**: kelembapan dan kesuburan tersimpan; tanah kurus membuat tanaman tumbuh setengah kecepatan sampai dipupuk.
- **Panen Sempurna ⭐**: tanaman yang matang di tanah basah dibayar +50%.
- **Hama 🐛**: ulat bisa muncul semalam — usir sebelum tanaman layu.
- **Prakiraan cuaca**: kalender musim menandai hari hujan; hujan menyiram semua bedengan gratis.

## Menjalankan

```sh
node serve.ts   # http://localhost:8080
```

Game statis tanpa build step: `game/index.html` dibuka di desktop Chrome dan langsung bisa dimainkan, tanpa request jaringan. Semua suara disintesis (Web Audio), tanpa file audio.

## Struktur kode

- `game/src/crops.js` — katalog tanaman, harga, bonus mingguan, tahap tumbuh
- `game/src/weather.js` — prakiraan musim dan hujan
- `game/src/goals.js` — target panen mingguan
- `game/src/state.js` — state kebun: tanam, siram, pupuk, panen, hama, akhir hari
- `game/src/plants.js` — gambar tanaman tiap jenis dan tahap
- `game/src/render.js` — kanvas: bedengan, kalender, toko benih, panen, perkakas
- `game/src/input.js` — mouse + keyboard
- `game/src/audio.js` — bunyi sintetis
- `game/src/demo.js` — preset keadaan asli untuk screenshot
- `game/src/main.js` — loop game dan wiring
