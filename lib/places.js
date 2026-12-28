// Place search limited to Dehradun.
//
// Google has two versions of place search. "Places API (New)" is tried first.
// If the API key isn't allowed to use it, the older "Places API" is used.
const DEHRADUN_BOUNDS = {
  east: 78.11257408838863,
  north: 30.408640584274725,
  south: 30.24061088387286,
  west: 77.91482018697572,
};

let useOldApi = false;

const places = () => window.google.maps.places;

export const newSearchSession = () => new (places().AutocompleteSessionToken)();

async function searchNew(input, sessionToken) {
  const {suggestions} =
    await places().AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input,
      sessionToken,
      locationRestriction: DEHRADUN_BOUNDS,
    });

  return suggestions
    .filter(suggestion => suggestion.placePrediction)
    .map(({placePrediction}) => ({
      id: placePrediction.placeId,
      name: String(placePrediction.mainText ?? placePrediction.text),
      area: String(placePrediction.secondaryText ?? ""),
      getPosition: async () => {
        const place = placePrediction.toPlace();
        await place.fetchFields({fields: ["location"]});
        return place.location.toJSON();
      },
    }));
}

function searchOld(input, sessionToken) {
  return new Promise((resolve, reject) => {
    new (places().AutocompleteService)().getPlacePredictions(
      {input, sessionToken, locationRestriction: DEHRADUN_BOUNDS},
      (predictions, status) => {
        if (status === "ZERO_RESULTS") return resolve([]);
        if (status !== "OK") return reject(new Error(status));
        resolve(
          predictions.map(prediction => ({
            id: prediction.place_id,
            name: prediction.structured_formatting.main_text,
            area: prediction.structured_formatting.secondary_text ?? "",
            getPosition: async () => {
              const {results} = await new window.google.maps.Geocoder().geocode({
                placeId: prediction.place_id,
              });
              return results[0].geometry.location.toJSON();
            },
          }))
        );
      }
    );
  });
}

export async function searchPlaces(input, sessionToken) {
  if (!useOldApi && places().AutocompleteSuggestion) {
    try {
      return await searchNew(input, sessionToken);
    } catch (error) {
      console.warn("Places API (New) failed, trying the older one:", error);
    }
  }
  const results = await searchOld(input, sessionToken);
  useOldApi = true; // it works, so skip the failing call from now on
  return results;
}
