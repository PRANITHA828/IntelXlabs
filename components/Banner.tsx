"use client";
import React from "react";
import { assests } from "@/assests/assests";
import Image from "next/image";

const Banner: React.FC = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between md:pl-20 py-14 md:py-0 bg-[#E6E9F2] my-16 rounded-xl overflow-hidden">
      
      <Image
        className="max-w-56"
        src={assests.jbl_soundbox_image}
        alt="jbl_soundbox_image"
        width={200} 
        height={200} 
        priority
      />

   
      <div className="flex flex-col items-center justify-center text-center space-y-2 px-4 md:px-0">
        <h2 className="text-2xl text-gray-700 md:text-3xl font-semibold max-w-[290px]">
          Level Up Your Gaming Experience
        </h2>
        <p className="max-w-[343px] font-medium text-gray-800/60">
          From immersive sound to precise controls—everything you need to win
        </p>
        <button className="group flex items-center justify-center gap-1 px-12 py-2.5 bg-orange-600 rounded text-white">
          Buy now
          <Image
            className="group-hover:translate-x-1 transition"
            src={assests.arrow_icon_white}
            alt="arrow_icon_white"
            width={16} // 
            height={16}
          />
        </button>
      </div>

     
      <Image
        className="hidden md:block max-w-80"
        src={assests.md_controller_image}
        alt="md_controller_image"
        width={300}
        height={300}
      />

      <Image
        className="md:hidden"
        src={assests.sm_controller_image}
        alt="sm_controller_image"
        width={200}
        height={200}
      />
    </div>
  );
};

export default Banner;
