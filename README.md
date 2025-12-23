#  ElGamal Crypto Image

Aplikasi web enkripsi dan dekripsi gambar menggunakan algoritma **ElGamal** dengan analisis kualitas citra berbasis **MSE & PSNR**.

##  Fitur

- **Enkripsi Gambar** - Enkripsi pixel-by-pixel menggunakan algoritma kriptografi asimetrik ElGamal
- **Dekripsi Gambar** - Kembalikan gambar terenkripsi ke bentuk aslinya dengan akurat
- **Analisis Kualitas** - Evaluasi hasil dengan metrik MSE (Mean Squared Error) dan PSNR (Peak Signal-to-Noise Ratio)
- **Visualisasi Histogram** - Grafik distribusi warna RGB untuk analisis
- **Auto-Resize** - Optimasi performa dengan resize otomatis (max 800600px)
- **Modern UI** - Interface clean dengan Lucide Icons dan animasi smooth

##  Tech Stack

- **React 19** - UI Framework
- **Vite** - Build tool & dev server
- **big-integer** - Operasi matematika BigInt untuk ElGamal
- **Chart.js** - Visualisasi histogram
- **Lucide React** - Icon library modern

##  Instalasi

```bash
# Clone repository
git clone <repository-url>
cd Kriptography-main

# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

##  Cara Penggunaan

1. **Upload Gambar** - Klik "Pilih File Gambar" dan pilih foto (JPG/PNG)
2. **Enkripsi** - Klik tombol "Enkripsi" untuk mengacak gambar
3. **Dekripsi** - Klik tombol "Dekripsi" untuk mengembalikan gambar asli
4. **Analisis** - Klik tombol "Analisis" untuk melihat histogram dan metrik kualitas

##  Cara Kerja Algoritma ElGamal

### 1. Key Generation
```
- Generate bilangan prima p (16-bit)
- Pilih primitive root g
- Private key: x (random)
- Public key: y = g^x mod p
```

### 2. Enkripsi (per pixel RGB)
```
Untuk setiap pixel:
- Generate random k
- a = g^k mod p
- b = (y^k  M) mod p

Output: (a, b) untuk setiap channel RGB
```

### 3. Dekripsi
```
- s = a^x mod p
- M = b  s^(-1) mod p

Output: Nilai pixel asli (0-255)
```

### 4. Metrik Analisis

**MSE (Mean Squared Error)**
```
MSE = S(Original - Decrypted) / Total pixels
MSE = 0  Gambar identik sempurna
```

**PSNR (Peak Signal-to-Noise Ratio)**
```
PSNR = 10  log(255 / MSE)
PSNR =   Tidak ada error
PSNR > 30 dB  Kualitas sangat baik
```

##  Struktur Project

```
src/
 components/           # React components
    Histogram.jsx    # Grafik Chart.js
    StatsTable.jsx   # Tabel metrik MSE/PSNR
 layout/
    Dashboard.jsx    # Main layout aplikasi
    Dashboard.css    # Styling
 lib/                 # Core logic
    elgamal.js      # Algoritma ElGamal
    mathUtils.js    # Fungsi matematika (prime, modPow)
    imageUtils.js   # Pemrosesan gambar & resize
    metrics.js      # Perhitungan MSE & PSNR
 main.jsx            # Entry point
```

##  Optimasi Performa

Gambar otomatis di-resize ke **max 800600px** untuk mempercepat enkripsi:

| Ukuran | Pixel | Waktu Enkripsi |
|--------|-------|----------------|
| 19201080 | 2M+ | ~60 detik |
| 800600 | 480K | ~10-15 detik  |

##  Build Production

```bash
npm run build
```

Output di folder `dist/` siap untuk deployment.

##  Catatan

- **Keamanan**: ElGamal menggunakan 16-bit prime (untuk demo). Untuk production, gunakan minimal 2048-bit.
- **Performa**: Enkripsi per-pixel lebih lambat dari enkripsi block cipher seperti AES, namun memiliki properti homomorphic.
- **Ukuran**: Ciphertext lebih besar dari plaintext karena setiap pixel disimpan sebagai BigInt.

##  License

 2025 ElGamal Crypto Image. All rights reserved.

---

Made with  using React & Vite
