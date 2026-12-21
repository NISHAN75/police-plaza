import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import LineHeading from "../components/home/LineHeading.jsx";
import Container from "../components/ui/Container.jsx";
import { floorLinks } from "../data/siteData.js";

// Prothom chobi na pele porer ta dekhabe
function loadNext(event, list) {
  const img = event.currentTarget;
  const step = Number(img.dataset.step || 0);
  if (step >= list.length) return;
  img.dataset.step = step + 1;
  img.src = list[step];
}

export default function FloorPage() {
  const { floorId } = useParams();
  const floor = floorLinks.find(({ id }) => id === floorId);
  const others = floorLinks.filter(({ id }) => id !== floorId);

  // Onno floor e gele page er upor theke shuru hobe
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [floorId]);

  if (!floor) return <Navigate to="/not-found" replace />;

  const code = floor.id.toUpperCase();

  return (
    <main className="bg-cream">
      {/* Header */}
      <section className="bg-navy px-4 pb-12 pt-32 text-center">
        <h1 className="font-heading text-4xl font-semibold text-white md:text-5xl">
          {floor.name}
        </h1>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {floor.id.startsWith("l") && floor.id !== "lgf"
            ? `Level ${floor.id.slice(1)}`
            : floor.name}
        </p>
      </section>

      {/* Floor plan */}
      <section className="py-10">
        <Container>
          <motion.figure
            key={floor.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-md border border-gold-border bg-cream p-2 shadow-lg shadow-gold/10"
          >
            <img
              src={`/images/floors/plan/${floor.id}.jpg`}
              onError={(event) =>
                loadNext(event, [`/images/floors/${floor.id}.jpg`, "/images/building-2.svg"])
              }
              alt={`${code} ${floor.name}`}
              className="aspect-[16/9] w-full rounded-sm bg-navy object-contain"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-3">
              <span className="flex items-center gap-3">
                <span className="rounded-sm border border-gold-border px-2 py-0.5 text-xs font-bold text-gold-dark">
                  {code}
                </span>
                <span className="text-sm font-semibold text-navy">
                  {floor.name} — Full Architectural View
                </span>
              </span>
              <span className="text-xs text-text-muted">
                Police Plaza Architectural Layout
              </span>
            </figcaption>
          </motion.figure>
        </Container>
      </section>

      {/* Remaining Projects */}
      <section className="pb-12">
        <Container>
          <LineHeading>
            Remaining <span className="text-gold">Projects</span>
          </LineHeading>

          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {others.map((item) => (
              <li
                key={item.id}
                className="rounded-md border border-gold-border bg-cream p-2 text-center shadow-md shadow-gold/10 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={`/images/floors/${item.id}.jpg`}
                  onError={(event) => loadNext(event, ["/images/building-2.svg"])}
                  alt={`${item.id.toUpperCase()} ${item.name}`}
                  className="aspect-[5/3] w-full rounded-sm object-cover"
                />
                <h3 className="mt-2 text-sm font-bold text-navy">{item.id.toUpperCase()}</h3>
                <p className="text-xs text-text-muted">{item.name}</p>
                <Link
                  to={item.to}
                  className="mt-2 inline-flex items-center gap-1 rounded-[3px] bg-navy px-4 py-1.5 text-xs font-semibold text-white hover:bg-navy-lighter"
                >
                  Explore <ArrowRight aria-hidden="true" size={13} />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}