import Image from "next/image";
import Link from "next/link";
import { Attraction } from "@/lib/types";
import StatusBadge from "./StatusBadge";

interface AttractionCardProps {
  attraction: Attraction;
}

export default function AttractionCard({ attraction }: AttractionCardProps) {
  const fallbackImage = `https://picsum.photos/seed/${attraction.id}/600/400`;

  return (
    <Link href={`/attractions/${attraction.id}`} className="group block">
      <article className="border-4 border-black bg-white shadow-[6px_6px_0px_#000] hover:shadow-[2px_2px_0px_#000] hover:translate-x-1 hover:translate-y-1 transition-all duration-150 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-52 w-full border-b-4 border-black overflow-hidden bg-yellow-100">
          <Image
            src={attraction.image_url || fallbackImage}
            alt={attraction.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1 gap-3">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-black text-xl uppercase leading-tight flex-1">
              {attraction.name}
            </h2>
            <StatusBadge status={attraction.status} />
          </div>

          {attraction.description && (
            <p className="text-sm text-gray-700 line-clamp-3 font-medium leading-relaxed">
              {attraction.description}
            </p>
          )}

          <div className="mt-auto pt-3 border-t-2 border-dashed border-black">
            <span className="text-xs font-black uppercase tracking-widest text-gray-500">
              View Details →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
