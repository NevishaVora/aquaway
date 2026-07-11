"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";

import Container from "../common/Container";
import Button from "../common/Button";
import MobileMenu from "./MobileMenu";

const navLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Products",
    href: "/#products",
  },
  {
    name: "Services",
    href: "/#services",
  },
  {
    name: "Why Choose",
    href: "/#features",
  },
  {
    name: "Testimonial",
    href: "/#testimonials",
  },
  {
    name: "Contact",
    href: "/#contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#0C79B1]/15 bg-[#F7FCFF]/95 backdrop-blur-xl">
        <Container>
          <div className="grid h-[70px] sm:h-[78px] lg:h-[88px] grid-cols-[auto_1fr_auto] items-center gap-4 sm:gap-6 lg:gap-10">

            {/* Logo */}

            <Link
              href="/"
              className="flex items-center whitespace-nowrap"
            >
              <img
                src="/Images/nav-logo1.png"
                alt="AQUAS Logo"
                className="h-[52px] w-[66px] object-cover sm:h-[60px] sm:w-[76px] lg:h-[74px] lg:w-[94px]"
              />
            </Link>

            {/* Desktop Navigation */}

            <nav className="hidden justify-center lg:flex">
              <div className="flex items-center gap-12 xl:gap-14">
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-[17px] font-medium transition-all duration-300 text-[#0C79B1]"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </nav>

            {/* Desktop Right */}

            <div className="hidden items-center gap-8 whitespace-nowrap lg:flex">

              <a
                href="tel:+918926189189"
                className="flex items-center gap-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0C79B1]/10">
                  <Phone
                    size={18}
                    className="text-[#0C79B1]"
                  />
                </div>

                <div>
                  <p className="text-xs text-[#14556E]/70">
                    Call Anytime
                  </p>

                  <p className="text-base font-semibold text-[#0A5D8C]">
                    +91 8926189189
                  </p>
                </div>
              </a>

              <Link href="/#contact">
                <Button className="px-8 py-3">
                  Book Demo
                </Button>
              </Link>

            </div>

            {/* Mobile Menu Button */}

            <div className="flex justify-end lg:hidden">
              <button
                onClick={() => setOpen(true)}
                aria-label="Open Menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0C79B1]/15 bg-white text-[#0C79B1] shadow-sm transition-all duration-300 hover:border-[#0C79B1] hover:bg-[#0C79B1]/10 active:scale-95 sm:h-11 sm:w-11"
              >
                <Menu size={22} />
              </button>
            </div>

          </div>
        </Container>
      </header>

      <MobileMenu
        open={open}
        setOpen={setOpen}
      />
    </>
  );
}