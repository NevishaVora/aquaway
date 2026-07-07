"use client";

import { Factory, Users, Award, Droplets } from "lucide-react";
import Section from "../common/Section";

const stats = [
  {
    id: 1,
    icon: Factory,
    value: "50K+",
    title: "Happy Customers",
  },
  {
    id: 2,
    icon: Users,
    value: "4.8★",
    title: "Average Rating",
  },
  {
    id: 3,
    icon: Award,
    value: "15+",
    title: "Years Experience",
  },
  {
    id: 4,
    icon: Droplets,
    value: "100+",
    title: "Service Centers",
  },
];

export default function Stats() {
  return (
    <Section className="bg-gradient-to-r from-[#0C79B1] to-[#52DD48]">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="
                rounded-2xl
                bg-white/10
                p-5
                text-center
                backdrop-blur-lg
                transition-all
                duration-300
                hover:bg-white/15
                sm:rounded-3xl
                sm:p-6
                lg:p-8
              "
            >
              <div
                className="
                  mx-auto
                  mb-4
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-[#0C79B1]
                  sm:mb-5
                  sm:h-16
                  sm:w-16
                  lg:mb-6
                "
              >
                <Icon
                  className="h-7 w-7 sm:h-8 sm:w-8"
                  strokeWidth={2}
                />
              </div>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                {item.value}
              </h2>

              <p className="mt-2 text-sm text-[#EAF7FF] sm:mt-3 sm:text-base lg:text-lg">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}