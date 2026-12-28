import React from "react";
import Link from "next/link";
import DetailMapComponent from "./DetailMapComponent";
import Notice from "@/app/RootComponents/Notice";
import {supabase} from "@/lib/supabase";
import {parsePoint} from "@/lib/point";

// Postgres codes for "not a valid ID" and "number too large"
const BAD_ID_ERRORS = ["22P02", "22003"];

export default async function ParentDetailComponent({requestId}) {
  const {data, error} = await supabase.rpc("get_request_by_id", {
    request_id: requestId,
  });

  // An ID the database can't read is just a trip that doesn't exist
  if (error && !BAD_ID_ERRORS.includes(error.code)) {
    console.error(error);
    return (
      <Notice>
        Trip details can&apos;t be loaded right now. Please try again in a
        minute.
      </Notice>
    );
  }

  const origin = parsePoint(data?.[0]?.origin);
  const destination = parsePoint(data?.[0]?.destination);
  if (!origin || !destination) {
    return (
      <Notice>
        This trip doesn&apos;t exist.{" "}
        <Link href="/request" className="underline font-semibold">
          Make a new trip request
        </Link>
      </Notice>
    );
  }

  return (
    <DetailMapComponent
      requestId={requestId}
      origin={origin}
      destination={destination}
    />
  );
}
