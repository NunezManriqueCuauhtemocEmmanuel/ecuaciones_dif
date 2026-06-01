import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { findRoots }                                        from "../math/raices";
import { construirSolucionLatex, construirProcedimiento }  from "../math/formato";
import EntradaEcuacion   from "../components/EntradaEcuacion";
import TarjetaResultados from "../components/TarjetaResultados";

export default function SolucionadorLineal() {
  const navegar = useNavigate();

  const [grado,       setGrado]       = useState(2);
  const [coeficientes, setCoeficientes] = useState(["1", "0", "1"]);
  const [resultados,  setResultados]  = useState(null);
  const [error,       setError]       = useState("");

  const manejarGrado = (val) => {
    const g = Math.max(1, parseInt(val) || 1);
    setGrado(g);
    setCoeficientes(Array(g + 1).fill("1"));
    setResultados(null);
    setError("");
  };

  const manejarCoeficiente = (i, val) => {
    const siguiente = [...coeficientes];
    siguiente[i] = val;
    setCoeficientes(siguiente);
  };

  const resolver = useCallback(() => {
    setError("");
    const nums = coeficientes.map(c => parseFloat(c));
    if (nums.some(isNaN))           { setError("Todos los coeficientes deben ser números válidos."); return; }
    if (Math.abs(nums[0]) < 1e-14) { setError("El coeficiente principal (aₙ) no puede ser 0.");    return; }

    try {
      const raices = findRoots(nums);
      raices.sort((a, b) => {
        const ai = Math.abs(a.im) < 1e-8 ? 0 : 1;
        const bi = Math.abs(b.im) < 1e-8 ? 0 : 1;
        return ai - bi || b.re - a.re;
      });
      const solucion        = construirSolucionLatex(raices);
      const pasos           = construirProcedimiento(nums, raices, grado);
      const cantidadReales   = raices.filter(r => Math.abs(r.im) < 1e-8).length;
      const cantidadComplejas = raices.length - cantidadReales;
      setResultados({ raices, solucion, pasos, cantidadReales, cantidadComplejas });
    } catch (e) {
      setError("Error al calcular las raíces: " + e.message);
    }
  }, [coeficientes, grado]);

  const reiniciar = () => {
    setGrado(2); setCoeficientes(["1", "0", "1"]);
    setResultados(null); setError("");
  };

  return (
    <>
      <header className="solver-header">
        <button className="back-btn" onClick={() => navegar("/")}>← Inicio</button>
        <div className="solver-header-logo">
          <span className="logo-symbol">∂</span>
          <span className="logo-text">Der<span className="logo-accent">iva</span></span>
        </div>
      </header>

      <main className="solver-main">
        <div className="page-container">
          <header className="page-header">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
                Deriva
            </div>
            <h2 className="page-title">Solucionador de ecuaciones diferenciales lineales con coeficientes constantes</h2>
            <p className="page-subtitle">
              Ingresa los coeficientes de la ecuación diferencial y obtén las raíces,
              el procedimiento completo y la solución general renderizada.
            </p>
          </header>

          <EntradaEcuacion
            grado={grado}
            coeficientes={coeficientes}
            onGrado={manejarGrado}
            onCoeficiente={manejarCoeficiente}
            onResolver={resolver}
            onReiniciar={reiniciar}
            error={error}
          />

          {resultados && <TarjetaResultados resultados={resultados} grado={grado} />}
        </div>
      </main>
    </>
  );
}