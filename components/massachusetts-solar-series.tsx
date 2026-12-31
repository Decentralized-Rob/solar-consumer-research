import Link from "next/link";

const pages = [
  ["massachusetts-solar-bill-section-113", "Section 113 and the evidence"],
  ["massachusetts-solar-contract-protections", "Contract comparison"],
  ["massachusetts-solar-bill-hearing", "Hearing and votes"],
] as const;

export function MassachusettsSolarSeries({ current }: { current: string }) {
  return (
    <nav className="solar-series" aria-label="Massachusetts solar research">
      {pages.map(([slug, label]) =>
        slug === current ? (
          <span key={slug} aria-current="page">
            {label}
          </span>
        ) : (
          <Link key={slug} href={"/research/" + slug}>
            {label}
          </Link>
        ),
      )}
    </nav>
  );
}
