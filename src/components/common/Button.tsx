import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  href,
  onClick,
  className = "",
  variant = "primary",
}: ButtonProps) {
  const classes =
    variant === "primary"
      ? "bg-gradient-to-r from-[#0C79B1] to-[#52DD48] text-white shadow-[0_10px_30px_rgba(12,121,177,0.2)] hover:shadow-[0_14px_35px_rgba(82,221,72,0.2)]"
      : "border border-[#0C79B1]/20 bg-[#F7FCFF] text-[#0C79B1] hover:bg-[#0C79B1]/10";

  if (href) {
    return (
      <Link
        href={href}
        className={`inline-flex items-center justify-center px-7 py-3 rounded-full font-semibold transition-all duration-300 ${classes} ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center px-7 py-3 rounded-full font-semibold transition-all duration-300 ${classes} ${className}`}
    >
      {children}
    </button>
  );
}