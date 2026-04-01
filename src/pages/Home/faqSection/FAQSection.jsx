import React, { useState } from "react";
import FAQItem from "./FAQItem";

const faqData = [
  {
    question: "How does this parcel delivery service work?",
    answer:
      "Our parcel delivery service helps you send packages quickly and safely. You can place an order, track your parcel in real time, and get reliable delivery support from pickup to final destination.",
  },
  {
    question: "Is it suitable for all cities and districts?",
    answer:
      "Yes, our delivery service is designed for nationwide coverage. We provide home delivery and parcel support in major cities as well as districts across Bangladesh.",
  },
  {
    question: "Does it really help with secure and safe delivery?",
    answer:
      "Yes, we focus strongly on parcel safety. Our handling process, tracking system, and customer support work together to make delivery safer and more dependable.",
  },
  {
    question: "Do you have smart features like live tracking alerts?",
    answer:
      "Yes, we provide real-time parcel tracking and helpful updates so that both merchants and customers can stay informed about the delivery status.",
  },
  {
    question: "How will I be notified when the product is back in stock?",
    answer:
      "If this feature is connected to your system, customers can receive stock notifications through email, SMS, or app-based alerts depending on your setup.",
  },
  {
    question: "Can merchants use cash on delivery services?",
    answer:
      "Yes, merchants can use cash on delivery options so customers can pay safely at the time of receiving their parcels.",
  },
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-[#f4f4f4]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="space-y-4">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <button
            className="
              px-6 md:px-8 py-3 rounded-full
              bg-[#CBEB69] text-[#004b4f] font-semibold text-sm md:text-base
              hover:bg-[#004b4f] hover:text-white
              hover:-translate-y-1 hover:shadow-lg
              transition-all duration-300
            "
          >
            See More FAQ’s
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;