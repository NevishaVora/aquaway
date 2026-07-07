interface ParagraphProps {
  children: React.ReactNode;
  center?: boolean;
  className?: string;
}

export default function Paragraph({
  children,
  center = false,
  className = "",
}: ParagraphProps) {
  return (
    <p
      className={`text-slate-600 leading-8 text-lg ${
        center ? "text-center" : ""
      } ${className}`}
    >
      {children}
    </p>
  );
}