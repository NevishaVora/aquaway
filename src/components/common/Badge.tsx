import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

export default function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-cyan-50 text-cyan-700 px-5 py-2 text-sm font-semibold border border-cyan-100">
      {children}
    </span>
  );
}