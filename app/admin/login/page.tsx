"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      router.push("/admin");
      router.refresh();
    }
  };

  return (
    <main className="min-h-screen bg-yellow-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo / Title */}
        <div className="border-4 border-black bg-black text-yellow-400 p-6 text-center mb-0 shadow-[6px_6px_0px_#000]">
          <h1 className="font-black text-3xl uppercase tracking-tight">
            🔐 Admin Panel
          </h1>
          <p className="text-yellow-200 text-sm font-medium mt-1">
            Tourist Attraction Dashboard
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="border-4 border-t-0 border-black bg-white p-8 flex flex-col gap-5 shadow-[6px_6px_0px_#000]"
        >
          {/* Error */}
          {errorMsg && (
            <div className="border-4 border-red-500 bg-red-50 p-3 shadow-[4px_4px_0px_#ef4444]">
              <p className="font-black text-red-600 text-sm uppercase">
                ⚠ {errorMsg}
              </p>
            </div>
          )}

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block font-black text-sm uppercase tracking-widest mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="admin@example.com"
              className="w-full border-4 border-black px-4 py-3 font-medium text-base focus:outline-none focus:bg-yellow-50 transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block font-black text-sm uppercase tracking-widest mb-2"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              placeholder="••••••••"
              className="w-full border-4 border-black px-4 py-3 font-medium text-base focus:outline-none focus:bg-yellow-50 transition-colors"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 border-4 border-black bg-yellow-400 font-black uppercase text-lg tracking-widest shadow-[6px_6px_0px_#000] hover:shadow-[2px_2px_0px_#000] hover:translate-x-1 hover:translate-y-1 transition-all duration-100 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="text-center text-xs text-gray-400 font-medium">
            Use your Supabase Auth credentials to log in.
          </p>
        </form>
      </div>
    </main>
  );
}
