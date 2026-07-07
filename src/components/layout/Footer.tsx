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
  "Industrial RO Plant",
  "DM Plant",
  "Water Softener",
  "Ultrafiltration",
  "ETP Plant",
  "STP Plant",
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <Container>
        <div className="grid gap-12 border-b border-slate-800 py-14 sm:py-16 lg:grid-cols-4 lg:py-20">
          {/* Company */}

          <div className="text-left">
            <Link
              href="/"
              className="inline-flex items-center justify-center lg:justify-start"
            >
              <img
                src="/Images/nav-logo.jpg"
                alt="AQUAS Logo"
                className="h-16 w-20 object-cover sm:h-20 sm:w-24 lg:h-[74px] lg:w-[94px]"
              />
            </Link>

            <p className="mt-6 text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
              Pioneering water purification technology for healthier homes.
              Pure water, pure life - that's the Aquaway promise.
            </p>

            <div className="mt-8 flex justify-start gap-4 lg:justify-start">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition hover:bg-cyan-500 sm:h-11 sm:w-11"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition hover:bg-cyan-500 sm:h-11 sm:w-11"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition hover:bg-cyan-500 sm:h-11 sm:w-11"
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div className="text-left lg:text-left">
            <h3 className="mb-6 text-xl font-bold">
              Quick Links
            </h3>

            <div className="space-y-4">
              {quickLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-center justify-start gap-2 text-slate-400 transition hover:text-cyan-400 lg:justify-start"
                >
                  <ArrowUpRight size={16} />
                  {item.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Products */}

          <div className="text-left lg:text-left">
            <h3 className="mb-6 text-xl font-bold">
              Products
            </h3>

            <div className="space-y-4">
              {products.map((item) => (
                <p
                  key={item}
                  className="text-slate-400"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Contact */}

          <div className="mx-auto w-full max-w-sm lg:mx-0">
            <h3 className="mb-6 text-left text-xl font-bold lg:text-left">
              Contact Info
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 shrink-0 text-cyan-400" />

                <div>
                  <p className="font-semibold">
                    Phone
                  </p>

                  <p className="text-sm text-slate-400 sm:text-base">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-1 shrink-0 text-cyan-400" />

                <div>
                  <p className="font-semibold">
                    Email
                  </p>

                  <p className="break-all text-sm text-slate-400 sm:text-base">
                    hello@aquaway.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 shrink-0 text-cyan-400" />

                <div>
                  <p className="font-semibold">
                    Address
                  </p>

                  <p className="text-sm text-slate-400 sm:text-base">
                    Mumbai, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-5 py-6 text-center text-sm text-slate-500 sm:text-base lg:flex-row lg:py-8">
          <p>
            © 2026 Aquaway Technology. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              href="#"
              className="transition hover:text-cyan-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="#"
              className="transition hover:text-cyan-400"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}