# Panduan Menjalankan Proyek & Build APK Android — PETUALANGAN PINTAR

**PETUALANGAN PINTAR** (*Jelajahi Dunia, Temukan Ilmu!*) adalah game edukasi anak usia 2–6 tahun berformat portrait 9:16 yang berjalan **100% offline** tanpa iklan, tanpa login, dan dilengkapi proteksi PIN orang tua.

---

## 1. Struktur Kode Modular

- `src/App.tsx`: Pengelola navigasi layar (`SPLASH`, `MENU`, `WORLDS`, `LEVELS`, `PLAY`, `REWARDS`, `SETTINGS`) dalam rasio portrait 9:16 responsif.
- `src/game/types.ts`: Definisi tipe dunia, level, usia (2–3, 3–4, 4–5, 5–6 tahun), hadiah, dan progres tersimpan.
- `src/game/assets.ts`: Aset visual 3D kartun yang dibundel lokal agar berjalan tanpa internet.
- `src/game/audio.ts`: Mesin audio offline berbasis Web Audio API (musik ceria, efek suara, suara hewan) dan narasi bahasa Indonesia.
- `src/game/data.ts`: Bank misi & generator soal adaptif usia untuk 5 dunia (20 level misi), lencana, dan koleksi karakter.
- `src/game/storage.ts`: Penyimpanan progres otomatis & foto keluarga lokal di perangkat (`localStorage`).
- `src/components/IllustrationArt.tsx`: Ilustrasi vektor kartun 3D ramah anak (karakter Bimo, Lala, hewan, ikan, bentuk geometri, dan diorama Planet Pintar).
- `src/components/SplashScreen.tsx`: Pembuka game dengan foto keluarga alami, animasi lembut, dan tombol **MULAI BERMAIN**.
- `src/components/MainMenu.tsx`: Menu utama interaktif dengan Bimo, Lala, dan karakter hewan lucu.
- `src/components/WorldSelect.tsx` & `src/components/LevelSelect.tsx`: Peta 5 dunia dan jalur level petualangan.
- `src/components/GameplayScreen.tsx`: Gameplay misi edukasi (pilihan gambar, hitung sentuh, mencocokkan pasangan, dan puzzle luar angkasa).
- `src/components/RewardsScreen.tsx`: Koleksi bintang emas, karakter, lencana pencapaian, dan statistik perkembangan belajar.
- `src/components/SettingsScreen.tsx`: Pengaturan orang tua dilindungi PIN (default `1234`), pengatur musik/volume, pilihan usia anak, dan pemilih foto keluarga lokal.

---

## 2. Cara Menjalankan di Komputer / Browser Lokal

1. Pastikan Node.js versi 20+ sudah terpasang.
2. Pasang seluruh dependensi proyek:
   ```bash
   npm install
   ```
3. Jalankan mode pengembangan:
   ```bash
   npm run dev
   ```
4. Atau bangun versi produksi offline:
   ```bash
   npm run build
   npm run start
   ```
5. Buka `http://localhost:3000` di browser.

---

## 3. Cara Menguji di HP Android (2 Cara)

### Cara A: Pasang Langsung Sebagai Aplikasi Offline (PWA)
1. Buka URL aplikasi di Google Chrome Android.
2. Ketuk tombol **Pasang Game Offline** di menu **Pengaturan Orang Tua** (atau menu Chrome -> *Tambahkan ke layar utama*).
3. Aplikasi akan terpasang dengan ikon **Petualangan** dan berjalan layar penuh tanpa internet.

### Cara B: Build File APK Android Siap Instal (`app-debug.apk`)

#### Opsi 1: Otomatis via GitHub Actions (Tanpa Install Android Studio)
1. Push seluruh kode proyek ke branch `main` di repositori GitHub Anda.
2. Buka tab **Actions** di GitHub -> pilih workflow **Build Android APK (PETUALANGAN PINTAR)**.
3. Tunggu proses selesai (~3 menit), lalu unduh artefak **`petualangan-pintar-debug-apk`** (`app-debug.apk`).
4. Salin ke HP Android dan instal APK tersebut. Game berjalan **100% offline** karena seluruh aset dibundel di dalam `dist/`.

#### Opsi 2: Build Lokal Menggunakan Capacitor & Android Studio
1. Bangun bundel web offline:
   ```bash
   npm install
   npm run build
   ```
2. Tambahkan platform Android (sekali saja):
   ```bash
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap add android
   ```
3. Sinkronkan hasil build ke proyek Android:
   ```bash
   npx cap sync android
   ```
4. Bangun APK melalui terminal:
   ```bash
   cd android
   ./gradlew assembleDebug
   ```
   File APK siap instal berada di:
   `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 4. Mengganti Foto Keluarga Sendiri (Offline & Privat)
- Foto keluarga bawaan tampil alami pada layar pembuka.
- Orang tua dapat mengganti foto dengan foto keluarga asli melalui **Pengaturan** -> masukkan **PIN Orang Tua** (default `1234`) -> **Pilih Foto Keluarga**.
- Foto diproses dan disimpan **100% lokal di perangkat** tanpa pernah diunggah ke internet.
