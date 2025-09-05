"use client"
import React from "react";
import { assests } from "@/assests/assests";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="flex md:flex-row flex-col-reverse items-center justify-between text-left w-full px-10 bg-white  text-gray-700">
      <div className="flex items-center gap-4">
        <Image className="hidden md:block" src={assests.logo} alt="logo" />
        <div className="hidden md:block h-7 w-px bg-gray-500/60"></div>
        <p className="py-4 text-center text-xs md:text-sm text-gray-500">
          Copyright 2025 © QuickCart.tech All Right Reserved.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <a href="#">
          <Image src={assests.facebook_icon} alt="facebook_icon" />
        </a>
        <a href="#">
          <Image src={assests.twitter_icon} alt="twitter_icon" />
        </a>
        <a href="#">
          <Image src={assests.instagram_icon} alt="instagram_icon" />
        </a>
      </div>
    </div>
  );
};

export default Footer;