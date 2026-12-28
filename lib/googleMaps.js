import {useJsApiLoader} from "@react-google-maps/api";

// Every map uses this one loader. Loading Google Maps twice, or without the
// "places" library, is what used to leave the search box disabled.
const loaderOptions = {
  id: "google-maps",
  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  libraries: ["places"],
};

export const useGoogleMaps = () => useJsApiLoader(loaderOptions);

export const DEHRADUN_CENTER = {
  lat: 30.324296963966447,
  lng: 78.04179036296128,
};

export const MAP_OPTIONS = {
  mapId: "c8cd0216ebb4151e",
  mapTypeControl: false,
  zoomControl: false,
  fullscreenControl: false,
  clickableIcons: false,
  scrollwheel: true,
  streetViewControl: false,
};

export const MAP_STYLE = {width: "100%", height: "80vh"};

// Driving route between two {lat, lng} points. Rejects if Google finds none.
export async function getDrivingRoute(origin, destination) {
  const service = new window.google.maps.DirectionsService();
  const result = await service.route({
    origin,
    destination,
    travelMode: window.google.maps.TravelMode.DRIVING,
  });
  if (!result?.routes?.length) throw new Error("No route found");
  return result;
}
