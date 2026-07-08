"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  Check,
} from "lucide-react";

interface ProductVariant {
  colorName: string;
  color: string;
  image: string;
}

interface ProductProps {
   slug: string;
  badge: string;
  badgeColor: string;

  name: string;
  subtitle: string;

  variants: ProductVariant[];

  description: string;

  rating: number;
  reviews: string;

  features: string[];

  price: string;
  oldPrice: string;

  buttonColor: string;
}

export default function ProductCard({
  slug,
  badge,
  badgeColor,
  name,
  subtitle,
  variants,
  description,
  rating,
  reviews,
  features,
  price,
  oldPrice,
  buttonColor,
}: ProductProps) {
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);

  const badgeClass =
    badgeColor === "blue"
      ? "bg-[#0C79B1]"
      : badgeColor === "orange"
      ? "bg-[#52DD48]"
      : badgeColor === "cyan"
      ? "bg-[#0C79B1]"
      : badgeColor === "green"
      ? "bg-[#52DD48]"
      : "bg-[#0C79B1]";

  const buttonClass =
    buttonColor === "blue"
      ? "bg-[#0C79B1] hover:bg-[#0A5D8C]"
      : buttonColor === "orange"
      ? "bg-[#52DD48] hover:bg-[#40B83A]"
      : buttonColor === "cyan"
      ? "bg-[#0C79B1] hover:bg-[#0A5D8C]"
      : buttonColor === "green"
      ? "bg-[#52DD48] hover:bg-[#40B83A]"
      : "bg-[#0C79B1] hover:bg-[#0A5D8C]";

  return (
    <div
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-[#0C79B1]/15
        bg-white
        shadow-sm
        transition-all
        duration-500
        hover:-translate-y-3
        hover:shadow-[0_20px_50px_rgba(12,121,177,0.15)]
      "
    >
      {/* Image */}

      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Badge */}

        <span
          className={`absolute left-4 top-4 z-20 rounded-full px-3 py-1 text-xs font-semibold text-white sm:left-5 sm:top-5 sm:px-4 sm:text-sm ${badgeClass}`}
        >
          {badge}
        </span>

        <Image
          src={selectedVariant.image}
          alt={selectedVariant.colorName}
          width={600}
          height={500}
          className="
            h-[240px]
            w-full
            object-contain
            transition
            duration-500
            group-hover:scale-110
            sm:h-[280px]
            md:h-[300px]
            lg:h-[320px]
            xl:h-[350px]
          "
        />

        {/* Selected Color */}

        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-white px-5 py-2 shadow-lg">
          <p className="text-sm font-semibold text-[#0C79B1]">
            {selectedVariant.colorName}
          </p>
        </div>
      </div>

      {/* Content */}

      <div className="space-y-5 p-5 sm:p-6 lg:p-7">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#0C79B1] sm:text-sm">
            {subtitle}
          </p>

          <h3 className="mt-2 text-xl font-bold text-[#0C79B1] sm:text-2xl">
            {name}
          </h3>

          <p className="mt-3 text-sm leading-6 text-[#0C79B1] sm:text-base sm:leading-7">
            {description}
          </p>
        </div>

        {/* Colors */}

        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-[15px] text-[#0C79B1]">
            Colors:
          </span>

          <div className="flex flex-wrap gap-3">
            {variants.map((variant, index) => (
              <button
                key={index}
                onClick={() => setSelectedVariant(variant)}
                title={variant.colorName}
                className={`relative h-9 w-9 rounded-full transition-all duration-300 ${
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
              >
                {selectedVariant.color === variant.color && (
                  <div className="absolute inset-1 rounded-full border-2 border-white" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Rating */}

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star
                key={item}
                size={16}
                className="fill-yellow-400 text-yellow-400"
              />
            ))}
          </div>

          <span className="font-semibold text-[#0C79B1]">
            {rating}
          </span>

          <span className="text-sm text-[#0C79B1]">
            ({reviews})
          </span>
        </div>

        {/* Features */}

        <div>
          <p className="mb-3 text-sm font-semibold text-[#0C79B1]">
            Key Features
          </p>

          <div className="space-y-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0C79B1]/10">
                  <Check
                    size={14}
                    className="text-[#0C79B1]"
                  />
                </div>

                <span className="text-sm text-[#0C79B1]/80 sm:text-base">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Price */}

        <div className="flex flex-col gap-4 border-t border-[#0C79B1]/15 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-[#0C79B1]/70">
              Starting From
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="text-2xl font-bold text-[#0A5D8C] sm:text-3xl">
                ₹{price}
              </span>

              <span className="text-base text-[#0C79B1]/60 line-through sm:text-lg">
                ₹{oldPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Button */}

        <Link
          href={`/products/${slug}`}
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-base font-semibold text-white transition hover:scale-[1.02] sm:px-6 sm:py-4 sm:text-lg ${buttonClass}`}
        >
          Learn More

          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );
}