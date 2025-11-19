import Link from "next/link";
import React from "react";

import HeroOne from "@/components/HeroOne";
import HeroTwo from "@/components/HeroTwo";
import HeroThree from "@/components/HeroThree";
import HeroFour from "@/components/HeroFour";
import HeroFive from "@/components/HeroFive";

const page = () => {
  return (
    <>
      <HeroOne />
      <HeroTwo />
      <HeroThree />
      <HeroFour />
      <HeroFive />
    </>
  );
};

export default page;
