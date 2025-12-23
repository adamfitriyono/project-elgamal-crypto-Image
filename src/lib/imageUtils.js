/**
 * Mengubah File gambar (dari input HTML) menjadi objek ImageData (array pixel).
 * Otomatis resize jika terlalu besar untuk mempercepat enkripsi.
 */
export const fileToImageData = (file, maxWidth = 800, maxHeight = 600) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // 1. Hitung ukuran optimal (resize jika terlalu besar)
        let width = img.width;
        let height = img.height;

        // Resize jika melebihi maxWidth atau maxHeight
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.floor(width * ratio);
          height = Math.floor(height * ratio);
        }

        // 2. Buat canvas virtual dengan ukuran optimal
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        // 3. Gambar foto ke canvas (dengan resize otomatis)
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // 4. Ambil data pixelnya (R, G, B, Alpha, R, G, B, Alpha...)
        const imageData = ctx.getImageData(0, 0, width, height);
        resolve(imageData);
      };
      img.onerror = reject;
      img.src = event.target.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

/**
 * Mengubah ImageData (array pixel) kembali menjadi URL gambar
 */
export const imageDataToDataUrl = (imageData) => {
  const canvas = document.createElement('canvas');
  canvas.width = imageData.width;
  canvas.height = imageData.height;

  const ctx = canvas.getContext('2d');
  ctx.putImageData(imageData, 0, 0);

  return canvas.toDataURL();
};

/**
 * Helper: Mendapatkan array RGB dari ImageData
 * Membuang channel Alpha (transparansi) karena ElGamal biasanya hanya enkripsi warna.
 */
export const getRGBArray = (imageData) => {
  const { data, width, height } = imageData;
  const rgb = [];

  // Data pixel tersimpan berurutan: [R, G, B, A, R, G, B, A, ...]
  for (let i = 0; i < data.length; i += 4) {
    rgb.push({
      r: data[i], // Red
      g: data[i + 1], // Green
      b: data[i + 2], // Blue
    });
  }
  return { rgb, width, height };
};
