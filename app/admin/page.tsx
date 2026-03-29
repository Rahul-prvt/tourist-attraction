import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import StatusBadge from "@/components/StatusBadge";
import { Attraction } from "@/lib/types";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const { data: attractions, error } = await supabase
    .from("attractions")
    .select("*")
    .order("name");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="min-h-screen bg-yellow-50">
      {/* Admin Header */}
      <header className="border-b-4 border-black bg-black text-yellow-400 py-4 px-4 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-black text-xl md:text-3xl uppercase tracking-tight">
              🔐 Admin Dashboard
            </h1>
            <p className="text-yellow-200 text-xs font-medium mt-0.5">
              {user?.email}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/"
              className="border-2 border-yellow-400 px-3 py-1.5 text-sm font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors"
            >
              View Site
            </Link>
            <form action="/api/auth/signout" method="POST">
              <button
                type="submit"
                className="border-2 border-red-400 text-red-400 px-3 py-1.5 text-sm font-black uppercase tracking-widest hover:bg-red-400 hover:text-black transition-colors"
              >
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto py-8 px-4 md:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-black text-2xl uppercase">All Attractions</h2>
          <span className="border-4 border-black bg-yellow-300 px-3 py-1 font-black text-sm uppercase shadow-[3px_3px_0px_#000]">
            {attractions?.length || 0} Total
          </span>
        </div>

        {error && (
          <div className="border-4 border-red-500 bg-red-50 p-4 mb-6 shadow-[4px_4px_0px_#ef4444]">
            <p className="font-black text-red-600 uppercase">
              ⚠ {error.message}
            </p>
          </div>
        )}

        {/* Attractions Table */}
        <div className="border-4 border-black bg-white shadow-[6px_6px_0px_#000] overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead className="border-b-4 border-black bg-black text-yellow-400">
              <tr>
                <th className="text-left px-5 py-3 font-black uppercase text-sm tracking-widest">
                  Attraction
                </th>
                <th className="text-left px-5 py-3 font-black uppercase text-sm tracking-widest">
                  Status
                </th>
                <th className="text-left px-5 py-3 font-black uppercase text-sm tracking-widest hidden md:table-cell">
                  Entry Time
                </th>
                <th className="text-left px-5 py-3 font-black uppercase text-sm tracking-widest hidden md:table-cell">
                  Updated
                </th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {(attractions as Attraction[] | null)?.map(
                (attraction, index) => (
                  <tr
                    key={attraction.id}
                    className={`border-b-2 border-black last:border-0 ${
                      index % 2 === 0 ? "bg-white" : "bg-yellow-50"
                    }`}
                  >
                    <td className="px-5 py-4 font-black uppercase text-sm">
                      {attraction.name}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={attraction.status} />
                    </td>
                    <td className="px-5 py-4 text-sm font-medium text-gray-600 hidden md:table-cell">
                      {attraction.entry_time || "—"}
                    </td>
                    <td className="px-5 py-4 text-xs font-medium text-gray-400 hidden md:table-cell">
                      {new Date(attraction.updated_at).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/edit/${attraction.id}`}
                        className="border-3 border-2 border-black bg-yellow-400 px-3 py-2 font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_#000] hover:shadow-[1px_1px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-100 inline-block"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                )
              )}
              {(!attractions || attractions.length === 0) && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-10 text-center font-black uppercase text-gray-400"
                  >
                    No attractions yet. Add some in Supabase.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
