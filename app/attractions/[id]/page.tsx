import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import StatusBadge from "@/components/StatusBadge";

export default async function AttractionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: attraction, error } = await supabase
    .from("attractions")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !attraction) {
    notFound();
  }

  const fallbackImage = `https://picsum.photos/seed/${attraction.id}/1200/600`;
  const updatedAt = new Date(attraction.updated_at).toLocaleString("en-IN", {
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <main className="min-h-screen bg-yellow-50">
      {/* Header */}
      <header className="border-b-4 border-black bg-black text-yellow-400 py-4 px-4 md:px-8">
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <Link
            href="/"
            className="border-2 border-yellow-400 px-3 py-1.5 text-sm font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors"
          >
            ← Back
          </Link>
          <h1 className="font-black text-lg md:text-2xl uppercase tracking-tight">
            🗺 Tourist Attractions
          </h1>
        </div>
      </header>

      <div className="max-w-5xl mx-auto py-8 px-4 md:px-8">
        <div className="border-4 border-black bg-white shadow-[8px_8px_0px_#000]">
          {/* Hero Image */}
          <div className="relative h-64 md:h-96 w-full border-b-4 border-black">
            <Image
              src={attraction.image_url || fallbackImage}
              alt={attraction.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
          </div>

          {/* Main Content */}
          <div className="p-6 md:p-10">
            {/* Title & Status */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <h2 className="font-black text-3xl md:text-5xl uppercase leading-tight flex-1">
                {attraction.name}
              </h2>
              <StatusBadge status={attraction.status} large />
            </div>

            {/* Description */}
            {attraction.description && (
              <p className="text-base md:text-lg font-medium text-gray-800 leading-relaxed mb-8 border-l-4 border-black pl-4">
                {attraction.description}
              </p>
            )}

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {/* Entry Timing */}
              <div className="border-4 border-black p-5 bg-yellow-100 shadow-[4px_4px_0px_#000]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🕐</span>
                  <span className="font-black text-sm uppercase tracking-widest">
                    Entry Timing
                  </span>
                </div>
                <p className="font-bold text-base">
                  {attraction.entry_time || "Not specified"}
                </p>
              </div>

              {/* Check Post Status */}
              <div
                className={`border-4 border-black p-5 shadow-[4px_4px_0px_#000] ${
                  attraction.status ? "bg-green-100" : "bg-red-100"
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">🚧</span>
                  <span className="font-black text-sm uppercase tracking-widest">
                    Check Post Status
                  </span>
                </div>
                <p className="font-bold text-base">
                  {attraction.status ? "Entry Permitted" : "Entry Restricted"}
                </p>
              </div>
            </div>

            {/* Notes / Alerts */}
            {attraction.notes && (
              <div className="border-4 border-black bg-blue-50 p-5 shadow-[4px_4px_0px_#000] mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">📋</span>
                  <span className="font-black text-sm uppercase tracking-widest">
                    Notes &amp; Alerts
                  </span>
                </div>
                <p className="font-medium text-gray-800 leading-relaxed whitespace-pre-line">
                  {attraction.notes}
                </p>
              </div>
            )}

            {/* Last Updated */}
            <div className="border-t-4 border-dashed border-black pt-4 text-sm text-gray-500 font-bold uppercase tracking-widest">
              Last Updated: {updatedAt}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
