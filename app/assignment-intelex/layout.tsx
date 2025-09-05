
import type { Metadata } from "next";
import ReactQueryProvider from "./ReactQueryProvider";

export const metadata: Metadata = {
  title: "Rick & Morty Infinite Scroll",
  description: "TanStack Query with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ReactQueryProvider>{children}</ReactQueryProvider>;
}
