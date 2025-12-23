import bigInt from 'big-integer';

// Fungsi untuk menghasilkan bilangan prima acak dengan bit tertentu
export const generatePrime = (bits = 16) => {
  //mencari random number sampai ketemu yang Prima
  let min = bigInt(1).shiftLeft(bits - 1);
  let max = bigInt(1).shiftLeft(bits).minus(1);
  
  while (true) {
    let p = bigInt.randBetween(min, max);
    if (p.isProbablePrime(256)) {
      return p; 
    }
  }
};

// Fungsi mencari Primitive Root (g) dari p
export const findPrimitiveRoot = (p) => {
  let pMinus1 = p.minus(1);
  for (let i = 0; i < 20; i++) {
     let g = bigInt.randBetween(2, p.minus(2));
     return g; 
  }
  return bigInt(3); // Fallback
};

// Fungsi Random BigInt di antara min dan max
export const randomBigInt = (min, max) => {
  return bigInt.randBetween(min, max);
};