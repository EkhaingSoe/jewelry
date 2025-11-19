import React from "react";
import Image from "next/image";

const HeroFour = () => {
  const guides = [
    "How to Select the Ideal Wedding Band",
    "Lab Grown Diamond Guide",
    "How to Choose the Engagement Ring",
    "Ring Size Guide",
  ];
  return (
    // py-3 lg:py-16
    <div className="  ">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 ">
        <div className="    col-span-1 lg:col-span-2">
          <div className="px-3 lg:px-10 py-5 lg:py-10">
            <h3 className="font-playfair text-xl md:text-3xl mb-8 text-primary">
              Explore More
            </h3>
            <p className="font-dm-sans text-[13px] md:text-[15px] text-gray mb-8  ">
              Looking for more diamond guides, buying tips or details about the
              4Cs? Explore more of our diamond education pages:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-10">
              {guides.map((title, index) => (
                <div key={index} className="col-span-1 py-2">
                  <div className="flex items-center justify-between">
                    <a
                      href="#"
                      className="text-[13px] md:text-[15px] text-secondary hover:underline"
                    >
                      {title}
                    </a>

                    <Image
                      src="/icons/share.svg"
                      alt="Share"
                      width={50}
                      height={50}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-span-1">
          <Image
            src="/images/girl.png"
            alt="Girl"
            width={500}
            height={600}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroFour;
