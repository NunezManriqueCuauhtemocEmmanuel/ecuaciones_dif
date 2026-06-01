// ── Aritmética compleja ───────────────────────────────────────────────────────

export function evaluatePoly(coeffs, x) {
  let re = 0, im = 0;
  for (let i = 0; i < coeffs.length; i++) {
    const c = coeffs[i];
    const newRe = re * x.re - im * x.im + c;
    const newIm = re * x.im + im * x.re;
    re = newRe; im = newIm;
  }
  return { re, im };
}

export function complexDiv(a, b) {
  const denom = b.re * b.re + b.im * b.im;
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
}

export function complexAbs(z) {
  return Math.sqrt(z.re * z.re + z.im * z.im);
}

export function deflateReal(coeffs, r) {
  const result = [];
  let rem = 0;
  for (let i = 0; i < coeffs.length; i++) {
    rem = rem * r + coeffs[i];
    if (i < coeffs.length - 1) result.push(rem);
  }
  return result;
}

export function deflateQuadratic(coeffs, p, q) {
  const n = coeffs.length;
  const result = new Array(n - 2).fill(0);
  result[0] = coeffs[0];
  if (n > 2) result[1] = coeffs[1] - p * result[0];
  for (let i = 2; i < n - 2; i++) {
    result[i] = coeffs[i] - p * result[i - 1] - q * result[i - 2];
  }
  return result;
}
