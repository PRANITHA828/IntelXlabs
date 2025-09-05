'use client'
import React from "react"
import { assests } from "@/assests/assests"
import Image from "next/image"
import { useAppContext } from "@/context/AppContext"
import type { Product } from "@/context/AppContext"



interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { router } = useAppContext() as {
    currency: string
    router: { push: (path: string) => void }
  }

  return (
    <div
      onClick={() => {
        router.push("/product/" + product._id)
        scrollTo(0, 0)
      }}
      className="flex flex-col items-start gap-0.5 max-w-[200px] w-full cursor-pointer"
    >
      {/* Product Image */}
      <div className="cursor-pointer group relative bg-gray-500/10 rounded-lg w-full h-52 flex items-center justify-center">
        <Image
          src={product.image[0]}
          alt={product.name}
          className="group-hover:scale-110 transition object-cover w-4/5 h-4/5 md:w-full md:h-full"
          width={800}
          height={800}
        />
        {/* Wishlist Heart Icon */}
        <button className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md">
          <Image
            className="h-3 w-3"
            src={assests.heart_icon}
            alt="heart_icon"
          />
        </button>
      </div>

      {/* Product Info */}
      <p className="md:text-base font-medium text-gray-700 pt-2 w-full truncate">{product.name}</p>
      <p className="w-full text-xs text-gray-500/70 max-sm:hidden truncate">
        {product.description}
      </p>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <p className="text-xs text-gray-700">4.5</p>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Image
              key={index}
              className="h-3 w-3"
              src={
                index < Math.floor(4)
                  ? assests.star_icon
                  : assests.star_dull_icon
              }
              alt="star_icon"
            />
          ))}
        </div>
      </div>

      {/* Price & Buy Button */}
      <div className="flex items-end justify-between w-full mt-1">
        <p className="text-base  text-gray-700 font-medium">
        
          ₹{product.offerPrice}
        </p>
        <button className="max-sm:hidden px-4 py-1.5 text-gray-500 border border-gray-500/20 rounded-full text-xs hover:bg-slate-100 transition">
          Buy now
        </button>
      </div>
    </div>
  )
}

export default ProductCard
