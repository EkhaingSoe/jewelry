import React from "react";
import Image from "next/image";

const HeroTwo = () => {
  const steps = [
    {
      number: "01",
      title: "Consultation",
      description:
        "We discuss your vision and preferences to craft a unique design.",
    },
    {
      number: "02",
      title: "Selecting Materials",
      description:
        "Choose from exquisite diamonds, precious metals, and gemstones.",
    },
    {
      number: "03",
      title: "Creating a 3D Model",
      description:
        "Visualize your design with a precise 3D model before production.",
    },
    {
      number: "04",
      title: "Manufacturing",
      description:
        "Expert artisans bring your piece to life with precision and care.",
    },
    {
      number: "05",
      title: "Quality Assurance",
      description:
        "Every detail is inspected to ensure flawless craftsmanship.",
    },
    {
      number: "06",
      title: "Delivery",
      description:
        "Your custom jewelry is elegantly packaged and delivered to you.",
    },
  ];

  return (
    <div className="px-2 lg:px-10 py-3 lg:py-10 ">
      <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-4 auto-cols-min">
        {/* Item 1 */}
        <div className="col-span-1 lg:col-span-2 order-1 lg:order-1  p-4  items-start">
          <h3 className="font-playfair text-xl md:text-3xl mb-4  text-primary">
            Custom Jewelry
          </h3>
          <div className="font-dm-sans text-secondary text-[13px] lg:text-[15px] tracking-wide  ">
            <p>Create Your Masterpiece: Bespoke</p>
            <p>Jewelry Crafted for You</p>
          </div>
        </div>

        {/* Item 2 */}
        <div className="col-span-1 lg:col-span-3 order-3 lg:order-2  p-4">
          <p className="font-dm-sans text-secondary text-[13px] lg:text-[15px] tracking-wide  ">
            Exquisite design, flawless craftsmanship, and timeless elegance—your
            vision, perfectly crafted.
          </p>
        </div>

        {/* Item 3 */}
        <div className="col-span-1 lg:col-span-2 order-4 lg:order-3  p-4">
          <Image
            src="/images/ringOne.png"
            alt="RingOne"
            width={200}
            height={200}
            className="w-full"
          />
        </div>

        {/* Item 4 */}
        <div className="col-span-1 lg:col-span-3 order-2 lg:order-4 p-4">
          <div className="flex flex-col gap-5">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-4 font-dm-sans">
                <p className="text-gray text-[13px]  md:text-[15px] mt-1">
                  {step.number}
                </p>
                <div className="border-b border-gray-100 w-full">
                  <h4 className="uppercase tracking-widest font-medium text-primary text-[15px] md:text-[20px] mb-2">
                    {step.title}
                  </h4>
                  <p className="text-gray text-[13px] lg:text-[15px] mb-4">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroTwo;
