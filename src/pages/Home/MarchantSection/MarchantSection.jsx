import React from "react";
import { motion } from "framer-motion";
import merchantImg from "../../../assets/customer-top.png";
import bgWave from "../../../assets/be-a-merchant-bg.png";

const MerchantSection = () => {
  return (
    <section className="py-16 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4">

        {/* Animation wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 80 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[20px] bg-[#004b4f] px-6 py-10 md:px-10 md:py-12"
        >

          {/* Background wave */}
          <img
            src={bgWave}
            alt="background wave"
            className="absolute top-0 right-0 w-full md:w-[70%] opacity-80 pointer-events-none"
          />

          {/* Content */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 items-center gap-8">

            {/* Left content */}
            <div className="text-center md:text-left">

              <h2 className="text-white text-2xl sm:text-3xl md:text-[34px] font-bold leading-tight mb-4 max-w-xl">
                Merchant and Customer Satisfaction is Our First Priority
              </h2>

              <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-xl mb-6">
                We offer the lowest delivery charge with the highest value along with
                100% safety of your product. Pathao courier delivers your parcels in
                every corner of Bangladesh right on time.
              </p>

              <div className="flex flex-col sm:flex-row items-center md:items-start gap-4">

                <button
                  className="
                  px-6 py-3 rounded-full font-semibold text-sm
                  bg-white text-[#004b4f] border border-white
                  hover:bg-[#CBEB69] hover:text-black hover:border-[#CBEB69]
                  hover:-translate-y-1 hover:shadow-lg
                  transition-all duration-300
                  "
                >
                  Become a Merchant
                </button>

                <button
                  className="
                  px-6 py-3 rounded-full font-semibold text-sm
                  bg-white text-[#004b4f] border border-white
                  hover:bg-[#CBEB69] hover:text-black hover:border-[#CBEB69]
                  hover:-translate-y-1 hover:shadow-lg
                  transition-all duration-300
                  "
                >
                  Earn with FoodiCar Courier
                </button>

              </div>
            </div>

            {/* Right illustration */}
            <div className="flex justify-center md:justify-end">
              <img
                src={merchantImg}
                alt="merchant illustration"
                className="relative z-10 w-[220px] sm:w-[260px] md:w-[320px] lg:w-[360px] object-contain"
              />
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default MerchantSection;