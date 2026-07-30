import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Swiggy MCP Explorer",
  description:
    "Explore all 35 documented tools across Swiggy Food, Instamart, and Dineout MCP servers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
