import { useEffect, useState } from "react";

interface ApiPhone {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
}

function ApiPhones() {
  const [items, setItems] = useState<ApiPhone[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/smartphones")
      .then((res) => {
        if (!res.ok) throw new Error("Error al consultar la API");
        return res.json();
      })
      .then((data) => {
        setItems(data.products || []);
        setLoading(false);
      })
      .catch(() => {
        setError("No se pudieron cargar los celulares desde la API externa.");
        setLoading(false);
      });
  }, []);

  return (
    <section className="page-section">
      <h2>Celulares desde API Externa</h2>
      {loading && <p>Cargando equipos...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <div className="cards-grid">
        {items.map((phone) => (
          <div key={phone.id} className="phone-card">
            <img src={phone.thumbnail} alt={phone.title} />
            <h3>{phone.title}</h3>
            <p>Precio: ${phone.price} USD</p>
            <p>{phone.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ApiPhones;