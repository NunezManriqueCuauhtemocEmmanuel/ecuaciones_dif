import { useState } from "react";
import FormulaKatex from "./FormulaKatex";

export default function PasoAPaso({ pasos }) {
  const [abierto, setAbierto] = useState(pasos.map(() => true));
  const alternar = (i) => setAbierto(prev => prev.map((v, idx) => idx === i ? !v : v));

  return (
    <div className="steps-container">
      {pasos.map((paso, i) => (
        <div className="step" key={i}>
          {i < pasos.length - 1 && <div className="step-connector" />}
          <div className="step-header" onClick={() => alternar(i)}>
            <div className="step-num">{paso.index}</div>
            <div className="step-title">{paso.titulo}</div>
            <button className="step-toggle">{abierto[i] ? "▲" : "▼"}</button>
          </div>
          {abierto[i] && (
            <div className="step-body">
              <div className="step-formula">
                <FormulaKatex latex={paso.latex} modoDisplay={true} />
              </div>
              <p className="step-explanation">{paso.explicacion}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
