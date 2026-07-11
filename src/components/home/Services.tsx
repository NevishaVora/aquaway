"use client";

import {
  Wrench,
  ShieldCheck,
  FlaskConical,
  MessageCircleMore,
} from "lucide-react";

import Container from "../common/Container";

const services = [
  {
    title: "Installation",
    description:
      "Professional installation of Aquaway water purifiers by trained technicians to ensure safe setup and optimal performance from day one.",
    icon: Wrench,
  },
  {
    title: "Maintenance",
    description:
      "Regular preventive maintenance and timely servicing to keep your purifier running efficiently and extend its lifespan.",
    icon: ShieldCheck,
  },
  {
    title: "Water Testing",
    description:
      "Accurate water quality testing to understand impurities and recommend the most suitable purification solution for your home or business.",
    icon: FlaskConical,
  },
  {
    title: "Consultation",
    description:
      "Get expert guidance from our water specialists to choose the right purifier based on your water source, usage, and budget.",
    icon: MessageCircleMore,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#F7FCFF] py-8 sm:py-10 lg:py-12"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#0C79B1]/10 px-5 py-2 text-sm font-semibold tracking-wide text-[#0C79B1]">
            OUR SERVICES
          </span>

          <h2 className="mt-5 text-3xl font-bold text-[#0C79B1] sm:text-4xl lg:text-5xl">
            Complete Water Purifier
            <span className="text-[#0C79B1]"> Care Solutions</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#0C79B1] sm:text-lg">
            We don't just sell water purifiers. We provide complete support
            through professional installation, periodic maintenance, water
            quality testing, and expert consultation for a healthier lifestyle.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-[#0C79B1]/10 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#52DD48] hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0C79B1]/10 transition-all duration-300 group-hover:bg-[#52DD48]/10">
                  <Icon
                    size={30}
                    className="text-[#0C79B1]"
                  />
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#0C79B1]">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-[#0C79B1]">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}