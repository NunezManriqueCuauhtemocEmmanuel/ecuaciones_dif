import { useState } from "react";
import FormulaKatex  from "./FormulaKatex";
import GridRaices    from "./GridRaices";
import PasoAPaso     from "./PasoAPaso";

export default function TarjetaResultados({ resultados, grado }) {
  const [copiado,      setCopiado]      = useState(false);
  const [mostrarPasos, setMostrarPasos] = useState(true);

  const copiarSolucion = () => {
    navigator.clipboard.writeText(resultados.solucion).then(() => {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1500);
    });
  };

  return (
    <div className="card results-card">

      <div className="section-label">resultados</div>
      <div className="stats-row">
        <div className="stat">
          <span className="stat-num c3">{grado}</span>
          <span className="stat-label">grado</span>
        </div>
        <div className="stat">
          <span className="stat-num c1">{resultados.cantidadReales}</span>
          <span className="stat-label">raíces reales</span>
        </div>
        <div className="stat">
          <span className="stat-num c2">{resultados.cantidadComplejas}</span>
          <span className="stat-label">raíces complejas</span>
        </div>
      </div>

      <hr className="divider" />

      <div className="section-label">raíces del polinomio característico</div>
      <GridRaices raices={resultados.raices} />

      <hr className="divider" />

      <div className="section-label procedure-label">
        procedimiento paso a paso
        <button className="toggle-steps-btn" onClick={() => setMostrarPasos(v => !v)}>
          {mostrarPasos ? "ocultar" : "mostrar"}
        </button>
      </div>
      {mostrarPasos && <PasoAPaso pasos={resultados.pasos} />}

      <hr className="divider" />

      <div className="section-label">
        solución general
        <button className="copy-btn" onClick={copiarSolucion}>
          {copiado ? "✓ copiado" : "copiar LaTeX"}
        </button>
      </div>
      <div className="solution-box">
        <FormulaKatex latex={resultados.solucion} modoDisplay={true} />
      </div>

    </div>
  );
}
