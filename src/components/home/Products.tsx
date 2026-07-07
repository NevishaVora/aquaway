import Section from "../common/Section";
import SectionTitle from "../common/SectionTitle";
import ProductCard from "../cards/ProductCard";
import { products } from "../../data/products";

export default function Products() {
  return (
    <Section id="products" className="scroll-mt-24 bg-white">
      <SectionTitle
        badge="Our Products"
        title="Find Your Perfect Purifier"
        description="Choose from our range of advanced water purifiers designed for every need and budget."
      />

      <div
        className="
          mt-10
          grid
          grid-cols-1
          gap-6
          sm:gap-7
          md:grid-cols-2
          md:gap-8
          xl:grid-cols-3
        "
      >
        {products.map((item) => (
          <ProductCard
            key={item.id}
            badge={item.badge}
            badgeColor={item.badgeColor}
            name={item.name}
            subtitle={item.subtitle}
            image={item.image}
            imageLabel={item.imageLabel}
            description={item.description}
            colors={item.colors}
            rating={item.rating}
            reviews={item.reviews}
            features={item.features}
            price={item.price}
            oldPrice={item.oldPrice}
            buttonColor={item.buttonColor}
          />
        ))}
      </div>
    </Section>
  );
}