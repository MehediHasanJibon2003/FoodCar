import React from "react";
import { FaChevronDown } from "react-icons/fa";

const FAQItem = ({ item, isOpen, onClick }) => {
  return (
    <div
      className={`rounded-xl border transition-all duration-300 ${
        isOpen
          ? "border-[#2aa7b8] bg-[#eef9fb]"
          : "border-gray-200 bg-white"
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left px-5 py-4"
      >
        <span className="text-sm md:text-base font-semibold text-[#004b4f]">
          {item.question}
        </span>

        <FaChevronDown
          className={`text-xs md:text-sm text-[#004b4f] transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQItem;