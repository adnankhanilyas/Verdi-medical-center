import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al Theka Medical Center | Luxury Aesthetic Clinic — Al Wakrah, Doha",
  description:
    "Al Theka Medical Center offers premium dermatology, injectables, laser treatments, and aesthetic medicine in Al Wakrah, Doha, Qatar.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
