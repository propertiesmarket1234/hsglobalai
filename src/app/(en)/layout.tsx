import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { createRootMetadata } from "@/lib/rootMetadata";

export const metadata: Metadata = createRootMetadata("en");

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell htmlLang="en">{children}</RootShell>;
}
