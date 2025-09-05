"use client";
import React from "react";
import { assests, BagIcon, BoxIcon, CartIcon, HomeIcon } from "@/assests/assests";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";
import Image from "next/image";
import { useClerk, SignedOut, SignedIn, UserButton } from "@clerk/nextjs";

const Navbar: React.FC = () => {
  const {  router } = useAppContext()!;
  const { openSignIn } = useClerk();

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 border-b bg-white border-gray-300 text-gray-700">
      <Image
        className="cursor-pointer w-28 md:w-32"
        onClick={() => router.push("/")}
        src={assests.logo}
        alt="logo"
      />
      
      {/* Desktop Nav Links */}
      <div className="flex items-center gap-4 lg:gap-8 max-md:hidden">
        <Link href="/" className="hover:text-orange-600 text-gray-700 transition">
          Home
        </Link>
        <Link href="/all-products" className="hover:text-orange-600 text-gray-700 transition">
          Shop
        </Link>
        <Link href="/cart" className="hover:text-orange-600 text-gray-700 transition">
          My Cart
        </Link>
        <Link href="/my-orders" className="hover:text-orange-600 text-gray-700 transition">
          My Orders
        </Link>

        {/* {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full cursor-pointer"
          >
            Seller Dashboard
          </button>
        )} */}
      </div>

      {/* Right side buttons */}
      <ul className="hidden md:flex items-center gap-4">
        <Image
          className="w-4 h-4"
          src={assests.search_icon}
          alt="search icon"
        />

        
        <SignedOut>
          <button
            onClick={() => openSignIn()}
            className="flex items-center gap-2 hover:text-gray-900 transition"
          >
            <Image src={assests.user_icon} alt="user icon" />
            Account
          </button>
        </SignedOut>

        {/* If signed in → show Clerk's UserButton */}
        <SignedIn>
         <UserButton >
          <UserButton.MenuItems>
          <UserButton.Action label="Cart" labelIcon={<CartIcon/>} onClick={()=> router.push('/cart')}/>
          <UserButton.Action label="My Orders" labelIcon={<BagIcon/>} onClick={()=> router.push('/my-orders')}/>
        </UserButton.MenuItems>
        </UserButton>
        </SignedIn>
      </ul>

      {/* Mobile menu */}
      <div className="flex items-center md:hidden gap-3">
        {/* {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Seller Dashboard
          </button>
        )} */}

        <SignedOut>
          <button
            onClick={() => openSignIn()}
            className="flex items-center gap-2 hover:text-gray-900 transition"
          >
            <Image src={assests.user_icon} alt="user icon" />
            Account
          </button>
        </SignedOut>

        <SignedIn>
         <UserButton >
          <UserButton.MenuItems>
          <UserButton.Action label="Home" labelIcon={<HomeIcon/>} onClick={()=> router.push('/')}/>
          <UserButton.Action label="Products" labelIcon={<BoxIcon/>} onClick={()=> router.push('/all-products')}/>
          <UserButton.Action label="Cart" labelIcon={<CartIcon/>} onClick={()=> router.push('/cart')}/>
          <UserButton.Action label="My Orders" labelIcon={<BagIcon/>} onClick={()=> router.push('/my-orders')}/>
        </UserButton.MenuItems>
        </UserButton>
        </SignedIn>
      </div>
    </nav>
  );
};

export default Navbar;
