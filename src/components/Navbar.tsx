"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const navLinks = [
    { name: "Jewelry", href: "/", hasDropdown: true },
    {
      name: "Love and Engagement",
      href: "/love-and-engagement",
      hasDropdown: true,
    },
    { name: "Gifts", href: "/gift", hasDropdown: true },
    { name: "Custom Jewelry", href: "/custom-jewelry", hasDropdown: false },
    { name: "About", href: "/about", hasDropdown: false },
    { name: "Contact us", href: "/contact", hasDropdown: false },
  ];
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <nav className="border-b border-gray-100">
      {/* Desktop Navbar */}
      <div className="hidden lg:flex items-center justify-between ">
        <div className="font-playfair text-2xl text-primary border-r border-gray-100 px-10 py-4">
          MyJewel
        </div>

        <div className="flex gap-4 xl:gap-14 uppercase text-secondary text-[13px] font-dm-sans tracking-wider">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-800 hover:text-primaryBlue flex items-center gap-2"
            >
              {link.name}
              {link.hasDropdown && (
                <Image
                  src="/icons/downarrow.svg"
                  alt="DownArrow"
                  width={8}
                  height={8}
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex gap-6 border-l border-gray-100 px-10 py-6">
          <Image src="/icons/search.svg" alt="Search" width={17} height={17} />
        </div>
      </div>

      {/* /* Mobile Navbar */}
      <div className="flex lg:hidden items-center justify-between px-4 py-4">
        <div className="flex gap-2">
          <button
            onClick={() => setSidebarOpen(true)}
            className="cursor-pointer"
          >
            <Image src="/icons/menu.svg" alt="Menu" width={17} height={17} />
          </button>
          <Image src="/icons/Date.svg" alt="Date" width={17} height={17} />
        </div>

        <div className="font-playfair text-xl text-primary">MyJewel</div>

        <div className="flex gap-4">
          <Image src="/icons/heart.svg" alt="Heart" width={14} height={14} />
          <Image src="/icons/bag.svg" alt="Bag" width={13} height={13} />
          <Image src="/icons/search.svg" alt="Search" width={17} height={17} />
        </div>
      </div>

      {/* Sidebar */}
      {sidebarOpen && (
        <div className="fixed font-dm-sans uppercase inset-0 z-50 bg-gray-50  flex">
          <div className="w-64 relative bg-white h-full p-6">
            <div className="absolute top-5 right-5">
              <button
                className=" cursor-pointer  border w-7 h-7 text-[14px] rounded-full text-gray border-gray "
                onClick={() => setSidebarOpen(false)}
              >
                x
              </button>
            </div>

            <div className="flex flex-col mt-10 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-800 hover:text-primaryBlue flex items-center gap-2"
                  onClick={() => setSidebarOpen(false)}
                >
                  {link.name}
                  {link.hasDropdown && (
                    <Image
                      src="/icons/downarrow.svg"
                      alt="DownArrow"
                      width={8}
                      height={8}
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
