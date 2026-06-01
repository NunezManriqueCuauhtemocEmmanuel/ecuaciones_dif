import { Routes, Route } from "react-router-dom";
import "./style/global.css";
import PaginaInicio      from "./pages/PaginaInicio";
import SolucionadorLineal from "./pages/SolucionadorLineal";
import Footer from "./components/footbar";

export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/"       element={<PaginaInicio />} />
        <Route path="/solver" element={<SolucionadorLineal />} />
      </Routes>
      <Footer />
    </div>
  );
}