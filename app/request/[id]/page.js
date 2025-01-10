import React from "react";
import ParentDetailComponent from "./DetailComponents/ParentDetailComponent";

export const metadata = {
  title: "Trip Details | Next course",
  description:
    "More information about your trip request | Connect with a driver",
};

export default async function RequestDetail({params}) {
  console.log(params);
  const {id} = await params; // Ensure params are awaited
  return <ParentDetailComponent requestId={id} />;
}
