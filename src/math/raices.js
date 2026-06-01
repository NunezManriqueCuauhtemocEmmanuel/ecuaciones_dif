import { evaluatePoly, complexDiv, complexAbs, deflateReal, deflateQuadratic } from "./complejo";

export function findRoots(coeffsIn) {
  const roots = [];
  let coeffs = [...coeffsIn];

  while (coeffs.length > 1 && Math.abs(coeffs[0]) < 1e-12) coeffs.shift();

  const degree = coeffs.length - 1;
  if (degree === 0) return roots;

  if (degree === 1) {
    roots.push({ re: -coeffs[1] / coeffs[0], im: 0 });
    return roots;
  }

  if (degree === 2) {
    const a = coeffs[0], b = coeffs[1], c = coeffs[2];
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      roots.push({ re: (-b + Math.sqrt(disc)) / (2 * a), im: 0 });
      roots.push({ re: (-b - Math.sqrt(disc)) / (2 * a), im: 0 });
    } else {
      const sqrtDisc = Math.sqrt(-disc);
      roots.push({ re: -b / (2 * a), im:  sqrtDisc / (2 * a) });
      roots.push({ re: -b / (2 * a), im: -sqrtDisc / (2 * a) });
    }
    return roots;
  }

  const norm = coeffs[0];
  const c = coeffs.map(v => v / norm);
  let currentCoeffs = [...c];
  let remaining = currentCoeffs.length - 1;

  while (remaining >= 1) {
    if (remaining === 1) {
      roots.push({ re: -currentCoeffs[1] / currentCoeffs[0], im: 0 });
      break;
    }
    if (remaining === 2) {
      const sub = currentCoeffs;
      const a = sub[0], b2 = sub[1], c2 = sub[2];
      const disc = b2 * b2 - 4 * a * c2;
      if (disc >= 0) {
        roots.push({ re: (-b2 + Math.sqrt(disc)) / (2 * a), im: 0 });
        roots.push({ re: (-b2 - Math.sqrt(disc)) / (2 * a), im: 0 });
      } else {
        const sq = Math.sqrt(-disc);
        roots.push({ re: -b2 / (2 * a), im:  sq / (2 * a) });
        roots.push({ re: -b2 / (2 * a), im: -sq / (2 * a) });
      }
      break;
    }

    let x = { re: Math.random() * 2 - 1, im: Math.random() * 2 - 1 };
    const n = remaining;

    for (let iter = 0; iter < 800; iter++) {
      const px = evaluatePoly(currentCoeffs, x);
      if (complexAbs(px) < 1e-10) break;
      const d1  = currentCoeffs.slice(0, -1).map((coef, i) => coef * (n - i));
      const dpx = evaluatePoly(d1, x);
      const d2   = d1.slice(0, -1).map((coef, i) => coef * (n - 1 - i));
      const d2px = evaluatePoly(d2, x);
      const ratio  = complexDiv(dpx,  px);
      const ratio2 = complexDiv(d2px, px);
      const H = {
        re: ratio.re * ratio.re - ratio.im * ratio.im - ratio2.re,
        im: 2 * ratio.re * ratio.im - ratio2.im,
      };
      const scaleH = { re: H.re * (n - 1), im: H.im * (n - 1) };
      const absH   = complexAbs(scaleH);
      const argH   = Math.atan2(scaleH.im, scaleH.re) / 2;
      const sqrtH  = { re: Math.sqrt(absH) * Math.cos(argH), im: Math.sqrt(absH) * Math.sin(argH) };
      const plus   = { re: ratio.re + sqrtH.re, im: ratio.im + sqrtH.im };
      const minus  = { re: ratio.re - sqrtH.re, im: ratio.im - sqrtH.im };
      const denom  = complexAbs(plus) > complexAbs(minus) ? plus : minus;
      const a      = complexDiv({ re: n, im: 0 }, denom);
      x = { re: x.re - a.re, im: x.im - a.im };
      if (complexAbs(a) < 1e-12) break;
    }

    for (let iter = 0; iter < 50; iter++) {
      const px = evaluatePoly(currentCoeffs, x);
      const dp = evaluatePoly(
        currentCoeffs.slice(0, -1).map((coef, i) => coef * (remaining - i)), x
      );
      if (complexAbs(dp) < 1e-14) break;
      const step = complexDiv(px, dp);
      x = { re: x.re - step.re, im: x.im - step.im };
      if (complexAbs(step) < 1e-12) break;
    }

    if (Math.abs(x.im) < 1e-8) {
      x.im = 0;
      roots.push({ re: x.re, im: 0 });
      currentCoeffs = deflateReal(currentCoeffs, x.re);
      remaining--;
    } else {
      roots.push({ re: x.re, im:  x.im });
      roots.push({ re: x.re, im: -x.im });
      const p = -2 * x.re;
      const q = x.re * x.re + x.im * x.im;
      currentCoeffs = deflateQuadratic(currentCoeffs, p, q);
      remaining -= 2;
    }
  }

  return roots;
}
