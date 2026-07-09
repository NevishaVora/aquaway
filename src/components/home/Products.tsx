import Section from "../common/Section";
import SectionTitle from "../common/SectionTitle";
import ProductCard from "../cards/ProductCard";
import { products } from "../../data/products";
import { MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Products() {
  return (
    <>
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
              slug={item.slug}
              badge={item.badge}
              badgeColor={item.badgeColor}
              name={item.name}
              subtitle={item.subtitle}
              variants={item.variants}
              description={item.description}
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
      <a
        href="https://wa.me/918926189189"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
      >
        <FaWhatsapp className="text-3xl" />
      </a>
    </>
  );
}