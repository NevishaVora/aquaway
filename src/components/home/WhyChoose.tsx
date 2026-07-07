import {
  Award,
  ShieldCheck,
  Wrench,
  Users,
  Clock,
  BadgeCheck,
} from "lucide-react";

import Section from "../common/Section";
import SectionTitle from "../common/SectionTitle";

const reasons = [
  {
    title: "Certified Quality",
    description:
      "All water treatment systems are manufactured using high-quality components and industry standards.",
    icon: Award,
  },
  {
    title: "Reliable Performance",
    description:
      "Designed to deliver consistent purification performance for industrial and commercial applications.",
    icon: ShieldCheck,
  },
  {
    title: "Expert Installation",
    description:
      "Experienced engineers ensure smooth installation and commissioning of every project.",
    icon: Wrench,
  },
  {
    title: "Dedicated Support",
    description:
      "Our technical team provides quick support and maintenance whenever required.",
    icon: Users,
  },
  {
    title: "Fast Service",
    description:
      "Timely project execution with efficient after-sales service across industries.",
    icon: Clock,
  },
  {
    title: "Trusted Company",
    description:
      "Serving customers with reliable water treatment solutions and long-term relationships.",
    icon: BadgeCheck,
  },
];

export default function WhyChoose() {
  return (
    <Section id="why-choose" className="scroll-mt-24 bg-slate-950 text-white">

      <SectionTitle
        badge="Why Choose Us"
        title="Reliable Water Treatment Solutions For Every Industry"
        highlight="Reliable"
        description="We combine advanced technology, experienced engineers, and dependable service to deliver long-lasting water treatment systems."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {reasons.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition hover:-translate-y-2 hover:border-cyan-500"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500 text-white">
                <Icon size={28} />
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-4 text-slate-400 leading-7">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

    </Section>
  );
}