import Image from "next/image";
import Section from "../common/Section";
import Badge from "../common/Badge";
import Heading from "../common/Heading";
import Paragraph from "../common/Paragraph";
import Button from "../common/Button";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Advanced Water Purification Technology",
  "Experienced Engineering Team",
  "Customized Industrial Solutions",
  "24/7 Technical Support",
];

export default function About() {
  return (
    <Section className="bg-[#F7FCFF]">

      <div className="grid items-center gap-16 lg:grid-cols-2">

        {/* Left */}

        <div className="relative">

          <div className="overflow-hidden rounded-[30px]">

            <Image
              src="/assets/images/about/about.jpg"
              alt="About"
              width={700}
              height={700}
              className="w-full rounded-[30px]"
            />

          </div>

          {/* Experience Card */}

          <div className="absolute -bottom-8 -right-5 rounded-3xl bg-[#52DD48] p-6 text-white shadow-2xl">

            <h2 className="text-4xl font-bold">
              25+
            </h2>

            <p className="mt-2">
              Years Experience
            </p>

          </div>

        </div>

        {/* Right */}

        <div>

          <Badge>
            About Company
          </Badge>

          <div className="mt-6">

            <Heading
              title="Delivering Pure Water With Advanced Technology"
              highlight="Advanced Technology"
            />

          </div>

          <Paragraph className="mt-6">

            We specialize in industrial water treatment systems,
            providing high-quality purification solutions designed
            for commercial, residential, and industrial applications.
            Our innovative technologies ensure safe, clean, and
            sustainable water for every customer.

          </Paragraph>

          <div className="mt-10 space-y-5">

            {features.map((item) => (

              <div
                key={item}
                className="flex items-center gap-4"
              >

                <CheckCircle2
                  size={24}
                  className="text-[#0C79B1]"
                />

                <span className="text-lg font-medium text-[#14556E]">
                  {item}
                </span>

              </div>

            ))}

          </div>

          <Button
            href="/about"
            className="mt-10"
          >
            Learn More
          </Button>

        </div>

      </div>

    </Section>
  );
}