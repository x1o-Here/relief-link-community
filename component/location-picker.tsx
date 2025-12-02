"use client";

import { GoogleMap, Marker } from "@react-google-maps/api";
import { useCallback, useState } from "react";

interface Props {
  value?: string;
  onChange: (value: string) => void;
}

const containerStyle = {
  width: "100%",
  height: "350px",
  borderRadius: "12px",
};

export default function LocationPicker({ value, onChange }: Props) {
  const [marker, setMarker] = useState<{ lat: number; lng: number } | null>(null);

  const handleClick = useCallback(
    (e: google.maps.MapMouseEvent) => {
      const lat = e.latLng?.lat();
      const lng = e.latLng?.lng();
      if (!lat || !lng) return;

      setMarker({ lat, lng });
      onChange(`${lat},${lng}`);
    },
    [onChange]
  );

  return (
    <div className="rounded-lg overflow-hidden">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={marker || { lat: 6.9271, lng: 79.8612 }} // Default: Colombo
        zoom={marker ? 16 : 10}
        onClick={handleClick}
      >
        {marker && <Marker position={marker} />}
      </GoogleMap>

      <p className="text-sm mt-2 text-gray-500">
        Selected: {marker ? `${marker.lat}, ${marker.lng}` : "Click on the map to select a location"}
      </p>
    </div>
  );
}
