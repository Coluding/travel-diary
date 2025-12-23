import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import { LatLng } from 'leaflet';
import type { Location } from '../../lib/types';
import { LocationAutocomplete } from '../ui/LocationAutocomplete';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in React Leaflet
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface LocationPickerProps {
  onLocationSelect: (location: Location) => void;
  initialLocation?: Location;
}

interface LocationMarkerProps extends LocationPickerProps {
  externalPosition?: LatLng | null;
}

// Component to update map view when external position changes
function MapViewController({ position }: { position: LatLng | null }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.setView(position, 10, { animate: true });
    }
  }, [position, map]);

  return null;
}

function LocationMarker({ onLocationSelect, initialLocation, externalPosition }: LocationMarkerProps) {
  const [position, setPosition] = useState<LatLng | null>(
    initialLocation ? new LatLng(initialLocation.latitude, initialLocation.longitude) : null
  );

  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onLocationSelect({
        name: `${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`,
        latitude: e.latlng.lat,
        longitude: e.latlng.lng,
      });
    },
  });

  // Update position when external position changes (from autocomplete)
  useEffect(() => {
    if (externalPosition) {
      setPosition(externalPosition);
    }
  }, [externalPosition]);

  useEffect(() => {
    if (initialLocation && !position) {
      const latLng = new LatLng(initialLocation.latitude, initialLocation.longitude);
      setPosition(latLng);
      map.setView(latLng, 10);
    }
  }, [initialLocation, map, position]);

  return position === null ? null : <Marker position={position} />;
}

export function LocationPicker({ onLocationSelect, initialLocation }: LocationPickerProps) {
  const [locationName, setLocationName] = useState(initialLocation?.name || '');
  const [markerPosition, setMarkerPosition] = useState<LatLng | null>(
    initialLocation ? new LatLng(initialLocation.latitude, initialLocation.longitude) : null
  );

  const handleLocationAutocomplete = (location: { name: string; lat: number; lon: number }) => {
    setLocationName(location.name);
    const newPosition = new LatLng(location.lat, location.lon);
    setMarkerPosition(newPosition);

    onLocationSelect({
      name: location.name,
      latitude: location.lat,
      longitude: location.lon,
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          Ortsname *
        </label>
        <LocationAutocomplete
          value={locationName}
          onChange={setLocationName}
          onLocationSelect={handleLocationAutocomplete}
          placeholder="z.B. Paris, Frankreich"
        />
        <p className="text-xs text-primary-600 mt-1">
          Beginnen Sie zu tippen, um Ortsvorschläge zu erhalten
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-primary-700 mb-2">
          Position auf der Karte (optional)
        </label>
        <div className="h-64 rounded-lg overflow-hidden border border-primary-200 shadow-sm">
          <MapContainer
            center={initialLocation ? [initialLocation.latitude, initialLocation.longitude] : [51.1657, 10.4515]}
            zoom={initialLocation ? 10 : 5}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationMarker
              onLocationSelect={onLocationSelect}
              initialLocation={initialLocation}
              externalPosition={markerPosition}
            />
            <MapViewController position={markerPosition} />
          </MapContainer>
        </div>
        <p className="text-xs text-primary-600 mt-2">
          Klicken Sie auf die Karte, um die Position manuell anzupassen
        </p>
      </div>
    </div>
  );
}

