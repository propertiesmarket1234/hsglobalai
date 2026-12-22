import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import NotFoundContent from "@/components/NotFoundContent";
import { createRootMetadata } from "@/lib/rootMetadata";

export const metadata: Metadata = {
  ...createRootMetadata("en"),
  title: "Page Not Found | HS Global AI",
  description:
    "The page you requested could not be found on HS Global AI. Explore DIHUAVA AI Digital Humans, 3D Hologram Boxes, and Spatial Displays.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function GlobalNotFound() {
  return (
    <RootShell htmlLang="en">
      <NotFoundContent />
    </RootShell>
  );
}
