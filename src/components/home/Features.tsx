"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkle,
  ZapIcon,
  Heart,
  Leaf,
  Shield,
  Waves,
} from "lucide-react";

import Section from "../common/Section";
import SectionTitle from "../common/SectionTitle";

const features = [
  {
    id: 1,
    title: "8-Stage Purification",
    description:
      "Advanced multi-stage filtration removes 99.9% of contaminants, bacteria, and viruses.",
    icon: Sparkle,
  },
  {
    id: 2,
    title: "UV + RO Technology",
    description:
      "Dual protection with Reverse Osmosis and Ultraviolet sterilization for complete safety.",
    icon: ZapIcon,
  },
  {
    id: 3,
    title: "Mineral Retention",
    description:
      "TDS controller maintains essential minerals while removing harmful substances.",
    icon: Heart,
  },
  {
    id: 4,
    title: "Eco-Friendly",
    description:
      "Water-saving technology reduces wastage by 60% compared to traditional purifiers.",
    icon: Leaf,
  },
  {
    id: 5,
    title: "Smart Alerts",
    description:
      "IoT-enabled monitoring with real-time filter life and water quality alerts.",
    icon: Shield,
  },
  {
    id: 6,
    title: "High Flow Rate",
    description:
      "24 liters per hour capacity ensures uninterrupted supply for large families.",
    icon: Waves,
  },
];

export default function Features() {
  const [startIndex, setStartIndex] = useState(0);

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % features.length);
  };

  const prevSlide = () => {
    setStartIndex((prev) =>
      prev === 0 ? features.length - 1 : prev - 1
    );
  };

  const visibleCards = useMemo(() => {
    return Array.from({ length: 4 }).map((_, index) => {
      return features[(startIndex + index) % features.length];
    });
  }, [startIndex]);

  return (
    <Section id="features" className="scroll-mt-24 bg-[#F7FCFF]">
      <SectionTitle
        badge="Why Choose Aquaway"
        title="Technology That Protects"
        highlight="Protects"
        description="Our advanced water purification systems combine cutting-edge technology with elegant design to deliver the purest water possible."
      />

      {/* Navigation - Desktop Only */}
      <div className="mt-10 mb-8 hidden justify-end gap-3 xl:flex">
        <button
          onClick={prevSlide}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0C79B1]/20 bg-white text-[#14556E] shadow-md transition-all duration-300 hover:scale-105 hover:border-[#0C79B1] hover:bg-[#0C79B1] hover:text-white"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          onClick={nextSlide}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0C79B1]/20 bg-white text-[#14556E] shadow-md transition-all duration-300 hover:scale-105 hover:border-[#0C79B1] hover:bg-[#0C79B1] hover:text-white"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Cards */}
      <div className="overflow-hidden">
        {/* Mobile / Tablet -> Show All 6 Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 xl:hidden">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="
          group
          rounded-3xl
          border
          border-[#0C79B1]/15
          bg-white
          p-6
          shadow-sm
          transition-all
          duration-500
          hover:-translate-y-3
          hover:border-[#0C79B1]
          hover:shadow-[0_20px_50px_rgba(12,121,177,0.15)]
          sm:p-7
          lg:p-8
        "
              >
                <div
                  className="
            mb-5
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-[#0C79B1]/10
            text-[#0C79B1]
            transition-all
            duration-300
            group-hover:bg-[#0C79B1]
            group-hover:text-white
            sm:h-16
            sm:w-16
          "
                >
                  <Icon
                    size={26}
                    className="sm:h-[30px] sm:w-[30px]"
                  />
                </div>

                <h3 className="text-xl font-bold leading-snug text-[#0C79B1] sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-[15px] leading-7 text-[#0C79B1] sm:mt-4 sm:text-base sm:leading-8">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Desktop XL -> Slider (4 Cards) */}
        <div className="hidden overflow-hidden xl:block">
          <div className="grid grid-cols-4 gap-8">
            {visibleCards.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="
            group
            rounded-3xl
            border
            border-[#0C79B1]/15
            bg-white
            p-8
            shadow-sm
            transition-all
            duration-500
            hover:-translate-y-3
            hover:border-[#0C79B1]
            hover:shadow-[0_20px_50px_rgba(12,121,177,0.15)]
          "
                >
                  <div
                    className="
              mb-5
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-[#0C79B1]/10
              text-[#0C79B1]
              transition-all
              duration-300
              group-hover:bg-[#0C79B1]
              group-hover:text-white
            "
                  >
                    <Icon size={30} />
                  </div>

                  <h3 className="text-2xl font-bold leading-snug text-[#0C79B1]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-base leading-8 text-[#0C79B1]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}