import { Suspense } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import AttractionCard from "@/components/AttractionCard";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { Attraction } from "@/lib/types";

async function AttractionsList() {
  const supabase = await createClient();
  const { data: attractions, error } = await supabase
    .from("attractions")
    .select("*")
    .order("name");

  if (error) {
    return (
      <div className="border-4 border-red-500 bg-red-50 p-6 shadow-[6px_6px_0px_#ef4444]">
        <p className="font-black text-red-600 uppercase">
          ⚠ Failed to load attractions. Please check your Supabase configuration.
        </p>
        <p className="text-sm text-red-500 mt-1 font-mono">{error.message}</p>
      </div>
    );
  }

  if (!attractions || attractions.length === 0) {
    return (
      <div className="border-4 border-black bg-yellow-200 p-10 text-center shadow-[6px_6px_0px_#000]">
        <p className="font-black text-2xl uppercase">No attractions found.</p>
        <p className="mt-2 font-medium text-gray-700">
          Add some attractions via the{" "}
          <Link href="/admin" className="underline font-black">
            Admin Panel
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {(attractions as Attraction[]).map((attraction) => (
        <AttractionCard key={attraction.id} attraction={attraction} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b-4 border-black bg-black text-yellow-400 py-6 px-4 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div>
            <h1 className="font-black text-2xl md:text-4xl uppercase tracking-tight leading-none">
              🗺 Tourist Attractions
            </h1>
            <p className="text-yellow-200 font-medium text-sm mt-1">
              Live status · Entry timings · Check post updates
            </p>
          </div>
          <Link
            href="/admin/login"
            className="border-2 border-yellow-400 px-4 py-2 font-black text-sm uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors duration-100"
          >
            Admin →
          </Link>
        </div>
      </header>

      {/* Status Legend */}
      <div className="border-b-4 border-black bg-white py-3 px-4 md:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-4 text-xs font-black uppercase tracking-widest">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 bg-green-400 border-2 border-black" />
            Open
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 bg-red-500 border-2 border-black" />
            Closed
          </span>
          <span className="ml-auto text-gray-500 font-medium normal-case">
            Click any card to see full details
          </span>
        </div>
      </div>

      {/* Attractions Grid */}
      <div className="max-w-6xl mx-auto py-10 px-4 md:px-8">
        <Suspense fallback={<LoadingSkeleton />}>
          <AttractionsList />
        </Suspense>
      </div>

      {/* Footer */}
      <footer className="border-t-4 border-black bg-black text-yellow-400 py-4 px-4 md:px-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest">
          Tourist Attraction Status Dashboard — Live Updates
        </p>
      </footer>
    </main>
  );
}
