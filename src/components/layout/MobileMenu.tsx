"use client";

import Link from "next/link";
import { X, Phone } from "lucide-react";

import Button from "../common/Button";

interface Props {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const links = [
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

export default function MobileMenu({
  open,
  setOpen,
}: Props) {
  return (
    <>
      {/* Overlay */}

      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[998] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${open
          ? "opacity-100 visible"
          : "opacity-0 invisible"
          }`}
      />

      {/* Drawer */}

      <div
        className={`fixed left-0 top-0 z-[999] h-screen w-[82%] max-w-[360px] bg-white shadow-2xl transition-transform duration-500 ease-out ${open
          ? "translate-x-0"
          : "-translate-x-full"
          }`}
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b border-[#0C79B1]/15 px-6 py-5">
          <h2 className="text-lg font-bold text-[#0A5D8C]">
            Aquaway Technology
          </h2>

          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 transition hover:bg-[#0C79B1]/10"
          >
            <X
              size={22}
              className="text-[#0A5D8C]"
            />
          </button>
        </div>

        {/* Links */}

        <div className="flex flex-col px-6 py-8">

          {links.map((item, index) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`border-b border-[#0C79B1]/10 py-4 text-[17px] font-medium text-[#0C79B1] transition-all duration-300 hover:translate-x-2 ${open
                ? "translate-x-0 opacity-100"
                : "translate-x-6 opacity-0"
                }`}
              style={{
                transitionDelay: `${index * 80}ms`,
              }}
            >
              {item.name}
            </Link>
          ))}

          {/* Phone */}

          <a
            href="tel:+918926189189"
            className="mt-8 flex items-center gap-3 rounded-xl bg-[#0C79B1]/10 p-4 transition-colors hover:bg-[#0C79B1]/15"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
              <Phone
                size={18}
                className="text-[#0C79B1]"
              />
            </div>

            <div>
              <p className="text-xs text-[#14556E]/70">
                Call Anytime
              </p>

              <p className="font-semibold text-[#0A5D8C]">
                +91 8926189189
              </p>
            </div>
          </a>

          {/* Button */}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
          >
            <Button className="mt-8 w-full py-3">
              Book Demo
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}