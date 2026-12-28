"use client";
import React, {useEffect, useRef, useState} from "react";
import {GoogleMap, MarkerF, DirectionsRenderer} from "@react-google-maps/api";
import Notice from "@/app/RootComponents/Notice";
import {
  DEHRADUN_CENTER,
  MAP_OPTIONS,
  MAP_STYLE,
  getDrivingRoute,
} from "@/lib/googleMaps";

export default function MapComponent({origin, destination}) {
  const mapRef = useRef(null);
  const [route, setRoute] = useState(null);
  const [routeFailed, setRouteFailed] = useState(false);

  useEffect(() => {
    if (origin) mapRef.current?.panTo(origin);
  }, [origin]);

  useEffect(() => {
    setRoute(null);
    setRouteFailed(false);
    if (!origin || !destination) return;

    let cancelled = false;
    getDrivingRoute(origin, destination)
      .then(result => !cancelled && setRoute(result))
      .catch(error => {
        console.error(error);
        if (!cancelled) setRouteFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [origin, destination]);

  return (
    <div className="flex flex-col gap-3">
      {routeFailed && (
        <Notice>
          Couldn&apos;t draw the route on the map. You can still submit.
        </Notice>
      )}
      <GoogleMap
        mapContainerStyle={MAP_STYLE}
        options={MAP_OPTIONS}
        center={DEHRADUN_CENTER}
        zoom={13}
        onLoad={map => {
          mapRef.current = map;
        }}>
        {/* The drawn route has its own markers */}
        {!route && origin && <MarkerF position={origin} />}
        {!route && destination && <MarkerF position={destination} />}
        {route && (
          <DirectionsRenderer
            directions={route}
            options={{polylineOptions: {strokeColor: "red", strokeWeight: 4}}}
          />
        )}
      </GoogleMap>
    </div>
  );
}
