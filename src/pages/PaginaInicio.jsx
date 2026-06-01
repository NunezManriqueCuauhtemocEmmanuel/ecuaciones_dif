import { useNavigate } from "react-router-dom";
import Footer from "../components/footbar";

export default function WelcomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: "λ",
      title: "Polinomio característico",
      desc: "Calcula automáticamente las raíces reales y complejas para cualquier grado.",
    },
    {
      icon: "∂",
      title: "Procedimiento paso a paso",
      desc: "Cada etapa del proceso explicada y renderizada con notación matemática real.",
    },
    {
      icon: "∑",
      title: "Solución general",
      desc: "Construye y muestra la solución con exponenciales, senos y cosenos en LaTeX.",
    },
    {
      icon: "⚡",
      title: "Hasta grado 10",
      desc: "Método de Laguerre con deflación para ecuaciones de alto grado con precisión numérica.",
    },
  ];

  return (
    <div className="welcome-page">
      
      <section className="hero">
        <div className="hero-glow" />
        <div className="hero-badge">
          <span className="hero-badge-dot" />
            Deriva
        </div>

        <h1 className="hero-title">Deriva</h1>

        <h2>
          Resuelve ecuaciones<br />
          <span className="hero-title-accent">diferenciales</span> al instante
        </h2>

        <p className="hero-subtitle">
          Ingresa los coeficientes de tu EDO lineal homogénea con coeficientes constantes
          y obtén las raíces, el procedimiento completo y la solución general renderizada.
        </p>

        <div className="hero-actions">
          <button className="btn btn-hero" onClick={() => navigate("/solver")}>
            Comenzar a resolver
            <span className="btn-arrow">→</span>
          </button>
        </div>

        {/* Fórmula decorativa */}
        <div className="hero-formula-row">
          <div className="hero-formula">
            <span className="hf-gray">a</span>
            <sub className="hf-gray">n</sub>
            <span className="hf-white">y</span>
            <sup className="hf-white">(n)</sup>
            <span className="hf-gray"> + ··· + </span>
            <span className="hf-gray">a</span>
            <sub className="hf-gray">1</sub>
            <span className="hf-white">y′</span>
            <span className="hf-gray"> + </span>
            <span className="hf-gray">a</span>
            <sub className="hf-gray">0</sub>
            <span className="hf-white">y</span>
            <span className="hf-gray"> = 0</span>
          </div>
          <span className="hf-arrow">⟶</span>
          <div className="hero-formula">
            <span className="hf-accent">y</span>
            <span className="hf-gray"> = </span>
            <span className="hf-accent">C</span>
            <sub className="hf-accent">1</sub>
            <span className="hf-accent">e</span>
            <sup className="hf-accent">r₁x</sup>
            <span className="hf-gray"> + </span>
            <span className="hf-accent">C</span>
            <sub className="hf-accent">2</sub>
            <span className="hf-accent">e</span>
            <sup className="hf-accent">r₂x</sup>
            <span className="hf-gray"> + ···</span>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="features-section">
        <p className="features-label">¿Qué incluye?</p>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA final ── */}
      <section className="cta-section">
        <div className="cta-box">
          <h2 className="cta-title">Listo para resolver</h2>
          <p className="cta-desc">
            Introduce el grado y los coeficientes. El resto es automático.
          </p>
          <button className="btn btn-hero" onClick={() => navigate("/solver")}>
            Ir al solucionador
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </section>
       <Footer />
    </div>
  );
}
