import React from "react";
import ReviewCard from "./ReviewCard";
import topImage from "../../../assets/customer-top.png";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const reviews = [
  {
    id: 1,
    name: "Auwald Hossain",
    role: "Senior Physician",
    image: "https://i.pravatar.cc/100?img=11",
    text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
  },
  {
    id: 2,
    name: "Rasel Ahmed",
    role: "CEO",
    image: "https://i.pravatar.cc/100?img=12",
    text: "Their delivery service is fast, reliable, and very professional. My parcels always arrive safely and on time without any hassle.",
  },
  {
    id: 3,
    name: "Nusrat Jahan",
    role: "Business Owner",
    image: "https://i.pravatar.cc/100?img=13",
    text: "I love how easy it is to track my parcels in real time. The support team is also very responsive whenever I need help.",
  },
  {
    id: 4,
    name: "Tanvir Hasan",
    role: "Merchant",
    image: "https://i.pravatar.cc/100?img=14",
    text: "This courier service helped my business grow faster with smooth nationwide delivery and excellent customer support.",
  },
  {
    id: 5,
    name: "Mim Akter",
    role: "Online Seller",
    image: "https://i.pravatar.cc/100?img=15",
    text: "Cash on delivery and parcel tracking made everything easier for my customers. I am really satisfied with the service quality.",
  },
  {
    id: 6,
    name: "Siam Uddin",
    role: "Entrepreneur",
    image: "https://i.pravatar.cc/100?img=16",
    text: "The overall experience has been excellent. Fast service, secure handling, and a trustworthy delivery network across Bangladesh.",
  },
];

const CustomerReview = () => {
  return (
    <section className="py-16 md:py-24 bg-[#f8f9fa] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-center mb-4">
          <img
            src={topImage}
            alt="customer review top"
            className="w-20 sm:w-24 md:w-28 object-contain"
          />
        </div>

        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#004b4f] mb-3">
            What our customers are sayings
          </h2>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-gray-500 leading-relaxed">
            Enhance posture, mobility, and well-being effortlessly with Posture Pro.
            Achieve proper alignment, reduce pain, and strengthen your body with ease!
          </p>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          loop={true}
          speed={1200}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation={true}
          pagination={{ clickable: true }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 1.3,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          className="customerReviewSwiper !pb-16"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id} className="pb-6">
              <ReviewCard review={review} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default CustomerReview;