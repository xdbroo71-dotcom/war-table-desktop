WAR TABLE - WINDOWS 11 (ELECTRON)

ISI FOLDER
- index.html                 Game WAR TABLE yang sudah dipasangi sistem audio
- assets/audio.js            Pengelola audio
- assets/sounds/             File-file suara WAV
- main.js / preload.js       Pembungkus aplikasi Electron
- package.json               Konfigurasi proyek dan build Windows

PERSIAPAN (cukup sekali)
1. Instal Node.js versi LTS dari https://nodejs.org/
2. Ekstrak seluruh folder proyek ke lokasi biasa, misalnya Documents\WAR TABLE.
3. Klik dua kali INSTALL-WINDOWS-11.bat dan tunggu sampai selesai.
   Internet diperlukan hanya untuk mengunduh Electron dan paket build.

MENJALANKAN GAME
- Klik dua kali RUN-GAME.bat.
- Saat pertama kali masuk, tekan tombol ENABLE AUDIO di dalam game jika diminta.
- F11 untuk fullscreen; Escape untuk keluar dari fullscreen.

MEMBUAT APLIKASI WINDOWS
1. Klik dua kali BUILD-EXE.bat.
2. Tunggu proses build selesai.
3. Buka folder dist.
   - WAR-TABLE-1.0.0-...-setup.exe = installer Windows
   - WAR-TABLE-1.0.0-...-portable.exe = versi portable

CATATAN
- Build pertama memerlukan internet untuk mengunduh dependensi dan Electron.
- Setelah terpasang, game dan audio lokal dapat berjalan offline.
- Jangan pisahkan index.html dari folder assets.
- Proyek ini membungkus game HTML; bukan mengubahnya menjadi aplikasi Android.
