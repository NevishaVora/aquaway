import { notFound } from "next/navigation";
import { products } from "../../../data/products";
import { ArrowLeft, Check, Star } from "lucide-react";
import ProductImageGallery from "@/src/components/ProductImageGallery";
import Link from "next/link";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="bg-slate-50 py-8 sm:py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/#products"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#0C79B1] hover:gap-3 transition-all duration-300"
          >
            <ArrowLeft size={18} />
            Back to Products
          </Link>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          {/* Product Images */}
          <div className="order-1">
            <ProductImageGallery
              variants={product.variants}
              productName={product.name}
            />
          </div>

          {/* Product Details */}
          <div className="order-2">
            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg font-semibold uppercase tracking-wide text-[#0C79B1]">
              {product.subtitle}
            </p>

            {/* Product Name */}
            <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C79B1] leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((item) => (
                  <Star
                    key={item}
                    size={18}
                    className="fill-yellow-400 text-yellow-400 sm:h-5 sm:w-5"
                  />
                ))}
              </div>

              <span className="font-semibold">{product.rating}</span>

              <span className="text-gray-500 text-sm sm:text-base">
                ({product.reviews} Reviews)
              </span>
            </div>

            {/* Description */}
            <p className="mt-5 text-base sm:text-lg leading-7 sm:leading-8 text-[#0C79B1]">
              {product.description}
            </p>

            {/* Price */}
            <div className="mt-8">
              <p className="text-[#0C79B1] text-sm sm:text-base">
                Starting From
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C79B1]">
                  ₹{product.price}
                </span>

                <span className="text-xl sm:text-2xl text-gray-400 line-through">
                  ₹{product.oldPrice}
                </span>
              </div>
            </div>

            {/* Features */}
            <div className="mt-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0C79B1]">
                Key Features
              </h2>

              <div className="mt-6 space-y-4">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#0C79B1]/10">
                      <Check
                        size={18}
                        className="text-[#0C79B1]"
                      />
                    </div>

                    <span className="text-sm sm:text-base lg:text-lg text-[#0C79B1] leading-6">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div className="mt-10 rounded-2xl bg-white p-5 sm:p-6 shadow-lg">
              <h2 className="mb-5 text-xl sm:text-2xl font-bold text-[#0C79B1]">
                Specifications
              </h2>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <tbody>
                    <tr className="border-b">
                      <td className="py-3 pr-5 font-semibold whitespace-nowrap text-[#0C79B1]">
                        Technology
                      </td>
                      <td className="py-3 text-[#0C79B1]">
                        RO + UV + UF
                      </td>
                    </tr>

                    <tr className="border-b">
                      <td className="py-3 pr-5 font-semibold whitespace-nowrap text-[#0C79B1]">
                        Storage Capacity
                      </td>
                      <td className="py-3 text-[#0C79B1]">
                        10 Litres
                      </td>
                    </tr>

                    <tr className="border-b">
                      <td className="py-3 pr-5 font-semibold whitespace-nowrap text-[#0C79B1]">
                        Installation
                      </td>
                      <td className="py-3 text-[#0C79B1]">
                        Wall Mount
                      </td>
                    </tr>

                    <tr className="border-b">
                      <td className="py-3 pr-5 font-semibold whitespace-nowrap text-[#0C79B1]">
                        Material
                      </td>
                      <td className="py-3 text-[#0C79B1]">
                        Food Grade ABS
                      </td>
                    </tr>

                    <tr className="border-b">
                      <td className="py-3 pr-5 font-semibold whitespace-nowrap text-[#0C79B1]">
                        Warranty
                      </td>
                      <td className="py-3 text-[#0C79B1]">
                        1 Year
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3 pr-5 font-semibold whitespace-nowrap text-[#0C79B1]">
                        Service
                      </td>
                      <td className="py-3 text-[#0C79B1]">
                        Free Installation
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}