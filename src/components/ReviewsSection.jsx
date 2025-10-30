import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";
import "./ReviewsSection.css";

const reviews = [
  {
    id: 1,
    name: "Arun Kumar",
    review:
      "Bought my dream Royal Enfield Classic here. The process was smooth and trustworthy!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    name: "Priya Sharma",
    review:
      "SpinZone made buying a second-hand bike so easy. Highly recommend!",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    name: "Rahul Singh",
    review:
      "Affordable bikes, great quality, and excellent customer support!",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
  },
  {
    id: 4,
    name: "Sneha Patel",
    review:
      "The team was very professional, and the bike I purchased was in excellent condition.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

function ReviewsSection() {
  return (
    <section className="reviews" id="reviews">
      <motion.h2
        className="reviews-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        What Our Customers Say 🚴
      </motion.h2>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="reviews-swiper"
      >
        {reviews.map((rev, index) => (
          <SwiperSlide key={rev.id}>
            <motion.div
              className="review-card"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <img src={rev.image} alt={rev.name} className="review-img" />
              <p className="review-text">“{rev.review}”</p>
              <h4 className="review-name">- {rev.name}</h4>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default ReviewsSection;
