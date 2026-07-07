import Image from "next/image";
import Link from "next/link";
import Container from "../common/Container";
import { Droplets } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 pt-20 pb-16 md:pb-20">
      {/* Background Blur */}
      <div className="absolute left-0 top-0 h-60 w-60 md:h-72 md:w-72 rounded-full bg-cyan-500/20 blur-[100px] md:blur-[120px]" />

      <div className="absolute right-0 bottom-0 h-60 w-60 md:h-72 md:w-72 rounded-full bg-blue-500/20 blur-[100px] md:blur-[120px]" />

      <Container>
        <div className="grid items-center gap-12 lg:gap-16 lg:grid-cols-2">
          {/* Left */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 md:px-5 shadow-sm">
              <Droplets className="h-4 w-4 text-blue-600" />
              <span className="text-xs sm:text-sm font-semibold text-slate-700">
                Pure Water, Pure Life
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-5xl">
              Crystal Clear
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Water Solutions
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8 lg:mx-0">
              Experience the future of water purification with Aquaway
              Technologies. Advanced filtration systems that deliver pure,
              healthy water for your family.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/"
                className="w-full rounded-full bg-cyan-500 px-8 py-4 text-center font-semibold text-white transition hover:bg-cyan-600 sm:w-auto"
              >
                Explore Products
              </Link>

              <Link
                href="/"
                className="w-full rounded-full border border-white/20 px-8 py-4 text-center font-semibold text-white transition hover:bg-white hover:text-slate-900 sm:w-auto"
              >
                Book Free Demo
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-6 text-center lg:text-left">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-cyan-400">
                  5 Year Warranty
                </h2>

                <p className="mt-2 text-sm sm:text-base text-slate-300">
                  Full coverage
                </p>
              </div>

              <div>
                <h2 className="text-lg sm:text-xl font-bold text-cyan-400">
                  ISO Certified
                </h2>

                <p className="mt-2 text-sm sm:text-base text-slate-300">
                  Quality assured
                </p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
            <div className="overflow-hidden">
              <Image
                src="/Images/hero-1.jpg"
                alt="Water Treatment Plant"
                width={600}
                height={650}
                priority
                className="h-[280px] w-full rounded-3xl object-cover sm:h-[380px] md:h-[500px] lg:h-[650px] lg:w-[600px] lg:rounded-[32px]"
              />
            </div>

            {/* Floating Card Left */}
            <div className="absolute left-3 top-4 rounded-2xl bg-white px-4 py-3 shadow-2xl sm:left-4 sm:top-6 sm:px-5 sm:py-4 lg:-left-6 lg:top-10 lg:rounded-3xl lg:p-5">
              <h4 className="text-lg font-bold text-gray-700 lg:text-xl">
                99%
              </h4>

              <p className="text-xs sm:text-sm text-gray-700">
                Purification Rate
              </p>
            </div>

            {/* Floating Card Right */}
            <div className="absolute bottom-4 right-3 rounded-2xl bg-cyan-500 px-4 py-3 text-white shadow-2xl sm:bottom-6 sm:right-4 sm:px-5 sm:py-4 lg:-right-6 lg:bottom-10 lg:rounded-3xl lg:p-5">
              <p className="text-xs sm:text-sm font-medium">
                50,000+ Happy Homes
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}