import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

export default function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#0C79B1]/20 bg-[#0C79B1]/10 px-5 py-2 text-sm font-semibold text-[#0C79B1]">
      {children}
    </span>
  );
}