import React from "react";
import Banner from "../Banner/Banner";
import Services from "../Services/Service";
import ClientLogos from "../clientLogos/ClientLogos";
import Benefits from "../Benefits/Benefits";
import MerchantSection from "../MarchantSection/MarchantSection";
import CustomerReview from "../customerReview/CustomerReview";
import FAQSection from "../faqSection/FAQSection";

const Home = () => {
  return (
    <div>
      <Banner />
      <Services />
      <ClientLogos />
      <Benefits />
      <MerchantSection />
      <CustomerReview></CustomerReview>
      <FAQSection></FAQSection>
    </div>
  );
};

export default Home;