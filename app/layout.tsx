import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Verdi Clinic Medical Center | Luxury Aesthetic Clinic — Al Messila, Doha",
  description:
    "Verdi Clinic Medical Center offers premium dermatology, injectables, dental aesthetics, and aesthetic medicine in Al Messila, Doha, Qatar.",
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
