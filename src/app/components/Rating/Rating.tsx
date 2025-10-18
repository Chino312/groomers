import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faStarHalfStroke,
  faStar as faStarOutline,
} from "@fortawesome/free-solid-svg-icons";

interface RatingProps {
  rating: number; // e.g., 4.6
}

const Rating = ({ rating }: RatingProps) => {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    if (rating >= i) {
      stars.push(
        <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-500" />
      );
    } else if (rating + 0.5 >= i) {
      stars.push(
        <FontAwesomeIcon
          key={i}
          icon={faStarHalfStroke}
          className="text-yellow-500"
        />
      );
    } else {
      stars.push(
        <FontAwesomeIcon
          key={i}
          icon={faStarOutline}
          className="text-gray-300"
        />
      );
    }
  }

  return (
    <div className="flex items-center space-x-1">
      {stars}
      <span className="ml-2 text-sm text-gray-600">{rating.toFixed(1)}</span>
    </div>
  );
};

export default Rating;
