import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";

// Ícone personalizado para veículos online (azul)
const carIcon = new Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Ícone para veículos offline (laranja)
const offlineIcon = new Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function VehicleMap({ vehicles }) {
  if (!vehicles || vehicles.length === 0) {
    return <p className="text-gray-500">Carregando mapa...</p>;
  }

  // Centraliza no primeiro veículo ou no Brasil
  const center =
    vehicles.length > 0
      ? [vehicles[0].lat, vehicles[0].lng]
      : [-14.235, -51.9253];

  return (
    <div className="h-96 w-full rounded-xl overflow-hidden shadow-lg border border-gray-200">
      <MapContainer
        center={center}
        zoom={5}
        style={{ height: "100%", width: "100%" }}
        className="z-0"
      >
        {/* Camada do mapa (OpenStreetMap) */}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />

        {/* Marcadores dos veículos */}
        {vehicles.map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={[vehicle.lat, vehicle.lng]}
            icon={vehicle.status === "online" ? carIcon : offlineIcon}
          >
            <Popup>
              <div className="text-center">
                <strong className="block text-lg">{vehicle.plate}</strong>
                <p className="text-sm text-gray-600">
                  Motorista: {vehicle.driver}
                </p>
                <span
                  className={`inline-block mt-1 px-2 py-1 rounded text-xs text-white ${
                    vehicle.status === "online"
                      ? "bg-green-500"
                      : "bg-orange-500"
                  }`}
                >
                  {vehicle.status === "online" ? "🟢 Online" : "🔴 Offline"}
                </span>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
