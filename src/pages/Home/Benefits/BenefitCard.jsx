import React from "react";
import { motion } from "framer-motion";

const BenefitCard = ({ icon: Icon, title, description, direction }) => {
  const getInitialPosition = () => {
    if (direction === "left") {
      return { opacity: 0, x: -100 };
    }
    if (direction === "right") {
      return { opacity: 0, x: 100 };
    }
    return { opacity: 0, y: 100 };
  };

  return (
    <motion.div
      className="flex flex-col items-center text-center p-6"
      initial={getInitialPosition()}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 1.4, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r from-[#d6f48a] to-[#b8df4e] mb-4">
        <Icon className="text-3xl text-black" />
      </div>

      <h3 className="text-lg font-semibold mb-2">{title}</h3>

      <p className="text-gray-500 text-sm max-w-xs">{description}</p>
    </motion.div>
  );
};

export default BenefitCard;