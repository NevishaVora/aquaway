import Image from "next/image";

interface IndustryCardProps {
  title: string;
  image: string;
  description: string;
}

export default function IndustryCard({
  title,
  image,
  description,
}: IndustryCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">

      <div className="overflow-hidden">

        <Image
          src={image}
          alt={title}
          width={500}
          height={350}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
        />

      </div>

      <div className="p-6">

        <h3 className="text-2xl font-bold text-[#0A5D8C]">
          {title}
        </h3>

        <p className="mt-3 leading-7 text-[#14556E]/80">
          {description}
        </p>

      </div>

    </div>
  );
}