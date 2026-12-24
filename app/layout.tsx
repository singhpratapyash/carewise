import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carewise | Support that feels like family",
  description: "Dependable everyday support for older adults and the families who care for them.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
