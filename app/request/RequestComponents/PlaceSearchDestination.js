"use client";
import usePlacesAutocomplete, {
  getGeocode,
  getLatLng,
} from "use-places-autocomplete";
import useOnclickOutside from "react-cool-onclickoutside";
import {useState, useEffect} from "react";

export default function PlaceSearchDestination(props) {
  const {
    ready,
    value,
    suggestions: {status, data},
    setValue,
    clearSuggestions,
  } = usePlacesAutocomplete({
    requestOptions: {
      locationRestriction: {
        east: 78.11257408838863,
        north: 30.408640584274725,
        south: 30.24061088387286,
        west: 77.91482018697572,
      },
    },
    debounce: 300,
  });

  const ref = useOnclickOutside(() => {
    clearSuggestions();
  });

  const handleInput = e => {
    setValue(e.target.value);
  };

  const handleSelect =
    ({description}) =>
    () => {
      setValue(description, false);
      clearSuggestions();

      getGeocode({address: description}).then(results => {
        const {lat, lng} = getLatLng(results[0]);
        props.setSearchDestinationLatitude(lat);
        props.setSearchDestinationLongitude(lng);
      });
    };

  useEffect(() => {
    if (props.searchDestinationLatitude && props.searchDestinationLongitude) {
      console.log(
        `Retrieved ${props.searchDestinationLatitude} and ${props.searchDestinationLongitude}`
      );
    }
  }, [props.searchDestinationLatitude, props.searchDestinationLongitude]);

  const renderSuggestions = () =>
    data.map(suggestion => {
      const {
        place_id,
        structured_formatting: {main_text, secondary_text},
      } = suggestion;

      return (
        <li
          className="bg-white shadow-md hover:shadow-lg my-2 cursor-pointer p-4 rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-300"
          key={place_id}
          onClick={handleSelect(suggestion)}>
          <strong className="text-gray-800">{main_text}</strong>
          <small className="text-gray-500">{secondary_text}</small>
        </li>
      );
    });

  return (
    <div ref={ref} className="relative">
      <input
        value={value}
        onChange={handleInput}
        disabled={!ready}
        className="w-full bg-white my-2 h-12 rounded-xl text-gray-700 font-medium p-4 shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-300"
        placeholder="Your destination?"
      />
      {status === "OK" && (
        <ul className="absolute w-full mt-1 bg-white shadow-xl max-h-60 overflow-y-auto z-10 rounded-lg border border-gray-200">
          {renderSuggestions()}
        </ul>
      )}
    </div>
  );
}
