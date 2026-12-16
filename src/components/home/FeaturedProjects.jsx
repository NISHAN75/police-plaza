import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { floorLinks } from "../../data/siteData.js";
import Container from "../ui/Container.jsx";
import LineHeading from "./LineHeading.jsx";

export default function FeaturedProjects() {
  return (
    <section className="bg-cream py-8">
      <Container>
        <LineHeading>
          Featured <span className="text-gold">Projects</span>
        </LineHeading>

        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {floorLinks.map((floor) => (
            <li
              key={floor.id}
              className="flex flex-col rounded-md border border-gold-border bg-cream p-2 text-center shadow-md shadow-gold/10 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={`/images/floors/${floor.id}.jpg`}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/images/building-2.svg";
                }}
                alt={`${floor.id.toUpperCase()} ${floor.name}`}
                className="aspect-[5/3] w-full rounded-sm object-cover"
              />
              <h3 className="mt-2 text-sm font-bold text-navy">
                {floor.id.toUpperCase()}
              </h3>
              <p className="text-xs text-text-muted">{floor.name}</p>
              <Link
                to={floor.to}
                className="mx-auto mt-2 inline-flex items-center gap-1 rounded-[3px] bg-navy px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-lighter"
              >
                Explore <ArrowRight aria-hidden="true" size={13} />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}