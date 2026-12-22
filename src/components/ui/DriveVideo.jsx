export default function DriveVideo({ src, title }) {
  return (
    <iframe
      src={src}
      title={title}
      allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
      referrerPolicy="strict-origin-when-cross-origin"
      className="block h-full w-full border-0 bg-black"
    />
  );
}