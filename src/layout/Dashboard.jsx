import React, { useState } from 'react';
import './Dashboard.css';
import { Upload, Lock, Unlock, BarChart3, RotateCcw, Loader2, CheckCircle2, Activity, Github, Heart, Shield, Zap } from 'lucide-react';

// 1. Import Library Kriptografi & Image Processing
import { fileToImageData, getRGBArray, imageDataToDataUrl } from '../lib/imageUtils';
import { generateKeys, encryptImage, decryptImage } from '../lib/elgamal';

// 2. Import Library Analisis (Yang baru kita buat)
import { getHistogramData, calculateMSE, calculatePSNR } from '../lib/metrics';
import Histogram from '../components/Histogram';
import StatsTable from '../components/StatsTable';

const Dashboard = () => {
  // --- STATE UTAMA ---
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('Belum ada file dipilih');
  const [status, setStatus] = useState('Siap');
  const [isProcessing, setIsProcessing] = useState(false);

  // --- STATE GAMBAR (URL untuk Tampilan) ---
  const [originalUrl, setOriginalUrl] = useState(null);
  const [encryptedUrl, setEncryptedUrl] = useState(null);
  const [decryptedUrl, setDecryptedUrl] = useState(null);

  // --- STATE DATA (Pixel & Kunci - Disimpan untuk Analisis) ---
  const [keys, setKeys] = useState(null);
  const [cipherData, setCipherData] = useState(null); // Data terenkripsi (BigInt)
  const [originalRGB, setOriginalRGB] = useState(null); // Data Pixel Asli
  const [decryptedRGB, setDecryptedRGB] = useState(null); // Data Pixel Hasil Dekripsi
  const [imageMeta, setImageMeta] = useState({ width: 0, height: 0 });

  // --- STATE ANALISIS (Hasil Perhitungan) ---
  const [histogramData, setHistogramData] = useState(null); // Data Grafik
  const [metrics, setMetrics] = useState(null); // Data PSNR & MSE

  // ----------------------------------------------------------------
  // 1. FUNGSI UPLOAD
  // ----------------------------------------------------------------
  const handleFileChange = async (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setFileName(selectedFile.name);

      // Reset semua data lama saat ganti gambar
      resetAllData();

      // Tampilkan preview gambar asli
      setOriginalUrl(URL.createObjectURL(selectedFile));
    }
  };

  const resetAllData = () => {
    setEncryptedUrl(null);
    setDecryptedUrl(null);
    setCipherData(null);
    setKeys(null);
    setOriginalRGB(null);
    setDecryptedRGB(null);
    setHistogramData(null);
    setMetrics(null);
    setStatus('Siap');
  };

  // ----------------------------------------------------------------
  // 2. FUNGSI ENKRIPSI
  // ----------------------------------------------------------------
  const handleEncrypt = async () => {
    if (!file) return alert('Pilih gambar dulu!');

    setIsProcessing(true);
    setStatus('Sedang membaca gambar...');

    setTimeout(async () => {
      try {
        // A. Baca Gambar (dengan auto-resize untuk performa)
        const imageData = await fileToImageData(file, 800, 600);
        const { rgb, width, height } = getRGBArray(imageData);

        setImageMeta({ width, height });
        setOriginalRGB(rgb); // Simpan data asli untuk analisis nanti

        // Info jumlah pixel
        const totalPixels = rgb.length;
        console.log(`Ukuran: ${width}x${height} (${totalPixels.toLocaleString()} pixels)`);

        // B. Generate Key
        setStatus(`Mengenkripsi ${totalPixels.toLocaleString()} pixel...`);
        const newKeys = generateKeys(16); // 16-bit
        setKeys(newKeys);

        // C. Proses Enkripsi
        const result = encryptImage(rgb, newKeys.publicKey);
        setCipherData(result.encryptedData);

        // D. Tampilkan Visualisasi Noise
        const noiseImageData = new ImageData(new Uint8ClampedArray(result.previewData.flatMap((p) => [p.r, p.g, p.b, 255])), width, height);
        setEncryptedUrl(imageDataToDataUrl(noiseImageData));

        setStatus(`Enkripsi Selesai (${width}x${height})`);
      } catch (error) {
        console.error(error);
        alert('Gagal Enkripsi: ' + error.message);
      }
      setIsProcessing(false);
    }, 100);
  };

  // ----------------------------------------------------------------
  // 3. FUNGSI DEKRIPSI
  // ----------------------------------------------------------------
  const handleDecrypt = () => {
    if (!cipherData || !keys) return alert('Belum ada data terenkripsi!');

    setIsProcessing(true);
    setStatus('Sedang mendekripsi...');

    setTimeout(() => {
      try {
        const resultRGB = decryptImage(cipherData, keys.privateKey, keys.publicKey);
        setDecryptedRGB(resultRGB); // Simpan hasil dekripsi untuk analisis

        // Ubah jadi gambar
        const restoredImageData = new ImageData(new Uint8ClampedArray(resultRGB.flatMap((p) => [p.r, p.g, p.b, 255])), imageMeta.width, imageMeta.height);

        setDecryptedUrl(imageDataToDataUrl(restoredImageData));
        setStatus('Dekripsi Selesai');
      } catch (error) {
        console.error(error);
        alert('Gagal Dekripsi');
      }
      setIsProcessing(false);
    }, 100);
  };

  // ----------------------------------------------------------------
  // 4. FUNGSI ANALISIS
  // ----------------------------------------------------------------
  const handleAnalyze = () => {
    if (!originalRGB) return alert('Belum ada gambar untuk dianalisis!');

    setIsProcessing(true);
    setStatus('Menghitung Histogram & PSNR...');

    setTimeout(() => {
      // A. Hitung Histogram (ambil dari gambar Asli atau Hasil Dekripsi)
      // Jika sudah didekripsi,tampilkan histogram hasil dekripsi untuk dibandingkan
      // Jika belum, tampilkan histogram asli saja.
      const targetRGB = decryptedRGB || originalRGB;
      const histo = getHistogramData(targetRGB);
      setHistogramData(histo);

      // B. Hitung PSNR & MSE
      if (originalRGB && decryptedRGB) {
        const mse = calculateMSE(originalRGB, decryptedRGB);
        const psnr = calculatePSNR(mse);
        setMetrics({ mse, psnr });
      } else {
        setMetrics(null);
      }

      setStatus('Analisis Selesai');
      setIsProcessing(false);
    }, 100);
  };

  const handleReset = () => {
    setFile(null);
    setFileName('Belum ada file dipilih');
    setOriginalUrl(null);
    resetAllData();
  };

  // ----------------------------------------------------------------
  // TAMPILAN (UI)
  // ----------------------------------------------------------------
  return (
    <>
      <div className="main-content">
        <div className="content-wrapper">
          {/* HEADER */}
          <header className="dashboard-header">
            <h1 className="dashboard-title">🔐 ElGamal Crypto Image</h1>
            <p className="dashboard-subtitle">Enkripsi Gambar Berbasis Algoritma ElGamal dengan Analisis MSE & PSNR</p>
          </header>

          {/* CONTROL PANEL */}
          <section className="control-panel">
            <div className="upload-group">
              <label className="input-label-text">Source Image</label>
              <div className="file-input-wrapper">
                <label htmlFor="file-upload" className="custom-file-upload">
                  <Upload size={18} /> Pilih File Gambar
                </label>
                <span className="file-name">{fileName}</span>
                <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
              </div>
            </div>

            <div className="btn-group">
              <button onClick={handleEncrypt} disabled={isProcessing} className="btn btn-primary">
                {isProcessing && status.includes('Enkripsi') ? (
                  <>
                    <Loader2 size={18} className="spin" /> Memproses...
                  </>
                ) : (
                  <>
                    <Lock size={18} /> Enkripsi
                  </>
                )}
              </button>
              <button onClick={handleDecrypt} disabled={isProcessing || !cipherData} className="btn btn-secondary">
                <Unlock size={18} /> Dekripsi
              </button>
              <button onClick={handleAnalyze} disabled={isProcessing || !originalRGB} className="btn btn-secondary">
                <BarChart3 size={18} /> Analisis
              </button>
              <button onClick={handleReset} className="btn btn-danger">
                <RotateCcw size={18} /> Reset
              </button>
            </div>
          </section>

          {/* STATUS BAR */}
          <div className="status-bar">
            {isProcessing ? <Loader2 size={18} className="spin" /> : <CheckCircle2 size={18} />}
            <span>Status: {status}</span>
          </div>

          {/* GRID GAMBAR */}
          <div className="card-grid">
            {/* 1. ASLI */}
            <div className="card">
              <div className="card-header">1. Citra Asli</div>
              <div className="card-body">{originalUrl ? <img src={originalUrl} alt="Original" className="preview-image" /> : <div className="placeholder-box">Preview Image</div>}</div>
            </div>

            {/* 2. ENKRIPSI */}
            <div className="card">
              <div className="card-header">2. Hasil Enkripsi (Cipher)</div>
              <div className="card-body">{encryptedUrl ? <img src={encryptedUrl} alt="Encrypted" className="preview-image" /> : <div className="placeholder-box">Noise Pattern</div>}</div>
            </div>

            {/* 3. DEKRIPSI */}
            <div className="card">
              <div className="card-header">3. Hasil Dekripsi</div>
              <div className="card-body">{decryptedUrl ? <img src={decryptedUrl} alt="Decrypted" className="preview-image" /> : <div className="placeholder-box">Recovered Image</div>}</div>
            </div>
          </div>

          {/* SECTION ANALISIS (Otomatis muncul jika ada data) */}
          <div className="analytics-section">
            <h3 className="analytics-title">Metrik Kualitas Citra</h3>

            <div className="analytics-grid">
              {/* Bagian Grafik Histogram */}
              <div className="card analytics-card">
                <div className="card-header">Histogram RGB</div>
                <div className="card-body" style={{ padding: '20px', minHeight: 'auto' }}>
                  {histogramData ? <Histogram data={histogramData} title="Distribusi Warna Pixel" /> : <div className="placeholder-message">Klik tombol "Analisis" untuk melihat grafik.</div>}
                </div>
              </div>

              {/* Bagian Tabel Skor */}
              <div className="card analytics-card">
                <div className="card-header">Skor Statistik</div>
                <div className="card-body" style={{ padding: '20px', minHeight: 'auto' }}>
                  {metrics ? <StatsTable metrics={metrics} /> : <div className="placeholder-message">Lakukan Enkripsi & Dekripsi dulu, lalu klik Analisis.</div>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <Shield size={24} />
              <span className="footer-logo-text">ElGamal Crypto</span>
            </div>
            <p className="footer-description">Aplikasi enkripsi gambar berbasis algoritma ElGamal dengan analisis metrik MSE & PSNR.</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Teknologi</h4>
            <ul className="footer-list">
              <li>
                <Zap size={16} /> React 19
              </li>
              <li>
                <Zap size={16} /> Vite
              </li>
              <li>
                <Zap size={16} /> Chart.js
              </li>
              <li>
                <Zap size={16} /> Lucide Icons
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Algoritma</h4>
            <ul className="footer-list">
              <li>ElGamal Encryption</li>
              <li>Discrete Logarithm</li>
              <li>MSE Calculation</li>
              <li>PSNR Analysis</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-list">
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Github size={16} /> GitHub
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  API Reference
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© 2025 ElGamal Crypto Image. All rights reserved.</p>
          <p className="footer-made">
            Made with <Heart size={14} className="footer-heart" /> using React & Vite
          </p>
        </div>
      </footer>
    </>
  );
};

export default Dashboard;
