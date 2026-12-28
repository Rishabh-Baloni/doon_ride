"use client";
import React, {useEffect, useState} from "react";
import {
  GoogleMap,
  MarkerF,
  InfoWindowF,
  DirectionsRenderer,
  PolylineF,
} from "@react-google-maps/api";
import StarRating from "./StarRating";
import Notice from "@/app/RootComponents/Notice";
import {supabase} from "@/lib/supabase";
import {parsePoint} from "@/lib/point";
import {
  DEHRADUN_CENTER,
  MAP_OPTIONS,
  MAP_STYLE,
  getDrivingRoute,
  useGoogleMaps,
} from "@/lib/googleMaps";

const CAR_ICON = {
  url: "/assets/car.png",
  scaledSize: {width: 50, height: 50},
};

export default function DetailMapComponent({requestId, origin, destination}) {
  const {isLoaded, loadError} = useGoogleMaps();
  const [radius, setRadius] = useState("5000");
  const [drivers, setDrivers] = useState([]);
  const [driversFailed, setDriversFailed] = useState(false);
  const [tripRoute, setTripRoute] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  // Route from the selected driver: {path, distance, duration} or {failed}
  const [driverRoute, setDriverRoute] = useState(null);

  // The parent passes new point objects on every render, so effects below
  // depend on these numbers instead.
  const {lat: originLat, lng: originLng} = origin;
  const {lat: destinationLat, lng: destinationLng} = destination;

  const selected = drivers.find(driver => driver.id === selectedId);

  // Nearby drivers, looked up again when the radius changes
  useEffect(() => {
    const radiusMeters = Number(radius);
    if (!(radiusMeters > 0)) return;

    let cancelled = false;
    const timer = setTimeout(async () => {
      const {data, error} = await supabase.rpc("get_nearby_drivers", {
        request_id: requestId,
        radius_meters: radiusMeters,
      });
      if (cancelled) return;
      if (error) console.error(error);
      setDriversFailed(Boolean(error));
      setDrivers(
        (data ?? [])
          .map(driver => ({
            ...driver,
            position: parsePoint(driver.driver_position),
          }))
          .filter(driver => driver.position)
      );
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [requestId, radius]);

  // Route for the trip
  useEffect(() => {
    if (!isLoaded) return;
    let cancelled = false;
    getDrivingRoute(
      {lat: originLat, lng: originLng},
      {lat: destinationLat, lng: destinationLng}
    )
      .then(result => !cancelled && setTripRoute(result))
      .catch(error => console.error(error)); // the two markers still show
    return () => {
      cancelled = true;
    };
  }, [isLoaded, originLat, originLng, destinationLat, destinationLng]);

  // Route from the selected driver to the pick-up point
  const driverLat = selected?.position.lat;
  const driverLng = selected?.position.lng;
  useEffect(() => {
    setDriverRoute(null);
    if (!isLoaded || driverLat === undefined) return;
    let cancelled = false;
    getDrivingRoute(
      {lat: driverLat, lng: driverLng},
      {lat: originLat, lng: originLng}
    )
      .then(({routes: [route]}) => {
        if (cancelled) return;
        setDriverRoute({
          path: route.overview_path,
          distance: route.legs[0].distance.text,
          duration: route.legs[0].duration.text,
        });
      })
      .catch(error => {
        console.error(error);
        if (!cancelled) setDriverRoute({failed: true});
      });
    return () => {
      cancelled = true;
    };
  }, [isLoaded, driverLat, driverLng, originLat, originLng]);

  if (loadError) {
    return (
      <Notice>
        Google Maps couldn&apos;t load. Check your connection and refresh.
      </Notice>
    );
  }
  if (!isLoaded) {
    return <p className="p-8 text-center text-gray-500">Loading map...</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {driversFailed && (
        <Notice>Nearby drivers can&apos;t be loaded right now.</Notice>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label className="font-medium text-gray-700" htmlFor="radius">
          Search within (metres)
        </label>
        <input
          id="radius"
          type="number"
          min="1"
          step="500"
          className="w-32 h-11 px-3 bg-white text-gray-800 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={radius}
          onChange={event => setRadius(event.target.value)}
        />
        <span className="font-semibold text-gray-800">
          {drivers.length} {drivers.length === 1 ? "driver" : "drivers"} nearby
        </span>
      </div>

      <GoogleMap
        mapContainerStyle={MAP_STYLE}
        options={MAP_OPTIONS}
        center={DEHRADUN_CENTER}
        zoom={13}
        onClick={() => setSelectedId(null)}>
        {/* The drawn route has its own markers */}
        {!tripRoute && <MarkerF position={origin} />}
        {!tripRoute && <MarkerF position={destination} />}
        {tripRoute && (
          <DirectionsRenderer
            directions={tripRoute}
            options={{polylineOptions: {strokeColor: "red", strokeWeight: 4}}}
          />
        )}
        {driverRoute?.path && (
          <PolylineF
            path={driverRoute.path}
            options={{strokeColor: "blue", strokeWeight: 6}}
          />
        )}

        {drivers.map(driver => (
          <MarkerF
            key={driver.id}
            position={driver.position}
            icon={CAR_ICON}
            title={driver.driver_username}
            onClick={() => setSelectedId(driver.id)}
          />
        ))}

        {selected && (
          <InfoWindowF
            position={selected.position}
            onCloseClick={() => setSelectedId(null)}>
            <div className="w-56 p-1 text-gray-800">
              <h3 className="text-xl font-bold">{selected.driver_username}</h3>
              <div className="flex items-center gap-2 mb-2">
                <span>{selected.driver_rating}</span>
                <StarRating rating={selected.driver_rating} />
              </div>
              {!driverRoute && <p>Working out the distance...</p>}
              {driverRoute?.failed && <p>Couldn&apos;t work out the distance.</p>}
              {driverRoute?.path && (
                <p>
                  <strong>{driverRoute.distance}</strong> away, about{" "}
                  <strong>{driverRoute.duration}</strong>
                </p>
              )}
            </div>
          </InfoWindowF>
        )}
      </GoogleMap>
    </div>
  );
}
