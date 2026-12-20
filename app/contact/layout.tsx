import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Bredly Technologies LLC — project inquiries, partnerships, and quotes. We respond within 24 hours.",
  path: "/contact",
  shareDescription:
    "Start a conversation about your web app, SaaS, mobile, or AI project.",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
