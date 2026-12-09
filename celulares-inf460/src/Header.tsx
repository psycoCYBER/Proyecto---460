import { Link } from "react-router-dom";
import type { Lang } from "./PreferencesBar";

interface HeaderProps {
  title: string;
  lang: Lang;
}

function Header({ title, lang }: HeaderProps) {
  const isEs = lang === "es";

  return (
    <header className="site-header">
      <h1>{title}</h1>
      <nav>
        <Link to="/">{isEs ? "Inicio" : "Home"}</Link>
        <Link to="/catalogo">{isEs ? "Galería" : "Gallery"}</Link>
        <Link to="/registro">{isEs ? "Formulario y Lista" : "Form & List"}</Link>
        <Link to="/ubicacion">{isEs ? "Ubicación" : "Location"}</Link>
        <Link to="/api">{isEs ? "API Celulares" : "API Phones"}</Link>
      </nav>
    </header>
  );
}

export default Header;