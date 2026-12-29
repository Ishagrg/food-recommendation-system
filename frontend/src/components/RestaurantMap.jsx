import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';

// This key is visible in the browser. In the Google Cloud Console it must be
// limited to our website and to the Maps JavaScript API.
const MAPS_KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY;
const MAP_ID = import.meta.env.VITE_GOOGLE_MAP_ID;

let keyRejected = false; // remembered, because Google tells us only once

export default function RestaurantMap({ restaurants, center }) {
  if (!MAPS_KEY || keyRejected) return <NoMap />;

  return (
    <APIProvider apiKey={MAPS_KEY}>
      <MapWithMarkers restaurants={restaurants} center={center} />
    </APIProvider>
  );
}

function NoMap() {
  return (
    <p role="alert" className="flex h-full items-center justify-center p-8 text-center text-muted">
      The map can’t load right now. The list still works.
    </p>
  );
}

// The smallest rectangle that contains the user and all restaurants.
function getBounds(points) {
  const lats = points.map((point) => point.lat);
  const lngs = points.map((point) => point.lng);
  return {
    north: Math.max(...lats),
    south: Math.min(...lats),
    east: Math.max(...lngs),
    west: Math.min(...lngs),
    padding: 60,
  };
}

function MapWithMarkers({ restaurants, center }) {
  const status = useApiLoadingStatus();
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState(null);

  // Google calls this function (it must have this name) when it does not accept our key.
  useEffect(() => {
    window.gm_authFailure = () => {
      keyRejected = true;
      setFailed(true);
    };
  }, []);

  if (failed || status === APILoadingStatus.FAILED) return <NoMap />;

  return (
    <Map
      mapId={MAP_ID}
      defaultBounds={getBounds([center, ...restaurants.map((restaurant) => restaurant.location)])}
      gestureHandling="greedy"
      streetViewControl={false}
      mapTypeControl={false}
      onTilesLoaded={() => setReady(true)}
    >
      {/* Wait for the map before adding pins: Google's script crashes
          when pins are removed from a map that it refused to load. */}
      {ready && (
        <>
          <AdvancedMarker position={center} title="Your search location">
            <span className="block size-5 rounded-full border-4 border-ink bg-white" />
          </AdvancedMarker>

          {restaurants.map((restaurant) => (
            <AdvancedMarker
              key={restaurant.placeId}
              position={restaurant.location}
              title={restaurant.name}
              onClick={() => setSelected(restaurant)}
            >
              <span className="block size-8 rounded-full border-4 border-white bg-ink" />
            </AdvancedMarker>
          ))}
        </>
      )}

      {selected && (
        <InfoWindow
          position={selected.location}
          pixelOffset={[0, -32]}
          onCloseClick={() => setSelected(null)}
          headerContent={<strong>{selected.name}</strong>}
        >
          <Link to={`/restaurants/${selected.placeId}`} className="text-link">Open restaurant</Link>
        </InfoWindow>
      )}
    </Map>
  );
}
