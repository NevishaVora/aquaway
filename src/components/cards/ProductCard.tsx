import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  Check,
} from "lucide-react";

interface ProductProps {
  badge: string;
  badgeColor: string;

  name: string;
  subtitle: string;

  image: string;
  imageLabel: string;

  description: string;

  colors: string[];

  rating: number;
  reviews: string;

  features: string[];

  price: string;
  oldPrice: string;

  buttonColor: string;
}

export default function ProductCard({
  badge,
  badgeColor,
  name,
  subtitle,
  image,
  imageLabel,
  description,
  colors,
  rating,
  reviews,
  features,
  price,
  oldPrice,
  buttonColor,
}: ProductProps) {
  return (
    <div
      className="
        group
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition-all
        duration-500
        hover:-translate-y-3
        hover:shadow-2xl
      "
    >
      {/* Image */}

      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Badge */}

        <span
          className={`absolute left-4 top-4 z-20 rounded-full px-3 py-1 text-xs sm:left-5 sm:top-5 sm:px-4 sm:text-sm font-semibold text-white
          ${
            badgeColor === "blue"
              ? "bg-blue-600"
              : badgeColor === "orange"
              ? "bg-orange-500"
              : badgeColor === "cyan"
              ? "bg-cyan-500"
              : badgeColor === "green"
              ? "bg-green-600"
              : badgeColor === "purple"
              ? "bg-purple-600"
              : "bg-emerald-600"
          }`}
        >
          {badge}
        </span>

        <Image
          src={image}
          alt={name}
          width={500}
          height={350}
          className="
            h-[240px]
            w-full
            object-cover
            transition
            duration-500
            group-hover:scale-110
            sm:h-[280px]
            md:h-[300px]
            lg:h-[320px]
            xl:h-[350px]
          "
        />
      </div>

      {/* Content */}

      <div
        className="
          space-y-5
          p-5
          sm:p-6
          lg:p-7
        "
      >
        <div>
          <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-cyan-600">
            {subtitle}
          </p>

          <h3
            className="
              mt-2
              text-xl
              font-bold
              text-slate-900
              sm:text-2xl
            "
          >
            {name}
          </h3>

          <p
            className="
              mt-3
              text-sm
              leading-6
              text-slate-600
              sm:text-base
              sm:leading-7
            "
          >
            {description}
          </p>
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

          <span className="font-semibold text-slate-800">
            {rating}
          </span>

          <span className="text-sm text-slate-500">
            ({reviews})
          </span>
        </div>

        {/* Features */}

        <div>
          <p className="mb-3 text-sm font-semibold text-slate-800">
            Key Features
          </p>

          <div className="space-y-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-100">
                  <Check
                    size={14}
                    className="text-cyan-600"
                  />
                </div>

                <span className="text-sm sm:text-base text-slate-600">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Price */}

        <div
          className="
            flex
            flex-col
            gap-4
            border-t
            border-slate-200
            pt-5
            sm:flex-row
            sm:items-end
            sm:justify-between
          "
        >
          <div>
            <p className="text-sm text-slate-500">
              Starting From
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-2 sm:gap-3">
              <span
                className="
                  text-2xl
                  font-bold
                  text-slate-900
                  sm:text-3xl
                "
              >
                ₹{price}
              </span>

              <span
                className="
                  text-base
                  text-slate-400
                  line-through
                  sm:text-lg
                "
              >
                ₹{oldPrice}
              </span>
            </div>
          </div>
        </div>

        {/* Button */}

        <Link
          href=""
          className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-base sm:px-6 sm:py-4 sm:text-lg font-semibold text-white transition hover:scale-[1.02]
            ${
              buttonColor === "blue"
                ? "bg-blue-600 hover:bg-blue-700"
                : buttonColor === "orange"
                ? "bg-orange-500 hover:bg-orange-600"
                : buttonColor === "cyan"
                ? "bg-cyan-600 hover:bg-cyan-700"
                : buttonColor === "green"
                ? "bg-green-600 hover:bg-green-700"
                : buttonColor === "purple"
                ? "bg-purple-600 hover:bg-purple-700"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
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