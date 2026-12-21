import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { floorLinks } from "../../data/siteData.js";
import Container from "../ui/Container.jsx";

export default function FloorGallery() {
  return (
    <section className="bg-cream py-8">
      <Container>
        <div className="mb-6 text-center">
          <p className="flex items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark md:text-sm">
            <span aria-hidden="true" className="h-px w-10 bg-gold sm:w-24" />
            Floor-wise Gallery
            <span aria-hidden="true" className="h-px w-10 bg-gold sm:w-24" />
          </p>
          <h2 className="mt-2 font-heading text-2xl font-semibold text-navy md:text-3xl">
            Explore Each Floor
          </h2>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {floorLinks.map((floor) => (
            <li key={floor.id}>
              <Link
                to={floor.to}
                className="group block rounded-md border border-gold-border bg-cream p-2 text-center shadow-md shadow-gold/10 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={`/images/floors/${floor.id}.jpg`}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = "/images/building-2.svg";
                  }}
                  alt={`${floor.id.toUpperCase()} ${floor.name}`}
                  className="aspect-[3/2] w-full rounded-sm object-cover"
                />
                <h3 className="mt-2 font-heading text-base font-bold text-navy">
                  {floor.id.toUpperCase()}
                </h3>
                <span className="mt-1 inline-flex items-center gap-1 pb-1 text-xs font-semibold text-gold-dark group-hover:underline">
                  View Gallery <ArrowRight aria-hidden="true" size={13} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}