import Image from "next/image";
import { Quote } from "lucide-react";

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
    <div className="rounded-2xl bg-white p-5 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-6 md:p-7 lg:rounded-3xl lg:p-8">

      {/* Quote Icon */}
      <Quote
        className="mb-4 text-cyan-500 lg:mb-5"
        size={32}
      />

      {/* Review */}
      <p className="text-sm leading-7 text-slate-600 sm:text-[15px] md:text-base lg:leading-8">
        {review}
      </p>

      {/* User */}
      <div className="mt-6 flex items-center gap-3 sm:gap-4 lg:mt-8">
        <Image
          src={image}
          alt={name}
          width={60}
          height={60}
          className="h-14 w-14 rounded-full object-cover sm:h-15 sm:w-15 lg:h-16 lg:w-16"
        />

        <div>
          <h4 className="text-base font-bold text-slate-900 lg:text-lg">
            {name}
          </h4>

          <p className="text-xs text-slate-500 sm:text-sm">
            {company}
          </p>
        </div>
      </div>
    </div>
  );
}