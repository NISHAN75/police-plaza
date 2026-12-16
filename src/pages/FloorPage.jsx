import { Navigate, useParams } from "react-router-dom";
import { floorLinks } from "../data/siteData.js";

export default function FloorPage() {
  const { floorId } = useParams();
  const floor = floorLinks.find(({ id }) => id === floorId);

  if (!floor) return <Navigate to="/not-found" replace />;

  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center bg-navy px-4 pb-20 pt-32 text-center md:pt-40">
      <h1 className="font-heading text-4xl font-semibold text-white">
        {floor.name}
      </h1>
      <p className="mt-3 text-sm font-medium uppercase tracking-[0.15em] text-gold-dark">
        Level {floor.id.slice(1)}
      </p>
    </main>
  );
}
