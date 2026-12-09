export interface Phone {
  id: number;
  brand: string;
  model: string;
  price: number;
  specs: string;
  image: string;
}

interface PhoneCatalogProps {
  phones: Phone[];
}

function PhoneCatalog({ phones }: PhoneCatalogProps) {
  return (
    <section className="page-section">
      <h2>Catálogo y Galería de Celulares</h2>
      <div className="cards-grid">
        {phones.map((phone) => (
          <div key={phone.id} className="phone-card">
            <img src={phone.image} alt={`${phone.brand} ${phone.model}`} />
            <h3>
              {phone.brand} - {phone.model}
            </h3>
            <p>Precio: ${phone.price} USD</p>
            <p>Características: {phone.specs}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PhoneCatalog;