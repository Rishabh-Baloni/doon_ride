import React from "react";

export default function StarRating({rating}) {
  const filled = Math.round(rating);
  return (
    <span aria-hidden="true">
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          className={star <= filled ? "text-yellow-500" : "text-gray-300"}>
          &#9733;
        </span>
      ))}
    </span>
  );
}
