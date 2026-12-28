"use client";
import React, {useState} from "react";
import RequestForm from "./RequestForm";
import MapComponent from "./MapComponent";
import Notice from "@/app/RootComponents/Notice";
import {useGoogleMaps} from "@/lib/googleMaps";

export default function ParentRequestComponent() {
  const {isLoaded, loadError} = useGoogleMaps();
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);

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
    <div className="flex flex-col lg:flex-row gap-4">
      <div className="w-full lg:w-1/4">
        <RequestForm
          origin={origin}
          destination={destination}
          onOriginChange={setOrigin}
          onDestinationChange={setDestination}
        />
      </div>
      <div className="w-full lg:w-3/4">
        <MapComponent origin={origin} destination={destination} />
      </div>
    </div>
  );
}
