import Section from "../common/Section";
import SectionTitle from "../common/SectionTitle";
import IndustryCard from "../cards/IndustryCard";
import { industries } from "../../data/industries";

export default function Industries() {
  return (
    <Section className="bg-[#F7FCFF]">

      <SectionTitle
        badge="Industries We Serve"
        title="Serving Multiple Industries With Reliable Water Solutions"
        highlight="Reliable"
        description="Our advanced water treatment systems are designed for various industries, ensuring high-quality purification and consistent performance."
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

        {industries.map((industry) => (
          <IndustryCard
            key={industry.id}
            title={industry.title}
            image={industry.image}
            description={industry.description}
          />
        ))}

      </div>

    </Section>
  );
}