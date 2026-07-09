import Image from "next/image";
import { Star } from "lucide-react";

interface Props {
  name: string;
  company: string;
  review: string;
  image: string;
}

export default function TestimonialCard({
  name,
  company,
  review,
  image,
}: Props) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="flex flex-col sm:flex-row min-h-auto sm:min-h-[260px]">
        {/* Image */}
        <div className="flex justify-center items-center p-5 sm:p-4 lg:w-[180px] xl:w-[200px] sm:flex-shrink-0 order-1 sm:order-2">
          <Image
            src={image}
            alt={name}
            width={170}
            height={220}
            className="
              w-[140px] h-[170px]
              sm:w-[120px] sm:h-[160px]
              md:w-[140px] md:h-[180px]
              lg:w-[150px] lg:h-[200px]
              xl:w-[160px] xl:h-[210px]
              rounded-xl object-cover
              transition-transform duration-300
              group-hover:scale-105
            "
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 order-2 sm:order-1">
          {/* Rating */}
          <div className="flex gap-1 justify-center sm:justify-start">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star
                key={item}
                size={16}
                className="fill-[#FBBF24] text-[#FBBF24]"
              />
            ))}
          </div>

          {/* Review */}
          <p className="mt-4 text-center sm:text-left text-sm sm:text-[15px] lg:text-base leading-7 text-gray-700">
            "{review}"
          </p>

          {/* User */}
          <div className="mt-6 text-center sm:text-left">
            <h4 className="font-semibold text-[#0C79B1] text-base">
              {name}
            </h4>
            <p className="text-sm text-gray-500">{company}</p>
          </div>
        </div>
      </div>
    </div>
  );
}