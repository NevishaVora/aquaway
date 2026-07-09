import Image from "next/image";
import Section from "../common/Section";
import Badge from "../common/Badge";
import Heading from "../common/Heading";
import Paragraph from "../common/Paragraph";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Advanced Water Purification Technology",
  "Experienced Engineering Team",
  "Customized Industrial Solutions",
  "24/7 Technical Support",
];

export default function About() {
  return (
    <Section className="bg-white py-10 md:py-14 lg:py-16">
      <div className="grid items-center gap-10 md:gap-12 lg:gap-16 lg:grid-cols-2">
        {/* Left */}
        <div className="relative flex justify-center lg:justify-start">
          <div className="overflow-hidden rounded-[20px] sm:rounded-[24px] lg:rounded-[30px] w-full max-w-[600px]">
            <Image
              src="/Images/about-1.jpg"
              alt="About"
              width={600}
              height={600}
              className="
                w-full
                h-[320px]
                sm:h-[420px]
                md:h-[500px]
                lg:w-[600px]
                lg:h-[600px]
                object-cover
                rounded-[20px]
                sm:rounded-[24px]
                lg:rounded-[30px]
              "
            />
          </div>
        </div>

        {/* Right */}
        <div className="text-center lg:text-left">
          <Badge>About Company</Badge>

          <div className="mt-4 md:mt-6">
            <Heading
              title="Delivering Pure Water With Advanced Technology"
              highlight="Advanced Technology"
            />
          </div>

          <Paragraph className="mt-5 md:mt-6 text-sm sm:text-base md:text-lg leading-7">
            We specialize in industrial water treatment systems,
            providing high-quality purification solutions designed
            for commercial, residential, and industrial applications.
            Our innovative technologies ensure safe, clean, and
            sustainable water for every customer.
          </Paragraph>

          <div className="mt-8 md:mt-10 space-y-4 md:space-y-5">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-start lg:items-center justify-center lg:justify-start gap-3 md:gap-4"
              >
                <CheckCircle2
                  size={22}
                  className="text-slate-950 flex-shrink-0 mt-1 lg:mt-0"
                />

                <span className="text-sm sm:text-base md:text-lg font-medium text-slate-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}