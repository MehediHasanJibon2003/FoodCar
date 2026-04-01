import React from "react";

import company1 from "../../../assets/brands/amazon.png";
import company2 from "../../../assets/brands/amazon_vector.png";
import company3 from "../../../assets/brands/casio.png";
import company4 from "../../../assets/brands/moonstar.png";
import company5 from "../../../assets/brands/randstad.png";
import company6 from "../../../assets/brands/star.png";
import company7 from "../../../assets/brands/start_people.png";

const logos = [
  company1,
  company2,
  company3,
  company4,
  company5,
  company6,
  company7,
];

const ClientLogos = () => {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">
            Trusted By Our Clients
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
            Businesses across the country trust our delivery service every day.
          </p>
        </div>

        {/* Logo Slider */}
        <div className="overflow-hidden relative">
          <div
            className="flex items-center w-max animate-marquee
            gap-6 md:gap-10 lg:gap-14"
          >
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={index}
                className="
                flex items-center justify-center
                min-w-[110px] md:min-w-[140px] lg:min-w-[180px]
                h-[60px] md:h-[70px] lg:h-[90px]
                bg-white rounded-xl shadow-sm
                px-4 md:px-6
                "
              >
                <img
                  src={logo}
                  alt="client logo"
                  className="
                  max-h-8 md:max-h-10 lg:max-h-12
                  w-auto object-contain
                  transition duration-300 hover:scale-105
                  "
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;