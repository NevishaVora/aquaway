import Image from "next/image";
import Link from "next/link";
import Container from "../common/Container";
import { Droplets } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#041B46] pt-16 md:pt-20 lg:pt-20 pb-14 md:pb-20 lg:pb-24">

      {/* ================= Background ================= */}

      <div className="absolute inset-0">

        <div className="absolute inset-0 bg-gradient-to-br from-[#021B55] via-[#035EA8] to-[#00AEEF]" />

        <div className="absolute -top-40 right-0 hidden lg:block h-[700px] w-[700px] rotate-[25deg] bg-gradient-to-r from-white/10 via-white/5 to-transparent blur-3xl" />

        <div className="absolute left-[-100px] md:left-[-150px] top-[-80px] md:top-[-100px] h-[300px] md:h-[500px] w-[300px] md:w-[500px] rounded-full bg-cyan-300/10 blur-[120px]" />

        <div className="absolute bottom-[-120px] md:bottom-[-180px] right-[-80px] md:right-[-150px] h-[280px] md:h-[450px] w-[280px] md:w-[450px] rounded-full bg-sky-400/20 blur-[120px]" />

      </div>

      {/* ================= Animated Bubbles ================= */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        <div className="absolute left-[8%] bottom-0 h-3 md:h-4 w-3 md:w-4 rounded-full bg-white/30 animate-bounce [animation-duration:6s]" />

        <div className="absolute left-[20%] bottom-10 h-2 w-2 rounded-full bg-cyan-200/40 animate-bounce [animation-duration:8s]" />

        <div className="absolute left-[32%] bottom-6 h-4 md:h-5 w-4 md:w-5 rounded-full bg-white/20 animate-bounce [animation-duration:7s]" />

        <div className="absolute right-[18%] bottom-8 h-3 w-3 rounded-full bg-white/40 animate-bounce [animation-duration:9s]" />

        <div className="absolute right-[28%] bottom-2 h-4 md:h-5 w-4 md:w-5 rounded-full bg-cyan-300/30 animate-bounce [animation-duration:11s]" />

        <div className="absolute right-[12%] bottom-20 h-2 w-2 rounded-full bg-white/40 animate-bounce [animation-duration:10s]" />

      </div>

      <div className="absolute bottom-0 left-1/2 h-24 md:h-32 lg:h-40 w-[320px] md:w-[520px] lg:w-[700px] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[80px]" />

      <Container>

        <div className="grid lg:grid-cols-2 items-center gap-10 lg:gap-14">

          {/* ================= LEFT ================= */}

          <div className="relative z-20 order-1 text-center lg:text-left">

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-white/10 px-4 md:px-5 py-2 backdrop-blur-xl shadow-xl">

              <Droplets className="h-4 w-4 text-cyan-300" />

              <span className="text-xs md:text-sm font-semibold text-white">
                Pure Water, Pure Life
              </span>

            </div>

            <h1 className="mt-6 md:mt-8 text-2xl md:text-3xl lg:text-4xl font-black leading-tight text-white">

              Crystal Clear

              <span className="block bg-gradient-to-r from-cyan-200 via-white to-cyan-300 bg-clip-text text-transparent">

                Water Solutions

              </span>

            </h1>

            <p className="mx-auto lg:mx-0 mt-6 md:mt-7 max-w-xl text-base md:text-lg leading-7 md:leading-8 text-cyan-50">

              Experience the future of water purification with Aquaway
              Technologies. Advanced filtration systems that deliver pure,
              healthy water for your family.

            </p>

            <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 sm:gap-5">

              <Link
                href="/#products"
                className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-center font-semibold text-[#0077B6] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.35)]"
              >

                <span className="relative z-10">
                  Explore Products
                </span>

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition duration-700 group-hover:translate-x-full" />

              </Link>

              <Link
                href="/#contact"
                className="group rounded-full border border-white/30 bg-white/10 px-8 py-4 text-center font-semibold text-white backdrop-blur-xl transition-all duration-500 hover:bg-white hover:text-[#0077B6]"
              >

                Book Free Demo

              </Link>

            </div>

            <div className="mt-10 md:mt-14 grid grid-cols-2 gap-4 md:gap-5">

              <div className="rounded-2xl md:rounded-3xl border border-white/10 bg-white/10 p-5 md:p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2">

                <h2 className="text-2xl md:text-3xl font-bold text-cyan-300">
                  50+ Year
                </h2>

                <p className="mt-2 text-sm md:text-base text-white/90">
                  Happy Homes
                </p>

              </div>

              <div className="rounded-2xl md:rounded-3xl border border-white/10 bg-white/10 p-5 md:p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2">

                <h2 className="text-2xl md:text-3xl font-bold text-cyan-300">
                  ISO
                </h2>

                <p className="mt-2 text-sm md:text-base text-white/90">
                  Certified
                </p>

              </div>

            </div>

          </div>

          {/* ================= RIGHT IMAGE ================= */}

          <div className="relative flex justify-center order-2 lg:order-2 mt-10 lg:mt-0">

            <div className="absolute bottom-0 h-[260px] md:h-[340px] lg:h-[420px] w-[260px] md:w-[340px] lg:w-[420px] rounded-full bg-cyan-400/20 blur-[90px]" />

            <div className="absolute bottom-6 h-40 md:h-52 lg:h-64 w-40 md:w-52 lg:w-64 rounded-full border border-cyan-300/20 animate-ping" />

            <div className="absolute bottom-0 h-56 md:h-72 lg:h-80 w-56 md:w-72 lg:w-80 rounded-full border border-cyan-200/10" />

            <div className="absolute left-3 md:left-2 top-16 md:top-20 h-4 md:h-6 w-4 md:w-6 rounded-full border border-white/30 bg-white/10 backdrop-blur animate-bounce" />

            <div className="absolute right-6 md:right-8 top-20 md:top-32 h-3 w-3 rounded-full bg-cyan-200/50 animate-bounce [animation-duration:5s]" />

            <div className="absolute left-8 md:left-12 bottom-20 md:bottom-24 h-3 md:h-4 w-3 md:w-4 rounded-full bg-white/30 animate-bounce [animation-duration:8s]" />

            <div className="relative z-20 animate-slideDown">

              <Image
                src="/Images/hero-2.jpg"
                alt="Water Treatment Plant"
                width={620}
                height={700}
                priority={false}
                className="
w-full
max-w-[300px]
sm:max-w-[360px]
md:max-w-[450px]
lg:max-w-[620px]
h-auto
rounded-[24px]
md:rounded-[32px]
shadow-[0_35px_80px_rgba(0,0,0,0.45)]
"
              />

            </div>

            <div className="absolute left-0 md:left-2 lg:left-0 top-6 md:top-10 z-30 rounded-2xl md:rounded-3xl border border-white/20 bg-white/10 px-4 md:px-6 py-3 md:py-5 backdrop-blur-xl shadow-2xl">

              <h3 className="text-xl md:text-3xl font-black text-[#0C79B1]">
                99%
              </h3>

              <p className="mt-1 md:mt-2 text-xs md:text-sm text-[#0C79B1]">
                Purification Rate
              </p>

            </div>

            <div className="absolute right-0 md:right-2 lg:-right-4 bottom-10 md:bottom-16 z-30 rounded-2xl md:rounded-3xl bg-gradient-to-r from-[#0077B6] to-[#00B4D8] px-4 md:px-6 py-3 md:py-5 text-white shadow-2xl">

              <h4 className="text-lg md:text-xl font-bold">
                50,000+
              </h4>

              <p className="mt-1 text-xs md:text-sm">
                Happy Homes
              </p>

            </div>

            <div className="absolute bottom-0 left-1/2 z-10 h-8 md:h-10 w-[220px] md:w-[280px] lg:w-[340px] -translate-x-1/2 rounded-full bg-cyan-300/70 blur-xl" />

            <div className="absolute bottom-2 left-1/2 z-10 h-[6px] md:h-[8px] w-[180px] md:w-[240px] lg:w-[300px] -translate-x-1/2 rounded-full bg-white/60 blur-md" />

          </div>

        </div>

      </Container>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] hidden md:block"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

    </section>
  );
}