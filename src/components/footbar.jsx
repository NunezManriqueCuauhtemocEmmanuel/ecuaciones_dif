export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">
          <span className="footer-logo-sym">∂</span>
          <span className="footer-logo-text">Der<span className="footer-logo-accent">iva</span></span>
        </div>

        <p className="footer-creado-por">CREADO POR</p>

        <div className="footer-nombres">
          <span>Nuñez Manrique Cuauhtemoc Emmanuel</span>
          <span className="footer-sep">|</span>
          <span>Peña Romero Alora Dana</span>
        </div>

        <p className="footer-institucion">
          Ecuaciones Diferenciales · ESCOM · 2026
        </p>
      </div>
    </footer>
  );
}