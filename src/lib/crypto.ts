export function deterministicHash(message: string, r: bigint, q: bigint): bigint {
  let hashVal = 0n;
  for (let i = 0; i < message.length; i++) {
    hashVal = hashVal * 31n + BigInt(message.charCodeAt(i));
  }
  let e = (hashVal + r) % q;
  if (e < 0n) {
    e += q;
  }
  return e;
}

// Modular arithmetic using BigInt
export function modPow(base: bigint, exponent: bigint, modulus: bigint): bigint {
  if (modulus === 1n) return 0n;
  let result = 1n;
  base = base % modulus;
  while (exponent > 0n) {
    if (exponent % 2n === 1n) {
      result = (result * base) % modulus;
    }
    exponent = exponent / 2n;
    base = (base * base) % modulus;
  }
  return result;
}

export function generateSignature(
  p: bigint,
  q: bigint,
  g: bigint,
  x: bigint,
  k: bigint,
  message: string
) {
  // y = g^x mod p
  const y = modPow(g, x, p);

  // r = g^k mod p
  const r = modPow(g, k, p);

  // e = hash(message, r) mod q
  const e = deterministicHash(message, r, q);

  // s = (k + x * e) mod q
  let s = (k + x * e) % q;
  if (s < 0n) {
    s += q;
  }

  return { y, r, e, s };
}
