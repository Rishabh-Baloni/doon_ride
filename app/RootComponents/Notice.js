import React from "react";

// A message the user can see, for errors and empty results.
export default function Notice({children}) {
  return (
    <p
      role="alert"
      className="bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3">
      {children}
    </p>
  );
}
