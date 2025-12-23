/**
 * Menghitung Histogram (Frekuensi kemunculan nilai pixel 0-255)
 * Output: { r: [...], g: [...], b: [...] }
 */
export const getHistogramData = (rgbArray) => {
  const r = new Array(256).fill(0);
  const g = new Array(256).fill(0);
  const b = new Array(256).fill(0);

  rgbArray.forEach((pixel) => {
    r[pixel.r]++;
    g[pixel.g]++;
    b[pixel.b]++;
  });

  return { r, g, b };
};

/**
 * Menghitung MSE (Mean Squared Error)
 * Selisih rata-rata antara gambar asli vs gambar hasil
 */
export const calculateMSE = (originalRGB, comparedRGB) => {
  if (originalRGB.length !== comparedRGB.length) return -1;

  let sumError = 0;
  for (let i = 0; i < originalRGB.length; i++) {
    const diffR = originalRGB[i].r - comparedRGB[i].r;
    const diffG = originalRGB[i].g - comparedRGB[i].g;
    const diffB = originalRGB[i].b - comparedRGB[i].b;
    
    // Kuadratkan selisihnya
    sumError += (diffR * diffR + diffG * diffG + diffB * diffB);
  }

  // Dibagi total komponen warna (Jumlah pixel * 3 channel)
  return sumError / (originalRGB.length * 3);
};

/**
 * Menghitung PSNR (Peak Signal-to-Noise Ratio)
 * Semakin tinggi nilainya (biasanya > 30dB), semakin mirip gambarnya.
 * Jika Infinity, berarti gambar 100% sama persis.
 */
export const calculatePSNR = (mse) => {
  if (mse === 0) return Infinity; // Identik sempurna
  const maxPixelValue = 255;
  return 10 * Math.log10((maxPixelValue ** 2) / mse);
};