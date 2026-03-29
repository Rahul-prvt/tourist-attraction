import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tourist Attraction Status Dashboard",
  description:
    "Real-time status, entry timings, and check post updates for tourist attractions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-yellow-50 min-h-screen font-sans antialiased">
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              border: "3px solid #000",
              borderRadius: 0,
              fontFamily: "Space Grotesk, sans-serif",
              fontWeight: 700,
              boxShadow: "4px 4px 0 #000",
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
