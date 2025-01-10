import React from "react";
import PlaceSearchOrigin from "./PlaceSearchOrigin";
import PlaceSearchDestination from "./PlaceSearchDestination";
import {supabase} from "@/lib/supabase";

export default function RequestForm(props) {
  async function FormSubmit(e) {
    e.preventDefault();
    const {data, error} = await supabase
      .from("requests")
      .insert({
        origin: `POINT(${props.searchOriginLongitude} ${props.searchOriginLatitude})`,
        destination: `POINT(${props.searchDestinationLongitude} ${props.searchDestinationLatitude})`,
      })
      .select();
    if (error) {
      console.error(error);
    } else {
      window.location.href = `/request/${data[0].id}`;
    }
  }

  return (
    <form
      onSubmit={FormSubmit}
      className="flex flex-col mt-4 mx-auto p-8 max-w-xl bg-blue-100 shadow-xl rounded-2xl border border-gray-300 hover:shadow-2xl transition-all duration-300 ease-in-out">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6 tracking-tight">
        Request Your Ride
      </h2>

      <div className="mb-8">
        <PlaceSearchOrigin
          searchOriginLatitude={props.searchOriginLatitude}
          searchOriginLongitude={props.searchOriginLongitude}
          setSearchOriginLatitude={props.setSearchOriginLatitude}
          setSearchOriginLongitude={props.setSearchOriginLongitude}
        />
      </div>

      {props.searchOriginLatitude && props.searchOriginLongitude && (
        <div className="mb-8">
          <PlaceSearchDestination
            searchDestinationLatitude={props.searchDestinationLatitude}
            searchDestinationLongitude={props.searchDestinationLongitude}
            setSearchDestinationLatitude={props.setSearchDestinationLatitude}
            setSearchDestinationLongitude={props.setSearchDestinationLongitude}
          />
        </div>
      )}

      <div className="flex justify-center items-center">
        <button
          disabled={
            props.searchOriginLatitude &&
            props.searchOriginLongitude &&
            props.searchDestinationLatitude &&
            props.searchDestinationLongitude
              ? false
              : true
          }
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 px-10 rounded-full shadow-md disabled:bg-gray-400 transform transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:cursor-not-allowed disabled:shadow-none">
          Submit
        </button>
      </div>
    </form>
  );
}
