"use client"
import React from "react";
import Navbar from "@/components/Navbar"
// import Banner from "@/components/Banner";
import FeaturedProduct from "@/components/FeaturedProduct";
import Footer from "@/components/Footer";
import HeaderSlider from "@/components/HeaderSlider";
import HomeProducts from "@/components/HomeProducts";
// import NewsLetter from "@/components/NewsLetter";

export default function Home() {
  return (
    <div>
    <>
<Navbar/>
<div className="px-6 md:px-16 bg-white lg:px-32">
        <HeaderSlider />
        <HomeProducts /> 
        <FeaturedProduct /> 
        {/* <Banner /> */}
        {/* <NewsLetter /> */}
      </div>
      <Footer />
    </>
    </div>
  );
}
