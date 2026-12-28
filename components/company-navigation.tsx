"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const publicationPages = new Set(["/about", "/technology", "/methodology"]);

export function useShowCompanyLinks() {
  const pathname = usePathname();
  return !publicationPages.has(pathname.replace(/\/$/, ""));
}

export function CompanyFooterLinks() {
  if (!useShowCompanyLinks()) return null;
  return (
    <>
      <Link href="/companies/sunrun">Sunrun Lawsuits &amp; Settlements</Link>
      <Link href="/research/sunrun-complaints-what-to-check">Sunrun Complaints</Link>
    </>
  );
}
