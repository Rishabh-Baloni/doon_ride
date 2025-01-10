"use client";
import React, {useEffect, useState, useRef} from "react";
import {
  GoogleMap,
  useJsApiLoader,
  MarkerF,
  DirectionsRenderer,
} from "@react-google-maps/api";

export default function MapComponent(props) {
  const containerStyle = {
    width: "100%",
    height: "90vh",
  };

  const options = {
    mapId: "c8cd0216ebb4151e",
    mapTypeControl: false,
    zoomControl: false,
    fullscreenControl: false,
    clickableIcons: false,
    scrollwheel: true,
    streetViewControl: false,
  };

  const center = {
    lat: 30.324296963966447,
    lng: 78.04179036296128,
  };
  const {isLoaded} = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  });

  const mapRef = useRef(null);

  // State for info window visibility
  const [isInfoWindowOpen, setIsInfoWindowOpen] = useState(false);

  function panToUserOrigin() {
    const newPosition = {
      lat: props.searchOriginLatitude,
      lng: props.searchOriginLongitude,
    };
    const map = mapRef.current;
    map.panTo(newPosition);
  }

  useEffect(() => {
    if (
      props.searchOriginLatitude !== null &&
      props.searchOriginLongitude !== null
    ) {
      panToUserOrigin();
    }
  }, [props.searchOriginLatitude, props.searchOriginLongitude]);

  // Directions data
  const [directionsData, setDirectionsData] = useState(null);

  useEffect(() => {
    if (
      props.searchOriginLatitude !== null &&
      props.searchOriginLongitude !== null &&
      props.searchDestinationLatitude !== null &&
      props.searchDestinationLongitude
    ) {
      // Using the directions API
      const requestOrigin = {
        lat: props.searchOriginLatitude,
        lng: props.searchOriginLongitude,
      };
      const requestDestination = {
        lat: props.searchDestinationLatitude,
        lng: props.searchDestinationLongitude,
      };
      const directionService = new window.google.maps.DirectionsService();
      directionService.route(
        {
          origin: requestOrigin,
          destination: requestDestination,
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        result => {
          console.log(result);
          setDirectionsData(result);
        }
      );
    }
  }, [
    props.searchOriginLatitude,
    props.searchOriginLongitude,
    props.searchDestinationLatitude,
    props.searchDestinationLongitude,
  ]);

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      options={options}
      center={center}
      zoom={13}
      onClick={() => setIsInfoWindowOpen(false)} // Close info window on map click
      onLoad={map => (mapRef.current = map)}>
      {/* Child components, such as markers, info windows, etc. */}
      {props.searchOriginLatitude !== null &&
        props.searchOriginLongitude !== null && (
          <MarkerF
            position={{
              lat: props.searchOriginLatitude,
              lng: props.searchOriginLongitude,
            }}
          />
        )}

      {/* Direction renderer */}
      {directionsData && (
        <DirectionsRenderer
          directions={directionsData}
          options={{
            polylineOptions: {strokeColor: "red", strokeWeight: 4},
          }}
        />
      )}
    </GoogleMap>
  ) : (
    <></>
  );
}
