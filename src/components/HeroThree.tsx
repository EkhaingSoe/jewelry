import React from "react";
import Image from "next/image";

const HeroThree = () => {
  const features = [
    {
      icon: "/icons/person.svg",
      title: "Personal Design Consultation",
      desc: "Work with our designers to create your perfect piece.",
    },
    {
      icon: "/icons/craft.svg",
      title: "Crafted with Luxury Materials",
      desc: "Only the finest diamonds, gemstones, and precious metals used.",
    },
    {
      icon: "/icons/rewards.svg",
      title: "Lifetime Warranty",
      desc: "Lifetime warranty on every piece, ensuring quality and lasting beauty.",
    },
  ];
  return (
    <div className="px-3 lg:px-10 py-5 lg:py-16 bg-gray-50 ">
      <h3 className="font-playfair text-xl md:text-3xl mb-8 text-center  text-primary">
        Why choose Jewelry?
      </h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-10">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white shadow-gray-200 rounded px-8 py-8"
          >
            <div className="text-center">
              <Image
                src={item.icon}
                alt={item.title}
                width={30}
                height={30}
                className="mx-auto mb-5"
              />

              <h5 className="font-playfair text-[15px] md:text-[20px] mb-5">
                {item.title}
              </h5>

              <p className="font-dm-sans text-[13px] md:text-[15px] text-gray">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroThree;
