"use client";

import { useMemo, useState } from "react";
import type { ServiceListing } from "@/lib/db";

export default function ServiceFilters({ listings }: { listings: ServiceListing[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const categories = useMemo(
    () => Array.from(new Set(listings.map((listing) => listing.category_name))).sort(),
    [listings],
  );
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return listings.filter((listing) => {
      const matchesCategory = category === "all" || listing.category_name === category;
      const searchable = [
        listing.title,
        listing.description,
        listing.category_name,
        listing.provider_name ?? "",
        listing.service_area,
      ].join(" ").toLowerCase();
      return matchesCategory && (!term || searchable.includes(term));
    });
  }, [listings, search, category]);

  function priceLabel(cents: number | null, unit: string) {
    if (cents === null || cents === undefined) return "Request a quote";
    return `$${(cents / 100).toFixed(2)}${unit && unit !== "quote" ? ` / ${unit}` : ""}`;
  }

  return (
    <>
      <div className="directoryTools">
        <label className="directorySearch">
          <span>Search services</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try cleaning, plumbing, a provider or area" />
        </label>
        <label className="directoryCategory">
          <span>Category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            <option value="all">All categories</option>
            {categories.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <div className="directoryHeading">
        <div><div className="eyebrow muted">AVAILABLE SERVICES</div><h2>Local providers</h2></div>
        <span className="resultCount">{filtered.length} of {listings.length} {listings.length === 1 ? "listing" : "listings"}</span>
      </div>
      {filtered.length ? (
        <div className="listingGrid">
          {filtered.map((listing) => (
            <article className="listingCard" key={listing.id}>
              <div className="listingMeta"><span>{listing.category_name}</span>{listing.is_verified ? <span className="verified">✓ Verified</span> : null}</div>
              <h3>{listing.title}</h3>
              <p>{listing.description}</p>
              <div className="listingBottom"><div><strong>{listing.provider_name ?? "Local provider"}</strong><small>{listing.service_area}</small></div><strong className="price">{priceLabel(listing.starting_price_cents, listing.price_unit)}</strong></div>
              <a className="listingContact" href={`/request?category=${encodeURIComponent(listing.category_name)}&title=${encodeURIComponent(listing.title)}&area=${encodeURIComponent(listing.service_area)}`}>Request this service <span>↗</span></a>
            </article>
          ))}
        </div>
      ) : listings.length ? (
        <div className="emptyState"><div className="emptyIcon">⌕</div><h3>No matching services found.</h3><p>Try another keyword or choose a different category.</p><button className="button primary" type="button" onClick={() => { setSearch(""); setCategory("all"); }}>Clear filters</button></div>
      ) : (
        <div className="emptyState"><div className="emptyIcon">✳</div><h3>New listings are on the way.</h3><p>We are opening the directory to local service providers. Check back soon or get in touch to be among the first listed.</p><a className="button primary" href="/join">Become a provider <span>↗</span></a></div>
      )}
    </>
  );
}
