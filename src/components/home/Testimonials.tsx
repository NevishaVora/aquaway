import Section from "../common/Section";
import SectionTitle from "../common/SectionTitle";
import TestimonialCard from "../cards/TestimonialCard";
import { testimonials } from "../../data/testimonials";

export default function Testimonials() {
  return (
    <Section
      id="testimonials"
      className="scroll-mt-24 bg-[#EAF7FF]"
    >
      <SectionTitle
        badge="Customer Stories"
        title="Loved by 50,000+ Families"
        highlight="50,000+"
        description="Join thousands of happy customers who trust Aquaway for their daily water needs."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => (
          <TestimonialCard
            key={item.id}
            name={item.name}
            company={item.company}
            review={item.review}
            image={item.image}
          />
        ))}
      </div>
    </Section>
  );
}