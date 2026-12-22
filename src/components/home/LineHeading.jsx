export default function LineHeading({ children }) {
  return (
    <div className="mb-6 flex items-center justify-center gap-4">
      <span aria-hidden="true" className="h-px w-8 bg-gold sm:w-16" />
      <h2 className="text-center font-heading text-2xl font-semibold text-navy md:text-3xl">
        {children}
      </h2>
      <span aria-hidden="true" className="h-px w-8 bg-gold sm:w-16" />
    </div>
  );
}