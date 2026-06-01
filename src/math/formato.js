export function fmt(n, digits = 4) {
  if (Math.abs(n) < 1e-9) return "0";
  return parseFloat(n.toFixed(digits)).toString();
}

export function etiquetaRaiz(r) {
  if (Math.abs(r.im) < 1e-8) return fmt(r.re);
  const signo = r.im >= 0 ? "+" : "−";
  return `${fmt(r.re)} ${signo} ${fmt(Math.abs(r.im))}i`;
}

export function construirSolucionLatex(roots) {
  const usado = new Array(roots.length).fill(false);
  const terminos = [];
  let ci = 1;

  for (let i = 0; i < roots.length; i++) {
    if (usado[i]) continue;
    const r = roots[i];
    let conjIdx = -1;
    if (Math.abs(r.im) > 1e-8) {
      for (let j = i + 1; j < roots.length; j++) {
        if (!usado[j] && Math.abs(roots[j].re - r.re) < 1e-6 && Math.abs(roots[j].im + r.im) < 1e-6) {
          conjIdx = j; break;
        }
      }
    }
    if (conjIdx !== -1) {
      usado[i] = usado[conjIdx] = true;
      const alpha = fmt(r.re);
      const beta  = fmt(Math.abs(r.im));
      const ePart = Math.abs(r.re) > 1e-9 ? `e^{${alpha}x}` : "";
      terminos.push(`${ePart}\\left(C_{${ci}}\\cos\\!\\left(${beta}x\\right)+C_{${ci+1}}\\sin\\!\\left(${beta}x\\right)\\right)`);
      ci += 2;
    } else {
      usado[i] = true;
      if (Math.abs(r.re) < 1e-9 && Math.abs(r.im) < 1e-9) {
        terminos.push(`C_{${ci}}`);
      } else {
        terminos.push(`C_{${ci}}e^{${fmt(r.re)}x}`);
      }
      ci++;
    }
  }
  return "y(x)=" + terminos.join("+");
}

export function construirProcedimiento(coeffs, roots, degree) {
  const pasos = [];

  const partesEq = [];
  for (let i = 0; i <= degree; i++) {
    const exp = degree - i;
    const c   = fmt(coeffs[i]);
    if (exp === 0)      partesEq.push(c);
    else if (exp === 1) partesEq.push(`${c}y'`);
    else                partesEq.push(`${c}y^{(${exp})}`);
  }
  pasos.push({
    index: 1,
    titulo: "Ecuación diferencial",
    latex: partesEq.join(" + ") + " = 0",
    explicacion: "Partimos de la ED lineal homogénea con coeficientes constantes. La estrategia es proponer una solución de la forma y = e^{rx} y sustituirla.",
  });

  const partesPoly = [];
  for (let i = 0; i <= degree; i++) {
    const exp = degree - i;
    const c   = fmt(coeffs[i]);
    if (exp === 0)      partesPoly.push(c);
    else if (exp === 1) partesPoly.push(`${c}m`);
    else                partesPoly.push(`${c}m^{${exp}}`);
  }
  pasos.push({
    index: 2,
    titulo: "Polinomio característico",
    latex: partesPoly.join(" + ") + " = 0",
    explicacion: "Sustituimos y = e^{rx} en la EDO. Cada derivada de orden k aporta un factor r^k, obteniendo el polinomio característico P(r).",
  });

  if (degree === 2) {
    const a = coeffs[0], b = coeffs[1], c = coeffs[2];
    const disc = b * b - 4 * a * c;
    pasos.push({
      index: 3,
      titulo: "Cálculando",
      latex: `\\Delta = b^2 - 4ac = (${fmt(b)})^2 - 4(${fmt(a)})(${fmt(c)}) = ${fmt(disc)}`,
      explicacion: disc > 0
        ? "Δ > 0 → dos raíces reales distintas."
        : disc === 0
        ? "Δ = 0 → raíz real doble."
        : "Δ < 0 → par de raíces complejas conjugadas.",
    });
  }

  const raicesLatex = roots
    .map((r, i) => {
      if (Math.abs(r.im) < 1e-8) return `m_{${i+1}} = ${fmt(r.re)}`;
      const s = r.im > 0 ? "+" : "-";
      return `m_{${i+1}} = ${fmt(r.re)} ${s} ${fmt(Math.abs(r.im))}i`;
    })
    .join(", \\quad ");

  pasos.push({
    index: degree === 2 ? 4 : 3,
    titulo: "Raíces del polinomio característico",
    latex: raicesLatex,
    explicacion: construirExplicacionRaices(roots),
  });

  const termInfo = construirExplicacionTerminos(roots);
  pasos.push({
    index: degree === 2 ? 5 : 4,
    titulo: "Construcción de la solución",
    latex: termInfo.latex,
    explicacion: termInfo.explicacion,
  });

  pasos.push({
    index: degree === 2 ? 6 : 5,
    titulo: "Solución general",
    latex: construirSolucionLatex(roots),
    explicacion: "La solución general es la combinación lineal de todas las soluciones linealmente independientes. Las constantes C₁, C₂, … se determinan con las condiciones iniciales.",
  });

  return pasos;
}

function construirExplicacionRaices(roots) {
  const reales   = roots.filter(r => Math.abs(r.im) < 1e-8);
  const complejas = roots.filter(r => Math.abs(r.im) >= 1e-8);
  const partes = [];
  if (reales.length > 0)    partes.push(`${reales.length} raíz${reales.length > 1 ? "es" : ""} real${reales.length > 1 ? "es" : ""}`);
  if (complejas.length > 0) partes.push(`${complejas.length / 2} par${complejas.length > 2 ? "es" : ""} de raíces complejas conjugadas`);
  return `Se encontraron: ${partes.join(" y ")}. Cada tipo genera una familia de soluciones distinta.`;
}

function construirExplicacionTerminos(roots) {
  const usado = new Array(roots.length).fill(false);
  const terminos = [];
  const explicaciones = [];
  let ci = 1;

  for (let i = 0; i < roots.length; i++) {
    if (usado[i]) continue;
    const r = roots[i];
    let conjIdx = -1;
    if (Math.abs(r.im) > 1e-8) {
      for (let j = i + 1; j < roots.length; j++) {
        if (!usado[j] && Math.abs(roots[j].re - r.re) < 1e-6 && Math.abs(roots[j].im + r.im) < 1e-6) {
          conjIdx = j; break;
        }
      }
    }
    if (conjIdx !== -1) {
      usado[i] = usado[conjIdx] = true;
      const alpha = fmt(r.re);
      const beta  = fmt(Math.abs(r.im));
      const ePart = Math.abs(r.re) > 1e-9 ? `e^{${alpha}x}` : "";
      terminos.push(`${ePart}\\left(C_{${ci}}\\cos(${beta}x)+C_{${ci+1}}\\sin(${beta}x)\\right)`);
      explicaciones.push(`Raíz compleja m = ${alpha} ± ${beta}i`);
      ci += 2;
    } else {
      usado[i] = true;
      if (Math.abs(r.re) < 1e-9 && Math.abs(r.im) < 1e-9) {
        terminos.push(`C_{${ci}}`);
        explicaciones.push("Raíz m = 0 → término constante");
      } else {
        terminos.push(`C_{${ci}}e^{${fmt(r.re)}x}`);
        explicaciones.push(`Raíz real m = ${fmt(r.re)}`);
      }
      ci++;
    }
  }
  return { latex: terminos.join(" + "), explicacion: explicaciones.join(". ") + "." };
}
