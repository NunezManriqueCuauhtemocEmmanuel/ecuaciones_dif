import { useRef, useEffect } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

export default function FormulaKatex({ latex, modoDisplay = true, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) {
      try {
        katex.render(latex, ref.current, { throwOnError: false, displayMode: modoDisplay });
      } catch {
        if (ref.current) ref.current.textContent = latex;
      }
    }
  }, [latex, modoDisplay]);
  return <div ref={ref} className={className} />;
}
