import React from "react";
import Rating from "../Rating/Rating";

interface CardProps {
  title?: string;
  icon?: React.ReactNode;
  location?: string;
  rating?: number;
}

const Card = ({ title, icon, location, rating }: CardProps) => {
  return (
    <div className="flex flex-col border-rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="text-lg font-bold">{title}</div>
      <div>{icon}</div>
      <div className="text-gray-500">{location}</div>
      {rating !== undefined && <Rating rating={rating} />}
    </div>
  );
};

export default Card;
