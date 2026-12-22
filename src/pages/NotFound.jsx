import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center bg-navy px-4 pb-20 pt-32 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-dark">
        Error 404
      </p>
      <h1 className="mt-3 font-heading text-4xl font-semibold text-white">
        Page not found
      </h1>
      <p className="mt-3 text-white/70">
        The page you’re looking for doesn’t exist or may have moved.
      </p>
      <Link
        to="/"
        className="mt-7 rounded-[4px] bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-lighter focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
      >
        Return home
      </Link>
    </main>
  );
}
