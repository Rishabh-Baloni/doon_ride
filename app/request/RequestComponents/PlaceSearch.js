"use client";
import React, {useEffect, useRef, useState} from "react";
import useOnclickOutside from "react-cool-onclickoutside";
import {newSearchSession, searchPlaces} from "@/lib/places";

export default function PlaceSearch({label, onChange}) {
  const [text, setText] = useState("");
  const [query, setQuery] = useState(""); // what to search for; empty = don't
  const [suggestions, setSuggestions] = useState(null);
  const [error, setError] = useState(null);
  const session = useRef(null);

  const close = () => {
    setQuery("");
    setSuggestions(null);
  };
  const ref = useOnclickOutside(close);

  useEffect(() => {
    if (!query.trim()) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        session.current ??= newSearchSession();
        const results = await searchPlaces(query, session.current);
        if (!cancelled) setSuggestions(results);
      } catch (searchError) {
        console.error(searchError);
        if (!cancelled) setError("Place search isn't working right now.");
      }
    }, 300);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  function handleInput(event) {
    setText(event.target.value);
    setQuery(event.target.value);
    setSuggestions(null);
    setError(null);
    onChange(null); // typing again clears the place chosen before
  }

  async function handleSelect(suggestion) {
    setText(suggestion.name);
    close();
    try {
      onChange(await suggestion.getPosition());
    } catch (positionError) {
      console.error(positionError);
      setError("Couldn't find that place on the map. Please pick another.");
    }
    session.current = null; // Google counts one search session per chosen place
  }

  return (
    <div ref={ref} className="relative">
      <input
        aria-label={label}
        value={text}
        onChange={handleInput}
        className="w-full bg-white h-12 rounded-xl text-gray-700 font-medium p-4 shadow-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
        placeholder={label}
        autoComplete="off"
      />
      {suggestions && (
        <ul className="absolute w-full mt-1 bg-white shadow-xl max-h-72 overflow-y-auto z-10 rounded-lg border border-gray-200">
          {suggestions.map(suggestion => (
            <li key={suggestion.id}>
              <button
                type="button"
                onClick={() => handleSelect(suggestion)}
                className="w-full text-left p-3 border-b border-gray-100 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none">
                <span className="block font-semibold text-gray-800">
                  {suggestion.name}
                </span>
                <span className="block text-sm text-gray-500">
                  {suggestion.area}
                </span>
              </button>
            </li>
          ))}
          {suggestions.length === 0 && (
            <li className="p-3 text-gray-500">No places found in Dehradun.</li>
          )}
        </ul>
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
