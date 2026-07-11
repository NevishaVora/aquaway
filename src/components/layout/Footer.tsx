import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import Container from "../common/Container";

const quickLinks = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "Products",
    href: "/#products",
  },
  {
    title: "Services",
    href: "/#services",
  },
  {
    title: "Why Choose",
    href: "/#features",
  },
  {
    title: "Testimonial",
    href: "/#testimonials",
  },
  {
    title: "Contact",
    href: "/#contact",
  },
];

const products = [
  {
    name: "Hydrox",
    slug: "hydrox",
  },
  {
    name: "Leo",
    slug: "leo",
  },
  {
    name: "Alpha",
    slug: "alpha",
  },
  {
    name: "Clearon",
    slug: "clearon",
  },
  {
    name: "Eco Smart",
    slug: "eco-smart",
  },
  {
    name: "Elite",
    slug: "elite",
  },
  {
    name: "Ultra Plus",
    slug: "ultra-plus",
  },
  {
    name: "Coral",
    slug: "coral",
  },
];
const services = [
  {
    name: "Installation",
    href: "/#services",
  },
  {
    name: "Maintenance",
    href: "/#services",
  },
  {
    name: "Water Testing",
    href: "/#services",
  },
  {
    name: "Consultation",
    href: "/#services",
  },
];
export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-900">
      <Container>
        <div className="grid gap-12 border-b border-[#0C79B1] py-14 sm:py-16 lg:grid-cols-5 lg:py-20">
          {/* Company */}

          <div className="text-left">
            <Link
              href="/"
              className="inline-flex items-center justify-center lg:justify-start"
            >
              <img
                src="/Images/nav-logo1.png"
                alt="AQUAS Logo"
                className="h-16 w-20 object-cover sm:h-20 sm:w-24 lg:h-[84px] lg:w-[94px]"
              />
            </Link>

            <p className="mt-6 text-sm leading-7 text-[#0C79B1] sm:text-base sm:leading-8">
              Pioneering water purification technology for healthier homes.
              Pure water, pure life - that's the Aquaway promise.
            </p>

            <div className="mt-8 flex justify-start gap-4 lg:justify-start">

              <a
                href="https://www.instagram.com/aquaway_technologies?igsh=MTFuczltNTlvbzgxaw=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0C79B1] text-white transition sm:h-11 sm:w-11 hover:bg-[#52DD48]"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://youtube.com/@aquawaytechnologies?si=JTho3qQPchC7AFuQ"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0C79B1] text-white transition hover:bg-[#52DD48] sm:h-11 sm:w-11"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div className="text-left mt-4 lg:text-left">
            <h3 className="mb-6 text-xl font-bold text-[#0C79B1]">
              Quick Links
            </h3>

            <div className="space-y-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-center justify-start gap-2 transition text-[#0C79B1] lg:justify-start"
                >
                  <ArrowUpRight size={16} />
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Products */}

          {/* Products */}

          <div className="text-left mt-4 lg:text-left">
            <h3 className="mb-6 text-xl font-bold text-[#0C79B1]">
              Products
            </h3>

            <div className="space-y-4">
              {products.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="flex items-center justify-start gap-2 text-[#0C79B1] transition hover:text-[#52DD48]"
                >
                  <ArrowUpRight size={16} />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          {/* Services */}

          <div className="text-left mt-4 lg:text-left">
            <h3 className="mb-6 text-xl font-bold text-[#0C79B1]">
              Services
            </h3>

            <div className="space-y-4">
              {services.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-2 text-[#0C79B1] transition hover:text-[#52DD48]"
                >
                  <ArrowUpRight size={16} />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          {/* Contact */}

          <div className="mx-auto mt-4  w-full max-w-sm lg:mx-0">
            <h3 className="mb-6 text-left text-xl text-[#0C79B1] font-bold lg:text-left">
              Contact Info
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 shrink-0 text-[#0C79B1]" />

                <div>
                  <p className="font-semibold text-[#0C79B1]">
                    Phone
                  </p>

                  <p className="text-sm text-[#0C79B1] sm:text-base">
                    +91 8926189189
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-1 shrink-0 text-[#0C79B1]" />

                <div>
                  <p className="font-semibold text-[#0C79B1]">
                    Email
                  </p>

                  <p className="break-all text-sm text-[#0C79B1] sm:text-base">
                    aquawaytechnologies1@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 shrink-0 text-[#0C79B1]" />

                <div>
                  <p className="font-semibold text-[#0C79B1]">
                    Address
                  </p>

                  <p className="text-sm leading-7 text-[#0C79B1] sm:text-base">
                    # Shop No. 1, 2, 3
                    <br />
                    D.No. 8-15-106
                    <br />
                    Opp. Parking Gate, Vijayalaxmi Theatre (B.V.K. Multiplex)
                    <br />
                    Sriramnagar, L.B. Nagar
                    <br />
                    Hyderabad
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-5 py-6 text-center text-sm text-[#0C79B1] sm:text-base lg:flex-row lg:py-8">
          <p>
            © 2026 Aquaway Technology. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              href="#"
              className="transition hover:text-[#52DD48]"
            >
              Privacy Policy
            </Link>

            <Link
              href="#"
              className="transition hover:text-[#52DD48]"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}