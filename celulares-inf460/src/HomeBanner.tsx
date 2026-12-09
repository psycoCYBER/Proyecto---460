import { Link } from "react-router-dom";
import type { Lang } from "./PreferencesBar";

interface HomeBannerProps {
  lang: Lang;
}

function HomeBanner({ lang }: HomeBannerProps) {
  const isEs = lang === "es";

  return (
    <section className="hero-banner">
      <h2>
        {isEs
          ? "Promoción y Venta de Celulares"
          : "Cell Phone Promotion and Sales"}
      </h2>
      <p>
        {isEs
          ? "Equipos liberados, garantía oficial y atención directa. Revisa nuestro catálogo, registra modelos en la lista o consulta el catálogo externo desde API."
          : "Unlocked devices, official warranty, and direct support. Check our catalog, register models in the list, or browse the external API catalog."}
      </p>
      <div className="hero-links">
        <Link to="/catalogo">{isEs ? "Ver Celulares" : "View Phones"}</Link>
        <Link to="/registro">{isEs ? "Ir al Formulario" : "Go to Form"}</Link>
        <Link to="/ubicacion">{isEs ? "Ver Mapa" : "View Map"}</Link>
      </div>
    </section>
  );
}

export default HomeBanner;