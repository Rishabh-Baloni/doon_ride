import React from "react";
import ParentDetailComponent from "./DetailComponents/ParentDetailComponent";

export const metadata = {
  title: "Trip Details | Next course",
  description:
    "More information about your trip request | Connect with a driver",
};

export default function RequestDetail({params}) {
  const {id} = params; // Destructure directly, no need to await params

  return (
    <div className="flex flex-col items-center bg-blue-50 min-h-screen p-4 mb-4">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-4 tracking-tight">
        Trip Details
      </h1>
      <p className="text-lg font-medium text-gray-700 tracking-tight text-center mb-6">
        Here you can find more information about your trip request and connect
        with a driver.
      </p>
      <div className="w-full max-w-8xl bg-gray-50 shadow-lg rounded-lg p-6 border border-gray-300">
        <ParentDetailComponent requestId={id} />
      </div>
    </div>
  );
}
