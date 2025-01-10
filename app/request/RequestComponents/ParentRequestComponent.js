"use client";
import React, {useState} from "react";
import RequestForm from "./RequestForm";
import MapComponent from "./MapComponent";

export default function ParentRequestComponent() {
  const [searchOriginLatitude, setSearchOriginLatitude] = useState(null);
  const [searchOriginLongitude, setSearchOriginLongitude] = useState(null);
  const [searchDestinationLatitude, setSearchDestinationLatitude] =
    useState(null);
  const [searchDestinationLongitude, setSearchDestinationLongitude] =
    useState(null);

  return (
    <div className="flex flex-col lg:flex-row">
      <div className="w-full lg:w-1/4 p-4">
        <RequestForm
          searchOriginLatitude={searchOriginLatitude}
          searchOriginLongitude={searchOriginLongitude}
          setSearchOriginLatitude={setSearchOriginLatitude}
          setSearchOriginLongitude={setSearchOriginLongitude}
          searchDestinationLatitude={searchDestinationLatitude}
          searchDestinationLongitude={searchDestinationLongitude}
          setSearchDestinationLatitude={setSearchDestinationLatitude}
          setSearchDestinationLongitude={setSearchDestinationLongitude}
        />
      </div>
      <div className="w-full lg:w-3/4 p-4">
        <MapComponent
          searchOriginLatitude={searchOriginLatitude}
          searchOriginLongitude={searchOriginLongitude}
          setSearchOriginLatitude={setSearchOriginLatitude}
          setSearchOriginLongitude={setSearchOriginLongitude}
          searchDestinationLatitude={searchDestinationLatitude}
          searchDestinationLongitude={searchDestinationLongitude}
          setSearchDestinationLatitude={setSearchDestinationLatitude}
          setSearchDestinationLongitude={setSearchDestinationLongitude}
        />
      </div>
    </div>
  );
}
