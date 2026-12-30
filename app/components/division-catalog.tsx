import ServiceFilters from "@/app/services/service-filters";
import type { ServiceListing } from "@/lib/db";

type Props = {
  listings: ServiceListing[];
  categories: string[];
  eyebrow: string;
  heading: string;
  description: string;
};

export default function DivisionCatalog({ listings, categories, eyebrow, heading, description }: Props) {
  const divisionListings = listings.filter((listing) => categories.includes(listing.category_name));

  return (
    <section className="wrap directoryContent divisionCatalog">
      <div className="directoryHeading">
        <div>
          <div className="eyebrow muted">{eyebrow}</div>
          <h2>{heading}</h2>
          <p>{description}</p>
        </div>
        <span className="resultCount">{divisionListings.length} available {divisionListings.length === 1 ? "listing" : "listings"}</span>
      </div>
      <ServiceFilters listings={divisionListings} />
    </section>
  );
}
