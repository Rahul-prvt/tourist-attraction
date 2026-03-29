"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { createClient } from "@/lib/supabase";
import { Attraction } from "@/lib/types";

interface AdminFormProps {
  attraction: Attraction;
}

export default function AdminForm({ attraction }: AdminFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState(attraction.status);
  const [entryTime, setEntryTime] = useState(attraction.entry_time ?? "");
  const [notes, setNotes] = useState(attraction.notes ?? "");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const supabase = createClient();
    const { error } = await supabase
      .from("attractions")
      .update({
        status,
        entry_time: entryTime,
        notes,
        updated_at: new Date().toISOString(),
      })
      .eq("id", attraction.id);

    setSaving(false);

    if (error) {
      toast.error(`Failed to update: ${error.message}`);
    } else {
      toast.success("Attraction updated successfully!");
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Status Toggle */}
      <div className="border-4 border-black p-5 bg-white shadow-[4px_4px_0px_#000]">
        <label className="block font-black text-sm uppercase tracking-widest mb-3">
          Status
        </label>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setStatus(true)}
            className={`flex-1 py-3 border-4 border-black font-black uppercase text-sm tracking-widest transition-all duration-100 ${
              status
                ? "bg-green-400 text-black shadow-[4px_4px_0px_#000]"
                : "bg-white text-gray-400 hover:bg-green-100"
            }`}
          >
            ✓ Open
          </button>
          <button
            type="button"
            onClick={() => setStatus(false)}
            className={`flex-1 py-3 border-4 border-black font-black uppercase text-sm tracking-widest transition-all duration-100 ${
              !status
                ? "bg-red-500 text-white shadow-[4px_4px_0px_#000]"
                : "bg-white text-gray-400 hover:bg-red-100"
            }`}
          >
            ✕ Closed
          </button>
        </div>
      </div>

      {/* Entry Time */}
      <div className="border-4 border-black p-5 bg-white shadow-[4px_4px_0px_#000]">
        <label
          htmlFor="entry_time"
          className="block font-black text-sm uppercase tracking-widest mb-3"
        >
          Entry Timing
        </label>
        <input
          id="entry_time"
          type="text"
          value={entryTime}
          onChange={(e) => setEntryTime(e.target.value)}
          placeholder="e.g. 9:00 AM – 6:00 PM"
          className="w-full border-4 border-black px-4 py-3 font-medium text-base focus:outline-none focus:bg-yellow-50 transition-colors"
        />
      </div>

      {/* Notes */}
      <div className="border-4 border-black p-5 bg-white shadow-[4px_4px_0px_#000]">
        <label
          htmlFor="notes"
          className="block font-black text-sm uppercase tracking-widest mb-3"
        >
          Check Post Notes / Alerts
        </label>
        <textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          placeholder="Any alerts, special instructions, or check post info..."
          className="w-full border-4 border-black px-4 py-3 font-medium text-base focus:outline-none focus:bg-yellow-50 transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={saving}
        className="w-full py-4 border-4 border-black bg-yellow-400 font-black uppercase text-lg tracking-widest shadow-[6px_6px_0px_#000] hover:shadow-[2px_2px_0px_#000] hover:translate-x-1 hover:translate-y-1 transition-all duration-100 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
      >
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
