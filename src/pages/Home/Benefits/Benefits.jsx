import React from "react";
import BenefitCard from "./BenefitCard";
import { FaMapMarkerAlt, FaShieldAlt, FaHeadset } from "react-icons/fa";

const benefits = [
  {
    icon: FaMapMarkerAlt,
    title: "Live Parcel Tracking",
    description:
      "Track your parcels in real-time from pickup to delivery with our advanced tracking system.",
    direction: "left",
  },
  {
    icon: FaShieldAlt,
    title: "100% Safe Delivery",
    description:
      "We ensure your parcels are delivered safely with secure handling and reliable logistics.",
    direction: "bottom",
  },
  {
    icon: FaHeadset,
    title: "24/7 Customer Support",
    description:
      "Our support team is available 24/7 to assist you with any questions or delivery issues.",
    direction: "right",
  },
];

const Benefits = () => {
  return (
    <section className="py-16 bg-[#f9fafb]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-primary">
            Why Choose Us
          </h2>

          <p className="text-gray-500 max-w-2xl mx-auto">
            We provide reliable and efficient parcel delivery solutions
            designed to make shipping easier for businesses and individuals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={index}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              direction={benefit.direction}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;