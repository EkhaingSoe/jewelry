import React from "react";
import Image from "next/image";

const HeroOne = () => {
  return (
    <div>
      <div className="hidden lg:block">
        <Image
          src="/images/banner.png"
          alt="banner"
          width={2000}
          height={1000}
          className="w-full"
        />
      </div>
      <div className=" lg:hidden">
        <Image
          src="/images/smallBanner.png"
          alt="banner"
          width={500}
          height={300}
          className="w-full"
        />
      </div>
    </div>
  );
};

export default HeroOne;
