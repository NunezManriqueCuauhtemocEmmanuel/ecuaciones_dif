export default function EntradaEcuacion({ grado, coeficientes, onGrado, onCoeficiente, onResolver, onReiniciar, error }) {
  const subs = "₀₁₂₃₄₅₆₇₈₉";

  const etiquetaCoef = (i) => {
    const exp = grado - i;
    if (exp === 0) return "a₀ (término libre)";
    if (exp === 1) return "a₁ (y')";
    const sub = exp.toString().split("").map(d => subs[d]).join("");
    return `a${sub} (y^(${exp}))`;
  };

  const vistaPrevia = () => {
    const partes = [];
    for (let i = 0; i <= grado; i++) {
      const exp = grado - i;
      const c   = coeficientes[i] !== "" ? coeficientes[i] : "?";
      if (exp === 0)      partes.push(`${c}`);
      else if (exp === 1) partes.push(`${c}y'`);
      else {
        const primes = exp <= 4 ? "'".repeat(exp) : `^(${exp})`;
        partes.push(`${c}y${primes}`);
      }
    }
    return partes.join(" + ") + " = 0";
  };

  return (
    <div className="card">
      <div className="section-label">configuración</div>

      <div className="degree-row">
        <label>Grado de la EDO:</label>
        <input
          type="number" className="degree-input"
          value={grado} min={1}
          onChange={e => onGrado(e.target.value)}
        />
        <span className="hint">min 1</span>
      </div>

      <div className="section-label">ecuación</div>
      <div className="eq-display">{vistaPrevia()}</div>

      <div className="section-label">coeficientes</div>
      <div className="coeffs-grid">
        {coeficientes.map((val, i) => (
          <div className="coeff-field" key={i}>
            <label>{etiquetaCoef(i)}</label>
            <input
              type="number" step="any" value={val}
              onChange={e => onCoeficiente(i, e.target.value)}
              placeholder="0"
            />
          </div>
        ))}
      </div>

      <div className="btn-row">
        <button className="btn btn-primary" onClick={onResolver}>⟶ Resolver</button>
        <button className="btn btn-secondary" onClick={onReiniciar}>Reiniciar</button>
      </div>

      {error && <div className="error-box">⚠ {error}</div>}
    </div>
  );
}