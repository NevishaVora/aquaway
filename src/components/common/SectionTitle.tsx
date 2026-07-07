import Badge from "./Badge";
import Heading from "./Heading";
import Paragraph from "./Paragraph";

interface SectionTitleProps {
  badge: string;
  title: string;
  highlight?: string;
  description: string;
}

export default function SectionTitle({
  badge,
  title,
  highlight,
  description,
}: SectionTitleProps) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-16">
      <Badge>{badge}</Badge>

      <div className="mt-6">
        <Heading
          title={title}
          highlight={highlight}
          center
        />
      </div>

      <Paragraph center className="mt-6">
        {description}
      </Paragraph>
    </div>
  );
}