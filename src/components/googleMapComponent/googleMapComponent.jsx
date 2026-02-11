import styles from "./styles.module.css";

import {
  GoogleMap,
  Marker,
  useJsApiLoader,
  InfoWindow,
} from "@react-google-maps/api";
import { useMemo, useEffect, useState } from "react";

const containerStyle = {
  width: "100%",
  height: "450px",
};

const mapStyles = [
  {
    featureType: "all",
    elementType: "labels.text.fill",
    stylers: [{ color: "#7c93a3" }, { lightness: "-10" }],
  },
  {
    featureType: "administrative.country",
    elementType: "geometry",
    stylers: [{ visibility: "on" }],
  },
  {
    featureType: "landscape",
    elementType: "geometry",
    stylers: [{ color: "#e9ebf1" }],
  },
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [{ color: "#cfd5e0" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#f8f9fa" }],
  },
  {
    featureType: "transit.line",
    elementType: "geometry",
    stylers: [{ visibility: "off" }],
  },
];

function GoogleMapComponent({ endereco }) {
  const [center, setCenter] = useState(null);
  const [infoOpen, setInfoOpen] = useState(false);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  useEffect(() => {
    if (!endereco) return;

    const fetchGeocode = async () => {
      const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
        endereco
      )}&key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`;

      const res = await fetch(url);
      const data = await res.json();

      if (data.status === "OK") {
        const location = data.results[0].geometry.location;
        setCenter({ lat: location.lat, lng: location.lng });
      } else {
        console.error("Erro ao obter coordenadas:", data.status);
        // Defina uma localização padrão, se quiser
      }
    };

    fetchGeocode();
  }, [endereco]);

  const options = useMemo(
    () => ({
      disableDefaultUI: true,
      zoomControl: true,
      styles: mapStyles,
    }),
    []
  );

  if (!isLoaded) return <div>Carregando mapa...</div>;

  if (!center) return <div>Buscando localização da empresa...</div>;

  return (
    <div className={styles.mapContainer}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={15}
        options={options}
      >
        <Marker position={center} onClick={() => setInfoOpen(true)} />
        {infoOpen && (
          <InfoWindow position={center} onCloseClick={() => setInfoOpen(false)}>
            <div
              style={{
                maxWidth: 290,
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
              }}
            >
              <h3
                style={{
                  margin: 0,
                  color: "#2a5d9f" /* azul escuro */,
                  fontWeight: "bold",
                  fontSize: "1.1rem",
                }}
              >
                Aurelius Corretora de Seguros
              </h3>
              <p
                style={{
                  margin: "6px 0",
                  fontSize: "0.8rem",
                  lineHeight: 1.3,
                  color: "#333",
                }}
              >
                {endereco}
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  endereco
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#1976d2",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                View on Google Maps
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export default GoogleMapComponent;
