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
      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-xl"
      : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-100";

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