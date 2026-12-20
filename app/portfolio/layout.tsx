import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio",
  description:
    "Selected work from Bredly Technologies LLC — SaaS, mobile, web, and AI projects built for scale and precision.",
  path: "/portfolio",
  shareDescription:
    "Explore our case studies across SaaS, mobile, web, and AI solutions.",
});

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
