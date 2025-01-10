import React from 'react';
import ParentRequestComponent from './RequestComponents/ParentRequestComponent';

export const metadata = {
  title: "Trip Request",
  description: "Make a trip request to go anywhere in Dehradun.",
};

export default function RequestPage() {
  return <ParentRequestComponent />;
}
