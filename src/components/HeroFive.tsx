"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const testimonials = [
  {
    name: "Amira K",
    role: "Product Quality Engineer",
    review: "From the moment I stepped into iDiamond, I felt like royalty.",
    image: "/images/customerOne.png",
  },
  {
    name: "Sophia L",
    role: "Product Quality Engineer",
    review: "The detailing is stunning. Truly premium quality!",
    image: "/images/customerOne.png",
  },
  {
    name: "Emily D",
    role: "Creative Director",
    review:
      "Every detail, from the sparkle of the diamonds to the elegant packaging.",
    image: "/images/customerOne.png",
  },
  {
    name: "Olivia M",
    role: "Architect",
    review:
      "Exceptional quality and outstanding service doesn’t just sell jewelry.",
    image: "/images/customerOne.png",
  },
  {
    name: "Mia S",
    role: "Designer",
    review:
      "Absolutely breathtaking! The craftsmanship of my diamond ring is unmatched.",
    image: "/images/customerOne.png",
  },
];

const HeroFive = () => {
  return (
    <div className="px-3 lg:px-10 py-10 lg:py-16 bg-gray-50">
      <h3 className="font-playfair text-xl md:text-3xl mb-8 text-center text-primary">
        Testimonials
      </h3>
      <div className="relative">
        <Swiper
          modules={[Pagination, Navigation]}
          spaceBetween={16}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation={{
            nextEl: ".custom-swiper-next",
            prevEl: ".custom-swiper-prev",
          }}
          breakpoints={{
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 4,
            },
          }}
          style={{
            paddingBottom: "50px" /* Add space for pagination */,
          }}
        >
          <div className="custom-swiper-prev absolute top-40 left-1 z-50 cursor-pointer">
            <Image
              src="/icons/swiper-left-arrow.svg"
              alt="Prev"
              width={50}
              height={50}
            />
          </div>

          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="mx-5">
                <div className="border border-gray-100 px-4 py-16 bg-white rounded-lg mx-2">
                  <div className="font-dm-sans text-center">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={100}
                      height={100}
                      className="mx-auto mb-5 rounded-full"
                    />
                    <p className="font-medium mb-1">{item.name}</p>
                    <p className="text-[12px] md:text-[14px] mb-4 font-light text-gray-500">
                      {item.role}
                    </p>
                    <p className="text-[13px] md:text-[15px] text-secondary">
                      {item.review}
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}

          <div className="custom-swiper-next absolute top-40 right-1 z-50 cursor-pointer ">
            <Image
              src="/icons/swiper-right-arrow.svg"
              alt="Next"
              width={50}
              height={50}
            />
          </div>
        </Swiper>
      </div>
    </div>
  );
};

export default HeroFive;
