import {
  Search,
  FlaskConical,
  Settings,
  Wrench,
  ShieldCheck,
} from "lucide-react";

import Section from "../common/Section";
import SectionTitle from "../common/SectionTitle";

const process = [
  {
    id: 1,
    title: "Consultation",
    description:
      "Understand customer requirements and recommend the most suitable water treatment solution.",
    icon: Search,
  },
  {
    id: 2,
    title: "Water Analysis",
    description:
      "Analyze water quality to determine the ideal purification system.",
    icon: FlaskConical,
  },
  {
    id: 3,
    title: "System Design",
    description:
      "Design a customized water treatment plant according to project needs.",
    icon: Settings,
  },
  {
    id: 4,
    title: "Installation",
    description:
      "Professional installation and testing by experienced engineers.",
    icon: Wrench,
  },
  {
    id: 5,
    title: "Maintenance",
    description:
      "Regular maintenance and technical support for long-term performance.",
    icon: ShieldCheck,
  },
];

export default function Process() {
  return (
    <Section className="bg-white">

      <SectionTitle
        badge="Our Process"
        title="How We Deliver Water Treatment Solutions"
        highlight="Deliver"
        description="From consultation to maintenance, every project follows a professional process to ensure quality and customer satisfaction."
      />

      <div className="relative mt-20">

        {/* Desktop Line */}

        <div className="absolute left-0 right-0 top-10 hidden h-1 bg-[#0C79B1]/15 lg:block" />

        <div className="grid gap-10 lg:grid-cols-5">

          {process.map((step) => {

            const Icon = step.icon;

            return (

              <div
                key={step.id}
                className="relative text-center"
              >

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#0C79B1] text-white shadow-lg">

                  <Icon size={34} />

                </div>

                <div className="mx-auto mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#52DD48] text-white font-bold">

                  {step.id}

                </div>

                <h3 className="mt-6 text-xl font-bold text-[#0C79B1]">

                  {step.title}

                </h3>

                <p className="mt-4 leading-7 text-[#0C79B1]">

                  {step.description}

                </p>

              </div>

            );

          })}

        </div>

      </div>

    </Section>
  );
}