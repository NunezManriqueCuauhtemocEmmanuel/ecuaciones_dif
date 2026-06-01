import { etiquetaRaiz } from "../math/formato";

export default function GridRaices({ raices }) {
  return (
    <div className="roots-grid">
      {raices.map((r, i) => {
        const esReal = Math.abs(r.im) < 1e-8;
        return (
          <div className={`root-chip ${esReal ? "real" : "complex"}`} key={i}>
            <span className="root-index">r_{i + 1}</span>
            <span className="root-value">{etiquetaRaiz(r)}</span>
            <span className={`root-type-tag ${esReal ? "tag-real" : "tag-complex"}`}>
              {esReal ? "real" : "compleja"}
            </span>
          </div>
        );
      })}
    </div>
  );
}
