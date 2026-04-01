import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const { name, role, image, text } = review;

  return (
    <div
      className="
        bg-white rounded-2xl p-6 min-h-[260px]
        shadow-md border border-gray-100
        transition-all duration-300
        hover:scale-105 hover:-translate-y-2 hover:shadow-2xl
        cursor-pointer h-full
      "
    >
      <FaQuoteLeft className="text-[#CBEB69] text-2xl mb-4" />

      <p className="text-sm text-gray-500 leading-relaxed mb-6">
        {text}
      </p>

      <div className="flex items-center gap-3 mt-auto">
        <img
          src={image}
          alt={name}
          className="w-12 h-12 rounded-full object-cover"
        />

        <div>
          <h4 className="text-sm font-semibold text-[#004b4f]">{name}</h4>
          <p className="text-xs text-gray-400">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;