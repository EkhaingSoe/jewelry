import React from "react";
import Image from "next/image";

const Header = () => {
  return (
    <div className="flex items-center justify-center lg:justify-between px-4 py-[6px] border-b border-gray-100 ">
      {/* appointment */}
      <div className="hidden lg:flex font-open-sans uppercase text-para text-[12px] tracking-wider">
        <div className="flex items-center gap-2">
          <Image src="/icons/Date.svg" alt="Date" width={18} height={18} />
          <p>Book an Appointment</p>
        </div>
      </div>
      {/* collection  */}
      <div className="flex items-center gap-2 font-dm-sans text-[8px] lg:text-[12px] text-para tracking-wide">
        <Image src="/icons/cirlce.svg" alt="Dot" width={7} height={7} />
        <p className="mx-2">
          Exclusive Collection Launch: Discover Timeless Elegance Today
        </p>
        <Image src="/icons/cirlce.svg" alt="Dot" width={7} height={7} />
      </div>
      {/* icons  */}
      <div className="hidden lg:flex items-center gap-2">
        <Image src="/icons/user.svg" alt="User" width={17} height={17} />
        <Image src="/icons/heart.svg" alt="Heart" width={14} height={14} />
        <Image src="/icons/bag.svg" alt="Bag" width={13} height={13} />
      </div>
    </div>
  );
};

export default Header;
