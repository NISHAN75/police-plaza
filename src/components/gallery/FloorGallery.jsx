import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import cards from "../../data/galleryCards.json";
import { floorLinks, homeVideo } from "../../data/siteData.js";
import Container from "../ui/Container.jsx";

export default function FloorGallery({ exclude, heading = "Explore Each Floor" }) {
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
            {heading}
          </h2>
        </div>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {floorLinks
            .filter(({ id }) => id !== exclude)
            .map((floor) => {
              const title = cards[floor.id]?.title || floor.name;

              // Chobi na dile apatoto video-r thumbnail dekhabe

              const image = cards[floor.id]?.image || homeVideo?.src;

              return (
                <li key={floor.id}>
                  <Link
                    to={`/gallery/${floor.id}`}
                    className="group block rounded-md border border-gold-border bg-cream p-2 text-center shadow-md shadow-gold/10 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <img
                      src={image}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = "/images/building-2.svg";
                      }}
                      alt={title}
                      className="aspect-[3/2] w-full rounded-sm object-cover"
                    />
                    <span className="mt-2 block font-heading text-base font-bold text-navy">
                      {title}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 pb-1 text-xs font-semibold text-gold-dark group-hover:underline">
                      View Gallery <ArrowRight aria-hidden="true" size={13} />
                    </span>
                  </Link>
                </li>
              );
            })}
        </ul>
      </Container>
    </section>
  );
}