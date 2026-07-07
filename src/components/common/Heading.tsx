interface HeadingProps {
  title: string;
  highlight?: string;
  center?: boolean;
}

export default function Heading({
  title,
  highlight,
  center = false,
}: HeadingProps) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <h2
      className={`text-2xl bg-gradient-to-r from-[#0C79B1] to-[#52DD48] bg-clip-text text-transparent lg:text-5xl font-bold leading-tight ${
        center ? "text-center" : ""
      }`}
    >
      {parts[0]}
      {highlight && (
        <span className="bg-gradient-to-r from-[#0C79B1] to-[#52DD48] bg-clip-text text-transparent">
          {highlight}
        </span>
      )}
      {parts[1]}
    </h2>
  );
}