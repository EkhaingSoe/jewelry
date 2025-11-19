import React from "react";
import Image from "next/image";

const Footer = () => {
  const footerLinks = [
    {
      title: "Contact Us",
      items: [
        "Book Appointment",
        "Visit Our Stores",
        "Email Us",
        "Contact Us",
        "Schedule a consultation",
      ],
    },
    {
      title: "The Art of Gifting",
      items: [
        "Luxury Gift Wrapping",
        "Gift Cards",
        "Private & White-Glove Delivery",
      ],
    },
    {
      title: "Bespoke & Services",
      items: [
        "Custom Jewelry Design",
        "Private Jewelry Consultations",
        "Jewelry Restoration & Care",
      ],
    },
  ];

  const paymentIcons = ["Visa", "Mastercard", "Amex", "ApplePay", "teddy"];

  const socialIcons = ["LiaFacebook", "LiaInstagram"];
  return (
    <div className="px-3 lg:px-10 py-5 lg:py-16 bg-gray-50 border-b border-gray-100 ">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-6">
        {footerLinks.map((section, index) => (
          <div key={index} className="col-span-1">
            <h6 className="uppercase text-secondary font-semibold text-[15px] md:text-[17px] mb-4">
              {section.title}
            </h6>
            <ul className="flex-column text-secondary text-[13px] md:text-[15px]">
              {section.items.map((item, i) => (
                <li key={i} className="mb-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="col-span-1 sm:col-span-2">
          <h6 className="text-secondary font-semibold text-[15px] md:text-[17px] mb-4">
            Let’s Keep In Touch
          </h6>

          <div className="w-full bg-white px-5 py-6 relative mb-7">
            <input
              type="text"
              placeholder="Email Address"
              className="outline-0 w-full"
            />

            <Image
              src="/icons/forward.svg"
              alt="Forward"
              width={70}
              height={75}
              className="absolute top-0 right-0"
            />
          </div>

          <h6 className="text-secondary font-semibold text-[15px] md:text-[17px] mb-4">
            Payment Methods
          </h6>

          <div className="flex items-center gap-5">
            {paymentIcons.map((icon, i) => (
              <Image
                key={i}
                src={`/icons/${icon}.svg`}
                alt={icon}
                width={100}
                height={75}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="text-secondary text-[13px] md:text-[15px] flex flex-wrap items-center justify-between pt-6 border-t border-gray-200">
        <p>© 2025, All Rights Reserved - MyJewel</p>

        <div className="flex  items-center gap-5 justify-center md:justify-end">
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
          <p>Site Map</p>

          {socialIcons.map((icon, i) => (
            <Image
              key={i}
              src={`/icons/${icon}.svg`}
              alt={icon}
              width={20}
              height={20}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Footer;
