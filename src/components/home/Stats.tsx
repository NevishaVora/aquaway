"use client";

import {
  ShieldCheck,
  Droplets,
  Wrench,
  BadgeCheck,
  Award,
} from "lucide-react";
import Section from "../common/Section";

const stats = [
  {
    id: 1,
    icon: ShieldCheck,
    value: "50,000+",
    title: "Happy Homes",
  },
  {
    id: 2,
    icon: Droplets,
    value: "99.99%",
    title: "Purification Rate",
  },
  {
    id: 3,
    icon: Wrench,
    value: "15+",
    title: "Years Experience",
  },
  {
    id: 4,
    icon: BadgeCheck,
    value: "100+",
    title: "Service Centers",
  },
];

export default function Stats() {
  return (
    <Section className="py-10 bg-white">
      <div
        className="
          relative
          overflow-hidden
          rounded-[24px]
          bg-[#0A2D73]
          border border-white/10
          shadow-xl
        "
      >
        {/* Background Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />
        </div>

        <div className="relative grid grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className={`
                  flex
                  flex-col
                  items-center
                  justify-center
                  px-5
                  py-8
                  text-center

                  ${
                    index !== stats.length - 1
                      ? "lg:border-r lg:border-white/10"
                      : ""
                  }

                  ${
                    index === 0 || index === 2
                      ? "border-r border-white/10 lg:border-r"
                      : ""
                  }

                  ${
                    index < 2
                      ? "border-b border-white/10 lg:border-b-0"
                      : ""
                  }
                `}
              >
                <Icon
                  className="mb-3 h-7 w-7 text-cyan-400"
                  strokeWidth={2}
                />

                <h2 className="text-3xl font-bold text-cyan-400 lg:text-4xl">
                  {item.value}
                </h2>

                <p className="mt-2 text-sm font-medium text-white lg:text-lg">
                  {item.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}