import React from "react";

const ServiceCard = ({ service }) => {
  const { icon: Icon, title, description } = service;

  return (
    <div
      className="card group bg-white border border-transparent rounded-2xl shadow-md
      hover:bg-gradient-to-r hover:from-[#d6f48a] hover:to-[#b8df4e]
      hover:shadow-xl transition-all duration-300 cursor-pointer"
    >
      <div className="card-body text-center items-center">
        <Icon className="text-4xl text-[#99b63b] mb-4 transition duration-300 group-hover:text-black" />

        <h2 className="card-title text-lg font-semibold text-[#004b4f] transition duration-300 group-hover:text-black">
          {title}
        </h2>

        <p className="text-sm text-gray-600 transition duration-300 group-hover:text-black">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceCard;