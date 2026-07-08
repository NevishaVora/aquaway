"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductVariant {
  colorName: string;
  color: string;
  image: string;
}

interface Props {
  variants: ProductVariant[];
  productName: string;
}

export default function ProductImageGallery({
  variants,
  productName,
}: Props) {
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);

  return (
    <div className="rounded-3xl bg-white p-4 sm:p-6 lg:p-8 shadow-md">
      {/* Product Image */}
      <div className="flex justify-center">
        <Image
          src={selectedVariant.image}
          alt={productName}
          width={400}
          height={400}
          priority
          className="h-[400px] w-[400px] max-w-[260px] sm:max-w-[320px] lg:max-w-[300px] object-contain transition-all duration-300"
        />
      </div>

      {/* Available Colors */}
      <div className="mt-6 sm:mt-8">
        <h3 className="mb-4 text-base sm:text-lg font-semibold text-[#0C79B1]">
          Available Colors
        </h3>

        <div className="flex flex-wrap gap-3 sm:gap-4">
          {variants.map((variant, index) => (
            <button
              key={index}
              onClick={() => setSelectedVariant(variant)}
              className="flex w-[70px] sm:w-[80px] flex-col items-center text-center transition-transform hover:scale-105"
            >
              <div
                className={`h-8 w-8 sm:h-10 sm:w-10 rounded-full transition-all ${
                  selectedVariant.color === variant.color
                    ? "scale-110 ring-2 ring-[#0C79B1] ring-offset-2"
                    : ""
                }`}
                style={{
                  backgroundColor: variant.color,
                  border:
                    variant.color.toLowerCase() === "#ffffff"
                      ? "2px solid #d1d5db"
                      : "2px solid transparent",
                }}
              />

              <span className="mt-2 text-[10px] sm:text-xs leading-4 break-words">
                {variant.colorName}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}