import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "E3I Command Center",
  description: "Professional command center for evidence-driven project management.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
