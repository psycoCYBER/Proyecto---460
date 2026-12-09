import { useEffect, useRef } from "react";
import L from "leaflet";

function StoreMap() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return;

    const coords: [number, number] = [-19.5836, -65.7531];
    const map = L.map(mapRef.current).setView(coords, 15);
    instanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
    }).addTo(map);

    L.marker(coords)
      .addTo(map)
      .bindPopup("Sucursal Principal - Tienda de Celulares")
      .openPopup();

    return () => {
      map.remove();
      instanceRef.current = null;
    };
  }, []);

  return (
    <section className="page-section">
      <h2>Ubicación de la Tienda</h2>
      <p>Av. Serrudo #245, Potosí - Bolivia</p>
      <div ref={mapRef} className="map-box" />
    </section>
  );
}

export default StoreMap;