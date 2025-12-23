import bigInt from 'big-integer';
import { generatePrime, findPrimitiveRoot, randomBigInt } from './mathUtils';

/**
 * TAHAP 1: PEMBANGKITAN KUNCI (KEY GENERATION)
 * Menghasilkan Public Key (p, g, y) dan Private Key (x)
 */
export const generateKeys = (bitLength = 16) => {
  const p = generatePrime(bitLength);
  const g = findPrimitiveRoot(p);
  const x = randomBigInt(2, p.minus(2)); // Private Key
  const y = g.modPow(x, p); // Public Key (y = g^x mod p)

  return {
    publicKey: { p, g, y },
    privateKey: { x }
  };
};

/**
 * TAHAP 2: ENKRIPSI
 * Pesan (M) berupa nilai pixel RGB (0-255).
 * Syarat: Nilai p harus > 255 (Max nilai pixel).
 */
export const encryptImage = (rgbArray, publicKey) => {
  const { p, g, y } = publicKey;
  const encryptedData = []; // Data asli (BigInt) untuk dekripsi nanti
  const previewData = [];   // Data visual (0-255) untuk ditampilkan di layar

  // Loop setiap pixel
  for (let i = 0; i < rgbArray.length; i++) {
    const pixel = rgbArray[i];
    const k = randomBigInt(1, p.minus(2)); // Nilai k acak setiap pixel

    // Rumus ElGamal:
    // a = g^k mod p
    // b = (y^k * M) mod p
    const a = g.modPow(k, p);
    
    // Enkripsi Red
    const mR = bigInt(pixel.r);
    const bR = y.modPow(k, p).multiply(mR).mod(p);

    // Enkripsi Green
    const mG = bigInt(pixel.g);
    const bG = y.modPow(k, p).multiply(mG).mod(p);

    // Enkripsi Blue
    const mB = bigInt(pixel.b);
    const bB = y.modPow(k, p).multiply(mB).mod(p);

    // Simpan data asli (Objek a dan b)
    encryptedData.push({
      a: a,
      b: { r: bR, g: bG, b: bB }
    });

    //visualisasi 
    previewData.push({
      r: Number(bR.mod(256)), 
      g: Number(bG.mod(256)), 
      b: Number(bB.mod(256))
    });
  }

  return { encryptedData, previewData };
};

/**
 * TAHAP 3: DEKRIPSI
 * Mengembalikan (a, b) menjadi pesan (M)
 */
export const decryptImage = (cipherArray, privateKey, publicKey) => {
  const { x } = privateKey;
  const { p } = publicKey;
  const decryptedData = [];
  
  // Rumus Dekripsi: M = b * (a^x)^-1 mod p
  // Atau lebih mudah: M = b * a^(p-1-x) mod p (Fermat's Little Theorem)
  
  for (let i = 0; i < cipherArray.length; i++) {
    const { a, b } = cipherArray[i];

    // Hitung s = a^x mod p
    const s = a.modPow(x, p);
    // Hitung inverse s (s^-1)
    const sInverse = s.modInv(p);

    // Dekripsi RGB
    const mR = b.r.multiply(sInverse).mod(p);
    const mG = b.g.multiply(sInverse).mod(p);
    const mB = b.b.multiply(sInverse).mod(p);

    decryptedData.push({
      r: Number(mR),
      g: Number(mG),
      b: Number(mB)
    });
  }

  return decryptedData;
};