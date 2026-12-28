"use client";
import React, {useState} from "react";
import {useRouter} from "next/navigation";
import PlaceSearch from "./PlaceSearch";
import Notice from "@/app/RootComponents/Notice";
import {supabase} from "@/lib/supabase";
import {toPoint} from "@/lib/point";

export default function RequestForm({
  origin,
  destination,
  onOriginChange,
  onDestinationChange,
}) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const {data, error: insertError} = await supabase
      .from("requests")
      .insert({origin: toPoint(origin), destination: toPoint(destination)})
      .select("id")
      .single();

    if (insertError) {
      console.error(insertError);
      setError("Your request couldn't be saved. Please try again in a minute.");
      setSubmitting(false);
      return;
    }
    router.push(`/request/${data.id}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 p-6 bg-blue-100 shadow-xl rounded-2xl border border-gray-300">
      <h2 className="text-2xl font-bold text-center text-gray-800 tracking-tight">
        Request Your Ride
      </h2>
      <PlaceSearch label="Your origin?" onChange={onOriginChange} />
      <PlaceSearch label="Your destination?" onChange={onDestinationChange} />
      {error && <Notice>{error}</Notice>}
      <button
        disabled={!origin || !destination || submitting}
        className="self-center bg-blue-600 text-white font-semibold py-3 px-10 rounded-full shadow-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:shadow-none">
        {submitting ? "Saving..." : "Submit"}
      </button>
    </form>
  );
}
