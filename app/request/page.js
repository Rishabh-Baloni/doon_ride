import React from "react";
import ParentRequestComponent from "./RequestComponents/ParentRequestComponent";

export const metadata = {
  title: "Trip Request",
  description: "Make a trip request to go anywhere in Dehradun.",
};

export default function RequestPage() {
  return (
    <div className="flex flex-col items-center bg-blue-50 min-h-screen p-4">
      <div className="text-center mb-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4 tracking-tight">
          Make a Trip Request
        </h1>
        <p className="text-lg font-medium text-gray-700 tracking-tight">
          Plan your travel within Dehradun by providing the origin and
          destination.
        </p>
      </div>
      <div className="w-full max-w-8xl bg-gray-50 rounded-lg shadow-lg border border-gray-300 p-4 flex-grow">
        <ParentRequestComponent />
      </div>
    </div>
  );
}
