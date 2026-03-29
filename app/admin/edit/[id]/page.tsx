import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase-server";
import AdminForm from "@/components/AdminForm";

export default async function AdminEditPage({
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

  return (
    <main className="min-h-screen bg-yellow-50">
      {/* Admin Header */}
      <header className="border-b-4 border-black bg-black text-yellow-400 py-4 px-4 md:px-8">
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          <Link
            href="/admin"
            className="border-2 border-yellow-400 px-3 py-1.5 text-sm font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors"
          >
            ← Dashboard
          </Link>
          <h1 className="font-black text-lg md:text-2xl uppercase tracking-tight">
            Edit Attraction
          </h1>
        </div>
      </header>

      <div className="max-w-3xl mx-auto py-8 px-4 md:px-8">
        {/* Attraction Header */}
        <div className="border-4 border-black bg-yellow-300 p-5 mb-6 shadow-[6px_6px_0px_#000]">
          <h2 className="font-black text-2xl md:text-3xl uppercase">
            {attraction.name}
          </h2>
          {attraction.description && (
            <p className="text-sm font-medium text-gray-700 mt-1 line-clamp-2">
              {attraction.description}
            </p>
          )}
        </div>

        {/* Edit Form */}
        <AdminForm attraction={attraction} />

        {/* Quick Links */}
        <div className="mt-6 flex gap-3 flex-wrap">
          <Link
            href={`/attractions/${attraction.id}`}
            target="_blank"
            className="border-2 border-black px-4 py-2 font-black text-sm uppercase tracking-widest hover:bg-yellow-100 transition-colors"
          >
            👁 View Public Page ↗
          </Link>
        </div>
      </div>
    </main>
  );
}
