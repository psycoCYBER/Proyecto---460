import { useState } from "react";
import type { Phone } from "./PhoneCatalog";

interface PhoneFormProps {
  onAddPhone: (phone: Phone) => void;
}

const DEFAULT_IMG =
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80";

function PhoneForm({ onAddPhone }: PhoneFormProps) {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");
  const [specs, setSpecs] = useState("");
  const [image, setImage] = useState(DEFAULT_IMG);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand.trim() || !model.trim() || !price.trim()) {
      setErrorMsg("Completa marca, modelo y precio antes de guardar.");
      return;
    }

    const newPhone: Phone = {
      id: Date.now(),
      brand: brand.trim(),
      model: model.trim(),
      price: Number(price),
      specs: specs.trim() || "Pantalla AMOLED, 128GB, 5000 mAh",
      image: image.trim() || DEFAULT_IMG,
    };

    onAddPhone(newPhone);
    setBrand("");
    setModel("");
    setPrice("");
    setSpecs("");
    setImage(DEFAULT_IMG);
    setErrorMsg("");
  };

  return (
    <form onSubmit={handleSubmit} className="phone-form">
      <h2>Registrar Celular en la Lista</h2>
      <input
        type="text"
        placeholder="Marca (ej. Samsung)"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
      />
      <input
        type="text"
        placeholder="Modelo (ej. Galaxy A55)"
        value={model}
        onChange={(e) => setModel(e.target.value)}
      />
      <input
        type="number"
        placeholder="Precio USD"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        type="text"
        placeholder="Características"
        value={specs}
        onChange={(e) => setSpecs(e.target.value)}
      />
      <input
        type="text"
        placeholder="URL de imagen (opcional)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      {errorMsg && <p style={{ color: "crimson" }}>{errorMsg}</p>}
      <button type="submit">Guardar</button>
    </form>
  );
}

export default PhoneForm;